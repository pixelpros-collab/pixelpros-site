/* Pixel Pros x Magic UI (Dec 2026): pointer spotlight for cards and the number ticker. Pairs with magic.css. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- magic card: only on devices with a real pointer */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('#apps .card, #about .step, .grid2 > .card, .oa').forEach((el) => {
      el.classList.add('mu-card');
      let raf = 0;
      el.addEventListener('pointermove', (e) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${e.clientX - r.left}px`);
          el.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
      });
      el.addEventListener('pointerenter', () => el.classList.add('is-near'));
      el.addEventListener('pointerleave', () => el.classList.remove('is-near'));
    });
  }

  /* ---------- app pages: a beam round the poster, and plain numbers in the stats row count up */
  const poster = document.querySelector('.poster-cell');
  if (poster) {
    poster.classList.add('mu-beam-wrap');
    const beam = document.createElement('span');
    beam.className = 'mu-beam';
    beam.setAttribute('aria-hidden', 'true');
    poster.prepend(beam);
  }
  document.querySelectorAll('.stats b').forEach((b) => {
    const m = b.textContent.trim().match(/^(\+?)(\d{1,4})$/);
    if (!m || Number(m[2]) === 0) return;
    b.innerHTML = `${m[1]}<span data-count="${m[2]}">${m[2]}</span>`;
  });

  /* ---------- number ticker: counts up once, when it scrolls into view (spring-like ease) */
  const nums = document.querySelectorAll('[data-count]');
  if (!nums.length) return;
  const run = (el) => {
    const to = Number(el.dataset.count);
    if (reduce) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { io.unobserve(en.target); run(en.target); }
  }), { threshold: 0.6 });
  nums.forEach((el) => { if (!reduce) el.textContent = '0'; io.observe(el); });
})();
