(function () {
  var root = document.getElementById('faq');
  if (!root) return;
  var items = root.querySelectorAll('.b6-item');
  function set(item, open) {
    var btn = item.querySelector('.b6-btn'), panel = item.querySelector('.b6-panel');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    item.classList.toggle('is-open', open);
    if (open) { panel.hidden = false; }
    else { setTimeout(function () { if (!item.classList.contains('is-open')) panel.hidden = true; }, 500); }
  }
  items.forEach(function (item) { item.querySelector('.b6-panel').hidden = true; });
  items.forEach(function (item) {
    item.querySelector('.b6-btn').addEventListener('click', function () {
      var wasOpen = item.classList.contains('is-open');
      items.forEach(function (o) { if (o !== item) set(o, false); });
      set(item, !wasOpen);
    });
  });
})();
