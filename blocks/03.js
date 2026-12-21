(function () {
  var board = document.querySelector('#safety .b3-board');
  if (!board || !('IntersectionObserver' in window)) { if (board) board.classList.add('is-live'); return; }
  new IntersectionObserver(function (en) {
    board.classList.toggle('is-live', en[0].isIntersecting);
  }).observe(board);
})();
