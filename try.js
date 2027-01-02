/* /try landing page: plays the scroll scene like an ad until the visitor takes over, and sends the sign-up form. Pairs with scene.js. */
(() => {
  const scene = document.getElementById('scene'), btn = scene.querySelector('.ad-play');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- self-play: 30 seconds from the first scene to the button */
  const LENGTH = 30000;
  const span = () => scene.offsetHeight - innerHeight;
  let on = false, last = 0, pos = 0, taken = false;
  const label = () => { btn.textContent = on ? 'إيقاف' : pos >= 0.995 ? 'إعادة' : 'تشغيل'; };
  const stop = () => { if (on) { on = false; label(); } };
  const step = (now) => {
    if (!on) return;
    pos = Math.min(1, pos + Math.min(64, now - last) / LENGTH); last = now;
    scrollTo({ top: scene.offsetTop + pos * span(), behavior: 'instant' });
    if (pos >= 1) stop(); else requestAnimationFrame(step);
  };
  const play = () => {
    pos = Math.max(0, (scrollY - scene.offsetTop) / span());
    if (pos >= 0.995) { pos = 0; }
    on = true; last = performance.now(); label(); requestAnimationFrame(step);
  };
  if (!calm) {
    btn.hidden = false; label();
    btn.addEventListener('click', () => (on ? stop() : play()));
    /* any touch, wheel or key hands the scroll to the visitor */
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((t) => addEventListener(t, (e) => { if (!(e.target instanceof Element && e.target.closest('.ad-play'))) { taken = true; stop(); } }, { passive: true, capture: true }));
    addEventListener('scroll', () => { if (!on) { pos = (scrollY - scene.offsetTop) / span(); label(); } }, { passive: true });
    document.addEventListener('visibilitychange', () => { last = performance.now(); });
    setTimeout(() => { if (!taken && scrollY < 10 && !location.hash) play(); }, 900);
  }

  /* ---------- sign-up: the same Google Sheet as the form on the home page */
  const SHEET_URL = 'https://script.google.com/macros/s/AKfycbz_RQQPg0ZFGdfoGvFgU6uFwg0jgutxBfb_Zn3irh5jfQdKgn2xYhl49BNtP4UAGLrznA/exec';
  /* names as the sheet stores them */
  const SHEET_NAMES = {"qowa": "قوة / Qowa", "yawmi": "يومي / Yawmi", "mudabbir": "مدبّر / Mudabbir", "duty": "متابعة الدوام / Duty Tracker", "calc": "حاسبة الزيت والغاز / Oil & Gas Calculator", "masarifi": "مصاريفي / Masarifi", "certs": "شهاداتي / My Certs", "qayd": "قيد / Qayd"};
  const $ = (id) => document.getElementById(id), form = $('join-form'), mail = $('j-mail'), msg = $('j-msg'), all = $('j-all');
  const one = [...form.querySelectorAll('[name="apps"]')];
  const say = (t, k) => { msg.textContent = t; msg.className = 'msg ' + (k || ''); };
  form.addEventListener('change', (e) => { if (e.target === all) { one.forEach((c) => { c.checked = false; }); all.checked = true; } else if (one.includes(e.target)) all.checked = !one.some((c) => c.checked); });
  /* step one saves the email with every app; step two writes again only when the visitor narrows the choice */
  let saved = null;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const m = saved ? saved.m : mail.value.trim().toLowerCase(), picked = (all.checked ? one : one.filter((c) => c.checked)).map((c) => c.value), key = picked.join();
    if (!saved && !/^[a-z0-9._%+-]+@(gmail|googlemail)\.com$/.test(m)) { mail.setAttribute('aria-invalid', 'true'); mail.focus(); return say('اكتب بريد Gmail صحيح، مثل name@gmail.com.', 'err'); }
    mail.removeAttribute('aria-invalid'); say('');
    const send = e.submitter || form.querySelector('[type="submit"]'); send.disabled = true;
    try {
      if ((!saved || key !== saved.key) && !$('j-hp').value) {   // hidden field: people leave it empty, bots fill it
        await fetch(SHEET_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ name: saved ? 'تعديل اختيار التطبيقات' : '', email: m, apps: picked.map((c) => SHEET_NAMES[c]), lang: 'ar' }) });
      }
      if (saved) say('حفظنا اختيارك. نشوفك في التجربة.', 'ok');
      else { $('j-one').hidden = true; $('j-two').hidden = false; $('j-got').focus({ preventScroll: true }); }
      saved = { m, key };
    } catch (_) { say('ما قدرنا نوصل للسيرفر. تأكد من الإنترنت وجرّب مرة ثانية.', 'err'); }
    finally { send.disabled = false; }
  });
})();
