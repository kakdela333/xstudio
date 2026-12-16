// Keep the scroll position when the view re-renders after a tap.
(function () {
  var timer = null;
  var original = window.render;

  if (typeof original !== "function") return;

  window.render = function () {
    var y = window.scrollY || window.pageYOffset || 0;
    var result = original.apply(this, arguments);
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      window.scrollTo(0, y);
    }, 0);
    return result;
  };
})();
