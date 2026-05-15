import Lenis from "https://cdn.jsdelivr.net/npm/lenis@1.3.21/+esm";

/**
 * Lenis + GSAP ScrollTrigger (공식 권장)
 * - gsap.ticker에서 lenis.raf 호출 → scrub/핀 타임라인이 스크롤과 동기화
 * - scrollerProxy로 ScrollTrigger가 Lenis 스크롤 값을 읽도록 연결
 */
var lenis;

if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
  lenis = new Lenis({
    anchors: true,
  });

  window.__neoplasLenis = lenis;

  window.gsap.registerPlugin(window.ScrollTrigger);

  window.ScrollTrigger.scrollerProxy(document.documentElement, {
    scrollTop: function (value) {
      if (arguments.length) {
        lenis.scrollTo(value, { immediate: true });
      }
      return lenis.scroll;
    },
    getBoundingClientRect: function () {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.documentElement.style.transform ? "transform" : "fixed",
  });

  window.ScrollTrigger.defaults({ scroller: document.documentElement });

  lenis.on("scroll", function () {
    window.ScrollTrigger.update();
  });

  window.gsap.ticker.add(function (time) {
    lenis.raf(time * 1000);
  });
  window.gsap.ticker.lagSmoothing(0);

  window.queueMicrotask(function () {
    window.ScrollTrigger.refresh();
  });
} else {
  lenis = new Lenis({
    anchors: true,
    autoRaf: true,
  });
  window.__neoplasLenis = lenis;
}
