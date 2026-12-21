/* main.js — меню, телефонний дропдаун, прелоадер, reveal, cookie. Без залежностей. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Телефонний дропдаун --- */
  var phoneBtn = $('#phone-btn'), phoneList = $('#phone-list');
  function setPhone(open) {
    phoneBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    phoneList.classList.toggle('is-open', open);
  }
  var phoneWrap = phoneBtn.parentNode;
  phoneWrap.addEventListener('focusout', function (e) { if (phoneList.classList.contains('is-open') && !phoneWrap.contains(e.relatedTarget) && e.relatedTarget) setPhone(false); });
  phoneBtn.addEventListener('click', function (e) { e.stopPropagation(); setPhone(!phoneList.classList.contains('is-open')); });
  document.addEventListener('click', function (e) { if (!phoneList.contains(e.target)) setPhone(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var wasPhone = phoneList.classList.contains('is-open'); setPhone(false); setMenu(false); if (wasPhone) phoneBtn.focus(); }
  });

  /* --- Мобільне меню з пасткою фокусу --- */
  var burger = $('#burger'), menu = $('#menu'), header = $('#site-header');
  function setMenu(open) {
    if (!burger) return;
    var was = menu.classList.contains('is-open');
    if (was === open) return;
    menu.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var f = $('a', menu); if (f) f.focus(); } else burger.focus();
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('is-open')); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab' || !menu.classList.contains('is-open')) return;
    var f = $$('a, button', menu).concat([burger]).filter(function (x) { return x.offsetParent !== null || x === burger; });
    var first = burger, last = f[f.length - 2];
    f = [burger].concat($$('a', menu));
    first = f[0]; last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.matchMedia('(min-width: 1200px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* --- Підсвітка активного якоря --- */
  var links = $$('.hd-nav a');
  var map = {};
  links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
  function spy() {
    var cur = null;
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s && s.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id;
    });
    links.forEach(function (a) { a.classList.toggle('is-active', map[cur] === a); });
  }
  window.addEventListener('scroll', spy, { passive: true });

  /* --- Reveal при скролі (старт після прелоадера) --- */
  var revealStarted = false;
  function startReveal() {
    if (revealStarted) return; revealStarted = true;
    doc.classList.add('is-ready');
    var items = $$('[data-reveal]');
    if (!('IntersectionObserver' in window)) { items.forEach(function (i) { i.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.25 });
    items.forEach(function (i) { io.observe(i); });
    /* блоки, додані пізніше, можуть викликати window.mdkReveal(root) */
    window.mdkReveal = function (root) { $$('[data-reveal]:not(.is-in)', root || document).forEach(function (i) { io.observe(i); }); };
  }

  /* --- Прелоадер: шрифти 25%, hero decode 50%, load 25% --- */
  var pre = $('#preloader'), bar = $('#preloader-bar');
  function finishPre() {
    doc.classList.remove('is-loading');
    try { sessionStorage.setItem('mdk-seen', '1'); } catch (e) {}
    if (!pre || !doc.classList.contains('js')) { startReveal(); return; }
    pre.classList.add('is-out');
    setTimeout(function () { doc.classList.add('preloader-done'); }, reduced ? 250 : 850);
    setTimeout(startReveal, reduced ? 0 : 450);
  }
  if (!doc.classList.contains('is-loading')) {
    doc.classList.add('preloader-done');
    startReveal();
  } else {
    var t0 = Date.now(), done = { f: false, i: false, l: false }, closed = false;
    var setBar = function () {
      var p = (done.f ? .25 : 0) + (done.i ? .5 : 0) + (done.l ? .25 : 0);
      bar.style.transform = 'scaleX(' + p + ')';
      if (p >= 1 && !closed) {
        closed = true;
        setTimeout(finishPre, Math.max(0, 600 - (Date.now() - t0)) + 250);
      }
    };
    var mark = function (k) { return function () { done[k] = true; setBar(); }; };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(mark('f'), mark('f'));
    var img = $('#hero-img');
    if (img && img.decode) img.decode().then(mark('i'), mark('i')); else mark('i')();
    if (document.readyState === 'complete') mark('l')(); else window.addEventListener('load', mark('l'));
    setTimeout(function () { if (!closed) { closed = true; finishPre(); } }, 4000); // запобіжник
  }

  /* --- Cookie --- */
  var cookie = $('#cookie'), KEY = 'mdk-cookie';
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  function showCookie() { cookie.classList.add('is-open'); }
  function hideCookie() { cookie.classList.remove('is-open'); }
  if (!stored) {
    var shown = false, go = function () { if (shown) return; shown = true; showCookie(); window.removeEventListener('scroll', onS); };
    var onS = function () { if (window.scrollY > 240) go(); };
    window.addEventListener('scroll', onS, { passive: true });
    if (window.innerWidth >= 768) setTimeout(go, 7500); // на мобільному лише після скролу, щоб не накривати CTA
  }
  $$('[data-cookie]', cookie).forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem(KEY, b.getAttribute('data-cookie')); } catch (e) {}
      hideCookie();
    });
  });
  /* кнопка «Налаштування cookie» у підвалі: <button data-cookie-open> */
  document.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('[data-cookie-open]')) showCookie();
  });
})();
