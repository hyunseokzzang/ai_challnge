(function () {
  var root = document.documentElement;

  function sync() {
    root.classList.toggle("is-scrolled", window.scrollY > 0);
  }

  sync();
  window.addEventListener("scroll", sync, { passive: true });
})();
