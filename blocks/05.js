/* БЛОК 5: зуб піднімається при вході у вʼюпорт + м'який паралакс */
(function () {
  var s = document.getElementById('steps');
  if (!s || !('IntersectionObserver' in window)) { if (s) s.classList.add('is-seen'); return; }
  var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { s.classList.add('is-seen'); io.disconnect(); } }, { threshold: 0.2 });
  io.observe(s);
})();
