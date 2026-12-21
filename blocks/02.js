(function () {
  var root = document.getElementById('services');
  if (!root) return;
  var tabs = Array.prototype.slice.call(root.querySelectorAll('.b2-tab'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('.b2-panel'));
  panels.forEach(function (p) {
    Array.prototype.forEach.call(p.querySelectorAll('tbody tr'), function (tr, i) { tr.style.setProperty('--i', i); });
  });
  root.querySelectorAll('.b2-table--terms tbody tr').forEach(function (tr) {
    var heads = root.querySelectorAll('.b2-table--terms thead th');
    tr.querySelectorAll('td').forEach(function (td, i) { td.setAttribute('data-l', heads[i + 1].textContent); });
  });
  function select(i, focus) {
    tabs.forEach(function (t, j) {
      var on = i === j;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (on) panels[j].removeAttribute('data-off'); else panels[j].setAttribute('data-off', '');
    });
    if (focus) tabs[i].focus();
    tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i, false); });
    t.addEventListener('keydown', function (e) {
      var n = i;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = tabs.length - 1;
      else return;
      e.preventDefault(); select(n, true);
    });
  });
})();
