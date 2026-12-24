/* Pixel Pros home (Dec 2026): the moving strip's pause button and the scroll-driven app tour. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const app = document.getElementById('app') || document.documentElement;
  const isEn = () => (app.getAttribute('data-lang') || document.documentElement.getAttribute('lang')) === 'en';

  /* ---------- strip: pause and play (it also stops while hovered or focused) */
  const mq = document.getElementById('ticker');
  const pause = document.getElementById('ticker-pause');
  if (mq && pause) {
    const label = () => {
      const on = pause.getAttribute('aria-pressed') === 'true';
      pause.setAttribute('aria-label', isEn() ? (on ? 'Play the strip' : 'Pause the strip') : (on ? 'تشغيل الشريط' : 'إيقاف الشريط'));
    };
    pause.addEventListener('click', () => {
      const on = pause.getAttribute('aria-pressed') !== 'true';
      pause.setAttribute('aria-pressed', String(on));
      mq.classList.toggle('motion-paused', on);
      label();
    });
    new MutationObserver(label).observe(app, { attributes: true, attributeFilter: ['data-lang'] });
    label();
  }

  /* ---------- strip: rides the scroll. Down speeds it up, up runs it backwards, then it settles */
  const strips = mq ? [...mq.querySelectorAll('.mq-track')] : [];
  if (strips.length && !reduce && strips[0].getAnimations) {
    let rate = 1, last = scrollY, on = false;
    const step = () => {
      const v = scrollY - last; last = scrollY;
      const want = v ? Math.max(-9, Math.min(9, (v > 0 ? 1 : -1) + v * 0.18)) : 1;
      rate += (want - rate) * 0.12;
      const rest = !v && Math.abs(rate - 1) < 0.02;
      if (rest) rate = 1;
      strips.forEach((s) => {
        const a = s.getAnimations().find((x) => x.animationName);
        if (!a) return;
        const d = a.effect.getComputedTiming().duration;
        /* running backwards would stop at zero, so keep plenty of loops behind it */
        if (a.currentTime !== null && a.currentTime < d * 50) a.currentTime += d * 1000;
        a.playbackRate = rate;
      });
      if (rest) on = false; else requestAnimationFrame(step);
    };
    addEventListener('scroll', () => { if (!on) { on = true; requestAnimationFrame(step); } }, { passive: true });
  }

  /* ---------- app cards: they only move while the section is on screen; on touch, the row in the middle lights up */
  const apps = document.getElementById('apps');
  if (apps && !reduce && 'IntersectionObserver' in window) {
    const cards = [...apps.querySelectorAll('.card')];
    cards.forEach((c, i) => {
      c.style.setProperty('--n', i);
      const s = document.createElement('span');
      s.className = 'c-sheen'; s.setAttribute('aria-hidden', 'true');
      c.append(s);
    });
    new IntersectionObserver(([e]) => apps.classList.toggle('is-live', e.isIntersecting)).observe(apps);
    if (matchMedia('(hover: none)').matches) {
      const mid = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-mid', e.isIntersecting)), { rootMargin: '-48% 0px -48%' });
      cards.forEach((c) => mid.observe(c));
    }
  }

  /* ---------- tour: the scroll position picks the app; its bar fills as you go */
  const tour = document.getElementById('tour');
  if (!tour) return;
  const track = tour.querySelector('.tour-track');
  const stick = tour.querySelector('.tour-stick');
  const steps = [...tour.querySelectorAll('.tour-step')];
  const shots = [...tour.querySelectorAll('.tour-card')];
  const cap = document.getElementById('tour-cap');
  const n = steps.length;
  let cur = -1;

  const caption = (i) => {
    if (!cap) return;
    const lang = isEn() ? 'en' : 'ar';
    const b = steps[i].querySelector(`b [data-l="${lang}"]`);
    const s = steps[i].querySelector(`small [data-l="${lang}"]`);
    cap.innerHTML = '';
    const bb = document.createElement('b'); bb.textContent = b ? b.textContent : '';
    cap.append(bb, document.createTextNode(s ? s.textContent : ''));
  };

  const set = (i, frac) => {
    if (i !== cur) {
      steps.forEach((s, k) => (k === i ? s.setAttribute('aria-current', 'true') : s.removeAttribute('aria-current')));
      shots.forEach((s, k) => { s.classList.toggle('is-on', k === i); s.classList.toggle('is-past', k < i); s.tabIndex = k === i ? 0 : -1; });
      cur = i;
      caption(i);
    }
    steps.forEach((s, k) => s.style.setProperty('--p', k < i ? 1 : k === i ? frac.toFixed(3) : 0));
  };

  const span = () => Math.max(1, track.offsetHeight - stick.offsetHeight);
  const topOf = () => track.getBoundingClientRect().top + scrollY;

  if (reduce) {
    tour.classList.add('is-static');
    steps.forEach((s, k) => s.addEventListener('click', () => set(k, 1)));
    set(0, 1);
    return;
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const p = Math.min(0.9999, Math.max(0, (scrollY - topOf()) / span()));
    const x = p * n, i = Math.floor(x);
    set(i, x - i);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  new MutationObserver(() => cur >= 0 && caption(cur)).observe(app, { attributes: true, attributeFilter: ['data-lang'] });

  steps.forEach((s, k) => s.addEventListener('click', () => {
    scrollTo({ top: topOf() + ((k + 0.08) / n) * span(), behavior: 'smooth' });
  }));
  update();
})();
