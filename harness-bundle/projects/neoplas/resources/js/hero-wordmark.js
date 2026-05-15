(function () {
  var VB_W = 1601;

  function clamp(n, a, b) {
    return Math.max(a, Math.min(b, n));
  }

  /** Lenis 사용 시 window.scrollY가 갱신되지 않을 수 있음 → Lenis.scroll 우선 */
  function getScrollY() {
    var L = window.__neoplasLenis;
    if (L && typeof L.scroll === "number") {
      return L.scroll;
    }
    return window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
  }

  /** scrollY<=0 → 채움 0 (#F1F1F1만). scroll>0부터 좌→우 #123CBA 노출(스크롤량 비례). */
  function fillProgress() {
    var y = getScrollY();
    if (y <= 0) return 0;
    var vh = window.innerHeight || 800;
    return clamp(y / (vh * 1.35), 0, 1);
  }

  function bindWordmarkObject(obj) {
    var doc = obj.contentDocument;
    if (!doc) return false;
    var rect = doc.querySelector(".js-wordmark-fill-rect");
    if (!rect) return false;

    function tick() {
      var p = fillProgress();
      rect.setAttribute("width", String(VB_W * p));
    }

    tick();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick, { passive: true });

    var L = window.__neoplasLenis;
    if (L && typeof L.on === "function") {
      L.on("scroll", tick);
    }

    return true;
  }

  function mount() {
    var wrap = document.querySelector(".hero-wordmark-wrap");
    if (!wrap) return;
    var obj = wrap.querySelector(".hero-wordmark-object");
    if (!obj) return;

    function tryBind() {
      if (bindWordmarkObject(obj)) {
        wrap.removeAttribute("data-wordmark-error");
        return true;
      }
      return false;
    }

    if (!tryBind()) {
      obj.addEventListener(
        "load",
        function () {
          if (!tryBind()) wrap.setAttribute("data-wordmark-error", "1");
        },
        { once: true }
      );
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();
