// טווים חשיבה · design C · shared script

// six hats: the live demo (only on pages that have #hatlist)
(() => {
  const list = document.getElementById('hatlist');
  if (!list) return;
  const HATS = [
    { n: 'הלבן', c: '#ffffff', role: 'עובדות ונתונים, בלי פרשנות.', q: 'מה אנחנו יודעים בוודאות, ומה עוד חסר לנו כדי להחליט?' },
    { n: 'האדום', c: '#d8352a', role: 'רגש ותחושת בטן, בלי צורך לנמק.', q: 'מה הבטן אומרת לכם עכשיו, במילה אחת?' },
    { n: 'השחור', c: '#111111', role: 'זהירות: מה עלול להשתבש.', q: 'מה התרחיש הגרוע, ומה הסימן הראשון שהוא מתחיל?' },
    { n: 'הצהוב', c: '#f2c230', role: 'תועלות ואופטימיות מבוססת.', q: 'מה הדבר הכי טוב שיכול לצאת מזה, ולמי?' },
    { n: 'הירוק', c: '#3a9a5b', role: 'רעיונות חדשים וחלופות.', q: 'איזו דרך שלישית עוד לא שקלתם?' },
    { n: 'הכחול', c: '#2d6cdf', role: 'ניהול החשיבה: סדר, מטרה, החלטה.', q: 'מה ההחלטה שצריך לקבל, ומה הצעד הבא ועד מתי?' },
  ];
  list.innerHTML = HATS.map((h, i) => `<button type="button" aria-pressed="${i === 0}"><span class="dot" style="background:${h.c}"></span><b>הכובע ${h.n}</b><span class="r">${h.role}</span></button>`).join('');
  const q = document.getElementById('q'), d = document.getElementById('d'), input = document.getElementById('dilemma');
  [...list.children].forEach((b, i) => b.addEventListener('click', () => {
    [...list.children].forEach((x, k) => x.setAttribute('aria-pressed', k === i));
    q.textContent = HATS[i].q;
  }));
  input.addEventListener('input', () => { const v = input.value.trim(); d.textContent = v ? `״${v}״` : 'ההחלטה שלכם'; });
})();

// contact forms: send through Web3Forms, the same service the current site uses
document.querySelectorAll('form[data-send]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const btn = form.querySelector('[type=submit]');
    const label = btn.textContent;
    btn.textContent = 'שולח...'; btn.disabled = true;
    try {
      const data = new FormData(form);
      const services = [...form.querySelectorAll('input[type=checkbox]:checked')].map((c) => c.value).join(', ');
      if (form.querySelector('input[type=checkbox]')) data.set('services', services || 'לא צוין');
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      form.hidden = true;
      const ok = document.getElementById(form.dataset.send);
      ok.style.display = 'block';
      ok.focus();
    } catch {
      btn.textContent = label; btn.disabled = false;
      alert('אירעה שגיאה. נסו שוב, או התקשרו 054-2599005.');
    }
  });
});

// reveal once
(() => {
  const t = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) { t.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
  t.forEach((el) => io.observe(el));
  addEventListener('load', () => setTimeout(() => t.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add('is-in'); }), 2500));
})();
