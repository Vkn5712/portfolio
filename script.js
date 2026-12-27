'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const hover = matchMedia('(hover: hover)');
const EMAIL = 'vknair2003@gmail.com';
const fmt = n => n.toLocaleString('en-IN');
const wait = ms => new Promise(r => setTimeout(r, ms));
const press = (group, on) => group.forEach(b => b.setAttribute('aria-pressed', String(b === on)));
const goTo = id => document.getElementById(id).scrollIntoView();

/* ---------- Toast and copy ---------- */
let toastTimer;
function toast(msg) {
  const t = $('[data-toast]'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 2200);
}
async function copyEmail() {
  try { await navigator.clipboard.writeText(EMAIL); toast('Email copied'); } catch { toast(EMAIL); }
}
$('[data-copy]').addEventListener('click', copyEmail);

/* ---------- Theme ---------- */
function syncTheme() {
  const light = root.dataset.theme === 'light';
  $('[data-theme-toggle]').setAttribute('aria-label', `Switch to ${light ? 'dark' : 'light'} theme`);
  $('meta[name=theme-color]').content = light ? '#f5f7f6' : '#08090b';
  Field.theme();
}
function toggleTheme() {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('theme', root.dataset.theme); } catch { /* storage blocked */ }
}
$('[data-theme-toggle]').addEventListener('click', toggleTheme);
new MutationObserver(syncTheme).observe(root, { attributeFilter: ['data-theme'] });
syncTheme();

/* ---------- The drill: one simulated service, shown in the terminal, the tile and the case ---------- */
const Drill = (() => {
  const SPEED = 20, PER_BAR = 2, GIVE_UP = 300;   // drill seconds per real second, per bar, and before it fixes itself
  // Alert, recovery and failure numbers: CI run 49003420766 of ledger-reliability-lab.
  const KINDS = {
    db: { state: 'bad', fails: .77, recover: 5, fix: 'Start the database', ci: 1302,
      broke: 'Database killed. The API is answering 503. Waiting for monitoring to notice.',
      alerts: [[40, 'Paged at 40 s: PostgresDown. Runbook: start the database.'], [80, 'Second page at 80 s: error budget burning fast.']],
      done: 'Back 5 s after the fix, with no API restart.' },
    lock: { state: 'bad', fails: .557, recover: 1, fix: 'End the blocking session', ci: 1169,
      broke: 'A migration is holding the accounts table. Every request queues behind it.',
      alerts: [[85, 'Paged at 85 s: error budget burning fast. Runbook: end the blocking session.'], [105, 'Latency page, and a ticket naming the long transaction.']],
      done: 'Back 1 s after the fix.' },
    index: { state: 'warn', fails: 0, recover: 3, fix: 'Rebuild the index', ci: 0,
      broke: 'Index dropped on 3 million rows. Slower, but still inside the 500 ms target.',
      alerts: [[146, 'Ticket at 146 s, and no page, as designed. Runbook: rebuild the index.']],
      done: 'Index rebuilt in 3 s while transfers kept running.' }
  };
  const subs = [];
  const tell = (type, msg) => subs.forEach(f => f(type, msg, api));
  let k = null, phase = 'idle', clock = 0, failed = 0, next = 0, fixedAt = 0, auto = false, seq = 0, acc = 0, last = performance.now();
  const bars = [];
  const bar = () => {
    const wave = .5 + .5 * Math.sin(seq * .11) * Math.sin(seq++ * .037 + 1.3);
    let v = .1 + wave * .12 + Math.random() * .08, f = 0;
    if (phase === 'broken') {
      if (k.fails) { f = Math.min(40, Math.round(40 * k.fails + (Math.random() - .5) * 12)); v = .6 + .38 * f / 40 * (.75 + Math.random() * .25); }
      else v = .36 + wave * .1 + Math.random() * .12;
    }
    failed += f; return { v, s: phase === 'broken' ? k.state : 'ok' };
  };
  for (let i = 0; i < 220; i++) bars.push(bar());

  function start(id) {
    if (phase !== 'idle') return false;
    k = KINDS[id]; phase = 'broken'; clock = 0; failed = 0; next = 0; auto = false;
    root.dataset.state = k.state; if (k.state === 'bad') Field.state('bad');
    tell('broke', k.broke); return true;
  }
  function fix(self) {
    if (phase !== 'broken' || (!next && self !== true)) return false;
    auto = self === true; phase = 'fixing'; fixedAt = clock; tell('fixing', `${k.fix}…`); return true;
  }
  function finish() {
    phase = 'idle'; delete root.dataset.state; Field.state('ok');
    let m = k.done + ' ';
    if (auto) m = 'You left it running, so I applied the runbook fix. ' + m;
    m += k.ci ? `You lost ${fmt(failed)} requests. My scripted CI run lost ${fmt(k.ci)}.${failed < k.ci ? ' You were faster.' : ''}` : 'No request failed, here or in CI.';
    tell('done', m);
  }
  function tick(dt) {
    if (phase !== 'idle') {
      clock += dt;
      if (phase === 'broken') {
        const a = k.alerts[next];
        if (a && clock >= a[0]) { next++; tell('alert', a[1]); }
        if (clock > GIVE_UP) fix(true);
      } else if (clock >= fixedAt + k.recover) finish();
    }
    acc += dt; while (acc >= PER_BAR) { acc -= PER_BAR; bars.push(bar()); bars.shift(); }
  }

  const cvs = $$('[data-stream]').map(cv => ({ cv, ctx: cv.getContext('2d'), seen: false }));
  const io = new IntersectionObserver(es => es.forEach(e => { cvs.find(c => c.cv === e.target).seen = e.isIntersecting; }));
  cvs.forEach(c => io.observe(c.cv));
  function draw({ cv, ctx }) {
    const d = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight, p = 8;
    if (!w) return;
    if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h);
    const st = getComputedStyle(root), c = { ok: st.getPropertyValue('--ok'), bad: st.getPropertyValue('--bad'), warn: st.getPropertyValue('--warn') };
    const off = acc / PER_BAR * p;
    for (let i = bars.length - 1, x = w - off; i >= 0 && x > -p; i--, x -= p) {
      const bh = bars[i].v * h * .9; ctx.fillStyle = c[bars[i].s];
      ctx.beginPath(); ctx.roundRect(x, h - bh, p - 3, bh + 4, 2.5); ctx.fill();
    }
  }
  const loop = now => {
    const dt = Math.min(.1, (now - last) / 1000); last = now;
    if (!calm.matches) { const v = cvs.filter(c => c.seen); if (v.length || phase !== 'idle') tick(dt * SPEED * (phase === 'idle' ? .5 : 1)); v.forEach(draw); }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  setInterval(() => { if (calm.matches) { if (phase !== 'idle') tick(SPEED / 2); cvs.filter(c => c.seen).forEach(draw); } }, 500);

  const api = { start, fix, on: f => subs.push(f), get phase() { return phase; }, get ready() { return phase === 'broken' && next > 0; }, get fixName() { return k?.fix; }, get clock() { return clock; }, get failed() { return failed; } };
  return api;
})();
{
  // Controls inside the ledger case.
  const ex = $('[data-ex=drill]'), breaks = $$('[data-break]', ex), fixBtn = $('[data-fix]', ex), out = $('[data-drill-status]', ex);
  breaks.forEach(b => b.addEventListener('click', () => Drill.start(b.dataset.break)));
  fixBtn.addEventListener('click', () => Drill.fix());
  Drill.on((type, msg, d) => {
    const had = ex.contains(document.activeElement);
    out.textContent = msg;
    const idle = d.phase === 'idle';
    breaks.forEach(b => { b.hidden = !idle; }); fixBtn.hidden = idle;
    fixBtn.disabled = !d.ready; fixBtn.textContent = d.ready ? d.fixName : d.phase === 'fixing' ? 'Recovering' : 'Waiting for the alert';
    if (had && !idle && d.ready) fixBtn.focus(); else if (had && idle) breaks[0].focus();
  });
}

/* ---------- Headline: "break it." falls apart when the service is down ---------- */
{
  const s = $('[data-shatter]'), text = s.textContent;
  const fall = [[-.05, .1, -9], [.02, .24, 14], [.0, .06, -5], [.03, .3, 22], [-.02, .14, -16], [0, 0, 0], [.02, .34, 28], [.04, .16, -20], [.2, .42, 60]];
  s.innerHTML = `<span class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">${text}</span><span aria-hidden="true">${[...text].map((c, i) => {
    const [x, y, r] = fall[i % fall.length];
    return c === ' ' ? ' ' : `<i style="--x:${x}em;--y:${y}em;--r:${r}deg">${c}</i>`;
  }).join('')}</span>`;
  s.addEventListener('pointerenter', () => s.classList.add('poke'));
  s.addEventListener('pointerleave', () => s.classList.remove('poke'));
  // Clicking empty space in the hero breaks a patch of the field.
  $('.hero').addEventListener('click', e => { if (!e.target.closest('a,button,input,.term')) Field.click(e.clientX, e.clientY); });
}

/* ---------- Project cases: a tile grows into its case ---------- */
const NAMES = Object.fromEntries($$('.tile').map(t => [t.id, $('h3', t).textContent]));
function openCase(id, from) {
  const d = document.getElementById(`case-${id}`); if (!d || d.open) return;
  const prev = $('dialog[open]'), tile = from || (prev ? null : document.getElementById(id));
  const show = () => { prev?.close(); d.showModal(); d.scrollTop = 0; root.style.overflow = 'hidden'; };
  const vis = tile && (r => r.bottom > 0 && r.top < innerHeight)(tile.getBoundingClientRect());
  if (vis && document.startViewTransition && !calm.matches) {
    tile.style.viewTransitionName = 'case';
    const v = document.startViewTransition(() => { tile.style.viewTransitionName = ''; show(); d.style.viewTransitionName = 'case'; });
    v.finished.finally(() => { d.style.viewTransitionName = ''; });
  } else show();
  d.dispatchEvent(new CustomEvent('case'));
}
function closeCase(d) {
  const id = d.id.slice(5), tile = document.getElementById(id);
  const hide = () => { d.close(); root.style.overflow = ''; };
  const vis = !tile.hidden && (r => r.bottom > 0 && r.top < innerHeight)(tile.getBoundingClientRect());
  if (vis && document.startViewTransition && !calm.matches) {
    d.style.viewTransitionName = 'case';
    const v = document.startViewTransition(() => { d.style.viewTransitionName = ''; hide(); tile.style.viewTransitionName = 'case'; });
    v.finished.finally(() => { tile.style.viewTransitionName = ''; });
  } else hide();
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-case]');
  if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); openCase(a.dataset.case); return; }
  const n = e.target.closest('[data-next]'); if (n) openCase(n.dataset.next);
});
$$('.case').forEach(d => {
  $('[data-close]', d).addEventListener('click', () => closeCase(d));
  d.addEventListener('cancel', e => { e.preventDefault(); closeCase(d); });
  d.addEventListener('click', e => { if (e.target === d) closeCase(d); });
});
if (NAMES[location.hash.slice(1)]) openCase(location.hash.slice(1));

/* ---------- Tiles: tilt, spotlight, live previews, filter ---------- */
{
  const tiles = $$('.tile'), box = $('[data-bento]'), btns = $$('[data-filter]');
  tiles.forEach(t => {
    if (hover.matches) {
      t.addEventListener('pointerenter', () => t.classList.add('live'));
      t.addEventListener('focusin', () => t.classList.add('live'));
      t.addEventListener('focusout', () => t.classList.remove('live'));
      t.addEventListener('pointermove', e => {
        const r = t.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        t.style.setProperty('--mx', `${x * 100}%`); t.style.setProperty('--my', `${y * 100}%`);
        if (!calm.matches) { t.style.setProperty('--ry', `${(x - .5) * 5}deg`); t.style.setProperty('--rx', `${(.5 - y) * 5}deg`); }
      });
      t.addEventListener('pointerleave', () => { t.classList.remove('live'); t.style.removeProperty('--rx'); t.style.removeProperty('--ry'); });
    }
  });
  if (!hover.matches) {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), { threshold: .6 });
    tiles.forEach(t => io.observe(t));
  }
  const apply = f => {
    let n = 0;
    tiles.forEach(t => { t.hidden = f !== 'all' && !t.dataset.cat.split(' ').includes(f); if (!t.hidden) n++; });
    box.classList.toggle('few', f !== 'all');
    const last = tiles.filter(t => !t.hidden)[n - 1];   // an odd one out fills its row
    tiles.forEach(t => t.classList.toggle('alone', f !== 'all' && n % 2 === 1 && t === last));
  };
  btns.forEach(b => b.addEventListener('click', () => {
    press(btns, b);
    if (document.startViewTransition && !calm.matches) {
      tiles.forEach(t => { t.style.viewTransitionName = `t-${t.id}`; });
      document.startViewTransition(() => apply(b.dataset.filter)).finished.finally(() => tiles.forEach(t => { t.style.viewTransitionName = ''; }));
    } else apply(b.dataset.filter);
  }));

  // Spectrum trace on the instrument tile.
  const tr = $('[data-spec]'), tile = tr.closest('.tile');
  const trace = () => { let d = ''; for (let x = 0; x <= 300; x += 3) d += `${x ? 'L' : 'M'}${x} ${(98 - 78 * Math.exp(-(((x - 150) / 13) ** 2)) - Math.random() * 13).toFixed(1)}`; tr.setAttribute('d', d); };
  trace(); setInterval(() => { if (tile.classList.contains('live') && !calm.matches) trace(); }, 90);
}

/* ---------- Terminal ---------- */
{
  const term = $('[data-term]'), out = $('[data-out]'), form = $('[data-term-form]'), input = $('#cmd'), chips = $('[data-chips]'), title = $('[data-term-title]');
  const history = []; let at = 0, busy = Promise.resolve();
  const print = (text, cls = '') => { const p = document.createElement('p'); p.className = cls; p.textContent = text; out.append(p); while (out.children.length > 120) out.firstChild.remove(); out.scrollTop = out.scrollHeight; return p; };
  const link = (p, text, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.addEventListener('click', fn); p.append(b); out.scrollTop = out.scrollHeight; };
  const FILES = { sde: 'SDE', sdet: 'SDET', automation: 'Automation_Engineer', auto: 'Automation_Engineer' };
  const NORMAL = [['break db', 'break db'], ['projects', 'projects'], ['whoami', 'whoami'], ['help', 'help']];
  const setChips = list => { chips.replaceChildren(...list.map(([label, cmd, hot, off]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.dataset.cmd = cmd; b.className = hot ? 'hot' : ''; b.disabled = !!off; return b; })); };

  const C = {
    help() {
      [['break db | lock | index', 'take down the service and see how it copes'], ['fix', 'apply the runbook fix'], ['projects', 'list my projects'], ['open <project>', 'open one, for example open ledger'], ['whoami', 'the short version of me'], ['skills', 'what I build with'], ['resume <sde|sdet|automation>', 'download a résumé'], ['hire', 'how to reach me'], ['theme', 'switch light and dark'], ['clear', 'clear the screen']]
        .forEach(([a, b]) => { print(a, 'ok'); print('  ' + b, 'dim'); });
      out.scrollTop = out.scrollHeight - out.clientHeight;
    },
    whoami() {
      print('Vishnu K Nair, solution engineer at TestMu AI, Noida');
      print('B.Tech Computer Science 2026. GATE CSE qualified twice.', 'dim');
      print('Looking for SDE, SDET and automation roles.', 'ok');
    },
    projects() { Object.entries(NAMES).forEach(([id, n]) => link(print(id.padEnd(12, ' ')), n, () => openCase(id))); },
    open(q) {
      const id = Object.keys(NAMES).find(i => q && (i === q || NAMES[i].toLowerCase().includes(q)));
      if (id) { print(`opening ${NAMES[id]}`, 'dim'); openCase(id); } else print(q ? `No project called “${q}”. Try: projects` : 'Open what? Try: open ledger', 'warn');
    },
    skills() { print('Java, C++, Python, TypeScript, SQL'); print('Spring Boot, Spring Security, Jakarta EE, JMS, FastAPI, React, PostgreSQL, Redis, AWS, Docker, Kubernetes', 'dim'); print('Selenium, Playwright, Appium, REST Assured, pytest, JMeter', 'dim'); link(print(''), 'see where I used each one', () => goTo('skills')); },
    resume(q) {
      const f = FILES[q]; if (!f) { goTo('resume'); print('Three versions: resume sde, resume sdet, resume automation', 'dim'); return; }
      const a = document.createElement('a'); a.href = `resume/Vishnu_K_Nair_Resume_${f}.pdf`; a.download = ''; a.click(); print('Downloading.', 'ok');
    },
    hire() { print(EMAIL, 'ok'); print('linkedin.com/in/vishnuknair2003', 'dim'); link(print(''), 'copy my email', copyEmail); },
    theme() { toggleTheme(); print(`${root.dataset.theme} theme`, 'dim'); },
    clear() { out.replaceChildren(); },
    break(q = 'db') {
      const id = { db: 'db', database: 'db', lock: 'lock', table: 'lock', index: 'index' }[q];
      if (!id) return print('Break what? db, lock or index', 'warn');
      if (!Drill.start(id)) print('It is already broken. Fix that first.', 'warn');
    },
    fix() {
      if (Drill.phase === 'idle') return print('Nothing is broken. Try: break db', 'dim');
      if (!Drill.fix()) print('No alert yet. You can’t fix what monitoring hasn’t caught.', 'warn');
    },
    sudo() { print('You already have my attention. Try: hire', 'ok'); },
    ls() { C.projects(); }
  };
  C.contact = C.email = C.hire; C.gameday = C.break; C.about = C.whoami; C.cv = C.resume; C.résumé = C.resume;

  function run(raw) {
    const line = raw.trim(); if (!line) return;
    history.push(line); at = history.length; print(line, 'cmd');
    const [name, ...rest] = line.toLowerCase().split(/\s+/), arg = rest.join(' ') || undefined;
    Object.hasOwn(C, name) ? C[name](arg) : print(`${name}: not a command. Try: help`, 'warn');
  }
  form.addEventListener('submit', e => { e.preventDefault(); stop = true; run(input.value); input.value = ''; });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && at > 0) { e.preventDefault(); input.value = history[--at]; }
    else if (e.key === 'ArrowDown') { e.preventDefault(); at = Math.min(history.length, at + 1); input.value = history[at] || ''; }
    else if (e.key === 'Tab' && input.value && !e.shiftKey) {
      const hit = Object.keys(C).find(c => c.startsWith(input.value.toLowerCase()) && c !== input.value); if (hit) { e.preventDefault(); input.value = hit + ' '; }
    }
  });
  let stop = false;
  chips.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { stop = true; run(b.dataset.cmd); } });

  let clockTimer;
  Drill.on((type, msg, d) => {
    print(msg, { broke: 'bad', alert: 'warn', fixing: 'dim', done: 'ok' }[type]);
    clearInterval(clockTimer);
    if (d.phase === 'idle') {
      title.textContent = 'vishnu@portfolio';
      setChips([['break db', 'break db'], ['break lock', 'break lock'], ['break index', 'break index'], ['open ledger', 'open ledger']]);
    } else {
      const show = () => { title.textContent = `down for ${Math.floor(d.clock)} s, ${fmt(d.failed)} requests failed`; };
      show(); clockTimer = setInterval(show, 100);
      setChips(d.ready ? [[d.fixName.toLowerCase(), 'fix', true]] : [[d.phase === 'fixing' ? 'recovering' : 'waiting for the alert', 'fix', false, true]]);
    }
  });

  // Tilt towards the cursor.
  if (hover.matches && !calm.matches) addEventListener('pointermove', e => {
    if (scrollY > innerHeight) return;
    term.style.setProperty('--ry', `${(e.clientX / innerWidth - .5) * 7}deg`); term.style.setProperty('--rx', `${(.5 - e.clientY / innerHeight) * 5}deg`);
  }, { passive: true });

  // A short opening, typed once.
  (async () => {
    const p = print('', 'cmd');
    for (const c of 'whoami') { if (calm.matches || stop) break; p.textContent += c; await wait(70); }
    p.textContent = 'whoami'; if (!stop) await wait(calm.matches ? 0 : 260);
    const lines = ['Vishnu K Nair, solution engineer at TestMu AI', 'I keep a payments service running in here.', 'It’s healthy. Go on, break it.'];
    const after = p.nextSibling;
    if (after) return;
    print(lines[0]); if (!stop) await wait(calm.matches ? 0 : 240); if (stop) return;
    print(lines[1], 'dim'); await wait(calm.matches ? 0 : 240); if (stop) return;
    print(lines[2], 'ok');
    $('button', chips)?.classList.add('hot');
  })();
}

/* ---------- Case demos ---------- */
{
  const ex = $('[data-ex=lock]'), cells = $('[data-cells]', ex), out = $('[data-out]', ex), opts = $$('[data-lock]', ex);
  let on = true, run = 0;
  cells.innerHTML = '<span></span>'.repeat(10);
  const show = async () => {
    const id = ++run, c = [...cells.children];
    c.forEach(x => { x.className = ''; x.textContent = 'Waiting'; });
    out.textContent = on ? 'Each purchase waits its turn for the card’s row.' : 'All ten read “₹3,000 available” at the same moment.';
    for (let i = 0; i < 10; i++) {
      await wait(calm.matches ? 0 : on ? 130 : 25); if (id !== run) return;
      const ok = !on || i < 3;
      c[i].className = !ok ? 'no' : i < 3 ? 'yes' : 'bad'; c[i].textContent = ok ? 'Approved' : 'Declined';
    }
    out.textContent = on ? 'Three approved, seven declined. The limit holds.' : 'All ten approved. The card has spent ₹10,000 against a ₹3,000 limit.';
  };
  opts.forEach(b => b.addEventListener('click', () => { on = b.dataset.lock === 'on'; press(opts, b); show(); }));
  $('[data-run]', ex).addEventListener('click', show); $('#case-card').addEventListener('case', show); show();
}
{
  const html = rows => rows.map(n => `<div class="bar"><span>${n}</span><i style="--v:0"></i><b></b></div>`).join('');
  const paint = (box, vals, unit, max) => $$('.bar', box).forEach((el, i) => { $('i', el).style.setProperty('--v', vals[i] / max); $('b', el).textContent = vals[i] + unit; });
  const M = { arm: [12.9, 575.2, '44.6 times faster. On this machine the mutex pays heavily for contention.'], x86: [33.3, 95.9, '2.9 times faster on a 4-core GitHub runner.'], laptop: [10, 146.7, '14.7 times faster, at 100 million items a second.'] };
  const ring = $('[data-ex=ring]'), rb = $('[data-bars]', ring), mo = $$('[data-machine]', ring);
  rb.innerHTML = html(['My lock-free ring', 'std::deque with a mutex']);
  const setM = b => { const m = M[b.dataset.machine]; press(mo, b); paint(rb, m, ' ns', 575.2); $('[data-out]', ring).textContent = m[2]; };
  mo.forEach(b => b.addEventListener('click', () => setM(b))); setM(mo[0]);

  const R = { held: [[17, 31, 27, 83], 'Mixing searches didn’t help on new phrasing. Reading the constraints out of the question did.'], dev: [[26, 37, 43, 100], 'A perfect score on the questions I wrote the parser with, which is why the unseen set matters.'] };
  const rag = $('[data-ex=rag]'), gb = $('[data-bars]', rag), ro = $$('[data-set]', rag);
  gb.innerHTML = html(['Keyword search', 'Vector search', 'Keyword and vector', 'Both, plus filters from the question']);
  const setR = b => { const r = R[b.dataset.set]; press(ro, b); paint(gb, r[0], '%', 100); $('[data-out]', rag).textContent = r[1]; };
  ro.forEach(b => b.addEventListener('click', () => setR(b))); setR(ro[0]);
}
{
  const S = [['UI', 24, 0], ['API', 16, 0], ['BDD scenarios', 7, 0], ['Transfers and schema', 22, 0], ['Concurrency', 3, 2], ['Reconciliation', 6, 2]];
  const ex = $('[data-ex=mutant]'), box = $('[data-suites]', ex), opts = $$('[data-mut]', ex);
  box.innerHTML = S.map(([n, c]) => `<div><p>${n}, ${c}</p><div>${'<i></i>'.repeat(c)}</div></div>`).join('');
  const set = b => { const bad = b.dataset.mut === 'on'; press(opts, b); [...box.children].forEach((d, k) => $$('i', d).forEach((el, i) => el.classList.toggle('bad', bad && i < S[k][2]))); $('[data-out]', ex).textContent = bad ? 'Four tests fail. They found the lost updates and the missing money.' : 'All 78 pass.'; };
  opts.forEach(b => b.addEventListener('click', () => set(b))); set(opts[0]);
}
{
  const ex = $('[data-ex=fault]'), cells = $('[data-cells]', ex), opts = $$('[data-fault]', ex);
  cells.innerHTML = '<span></span>'.repeat(33);
  const set = b => { const bad = b.dataset.fault === 'on'; press(opts, b); [...cells.children].forEach((c, i) => { c.className = bad && i % 4 === 3 ? 'bad' : 'yes'; }); $('[data-out]', ex).textContent = bad ? '25 of 33 within limits. The gate fails the run and attaches the instrument’s command log.' : 'All 33 within limits. The gate signs off the run.'; };
  opts.forEach(b => b.addEventListener('click', () => set(b))); set(opts[0]);
}
{
  const T = [['Finishing checkout confirms the order', 'medium', 'Uncaught <code>TypeError: Da.cesetRart is not a function</code>'], ['Last name typed at checkout is kept', 'low', 'Expected “Menon”, received an empty field'], ['Each product shows its own image', 'low', 'Expected 6 different images, received 1'], ['Sorting by price orders the products', 'low', 'The order received doesn’t match the sorted order']];
  const ex = $('[data-ex=triage]'), pick = $('[data-pick]', ex), out = $('[data-out]', ex);
  pick.innerHTML = T.map(t => `<button type="button">${t[0]}</button>`).join('');
  const b = [...pick.children], set = i => { press(b, b[i]); out.innerHTML = `<b>Product bug, ${T[i][1]} confidence</b>${T[i][2]}`; };
  b.forEach((x, i) => x.addEventListener('click', () => set(i))); set(0);
}

{
  // Splitbrain: the simulator from its own repo, loaded and started only while its case is open.
  const d = $('#case-splitbrain'), box = $('[data-sim]'), still = box.innerHTML;
  let el = null;
  const theme = () => el?.setAttribute('theme', root.dataset.theme === 'light' ? 'light' : 'dark');
  const sync = async () => {
    if (!d.open) { if (el) { el = null; box.innerHTML = still; } return; }
    if (el) return;
    try { await import('./splitbrain.js'); } catch { return; }   // the picture and link stay
    if (!d.open || el) return;
    el = document.createElement('split-brain'); theme(); box.replaceChildren(el);
  };
  new MutationObserver(sync).observe(d, { attributeFilter: ['open'] }); sync();
  new MutationObserver(theme).observe(root, { attributeFilter: ['data-theme'] });
}
{
  // Card API: what each caller may do, from the table in the repo's README.
  const RULES = [['See a card, its history and points', 'Own cards', 'All cards', ''], ['Create a purchase', '', '', 'Yes'], ['Reverse a purchase', '', 'Yes', 'Yes'], ['Issue a card', '', 'Yes', ''], ['Block a card', 'Own cards', 'Yes', ''], ['Unblock a card', '', 'Yes', ''], ['Redeem points', 'Own cards', '', '']];
  const WHY = ['Owners can block a card but not unblock it. Someone who stole the card may have the password too.', 'Staff manage cards, but can’t make purchases or spend anyone’s points.', 'The gateway signs in as an app, not a person, and can’t look at cards.'];
  const ex = $('[data-ex=access]'), opts = $$('[data-who]', ex);
  const set = b => {
    const w = +b.dataset.who; press(opts, b);
    $('[data-rows]', ex).innerHTML = RULES.map(r => `<li class="${r[w + 1] ? '' : 'no'}">${r[0]}<b>${r[w + 1] || 'Refused'}</b></li>`).join('');
    $('[data-out]', ex).textContent = WHY[w];
  };
  opts.forEach(b => b.addEventListener('click', () => set(b))); set(opts[0]);
}
{
  // Integration hub: kill one service while changes are moving.
  const ex = $('[data-ex=hub]'), cells = $('[data-cells]', ex), out = $('[data-out]', ex), btns = $$('[data-kill]', ex);
  const K = {
    broker: ['The broker is down. Changes wait in the PLM and hub outboxes, already saved.', 'The broker is back. The outboxes send again, and copies are recognised by their id.'],
    hub: ['The hub is down. Changes wait in the broker’s queue.', 'The hub is back and reads the queue. Copies are recognised by their id.'],
    erp: ['The ERP died in the middle of a commit. The change is promised but not finished.', 'The ERP is back. Recovery finishes the open transaction, once.']
  };
  const N = 24, STOP = 9;
  let run = 0;
  cells.innerHTML = '<span></span>'.repeat(N);
  const c = [...cells.children];
  out.textContent = 'Every square is an engineering change on its way to the ERP.';
  btns.forEach(b => b.addEventListener('click', async () => {
    const id = ++run, kind = b.dataset.kill, node = $(`[data-n=${kind}]`, ex);
    const step = async i => { if (c[i + 3]) c[i + 3].className = 'move'; await wait(calm.matches ? 0 : 90); if (id === run) c[i].className = 'yes'; };
    $$('[data-n]', ex).forEach(n => n.classList.remove('down'));
    c.forEach((x, i) => { x.className = i < 3 ? 'move' : ''; });
    out.textContent = '24 changes released.';
    for (let i = 0; i < STOP; i++) { await step(i); if (id !== run) return; }
    node.classList.add('down'); out.textContent = K[kind][0];
    await wait(2400); if (id !== run) return;
    node.classList.remove('down'); out.textContent = K[kind][1];
    if (kind !== 'erp') c.slice(STOP - 2, STOP).forEach(x => x.classList.add('copy'));
    await wait(1600); if (id !== run) return;
    for (let i = STOP; i < N; i++) { await step(i); if (id !== run) return; }
    c.forEach(x => x.classList.remove('copy'));
    out.textContent = '24 of 24 applied, each exactly once.';
  }));
}

/* ---------- Bug hunt: bisect sixteen commits ---------- */
{
  const box = $('[data-commits]'), out = $('[data-hunt-out]'), autoBtn = $('[data-hunt-auto]');
  let bad, lo, hi, tests, done, game = 0;
  box.innerHTML = Array.from({ length: 16 }, (_, i) => `<button type="button" aria-label="Commit ${i + 1}, not tested">${i + 1}</button>`).join('');
  const b = [...box.children];
  function reset() {
    game++; bad = 1 + Math.floor(Math.random() * 15); lo = -1; hi = 15; tests = 0; done = false; autoBtn.disabled = false;
    b.forEach((x, i) => { x.className = ''; x.setAttribute('aria-label', `Commit ${i + 1}, not tested`); });
    out.textContent = 'Pick any commit to start.';
  }
  function test(i) {
    if (done || b[i].className.match(/pass|fail/)) return;
    tests++; const f = i >= bad;
    b[i].className = f ? 'fail' : 'pass'; b[i].setAttribute('aria-label', `Commit ${i + 1}, ${f ? 'fails' : 'passes'}`);
    if (f) hi = Math.min(hi, i); else lo = Math.max(lo, i);
    b.forEach((x, n) => { if (!x.className.match(/pass|fail/)) x.className = n < lo || n > hi ? 'out' : ''; });
    if (hi - lo === 1) {
      done = true; b[hi].className = 'fail found'; autoBtn.disabled = true;
      out.textContent = `Found it: commit ${hi + 1}, in ${tests} ${tests === 1 ? 'test' : 'tests'}. ${tests <= 4 ? 'That’s as good as bisecting, which takes four.' : 'Halving the range each time takes four.'}`;
    } else out.textContent = `Commit ${i + 1} ${f ? 'fails, so the bug is there or earlier' : 'passes, so the bug came later'}. ${hi - lo} suspects left.`;
  }
  b.forEach((x, i) => x.addEventListener('click', () => test(i)));
  $('[data-hunt-new]').addEventListener('click', reset);
  autoBtn.addEventListener('click', async () => {
    reset(); autoBtn.disabled = true; const g = game;
    while (!done && g === game) { test(Math.floor((lo + hi) / 2)); await wait(calm.matches ? 0 : 850); }
  });
  reset();
}

/* ---------- Skill map ---------- */
{
  const map = $('[data-map]'), svg = $('[data-wires]'), btns = $$('[data-skills] button'), nodes = $$('[data-node]'), out = $('[data-map-out]');
  let cur;
  const wires = () => {
    if (!cur) return;
    const m = map.getBoundingClientRect(), a = cur.getBoundingClientRect(), x1 = a.right - m.left, y1 = a.top + a.height / 2 - m.top;
    svg.innerHTML = nodes.filter(n => n.classList.contains('on')).map(n => {
      const r = n.parentElement.getBoundingClientRect(), x2 = r.left - m.left + 4, y2 = r.top + r.height / 2 - m.top, c = (x2 - x1) * .5;
      return `<path pathLength="1" d="M${x1} ${y1}C${x1 + c} ${y1} ${x2 - c} ${y2} ${x2} ${y2}"/>`;
    }).join('');
  };
  const set = b => {
    if (b === cur) return; cur = b; press(btns, b);
    const ids = b.dataset.p.split(' '); nodes.forEach(n => n.classList.toggle('on', ids.includes(n.dataset.node)));
    out.textContent = `${b.textContent}: used in ${ids.length} ${ids.length === 1 ? 'place' : 'places'}`; wires();
  };
  btns.forEach(b => { b.addEventListener('click', () => set(b)); b.addEventListener('focus', () => set(b)); if (hover.matches) b.addEventListener('pointerenter', () => set(b)); });
  new ResizeObserver(wires).observe(map); set(btns[0]); new IntersectionObserver(wires).observe(map);
}

/* ---------- Current section in the nav ---------- */
{
  const links = $$('.nav nav a');
  const io = new IntersectionObserver(es => es.forEach(e => {
    const l = links.find(a => a.hash === `#${e.target.id}`);
    e.isIntersecting ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current');
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(a => io.observe($(a.hash)));
}

/* ---------- Command menu ---------- */
{
  const pal = $('[data-palette]'), input = $('[data-palette-input]'), list = $('[data-palette-list]');
  const web = u => () => { const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; a.click(); };
  const cv = f => () => { const a = document.createElement('a'); a.href = `resume/Vishnu_K_Nair_Resume_${f}.pdf`; a.download = ''; a.click(); };
  const drill = id => () => { goTo('top'); Drill.start(id); };
  const ALL = [
    ...[['Work', 'work'], ['Experience', 'experience'], ['Bug hunt', 'how'], ['Skills', 'skills'], ['Résumés', 'resume'], ['Contact', 'contact']].map(([n, i]) => [n, 'Go to', () => goTo(i)]),
    ['Résumé, software engineer', 'Download', cv('SDE')], ['Résumé, SDET', 'Download', cv('SDET')], ['Résumé, automation engineer', 'Download', cv('Automation_Engineer')],
    ...Object.entries(NAMES).map(([i, n]) => [n, 'Project', () => openCase(i)]),
    ['Kill the database', 'Break', drill('db')], ['Lock a table', 'Break', drill('lock')], ['Drop an index', 'Break', drill('index')],
    ['Copy email address', 'Action', copyEmail], ['Switch theme', 'Action', toggleTheme],
    ['GitHub', 'Open', web('https://github.com/Vkn5712')], ['LinkedIn', 'Open', web('https://www.linkedin.com/in/vishnuknair2003/')], ['LeetCode', 'Open', web('https://leetcode.com/u/CODE_VR')]
  ];
  let shown = ALL, at = 0;
  const mark = () => { [...list.children].forEach((li, i) => li.setAttribute('aria-selected', String(i === at))); list.children[at]?.scrollIntoView({ block: 'nearest' }); input.setAttribute('aria-activedescendant', shown.length ? `c-${at}` : ''); };
  const render = () => {
    const q = input.value.trim().toLowerCase(); shown = ALL.filter(c => `${c[0]} ${c[1]}`.toLowerCase().includes(q)); at = 0;
    list.innerHTML = shown.length ? shown.map((c, i) => `<li role="option" id="c-${i}">${c[0]}<span>${c[1]}</span></li>`).join('') : '<li role="option" aria-disabled="true">Nothing matches. Try a project name.</li>'; mark();
  };
  const open = () => { if (pal.open) return; const c = $('.case[open]'); if (c) { c.close(); root.style.overflow = ''; } pal.showModal(); input.value = ''; render(); };
  const go = i => { const c = shown[i]; pal.close(); c?.[2](); };
  $('[data-palette-open]').addEventListener('click', open);
  input.addEventListener('input', render);
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % (shown.length || 1); mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); go(at); }
  });
  list.addEventListener('click', e => { const li = e.target.closest('li'); if (li) go([...list.children].indexOf(li)); });
  pal.addEventListener('click', e => { if (e.target === pal) pal.close(); });
  addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.open ? pal.close() : open(); } });
  if (/Mac|iPhone|iPad/.test(navigator.platform)) $('.search kbd').textContent = '⌘K';
}
