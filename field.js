'use strict';
/* The field: a sheet of points in 3D, drawn with plain WebGL.
   It rises under the cursor, breaks where you click, floods red when the service is down,
   heals when it is fixed, and assembles into a tick at the end of the page. */
window.Field = (() => {
  const cv = document.querySelector('[data-field]');
  const gl = cv.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
  const none = { click() {}, state() {}, theme() {} };
  if (!gl) return none;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const small = innerWidth < 700;
  const COLS = small ? 90 : 210, ROWS = small ? 60 : 92, N = COLS * ROWS;

  const VS = `
  attribute vec2 a; attribute vec3 b;
  uniform float t, aspect, dpr, morph, down, heal, grow; uniform vec2 mouse, epi, tick; uniform float tickS, mouseOn;
  uniform vec3 hit[6]; varying vec4 c; uniform vec3 cBase, cOk, cBad; uniform float light;
  void main(){
    vec3 p = vec3(a.x, 0., a.y);
    float w = sin(p.x*.55+t*.5)*cos(p.z*.42-t*.36)*.34 + sin(p.x*1.3-t*.3+p.z*.9)*.12;
    float dm = distance(p.xz, mouse);
    float lift = exp(-dm*dm*.42)*.95*mouseOn;
    float red = 0., kick = 0., green = 0.;
    for(int i=0;i<6;i++){
      float age = t - hit[i].z; if(age<0.||age>4.) continue;
      float d = distance(p.xz, hit[i].xy), r = age*4.2, ring = exp(-pow(d-r,2.)*5.);
      float edge = 3.4;
      kick += ring*.7*smoothstep(edge*1.6,0.,r);
      red = max(red, step(d,min(r,edge))*(1.-smoothstep(1.1,2.6,age-d*.12)));
      green = max(green, step(d,edge)*exp(-pow(age-2.4-d*.12,2.)*7.));
    }
    float de = distance(p.xz, epi);
    float out1 = smoothstep(down, down-1.2, de)*(1.-smoothstep(heal, heal-1.2, de));
    red = max(red, out1);
    green = max(green, exp(-pow(de-heal,2.)*1.4)*step(.1,heal));
    kick += exp(-pow(de-down,2.)*2.)*.9*step(.1,down)*step(heal,.1);
    w *= 1.+out1*1.1; w += out1*(b.z-.5)*.8;
    p.y = (w + lift + kick)*grow;
    vec3 q = vec3(p.x, p.y-1.75, p.z);
    float ca=cos(.27), sa=sin(.27);
    float y=q.y*ca+q.z*sa, z=-q.y*sa+q.z*ca;
    vec2 flat1 = vec2(1.55*q.x/aspect, 1.55*y)/max(z,.05);
    float m = clamp(morph*1.6-b.z*.6,0.,1.); m = m*m*(3.-2.*m);
    vec2 goal = tick + b.xy*tickS*vec2(1./aspect,1.) + .006*vec2(sin(t*1.3+b.z*40.),cos(t*1.1+b.z*60.));
    gl_Position = vec4(mix(flat1,goal,m), 0., 1.);
    if(z<.3 && m<.01) gl_Position = vec4(3.,3.,0.,1.);
    float s = clamp(9.5/z,1.5,6.);
    gl_PointSize = mix(s,2.6,m)*dpr;
    float hi = smoothstep(.12,.75,p.y);
    vec3 col = mix(cBase,cOk,clamp(hi+green+m,0.,1.)); col = mix(col,cBad,red*(1.-m));
    float al = mix(.62+hi*.38+red*.38+green*.38, .85, m)*mix(smoothstep(17.,7.,z),1.,m)*mix(smoothstep(.5,1.6,z),1.,m);
    c = vec4(col, clamp(al*(1.+light*.35),0.,1.));
  }`;
  const FS = `precision mediump float; varying vec4 c;
  void main(){ float d=length(gl_PointCoord-.5); float a=c.a*smoothstep(.5,.34,d); gl_FragColor=vec4(c.rgb*a,a); }`;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(pr)); return none; }
  gl.useProgram(pr);

  const A = new Float32Array(N * 2), B = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const u = (i % COLS) / (COLS - 1), v = Math.floor(i / COLS) / (ROWS - 1);
    A[i * 2] = (u - .5) * (small ? 11 : 26); A[i * 2 + 1] = .8 + 15.5 * v ** 1.35;
    // A thick tick mark: short stroke, then the long one.
    const s = Math.random(), long = s > .33, k = long ? (s - .33) / .67 : s / .33;
    const from = long ? [-.16, -.42] : [-.62, .02], to = long ? [.66, .52] : [-.16, -.42];
    const len = Math.hypot(to[0] - from[0], to[1] - from[1]), n = [-(to[1] - from[1]) / len, (to[0] - from[0]) / len], o = (Math.random() - .5) * .2;
    B[i * 3] = from[0] + (to[0] - from[0]) * k + n[0] * o; B[i * 3 + 1] = from[1] + (to[1] - from[1]) * k + n[1] * o; B[i * 3 + 2] = Math.random();
  }
  const attr = (name, data, size) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); };
  attr('a', A, 2); attr('b', B, 3);
  const U = n => gl.getUniformLocation(pr, n);
  const u = Object.fromEntries(['t', 'aspect', 'dpr', 'morph', 'down', 'heal', 'grow', 'mouse', 'epi', 'tick', 'tickS', 'mouseOn', 'hit', 'cBase', 'cOk', 'cBad', 'light'].map(n => [n, U(n)]));

  const hits = new Float32Array(18).fill(-99);
  let hitN = 0, t = 0, last = 0, w = 0, h = 0, dpr = 1, alive = calm.matches ? 1 : 0;
  let mouse = [0, 6], aim = [0, 6], on = 0, onAim = 0, epi = [2.5, 6], down = 0, heal = 0, phase = 'ok', morph = 0, op = 1, dirty = true;

  const col = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  function theme() {
    const light = document.documentElement.dataset.theme === 'light';
    gl.uniform3fv(u.cBase, col(light ? '#6f8a7d' : '#6d877d'));
    gl.uniform3fv(u.cOk, col(light ? '#17803a' : '#7ee787'));
    gl.uniform3fv(u.cBad, col(light ? '#d8342b' : '#ff6a5f'));
    gl.uniform1f(u.light, light ? 1 : 0);
    dirty = true;
  }
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 1.75); w = innerWidth; h = cv.clientHeight || innerHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    gl.viewport(0, 0, cv.width, cv.height); dirty = true;
  }
  // Where a point on screen meets the sheet.
  function ground(px, py) {
    const nx = px / w * 2 - 1, ny = 1 - py / h * 2, a = .27, y = ny / 1.55, x = nx * (w / h) / 1.55;
    const dy = y * Math.cos(a) - Math.sin(a), dz = y * Math.sin(a) + Math.cos(a);
    if (dy > -.06) return null;
    const k = 1.75 / -dy;
    return [x * k, dz * k];
  }
  addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const g = ground(e.clientX, e.clientY);
    onAim = g && g[1] < 15 ? 1 : 0; if (onAim) aim = g;
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => { onAim = 0; });

  function click(px, py) {
    const g = ground(px, py); if (!g || g[1] > 14 || calm.matches) return false;
    hits.set([g[0], g[1], t], hitN * 3); hitN = (hitN + 1) % 6; return true;
  }
  function state(s) {
    if (s === 'bad') { phase = 'bad'; down = calm.matches ? 40 : .11; heal = 0; }
    else if (phase === 'bad') { phase = 'heal'; heal = .11; if (calm.matches) { phase = 'ok'; down = heal = 0; } }
    dirty = true;
  }
  function draw() {
    const asp = w / h, wide = w > 900;
    gl.uniform1f(u.t, t); gl.uniform1f(u.aspect, asp); gl.uniform1f(u.dpr, dpr); gl.uniform1f(u.morph, morph);
    gl.uniform1f(u.down, down); gl.uniform1f(u.heal, heal); gl.uniform1f(u.grow, alive * alive * (3 - 2 * alive));
    gl.uniform2fv(u.mouse, mouse); gl.uniform1f(u.mouseOn, on); gl.uniform2fv(u.epi, epi); gl.uniform3fv(u.hit, hits);
    gl.uniform2f(u.tick, wide ? .6 : .1, wide ? .02 : .62); gl.uniform1f(u.tickS, wide ? .62 : .32);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.drawArrays(gl.POINTS, 0, N);
  }
  const contact = document.getElementById('contact');
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const near = 1 - Math.min(1, Math.max(0, contact.getBoundingClientRect().top / h));
    const hero = Math.max(0, 1 - scrollY / (h * .95));
    const want = near > 0 ? near : 0;
    morph = near > 0 ? Math.min(1, Math.max(0, (near - .3) / .6)) : 0;
    op = Math.max(hero, want);
    cv.style.opacity = op.toFixed(3);
    cv.style.visibility = op < .01 ? 'hidden' : 'visible';
    if (op < .01) return;
    if (calm.matches) { if (dirty || near > 0) { draw(); dirty = false; } return; }
    t += dt; alive = Math.min(1, alive + dt / 1.4);
    const k = 1 - Math.exp(-dt * 7);
    mouse = mouse.map((m, i) => m + (aim[i] - m) * k); on += (onAim - on) * k;
    if (phase !== 'ok') down = Math.min(40, down + dt * 13);
    if (phase === 'heal') { heal += dt * 15; if (heal > 26) { phase = 'ok'; down = heal = 0; } }
    draw();
  }
  addEventListener('resize', size);
  theme(); size(); last = performance.now(); requestAnimationFrame(frame);
  return { click, state, theme };
})();
