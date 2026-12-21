(function () {
  var form = document.getElementById('b7-form');
  if (!form) return;
  var ok = document.getElementById('b7-ok');
  var name = form.elements.name, phone = form.elements.phone, consent = form.elements.consent;
  var btn = form.querySelector('.b7__submit');
  function errOf(f) { return document.getElementById('b7-err-' + f.name); }
  function clear(f) { f.removeAttribute('aria-invalid'); var e = errOf(f); e.hidden = true; e.textContent = ''; }
  phone.addEventListener('input', function () {
    var v = phone.value.replace(/[^\d+\s()\-]/g, '');
    if (v !== phone.value) phone.value = v;
    clear(phone);
  });
  name.addEventListener('input', function () { clear(name); });
  consent.addEventListener('change', function () { clear(consent); });
  var bad = null;
  function fail(f, m) { f.setAttribute('aria-invalid', 'true'); var e = errOf(f); e.textContent = m; e.hidden = false; if (!bad) bad = f; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    bad = null;
    [name, phone, consent].forEach(function (f) { f.removeAttribute('aria-invalid'); errOf(f).hidden = true; errOf(f).textContent = ''; });
    ok.hidden = true;
    if (!name.value.trim()) fail(name, 'Вкажіть ім’я.');
    var pv = phone.value.trim(), digits = pv.replace(/\D/g, '').length;
    if (!pv) fail(phone, 'Вкажіть телефон, щоб ми могли зв’язатися.');
    else if (!/^\+?[\d\s()\-]+$/.test(pv)) fail(phone, 'У телефоні можна лише цифри, +, пробіли, дужки й дефіси.');
    else if (digits < 10 || digits > 13) fail(phone, 'У номері має бути від 10 до 13 цифр.');
    if (!consent.checked) fail(consent, 'Потрібна згода на обробку персональних даних.');
    if (bad) { bad.focus(); return; }
    btn.disabled = true;
    // Концепт: нічого не надсилаємо й не зберігаємо.
    setTimeout(function () { btn.disabled = false; ok.hidden = false; form.reset(); }, 400);
  });
})();
