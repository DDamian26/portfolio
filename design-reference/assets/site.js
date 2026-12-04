/* Damian Kaczor, Content Partner. Design reference: behaviour.
   Everything here enhances plain HTML. With JavaScript off the page still reads and works. */
(() => {
  'use strict';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  if (document.body.hasAttribute('data-preview')) {
    // Preview only: both languages live in one document and the PL / EN links swap them.
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-set-lang]');
      if (!a) return;
      e.preventDefault();
      $$('.page').forEach(pg => { pg.hidden = pg.dataset.page !== a.dataset.setLang; });
      document.documentElement.lang = a.dataset.setLang;
      scrollTo(0, 0);
      dispatchEvent(new Event('resize'));
    });
  } else {
    // Real site: the language link keeps the visitor on the same section.
    $$('.langs a').forEach(a => a.addEventListener('click', () => {
      if (location.hash) a.href = a.href.split('#')[0] + location.hash;
    }));
  }

  $$('.page').forEach(root => {
    header(root); strip(root); timeline(root); compare(root); packages(root); where(root); form(root); bar(root);
  });

  function onView(el, cb, threshold) {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { io.disconnect(); cb(); }
    }), { threshold: threshold || .5 });
    io.observe(el);
  }

  /* Header: the page's own playhead, and the phone menu closing after a tap. */
  function header(root) {
    const prog = $('.progress', root), menu = $('.menu', root);
    const onScroll = () => {
      if (root.hidden) return;
      const max = document.documentElement.scrollHeight - innerHeight;
      prog.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max) : 0);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (menu) menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
  }

  /* Hero strip: one shoot day becomes eight reels. Rest state is the finished strip. */
  function strip(root) {
    const el = $('[data-strip]', root);
    if (!el || RM) return;
    const grid = $('.strip-grid', el), tiles = $$('.tile', grid), ph = $('.ph', grid), count = $('[data-count]', el);
    const total = count.dataset.count;
    let running = false;
    const play = () => {
      if (running || root.hidden) return;
      running = true;
      const g = grid.getBoundingClientRect(), W = g.width;
      const xs = tiles.map(t => { const r = t.getBoundingClientRect(); return r.left - g.left + r.width / 2; });
      tiles.forEach(t => t.classList.add('off'));
      count.textContent = '0';
      ph.style.opacity = 1;
      const t0 = performance.now(), D = 2600;
      const frame = now => {
        const p = Math.min(1, (now - t0) / D), x = p * W;
        let n = 0;
        ph.style.transform = 'translateX(' + x + 'px)';
        tiles.forEach((t, i) => { const on = x >= xs[i]; t.classList.toggle('off', !on); if (on) n++; });
        count.textContent = n;
        if (p < 1) return requestAnimationFrame(frame);
        ph.style.opacity = 0;
        count.textContent = total;
        running = false;
      };
      requestAnimationFrame(frame);
    };
    onView(el, () => setTimeout(play, 600), .6);
    el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') play(); });
  }

  /* Month timeline: one playhead, nine stages. Hover, drag or use the arrow keys. */
  function timeline(root) {
    const tl = $('[data-tl]', root);
    if (!tl) return;
    const grid = $('.tl-grid', tl), range = $('.tl-range', tl), ph = $('.tl-ph', grid), head = $('.tl-head', grid);
    const insps = $$('.insp', tl), clips = $$('[data-col]', grid), N = insps.length;
    let col = -1, touched = false, timer = 0;
    const geo = () => {
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0, h = head.getBoundingClientRect().width;
      return { gap, h, w: (grid.clientWidth - h - N * gap) / N };
    };
    // The playhead sits in the gap before the stage in hand, so it never crosses a clip's words.
    const place = () => { const q = geo(); ph.style.setProperty('--x', (q.h + q.gap / 2 + col * (q.w + q.gap)) + 'px'); };
    const set = c => {
      c = Math.max(0, Math.min(N - 1, c));
      if (c === col) return;
      col = c;
      range.value = c;
      range.setAttribute('aria-valuetext', $('.insp-when b', insps[c]).textContent);
      insps.forEach((el, i) => { el.hidden = i !== c; });
      clips.forEach(el => { const a = +el.dataset.col, s = +(el.dataset.span || 1); el.classList.toggle('on', c >= a && c < a + s); });
      place();
    };
    const fromX = x => { const q = geo(); return Math.floor((x - grid.getBoundingClientRect().left - q.h - q.gap / 2) / (q.w + q.gap)); };
    const stop = () => { touched = true; clearInterval(timer); };
    grid.classList.add('live');
    set(0);
    range.addEventListener('input', () => { stop(); set(+range.value); });
    grid.addEventListener('pointerdown', e => { stop(); set(fromX(e.clientX)); });
    grid.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) { stop(); set(fromX(e.clientX)); } });
    addEventListener('resize', place);
    if ('ResizeObserver' in window) new ResizeObserver(place).observe(grid);
    if (!RM) onView(tl, () => {
      if (touched) return;
      let c = 0;
      timer = setInterval(() => { c++; if (c >= N) { clearInterval(timer); set(0); } else set(c); }, 850);
    }, .55);
  }

  /* Before and after: press and hold the reel to see the original. The switch does the same for keys. */
  function compare(root) {
    const cmp = $('[data-cmp]', root);
    if (!cmp) return;
    const screen = $('[data-screen]', cmp), tag = $('[data-tag]', cmp), vers = $$('[data-ver]', cmp);
    const samples = $$('[data-sample]', cmp), picks = $$('[data-pick]', cmp), idx = $('[data-idx]', cmp), nums = $$('[data-slate-n]', cmp);
    let sticky = 'edit';
    const show = v => {
      cmp.classList.toggle('is-raw', v === 'raw');
      tag.textContent = cmp.dataset[v];
      vers.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ver === v)));
    };
    vers.forEach(b => b.addEventListener('click', () => { sticky = b.dataset.ver; show(sticky); }));
    // A finger waits 140 ms before the flip, so scrolling past the phone never flashes the original.
    let hold = 0;
    screen.addEventListener('pointerdown', e => {
      if (e.button) return;
      try { screen.setPointerCapture(e.pointerId); } catch (_) {}
      const flip = () => show(sticky === 'raw' ? 'edit' : 'raw');
      if (e.pointerType === 'mouse') flip(); else hold = setTimeout(flip, 140);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => screen.addEventListener(t, () => { clearTimeout(hold); show(sticky); }));
    screen.addEventListener('contextmenu', e => e.preventDefault());
    picks.forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.pick, n = String(i + 1).padStart(2, '0');
      samples.forEach((s, k) => { s.hidden = k !== i; });
      picks.forEach(p => p.setAttribute('aria-pressed', String(p === b)));
      idx.textContent = n;
      nums.forEach(el => { el.textContent = n; });
      sticky = 'edit';
      show('edit');
    }));
  }

  /* Packages: one month board, three levels. The package buttons also preselect the form. */
  function packages(root) {
    const pk = $('[data-pk]', root);
    if (!pk) return;
    const items = $$('[data-pk-item]', pk), sel = $('[data-package-select]', root);
    items.forEach(it => $$('.tile:not(.off)', it).forEach((t, i) => t.style.setProperty('--i', i)));
    pk.addEventListener('change', e => {
      const r = e.target;
      if (r.type !== 'radio') return;
      if (r.name.endsWith('niche')) $$('.topics', pk).forEach(ol => { ol.hidden = ol.dataset.niche !== r.value; });
      else items.forEach(it => {
        const on = it.dataset.pkItem === r.value;
        it.toggleAttribute('data-off', !on);
        it.classList.toggle('dev', on && !RM);
      });
    });
    $$('[data-package]', pk).forEach(a => a.addEventListener('click', () => { if (sel) sel.value = a.dataset.package; }));
  }

  /* Where we film: the row in hand lights its zone on the diagram. */
  function where(root) {
    const w = $('[data-where]', root);
    if (!w) return;
    const map = $('.map', w), zones = $$('.zone', w);
    const set = z => { map.dataset.active = z; zones.forEach(el => el.classList.toggle('on', el.dataset.zone === z)); };
    zones.forEach(el => ['pointerenter', 'focus', 'click'].forEach(t => el.addEventListener(t, () => set(el.dataset.zone))));
  }

  /* Audit form: checks in the page language. In this reference it sends nothing. */
  function form(root) {
    const f = $('[data-form]', root);
    if (!f) return;
    const state = $('.form-state', f);
    f.addEventListener('submit', e => {
      e.preventDefault();
      let first = null, msg = '';
      $$('input,select', f).forEach(el => {
        let bad = '';
        if (el.type === 'checkbox') { if (el.required && !el.checked) bad = state.dataset.msgConsent; }
        else if (el.required && !el.value.trim()) bad = state.dataset.msgRequired;
        else if (el.type === 'email' && el.value && !/^\S+@\S+\.\S+$/.test(el.value)) bad = state.dataset.msgEmail;
        el.setAttribute('aria-invalid', bad ? 'true' : 'false');
        if (bad && !first) { first = el; msg = bad; }
      });
      state.classList.toggle('err', !!first);
      state.textContent = first ? msg : state.dataset.msgDemo;
      if (first) first.focus();
    });
  }

  /* Phone bar: shows once the hero button is gone, hides while the form is on screen. */
  function bar(root) {
    const b = $('[data-bar]', root), cta = $('.hero .actions', root), audit = $('.audit', root);
    if (!b || !cta || !audit || !('IntersectionObserver' in window)) return;
    const seen = new Map();
    const io = new IntersectionObserver(es => {
      es.forEach(e => seen.set(e.target, e.isIntersecting));
      b.classList.toggle('show', seen.get(cta) === false && !seen.get(audit));
    });
    io.observe(cta);
    io.observe(audit);
  }
})();
