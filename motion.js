/* Pixel Pros motion: GSAP + ScrollTrigger (free, MIT-style "Standard" licence, self-hosted in /vendor).
 * Rules: transform and opacity only, one easing family (power3), entrances replay in both scroll directions
 * (up from below, down from above), and nothing runs under prefers-reduced-motion. If GSAP fails to load, the page simply stays visible. */
(() => {
  const g = window.gsap;
  if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ST = window.ScrollTrigger;
  if (ST) g.registerPlugin(ST);
  g.defaults({ ease: 'power3.out', duration: 0.8 });
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const hover = matchMedia('(hover: hover)').matches;
  const clean = { clearProps: 'transform,opacity' };

  /* scroll reveal, both ways: scrolling down, things rise in from below; scrolling up, they drop in from above.
   * Nothing is ever hidden ahead of time: each entrance is played as the element comes into view,
   * on the individual translate / scale / rotate properties so it never fights hover or press transforms. */
  const EASE = 'cubic-bezier(.16, 1, .3, 1)', BACK = 'cubic-bezier(.34, 1.56, .64, 1)';
  const small = matchMedia('(max-width: 720px)').matches;
  const play = (el, from, o) => el.animate([from, {}], { duration: 850, easing: EASE, fill: 'backwards', ...o });
  const enter = (el, dir, delay) => {
    const { y = 28, card } = el._rv;
    if (!card) { el._rvA = play(el, { opacity: 0, translate: `0 ${y * dir}px`, scale: '.985' }, { delay }); return; }
    /* app cards: each column slides in from its own side, then the icon springs and the lines follow */
    const r = el.getBoundingClientRect(), off = (r.left + r.width / 2) / innerWidth - 0.5;
    const side = Math.abs(off) < 0.08 ? 0 : Math.sign(off), x = side * (small ? 34 : 80);
    el._rvA = play(el, { opacity: 0, translate: `${x}px ${(side ? 30 : 60) * dir}px`, scale: '.92', rotate: `${side * dir * 4}deg` }, { delay, duration: 950 });
    const icon = el.querySelector('.c-icon');
    if (icon) play(icon, { opacity: 0, scale: '.2', rotate: `${-60 * dir}deg` }, { delay: delay + 180, duration: 800, easing: BACK });
    const lines = [...el.querySelectorAll('.c-body > *')];
    (dir < 0 ? lines.reverse() : lines).forEach((l, i) => play(l, { opacity: 0, translate: `0 ${14 * dir}px` }, { delay: delay + 200 + i * 70, duration: 600 }));
  };
  const io = new IntersectionObserver((entries) => {
    const groups = new Map();
    entries.forEach((en) => {
      const el = en.target;
      if (!en.isIntersecting || (el._rvA && el._rvA.playState === 'running') || el.contains(document.activeElement)) return;
      const b = en.boundingClientRect, dir = el._seen && b.top + b.height / 2 < innerHeight / 2 ? -1 : 1;
      el._seen = true;
      const k = el._rv.sel + dir;
      if (!groups.has(k)) groups.set(k, { dir, els: [] });
      groups.get(k).els.push(el);
    });
    groups.forEach(({ dir, els }) => (dir < 0 ? els.reverse() : els).forEach((el, i) => enter(el, dir, Math.min(i, 5) * el._rv.stagger * 1000)));
  }, { rootMargin: '50px 0px' });
  const reveal = (sel, vars = {}, stagger = 0) => $$(sel).forEach((el) => { el._rv = { ...vars, sel, stagger }; io.observe(el); });

  /* scroll progress: a thin line along the top that grows on the way down and shrinks on the way up */
  const bar = document.createElement('div');
  bar.className = 'pp-progress'; bar.setAttribute('aria-hidden', 'true');
  (document.getElementById('app') || document.body).appendChild(bar);
  let queued = false;
  const progress = () => { queued = false; const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`; };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(progress); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); ask();

  /* count-up for the figures: final text is already in the page, so a failure leaves the right number */
  const countUp = (sel) => $$(sel).forEach((el) => {
    const m = el.textContent.trim().match(/^(\d+)(\D*)$/); if (!m || +m[1] === 0) return;
    const end = +m[1], suffix = m[2], o = { v: 0 };
    g.to(o, { v: end, duration: 1.4, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v) + suffix; }, scrollTrigger: ST ? { trigger: el, start: 'top 96%', once: true } : undefined });
    el.textContent = '0' + suffix;
  });

  const isHome = !!document.getElementById('banner');
  const isV3 = !!document.querySelector('.ticker');
  if (isV3) {
    /* home (Dec 2026 layout): bar, headline, buttons and the drifting icons come in once */
    const tl = g.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.top-in', { y: -24, opacity: 0, duration: 0.7, ...clean })
      .from('.hero h1', { y: 36, opacity: 0, duration: 0.9, ...clean }, 0.1)
      .from('.hero-lead', { y: 24, opacity: 0, duration: 0.8, ...clean }, 0.25)
      .from('.hero-acts .btn', { y: 20, opacity: 0, stagger: 0.08, duration: 0.7, ...clean }, 0.4)
      .from('.hf', { scale: 0.4, opacity: 0, stagger: 0.07, duration: 0.9, ease: 'back.out(1.6)', ...clean }, 0.3)
      .from('.ticker', { y: 18, opacity: 0, duration: 0.7, ...clean }, 0.55);

    reveal('#apps .sec-title > *', {}, 0.08);
    reveal('#apps .chips .chip', { y: 18 }, 0.05);
    reveal('#apps .apps-grid .card', { card: true }, 0.1);
    reveal('.about-copy > *', {}, 0.1);
    reveal('#about .steps .step', { y: 36 }, 0.12);
    reveal('#testers .sec-head > *', {}, 0.08);
    reveal('#testers .tbadges li', { y: 18 }, 0.06);
    reveal('#testers .t-one > *', {}, 0.08);
    reveal('#testers .next3 li', {}, 0.1);
    reveal('.dream-in > *', {}, 0.1);
    reveal('.faq details', { y: 20 }, 0.05);
    reveal('.foot-row > *', {}, 0.1);
    reveal('.foot-bottom > *', {}, 0.06);

    /* app icons on the cards lean toward the pointer */
    if (hover) $$('#apps .card').forEach((card) => {
      const icon = card.querySelector('.c-icon'); if (!icon) return;
      g.set(icon, { transformPerspective: 600 });
      const rx = g.quickTo(icon, 'rotationX', { duration: 0.5 }), ry = g.quickTo(icon, 'rotationY', { duration: 0.5 });
      card.addEventListener('pointermove', (e) => { const r = card.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 18); rx(-((e.clientY - r.top) / r.height - 0.5) * 18); });
      card.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });

    /* tester tiles: a tap springs the tile and flashes its neon edge */
    const tiles = document.getElementById('t-apps');
    if (tiles) tiles.addEventListener('pointerdown', (e) => {
      const l = e.target.closest('label'); if (!l) return;
      l.classList.add('is-pulse'); setTimeout(() => l.classList.remove('is-pulse'), 900);
      g.fromTo(l, { scale: 0.95 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.5)', clearProps: 'transform' });
    });
  } else if (isHome) {
    /* hero entrance */
    const tl = g.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.top-in', { y: -24, opacity: 0, duration: 0.7, ...clean })
      .from('.b-kicker', { y: 16, opacity: 0, duration: 0.7, ...clean }, 0)
      .from('.b-title', { y: 36, opacity: 0, duration: 0.9, ...clean }, 0.1)
      .from('.b-line', { y: 24, opacity: 0, duration: 0.8, ...clean }, 0.3)
      .from('.b-acts .btn', { y: 20, opacity: 0, stagger: 0.08, duration: 0.7, ...clean }, 0.45)
      .from('.b-ctrl', { y: 16, opacity: 0, duration: 0.7, ...clean }, 0.6)
      .from('.b-poster', { scale: 0.7, rotate: -10, opacity: 0, duration: 1.1, ease: 'back.out(1.5)', ...clean }, 0.2)
      .from('.appstrip .it', { y: 22, opacity: 0, stagger: 0.05, duration: 0.7, ...clean }, 0.7);

    /* the hero icon leans toward the pointer */
    const stage = document.querySelector('.b-stage'), icon = document.querySelector('.b-poster');
    if (hover && stage && icon) {
      g.set(icon, { transformPerspective: 700 });
      const rx = g.quickTo(icon, 'rotationX', { duration: 0.6, ease: 'power3.out' }), ry = g.quickTo(icon, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 22); rx(-((e.clientY - r.top) / r.height - 0.5) * 22); });
      stage.addEventListener('pointerleave', () => { rx(0); ry(0); });
    }

    reveal('.intro-band', { y: 0 });
    reveal('.nums li', {}, 0.1); countUp('.nums .v');
    reveal('#testers .sec-head > *', {}, 0.08);
    reveal('.tgrid .field', {}, 0.1);
    reveal('.tapps label', { y: 24 }, 0.05);
    reveal('.tfoot > *', {}, 0.08);
    reveal('#apps .sec-head > *', {}, 0.08);
    reveal('.chips .chip', { y: 18 }, 0.05);
    reveal('.apps-grid .card', { y: 36 }, 0.09);
    reveal('#process .sec-head > *', {}, 0.08);
    reveal('.steps .step', { y: 36 }, 0.12);
    reveal('.foot-grid > *', {}, 0.1);
    reveal('.foot-bottom', {});
    window.PPmotion = {
      cards() { const c = $$('.apps-grid .card:not([hidden])'); g.fromTo(c, { opacity: 0, y: 26, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, stagger: 0.07, duration: 0.65, ...clean, overwrite: 'auto' }); },
      swap(img, done) { g.fromTo(img, { opacity: 0, scale: 0.78, rotate: -8 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(1.7)', ...clean, overwrite: true, onStart: done }); },
    };

    /* tester tiles: a tap springs the tile and flashes the neon edge, a checked tile keeps a lower glow */
    const tiles = document.getElementById('t-apps');
    if (tiles) tiles.addEventListener('pointerdown', (e) => {
      const l = e.target.closest('label'); if (!l) return;
      l.classList.add('is-pulse'); setTimeout(() => l.classList.remove('is-pulse'), 900);
      g.fromTo(l, { scale: 0.95 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1, 0.5)', clearProps: 'transform' });
    });
  } else if (document.querySelector('.hero-copy')) {
    /* app pages */
    g.timeline({ defaults: { ease: 'power3.out' } })
      .from('.top-in', { y: -24, opacity: 0, duration: 0.7, ...clean })
      .from('.hero-copy > *', { y: 28, opacity: 0, stagger: 0.09, duration: 0.8, ...clean }, 0.1)
      .from('.poster-cell', { y: 30, opacity: 0, scale: 0.94, duration: 1, ...clean }, 0.25)
      .from('.lock img', { rotate: -14, scale: 0.7, duration: 0.9, ease: 'back.out(1.7)', ...clean }, 0.4);
    reveal('main h2', {}, 0); reveal('.grid2 > div', { y: 32 }, 0.12);
    reveal('.stats li', {}, 0.1); countUp('.stats b');
    reveal('details', { y: 20 }, 0.07); reveal('.oa', { y: 24 }, 0.06);
    reveal('.en .container > *', {}, 0.1); reveal('footer .container', {});
  } else {
    reveal('.wrap > section, .wrap > .card, .wrap > h1', {}, 0.08);
  }
})();

(() => {
  window.__ppMotion = true;
  const root = document.documentElement;
  /* ---------- the app icon travels from its card to the app page and back (Chrome, Edge, Safari 18.2+) */
  const pathOf = (url) => { try { return new URL(url, location.href).pathname.replace(/\/$/, '') || '/'; } catch (_) { return ''; } };
  const iconFor = (path) => {
    if (!path.startsWith('/apps/')) return null;
    const a = document.querySelector(`.c-link[href="${path}"]`);
    if (a) return a.closest('.card')?.querySelector('.c-icon') || null;
    return document.querySelector(`.oa[href="${path}"] img`);
  };
  const heroIcon = () => document.querySelector('.lock img');
  const name = (el, on) => { if (el) el.style.viewTransitionName = on ? 'app-icon' : ''; };

  addEventListener('pageswap', (e) => {
    if (!e.viewTransition || !e.activation || !e.activation.entry) return;
    const to = pathOf(e.activation.entry.url), here = pathOf(location.href);
    const fromCard = iconFor(to);
    if (fromCard) { name(heroIcon(), false); name(fromCard, true); }
    else if (here.startsWith('/apps/')) { const h = heroIcon(); name(h, true); }
  });
  addEventListener('pagereveal', (e) => {
    if (!e.viewTransition || !window.navigation || !navigation.activation || !navigation.activation.from) return;
    const from = pathOf(navigation.activation.from.url), here = pathOf(location.href);
    let el = null;
    if (here.startsWith('/apps/')) { el = heroIcon(); }
    else { el = iconFor(from); }
    if (!el) return;
    name(el, true);
    e.viewTransition.finished.finally(() => name(el, false));
  });
})();
