/* Pixel Pros motion layer (Dec 2026): scroll reveals, count-up figures and the app-icon hand-off between pages.
 * Pairs with motion.css. Does nothing visible when the visitor prefers reduced motion. */
(() => {
  window.__ppMotion = true;
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- what rises in as it scrolls into view (home, app pages, privacy) */
  const GROUPS = [
    '.sec-head > *', '.sec-title > *', '.hero-stats li', '.about-copy', '.join-band', '.foot-row > *', '.nums li', '.tform', '.chips', '.apps-grid .card', '.steps .step', '.foot-grid > *', '.foot-bottom',
    'main > section > .container > h2', '.grid2 > *', '.stats li', 'details', '.others .oa',
    '.wrap > .card'
  ];
  const items = [];
  GROUPS.forEach((sel) => document.querySelectorAll(sel).forEach((el) => { if (!el.hasAttribute('data-reveal')) { el.setAttribute('data-reveal', ''); items.push(el); } }));

  const countUp = (el) => {
    const m = /^(\d+)(\+?)$/.exec(el.textContent.trim());
    if (!m || reduce) return;
    const end = Number(m[1]), suf = m[2]; if (!end) return;
    const t0 = performance.now(), dur = 1100;
    el.setAttribute('aria-label', end + suf);
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * e) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    el.textContent = '0' + suf;
    requestAnimationFrame(step);
  };

  const show = (el, i) => {
    el.style.setProperty('--i', String(i));
    el.classList.add('is-in');
    el.querySelectorAll('.nums .v, .v').forEach(countUp);
    if (el.classList.contains('card')) setTimeout(() => el.classList.add('is-done'), 700 + i * 70);
  };

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in', 'is-done'));
  } else {
    const io = new IntersectionObserver((entries) => {
      const fresh = entries.filter((e) => e.isIntersecting).map((e) => e.target);
      fresh.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      fresh.forEach((el, k) => { io.unobserve(el); show(el, Math.min(k, 6)); });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach((el) => io.observe(el));
    /* a filter or an anchor jump should never leave a card waiting off-screen */
    document.addEventListener('click', (e) => {
      if (e.target.closest('#chips')) document.querySelectorAll('.apps-grid .card').forEach((c) => { io.unobserve(c); c.classList.add('is-in', 'is-done'); });
    }, true);
  }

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
