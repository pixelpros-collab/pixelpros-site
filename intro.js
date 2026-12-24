/* Pixel Pros intro (Dec 2026): the 3-second loading screen (once per visit) and the header logo wave. Pairs with intro.css. */
(() => {
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let firstLogo = false;
  try { firstLogo = !sessionStorage.getItem('pp-logo'); sessionStorage.setItem('pp-logo', '1'); } catch (e) {}

  /* ---------- header logo: a pixel wave on hover */
  const wave = (logo) => {
    if (reduce || logo.dataset.waving) return;
    logo.dataset.waving = '1';
    const rects = [...logo.querySelectorAll('svg rect')];
    rects.forEach((r, i) => {
      const y = Number(r.getAttribute('y')), x = Number(r.getAttribute('x'));
      r.animate([{ transform: 'none' }, { transform: 'translateY(-3px) scale(1.15)' }, { transform: 'none' }],
        { duration: 520, delay: (x + y) * 9, easing: 'cubic-bezier(.3,1.4,.4,1)' })
        .finished.then(() => { if (i === rects.length - 1) delete logo.dataset.waving; });
    });
  };
  document.querySelectorAll('.logo').forEach((l) => l.addEventListener('pointerenter', () => wave(l)));

  const done = () => {
    html.classList.remove('pp-intro');
    if (firstLogo) html.classList.add('pp-logo-pop');
  };
  if (!html.classList.contains('pp-intro')) { done(); return; }
  try { sessionStorage.setItem('pp-intro', '1'); } catch (e) {}

  /* ---------- the loading screen */
  const app = document.getElementById('app');
  const en = (app && app.dataset.lang === 'en') || html.lang === 'en';
  const R = [[2,3,6.2],[8.8,3,6.2],[15.6,3,6.2],[2,9.8,6.2],[22.4,9.8,6.2],[2,16.6,6.2],[22.4,16.6,6.2],[2,23.4,6.2],[8.8,23.4,6.2],[15.6,23.4,6.2],[2,30.2,6.2],[2,37,6.2],[30,0,4.5],[33,6.5,3]];
  const rects = R.map(([x, y, s], i) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s > 5 ? 1.6 : 1}"${i > 11 ? ` opacity="${i === 12 ? .9 : .65}"` : ''}/>`).join('');
  const word = 'pixel pros'.split('').map((c) => c === ' ' ? '<span class="sp"></span>' : `<span>${c}</span>`).join('');
  const el = document.createElement('div');
  el.className = 'ppi';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="ppi-aura"></div><div class="ppi-grid"></div>
    <div class="ppi-stage"><span class="ppi-ring"></span><span class="ppi-ring"></span>
      <svg class="ppi-logo" viewBox="0 0 36 44"><defs><linearGradient id="ppi-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#14b8a6"/><stop offset=".45" stop-color="#3b82f6"/><stop offset=".75" stop-color="#7c3aed"/><stop offset="1" stop-color="#f97316"/></linearGradient>
        <linearGradient id="ppi-s" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <clipPath id="ppi-c">${rects}</clipPath></defs>
        <g class="ppi-px" fill="url(#ppi-g)">${rects}</g>
        <rect class="ppi-shine" x="-14" y="-4" width="12" height="52" fill="url(#ppi-s)" clip-path="url(#ppi-c)" transform="skewX(-14)"/></svg>
      <div class="ppi-word">${word}</div>
      <div class="ppi-tag">${en ? 'Arabic apps for your everyday' : 'تطبيقات عربية لتفاصيل يومك'}</div></div>
    <div class="ppi-foot"><div class="ppi-bar"><i></i></div><div class="ppi-pct">0%</div><div class="ppi-skip">${en ? 'tap to skip' : 'اضغط للتخطي'}</div></div>`;
  document.body.appendChild(el);

  const T = 3000, EXIT = 2420;
  const ease = 'cubic-bezier(.16,1,.3,1)';
  const anims = [];
  const A = (node, kf, o) => { const a = node.animate(kf, { fill: 'both', ...o }); anims.push(a); return a; };

  A(el.querySelector('.ppi-aura'), [{ transform: 'rotate(0) scale(.6)', opacity: 0 }, { transform: 'rotate(140deg) scale(1)', opacity: .55 }], { duration: T, easing: 'ease-out' });
  el.querySelectorAll('.ppi-px rect').forEach((r, i) => {
    const ang = Math.random() * Math.PI * 2, dist = 70 + Math.random() * 60;
    A(r, [{ transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist}px) rotate(${Math.random() * 540 - 270}deg) scale(.2)`, opacity: 0 },
      { opacity: 1, offset: .35 }, { transform: 'none', opacity: 1 }],
      { duration: 820, delay: 120 + i * 42, easing: 'cubic-bezier(.2,1.25,.3,1)' });
  });
  const logo = el.querySelector('.ppi-logo');
  A(logo, [{ transform: 'scale(.9)' }, { transform: 'scale(1)', offset: .45 }, { transform: 'scale(1.06)', filter: 'drop-shadow(0 0 22px rgba(124,92,255,.95))', offset: .55 }, { transform: 'scale(1)', filter: 'drop-shadow(0 0 10px rgba(124,92,255,.5))' }], { duration: 2200, easing: 'ease-out' });
  el.querySelectorAll('.ppi-ring').forEach((r, i) => A(r, [{ transform: 'scale(.3)', opacity: 0 }, { opacity: .9, offset: .1 }, { transform: 'scale(2.8)', opacity: 0 }], { duration: 1200, delay: 1050 + i * 220, easing: 'cubic-bezier(.2,.8,.3,1)' }));
  A(el.querySelector('.ppi-shine'), [{ transform: 'skewX(-14) translateX(0)' }, { transform: 'skewX(-14) translateX(60px)' }], { duration: 750, delay: 1500, easing: 'ease-in-out' });
  el.querySelectorAll('.ppi-word span').forEach((s, i) => A(s, [{ transform: 'translateY(.7em) rotateX(70deg)', opacity: 0, filter: 'blur(8px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: 640, delay: 1150 + i * 45, easing: ease }));
  A(el.querySelector('.ppi-tag'), [{ transform: 'translateY(10px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, delay: 1650, easing: ease });
  A(el.querySelector('.ppi-foot'), [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 150 });
  A(el.querySelector('.ppi-bar i'), [{ transform: 'scaleX(0)' }, { transform: 'scaleX(.7)', offset: .55 }, { transform: 'scaleX(1)' }], { duration: EXIT - 100, easing: 'cubic-bezier(.4,0,.2,1)' });

  const pct = el.querySelector('.ppi-pct');
  const t0 = performance.now();
  let raf = requestAnimationFrame(function tick(t) {
    const p = Math.min(1, (t - t0) / (EXIT - 100));
    pct.textContent = Math.round(100 * (1 - Math.pow(1 - p, 2))) + '%';
    if (p < 1) raf = requestAnimationFrame(tick);
  });

  let leaving = false;
  const leave = () => {
    if (leaving) return;
    leaving = true;
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    pct.textContent = '100%';
    el.querySelector('.ppi-stage').animate([{ transform: 'none', opacity: 1, filter: 'blur(0)' }, { transform: 'scale(1.25)', opacity: 0, filter: 'blur(10px)' }], { duration: 420, easing: 'cubic-bezier(.7,0,.84,0)', fill: 'both' });
    html.classList.remove('pp-intro');
    el.animate([{ clipPath: 'circle(150% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)' }], { duration: 500, delay: 60, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'both' })
      .finished.then(() => { anims.forEach((a) => a.cancel()); el.remove(); done(); });
  };
  const timer = setTimeout(leave, EXIT);
  el.addEventListener('click', leave);
  addEventListener('keydown', function k(e) { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') { removeEventListener('keydown', k); leave(); } });
})();
