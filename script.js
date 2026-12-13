(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EMAIL = 'vknair2003@gmail.com';

  root.classList.add('js');

  /* ---------- Toast ---------- */
  const toastEl = $('[data-toast]');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2200);
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      toast('Email copied to clipboard');
    } catch {
      toast(text);
    }
  }

  /* ---------- Theme ---------- */
  function toggleTheme() {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem('theme', next);
  }
  $$('[data-theme-toggle]').forEach(b => b.addEventListener('click', toggleTheme));

  /* ---------- Nav: border on scroll + current section ---------- */
  const nav = $('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 8);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const navLinks = $$('.nav__links a');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        navLinks.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* ---------- Copy buttons ---------- */
  $$('[data-copy]').forEach(b => b.addEventListener('click', () => copy(b.dataset.copy)));

  /* ---------- Project filters ---------- */
  const chips = $$('.chip[data-filter]');
  const items = $$('.case[data-cat], .card[data-cat]');
  const empty = $('.empty');
  chips.forEach(chip => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach(c => {
      const on = c === chip;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    let shown = 0;
    items.forEach(it => {
      const show = f === 'all' || it.dataset.cat.split(' ').includes(f);
      it.classList.toggle('is-hidden', !show);
      if (show) { shown++; it.classList.add('is-in'); }
    });
    empty.hidden = shown > 0;
  }));

  /* ---------- Card spotlight ---------- */
  $$('.card').forEach(card => card.addEventListener('pointermove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }));

  /* ---------- Reveal on scroll ---------- */
  const revealTargets = $$('.section__head, .filters, .case, .card, .job, .steps li, .skill, .resume, .stats, .form, .contact__copy');
  if ('IntersectionObserver' in window && !reduceMotion) {
    revealTargets.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealTargets.forEach(el => io.observe(el));

    // Safety net: anything already above the bottom of the viewport is shown,
    // even if the observer has not fired (anchor jumps, background tabs).
    let ticking = false;
    const sweep = () => {
      ticking = false;
      const limit = innerHeight * 0.98;
      revealTargets.forEach(el => {
        if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < limit) {
          el.classList.add('is-in');
          io.unobserve(el);
        }
      });
    };
    const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(sweep); } };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    addEventListener('hashchange', queue);
    addEventListener('load', queue);
    setTimeout(sweep, 1200);
  }

  /* ---------- Terminal replay ---------- */
  const term = $('[data-term] code');
  if (term && !reduceMotion) {
    const caret = '<span class="caret" aria-hidden="true"></span>';
    const lines = term.innerHTML.replace(caret, '').replace(/\n$/, '').split('\n');
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    term.innerHTML = caret;

    const play = async () => {
      let html = '';
      for (const line of lines) {
        if (line.startsWith('$ ')) {
          for (let i = 1; i <= line.length; i++) {
            term.innerHTML = html + line.slice(0, i) + caret;
            await sleep(i < 3 ? 120 : 24 + Math.random() * 30);
          }
          html += line + '\n';
          await sleep(380);
        } else {
          html += line + '\n';
          term.innerHTML = html + caret;
          await sleep(line.trim() ? 300 : 160);
        }
      }
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); setTimeout(play, 350); }
    });
    io.observe(term);
  }

  /* ---------- Mail form (no backend: opens the visitor's mail app) ---------- */
  const form = $('[data-mail-form]');
  const note = $('[data-form-note]');
  const noteDefault = note.textContent;
  form.addEventListener('submit', e => {
    e.preventDefault();
    let firstBad = null;
    $$('input, textarea', form).forEach(f => {
      const ok = f.checkValidity() && f.value.trim() !== '';
      f.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstBad) firstBad = f;
    });
    if (firstBad) {
      note.textContent = firstBad.type === 'email' && firstBad.value
        ? 'That email address doesn’t look right.'
        : 'Please fill in your name, email and a message.';
      note.classList.add('is-error');
      firstBad.focus();
      return;
    }
    note.textContent = noteDefault;
    note.classList.remove('is-error');
    const d = new FormData(form);
    const subject = `Hello from ${d.get('name')}`;
    const body = `${d.get('message')}\n\n${d.get('name')}\n${d.get('email')}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
  form.addEventListener('input', e => e.target.removeAttribute('aria-invalid'));

  /* ---------- Command palette ---------- */
  const palette = $('[data-palette]');
  const input = $('[data-palette-input]');
  const list = $('[data-palette-list]');
  const go = id => () => { $(id).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); };
  const open = url => () => window.open(url, '_blank', 'noopener');
  const dl = href => () => { const a = document.createElement('a'); a.href = href; a.download = ''; a.click(); };

  const commands = [
    { label: 'Selected work', group: 'Go to', run: go('#work') },
    { label: 'Experience', group: 'Go to', run: go('#experience') },
    { label: 'Education', group: 'Go to', run: go('#education') },
    { label: 'Skills', group: 'Go to', run: go('#skills') },
    { label: 'Contact', group: 'Go to', run: go('#contact') },
    { label: 'Résumé: Software Engineer', group: 'Download', run: dl('resume/Vishnu_K_Nair_Resume_SDE.pdf') },
    { label: 'Résumé: SDET', group: 'Download', run: dl('resume/Vishnu_K_Nair_Resume_SDET.pdf') },
    { label: 'Résumé: Automation Engineer', group: 'Download', run: dl('resume/Vishnu_K_Nair_Resume_Automation_Engineer.pdf') },
    { label: 'Copy email address', group: 'Action', run: () => copy(EMAIL) },
    { label: 'Switch light / dark theme', group: 'Action', run: toggleTheme },
    { label: 'GitHub profile', group: 'Open', run: open('https://github.com/Vkn5712') },
    { label: 'LinkedIn', group: 'Open', run: open('https://www.linkedin.com/in/vishnuknair2003/') },
    { label: 'LeetCode', group: 'Open', run: open('https://leetcode.com/u/CODE_VR') },
    { label: 'Ledger Reliability Lab', group: 'Project', run: open('https://github.com/Vkn5712/ledger-reliability-lab') },
    { label: 'Bengaluru Rental RAG Agent', group: 'Project', run: open('https://github.com/Vkn5712/bengaluru-rental-rag-agent') },
    { label: 'Playwright AI Test Triage', group: 'Project', run: open('https://github.com/Vkn5712/playwright-ai-test-triage') },
    { label: 'E-commerce Test Automation Framework', group: 'Project', run: open('https://github.com/Vkn5712/ecommerce-test-automation-framework') },
    { label: 'Card Rewards API', group: 'Project', run: open('https://github.com/Vkn5712/card-rewards-api') },
  ];

  let filtered = commands;
  let active = 0;
  let lastFocus = null;

  function render() {
    const q = input.value.trim().toLowerCase();
    filtered = commands.filter(c => (c.label + ' ' + c.group).toLowerCase().includes(q));
    active = Math.min(active, Math.max(filtered.length - 1, 0));
    list.innerHTML = '';
    if (!filtered.length) {
      const li = document.createElement('li');
      li.className = 'none';
      li.textContent = 'No matches';
      list.append(li);
      return;
    }
    filtered.forEach((c, i) => {
      const li = document.createElement('li');
      li.id = `cmd-${i}`;
      li.setAttribute('role', 'option');
      li.setAttribute('aria-selected', String(i === active));
      li.textContent = c.label;
      const g = document.createElement('span');
      g.className = 'group';
      g.textContent = c.group;
      li.append(g);
      li.addEventListener('mousemove', () => { if (active !== i) { active = i; mark(); } });
      li.addEventListener('click', () => runActive());
      list.append(li);
    });
    input.setAttribute('aria-activedescendant', `cmd-${active}`);
  }
  function mark() {
    $$('li[role="option"]', list).forEach((li, i) => li.setAttribute('aria-selected', String(i === active)));
    input.setAttribute('aria-activedescendant', `cmd-${active}`);
    $(`#cmd-${active}`)?.scrollIntoView({ block: 'nearest' });
  }
  function runActive() {
    const c = filtered[active];
    if (!c) return;
    closePalette();
    c.run();
  }
  function openPalette() {
    lastFocus = document.activeElement;
    palette.hidden = false;
    input.value = '';
    active = 0;
    render();
    input.focus();
    document.body.style.overflow = 'hidden';
  }
  function closePalette() {
    palette.hidden = true;
    document.body.style.overflow = '';
    lastFocus?.focus?.();
  }

  $$('[data-open-palette]').forEach(b => b.addEventListener('click', openPalette));
  $$('[data-close-palette]').forEach(b => b.addEventListener('click', closePalette));
  input.addEventListener('input', () => { active = 0; render(); });
  input.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % Math.max(filtered.length, 1); mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + filtered.length) % Math.max(filtered.length, 1); mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); runActive(); }
    else if (e.key === 'Tab') { e.preventDefault(); } // keep focus inside the dialog
  });
  addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      palette.hidden ? openPalette() : closePalette();
    } else if (e.key === 'Escape' && !palette.hidden) {
      closePalette();
    } else if (e.key === '/' && palette.hidden && !/input|textarea/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      openPalette();
    }
  });

  // Show the right shortcut label on Mac.
  if (/Mac|iPhone|iPad/.test(navigator.platform)) $$('.kbd-btn kbd').forEach(k => (k.textContent = '⌘K'));
})();
