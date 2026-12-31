'use strict';
const SHAPE={"wide":{"W":2400,"H":560,"pad":560,"bar":"M0 0H150C245.0 0 235.5 54.0 340 54.0H2060C2164.5 54.0 2155.0 0 2250 0H2400V560H2250C2155.0 560 2164.5 506.0 2060 506.0H340C235.5 506.0 245.0 560 150 560H0Z","text":"M310.3 424.0V372.2H348.7V196.6H310.3V144.8H458.3V196.6H419.8V372.2H458.3V424.0ZM584.9 424.0Q558.2 424.0 542.3 419.4Q526.4 414.8 519.5 402.1Q512.6 389.3 512.6 364.2V268.9H478.3V216.7H512.6V164.8H581.6V216.7H626.7V268.9H581.6V345.4Q581.6 359.6 587.6 364.0Q593.7 368.4 609.2 368.4H626.7V424.0ZM835.7 424.0 785.6 216.7H852.9L882.5 354.6L906.8 216.7H971.6L995.4 354.6L1025.1 216.7H1093.2L1042.6 424.0H966.5L939.0 278.5L912.2 424.0ZM1222.8 429.0Q1201.0 429.0 1181.0 422.3Q1160.9 415.6 1145.0 402.1Q1129.1 388.5 1120.2 367.8Q1111.2 347.1 1111.2 319.1Q1111.2 291.1 1120.2 270.6Q1129.1 250.1 1145.0 236.7Q1160.9 223.4 1181.0 216.9Q1201.0 210.4 1222.8 210.4Q1244.9 210.4 1264.8 216.9Q1284.6 223.4 1300.5 236.7Q1316.4 250.1 1325.4 270.6Q1334.4 291.1 1334.4 319.1Q1334.4 347.1 1325.4 367.8Q1316.4 388.5 1300.5 402.1Q1284.6 415.6 1264.8 422.3Q1244.9 429.0 1222.8 429.0ZM1222.8 376.3Q1235.3 376.3 1244.5 369.9Q1253.7 363.4 1258.9 350.6Q1264.2 337.9 1264.2 319.1Q1264.2 299.9 1258.7 287.5Q1253.3 275.2 1244.1 269.1Q1234.9 263.1 1222.8 263.1Q1211.1 263.1 1201.7 269.1Q1192.3 275.2 1186.8 287.5Q1181.4 299.9 1181.4 319.1Q1181.4 337.9 1186.6 350.6Q1191.8 363.4 1201.3 369.9Q1210.7 376.3 1222.8 376.3ZM1367.4 424.0V216.7H1422.2L1433.5 254.7Q1439.3 237.2 1450.6 227.1Q1461.9 217.1 1476.5 213.1Q1491.1 209.1 1506.6 210.4V279.0Q1486.5 275.6 1470.7 279.2Q1454.8 282.7 1445.6 294.2Q1436.4 305.7 1436.4 326.6V424.0ZM1537.1 424.0V128.1H1606.1V292.3L1673.0 216.7H1754.5L1673.0 304.0L1759.9 424.0H1678.4L1627.4 352.5L1606.1 375.1V424.0ZM1873.2 429.4Q1847.3 429.4 1826.0 423.2Q1804.6 416.9 1789.6 405.0Q1774.5 393.1 1766.6 376.3L1824.3 355.0Q1828.0 367.2 1841.8 373.8Q1855.6 380.5 1874.0 380.5Q1887.4 380.5 1898.7 376.1Q1910.0 371.8 1910.0 362.6Q1910.0 358.0 1904.3 353.8Q1898.7 349.6 1881.1 346.7L1843.5 340.0Q1822.6 336.2 1807.1 328.3Q1791.7 320.3 1783.1 307.8Q1774.5 295.3 1774.5 279.0Q1774.5 257.6 1787.7 242.4Q1800.9 227.1 1823.0 218.8Q1845.2 210.4 1872.8 210.4Q1903.7 210.4 1930.2 221.3Q1956.8 232.1 1969.3 259.3L1911.6 280.6Q1907.5 269.8 1897.4 264.3Q1887.4 258.9 1871.9 258.9Q1855.2 258.9 1847.7 263.5Q1840.2 268.1 1840.2 275.2Q1840.2 280.6 1845.0 284.2Q1849.8 287.7 1863.2 289.8L1902.9 296.9Q1929.2 301.5 1945.1 309.1Q1961.0 316.6 1968.3 328.5Q1975.6 340.4 1975.6 358.0Q1975.6 381.8 1961.8 397.7Q1948.0 413.6 1924.8 421.5Q1901.6 429.4 1873.2 429.4ZM2043.7 429.0Q2025.8 429.0 2013.0 416.3Q2000.3 403.5 2000.3 385.5Q2000.3 367.2 2013.0 354.6Q2025.8 342.1 2043.7 342.1Q2062.1 342.1 2074.7 354.6Q2087.2 367.2 2087.2 385.5Q2087.2 403.5 2074.7 416.3Q2062.1 429.0 2043.7 429.0Z","peak":[1600,124]},"tall":{"W":1200,"H":810,"pad":520,"bar":"M0 0H50C97.5 0 92.75 60.0 145 60.0H1055C1107.25 60.0 1102.5 0 1150 0H1200V810H1150C1102.5 810 1107.25 750.0 1055 750.0H145C92.75 750.0 97.5 810 50 810H0Z","text":"M478.9 372.0V332.1H508.6V196.8H478.9V156.9H592.9V196.8H563.3V332.1H592.9V372.0ZM690.5 372.0Q669.9 372.0 657.6 368.5Q645.4 364.9 640.1 355.1Q634.8 345.3 634.8 326.0V252.5H608.4V212.3H634.8V172.4H687.9V212.3H722.7V252.5H687.9V311.5Q687.9 322.4 692.6 325.8Q697.2 329.2 709.2 329.2H722.7V372.0ZM132.3 668.0 93.7 508.3H145.5L168.4 614.5L187.0 508.3H236.9L255.3 614.5L278.2 508.3H330.6L291.7 668.0H233.1L211.8 555.9L191.2 668.0ZM430.5 671.9Q413.7 671.9 398.3 666.7Q382.8 661.6 370.6 651.1Q358.3 640.6 351.4 624.7Q344.5 608.8 344.5 587.2Q344.5 565.6 351.4 549.8Q358.3 534.0 370.6 523.7Q382.8 513.4 398.3 508.4Q413.7 503.5 430.5 503.5Q447.5 503.5 462.8 508.4Q478.1 513.4 490.4 523.7Q502.6 534.0 509.5 549.8Q516.4 565.6 516.4 587.2Q516.4 608.8 509.5 624.7Q502.6 640.6 490.4 651.1Q478.1 661.6 462.8 666.7Q447.5 671.9 430.5 671.9ZM430.5 631.3Q440.1 631.3 447.2 626.3Q454.3 621.3 458.3 611.5Q462.3 601.7 462.3 587.2Q462.3 572.4 458.2 562.9Q454.0 553.4 446.9 548.7Q439.8 544.0 430.5 544.0Q421.5 544.0 414.2 548.7Q407.0 553.4 402.8 562.9Q398.6 572.4 398.6 587.2Q398.6 601.7 402.6 611.5Q406.6 621.3 413.9 626.3Q421.1 631.3 430.5 631.3ZM541.9 668.0V508.3H584.1L592.8 537.6Q597.3 524.1 606.0 516.3Q614.7 508.6 625.9 505.6Q637.2 502.5 649.1 503.5V556.3Q633.6 553.7 621.4 556.4Q609.2 559.2 602.1 568.0Q595.0 576.9 595.0 593.0V668.0ZM672.6 668.0V440.0H725.7V566.6L777.3 508.3H840.1L777.3 575.6L844.2 668.0H781.4L742.2 612.9L725.7 630.3V668.0ZM931.5 672.2Q911.5 672.2 895.1 667.4Q878.7 662.5 867.1 653.3Q855.5 644.2 849.4 631.3L893.8 614.9Q896.7 624.2 907.3 629.4Q918.0 634.5 932.1 634.5Q942.4 634.5 951.1 631.1Q959.8 627.8 959.8 620.7Q959.8 617.1 955.5 613.9Q951.1 610.7 937.6 608.4L908.6 603.3Q892.5 600.4 880.6 594.3Q868.7 588.1 862.1 578.5Q855.5 568.8 855.5 556.3Q855.5 539.8 865.6 528.1Q875.8 516.3 892.9 509.9Q909.9 503.5 931.2 503.5Q955.0 503.5 975.5 511.8Q995.9 520.2 1005.6 541.1L961.1 557.6Q957.9 549.2 950.2 545.0Q942.4 540.8 930.5 540.8Q917.7 540.8 911.9 544.4Q906.1 547.9 906.1 553.4Q906.1 557.6 909.8 560.3Q913.5 563.0 923.8 564.6L954.4 570.1Q974.6 573.7 986.9 579.5Q999.1 585.2 1004.8 594.4Q1010.4 603.6 1010.4 617.1Q1010.4 635.5 999.8 647.7Q989.1 660.0 971.3 666.1Q953.4 672.2 931.5 672.2ZM1062.9 671.9Q1049.0 671.9 1039.2 662.0Q1029.4 652.2 1029.4 638.4Q1029.4 624.2 1039.2 614.5Q1049.0 604.9 1062.9 604.9Q1077.0 604.9 1086.7 614.5Q1096.4 624.2 1096.4 638.4Q1096.4 652.2 1086.7 662.0Q1077.0 671.9 1062.9 671.9Z","peak":[676,437]}};

/* A clear plastic bar with "It works." cut through it, pulled until it snaps.
   img/stress-*.png holds the stress in every part of the bar for a pull of 1, solved with plane-stress finite elements
   (16 bits across red and green, in units of 12 times the average). img/fringes.png holds the colour polarised white light
   shows for each amount of stress: row 1 for a dark field, row 2 for a light field. The shader joins the two. */
const Specimen = (() => {
  const box = document.querySelector('[data-specimen]'), cv = box.querySelector('canvas'), stage = box.querySelector('[data-stage]');
  const grip = box.querySelector('[data-grip]'), range = box.querySelector('[data-load]'), out = box.querySelector('[data-load-out]'), btn = box.querySelector('[data-pull]');
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), REST = .42, STRAIN = .03;
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return { draw() {} };                       // the still picture stays
  const VS = 'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;
uniform sampler2D stress,mask,lut;uniform vec2 px,size,shape,grid;uniform vec3 at;uniform float pad,load,strain,gap,turn,crackX,light,broken;
float h(float n){return fract(sin(n*127.1)*43758.5453);}
float n1(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f)-.5;}
float crack(float y){return crackX+n1(y*.028)*46.+n1(y*.075+9.)*16.;}
float solid(vec2 q){vec2 t=(q+vec2(at.z,0.))/vec2(shape.x+2.*at.z,shape.y);if(t.y<0.||t.y>1.||t.x<0.||t.x>1.)return 0.;return texture2D(mask,t).r;}
float cell(vec2 i){vec2 s=texture2D(stress,(clamp(i,vec2(0.),grid-1.)+.5)/grid).rg;return s.r*65280.+s.g*255.;}
vec4 bar(vec2 q){float m=solid(q);if(m<=0.)return vec4(0.);
 vec2 u=vec2((q.x+pad)/(shape.x+2.*pad),q.y/shape.y)*grid-.5,i=floor(u),f=u-i;
 float k=mix(mix(cell(i),cell(i+vec2(1.,0.)),f.x),mix(cell(i+vec2(0.,1.)),cell(i+1.),f.x),f.y)/65535.*12.;
 float o=min(k*load*1.5/6.,.998);vec3 c=texture2D(lut,vec2(o,light>.5?.75:.25)).rgb;
 float e=2.2*px.x;float edge=clamp(m*4.-solid(q+vec2(e,0.))-solid(q-vec2(e,0.))-solid(q+vec2(0.,e))-solid(q-vec2(0.,e)),0.,1.);
 c=light>.5?mix(c*vec3(.93,.945,.96),vec3(.12,.13,.17),edge*.7):mix(c*.94+vec3(.085,.09,.105),vec3(.86,.9,1.),edge*.5);
 return vec4(c*m,m);}
vec2 rot(vec2 q,float a){vec2 o=vec2(crackX,shape.y*.5);q-=o;return vec2(q.x*cos(a)-q.y*sin(a),q.x*sin(a)+q.y*cos(a))+o;}
void main(){vec2 p=(v*size-at.xy)*px;
 if(broken<.5){gl_FragColor=bar(vec2(p.x/(1.+strain),p.y));return;}
 vec2 l=rot(p,turn),r=rot(p-vec2(gap,0.),-turn);float w=px.x;
 vec4 a=bar(l)*smoothstep(w,-w,l.x-crack(l.y)),b=bar(r)*smoothstep(-w,w,r.x-crack(r.y+3.));
 gl_FragColor=a+b*(1.-a.a);}`;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
  const U = n => gl.getUniformLocation(pr, n);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  const tex = {}, put = (unit, src, how = gl.LINEAR) => {
    const t = tex[unit] ||= gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, how], [gl.TEXTURE_MAG_FILTER, how]]) gl.texParameteri(gl.TEXTURE_2D, k, val);
  };
  const image = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const cache = {}; let kind, S, grid, ready = false;
  let load = 0, broken = false, ring = 0, gap = 0, turn = 0, anim = 0, L = {};

  async function size() {
    const W = stage.clientWidth, want = W < 760 ? 'tall' : 'wide'; if (!W) return;
    if (want !== kind) { kind = want; S = SHAPE[kind]; const i = await (cache[kind] ||= image(`img/stress-${kind}.png`)); put(0, i, gl.NEAREST); grid = [i.width, i.height]; }
    if (!cache.lut) { cache.lut = image('img/fringes.png'); put(2, await cache.lut); }
    const g = grip.offsetWidth, room = (W - g * 1.5) / (1 + STRAIN), k = Math.min(room / S.W, Math.max(170, innerHeight * .43) / S.H), hgt = Math.round(S.H * k);
    const d = Math.min(devicePixelRatio || 1, 2), extra = Math.max(0, (room / k - S.W) / 2);
    stage.style.height = `${hgt + 24}px`; cv.width = Math.round(W * d); cv.height = Math.round((hgt + 24) * d);
    const c = document.createElement('canvas'); c.width = Math.min(4096, Math.round((S.W + 2 * extra) * k * d)); c.height = Math.round(hgt * d);
    const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.scale(c.width / (S.W + 2 * extra), c.height / S.H);
    x.fillStyle = '#fff'; if (extra) { x.fillRect(0, 0, extra + 2, S.H); x.fillRect(S.W + extra - 2, 0, extra + 2, S.H); }
    x.translate(extra, 0); x.fill(new Path2D(S.bar)); x.fillStyle = '#000'; x.fill(new Path2D(S.text)); put(1, c);
    L = { W, k, d, g, extra, hgt, x0: g * .75 + extra * k, end: g * .75 + room }; ready = true; box.classList.add('live'); draw();
  }
  function draw() {
    if (!ready) return;
    const { k, d, g, extra, x0, end } = L, st = STRAIN * load;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform1i(U('stress'), 0); gl.uniform1i(U('mask'), 1); gl.uniform1i(U('lut'), 2);
    gl.uniform2f(U('px'), 1 / (k * d), 1 / (k * d)); gl.uniform2f(U('size'), cv.width, cv.height); gl.uniform2f(U('shape'), S.W, S.H); gl.uniform2f(U('grid'), ...grid); gl.uniform1f(U('pad'), S.pad);
    gl.uniform3f(U('at'), x0 * d, 12 * d, extra);
    gl.uniform1f(U('load'), broken ? ring : load); gl.uniform1f(U('strain'), broken ? 0 : st); gl.uniform1f(U('gap'), gap); gl.uniform1f(U('turn'), turn);
    gl.uniform1f(U('crackX'), S.peak[0]); gl.uniform1f(U('broken'), +broken); gl.uniform1f(U('light'), +(document.documentElement.dataset.theme === 'light'));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    grip.style.transform = `translateX(${Math.min(end + (broken ? gap * k : (end - x0) * st) - g * .25, L.W - g * .5)}px)`;
  }
  const run = (ms, step, done) => {
    cancelAnimationFrame(anim); if (calm.matches) { step(1); draw(); done?.(); return; }
    const t0 = performance.now(); const f = now => { const t = Math.min(1, Math.max(0, (now - t0) / ms)); step(t); draw(); if (t < 1) anim = requestAnimationFrame(f); else done?.(); }; anim = requestAnimationFrame(f);
  };
  const say = () => { range.value = Math.round(load * 100); range.style.setProperty('--v', load); };
  function set(v) { load = Math.min(1, Math.max(0, v)); say(); if (load >= 1) snap(); else draw(); }
  function snap() {
    if (broken) return; broken = true; range.disabled = true; grip.classList.add('off');
    out.textContent = 'It snapped at the corner of the k, where the stress was more than five times the average. Software gives at its corner cases too.';
    btn.textContent = 'Fit a new bar'; btn.disabled = false;
    run(1300, t => { gap = 105 * (1 - Math.exp(-9 * t)); turn = .011 * (1 - Math.exp(-7 * t)); ring = Math.exp(-7 * t) * Math.abs(Math.cos(t * 38)) * .8 * (1 - t); });
  }
  function fresh() {
    broken = false; gap = turn = 0; range.disabled = false; grip.classList.remove('off'); btn.textContent = 'Pull until it snaps';
    out.textContent = 'Pull the grip. Colour shows stress, and it crowds into the corners.';
    run(1500, t => { load = REST * (1 - (1 - t) ** 3); say(); });
  }
  btn.addEventListener('click', () => {
    if (broken) { fresh(); return; }
    const from = load; btn.disabled = true; run(2600 * (1 - from) + 300, t => { load = from + (1 - from) * t * .999; say(); }, () => { if (!broken) set(1); });
  });
  range.addEventListener('input', () => { cancelAnimationFrame(anim); btn.disabled = false; set(range.value / 100); });
  let drag;
  stage.addEventListener('pointerdown', e => { if (broken || !ready || e.button) return; cancelAnimationFrame(anim); btn.disabled = false; drag = { x: e.clientX, load }; stage.setPointerCapture(e.pointerId); stage.classList.add('drag'); });
  stage.addEventListener('pointermove', e => { if (drag && !broken) set(drag.load + (e.clientX - drag.x) / (L.W * .3)); });
  for (const t of ['pointerup', 'pointercancel']) stage.addEventListener(t, () => { drag = null; stage.classList.remove('drag'); });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(size, 80); });
  size().then(() => { if (ready) fresh(); }).catch(() => box.classList.remove('live'));
  return { draw, pull: () => { if (!broken) btn.click(); } };
})();
