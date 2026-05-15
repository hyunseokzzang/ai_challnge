(function () {
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function init() {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;

    var stage = document.querySelector(".js-business-scroll-stage");
    var pin = document.querySelector(".js-business-scroll-pin");
    var endMark = document.querySelector(".js-business-scroll-endmark");
    var mediaInner = document.querySelector(".js-business-media-inner");
    var overlay = document.querySelector(".js-business-media-overlay");
    var panels = document.querySelectorAll(".js-business-scroll-panel");
    var bgs = document.querySelectorAll(".js-business-scroll-bg");

    if (!stage || !pin || !endMark || !mediaInner || !overlay || panels.length < 3) return;

    if (REDUCED) {
      gsap.set(mediaInner, { scale: 1, borderRadius: "0px" });
      gsap.set(overlay, { opacity: 1 });
      gsap.set(panels[2], { opacity: 1 });
      gsap.set([panels[0], panels[1]], { opacity: 0 });
      if (bgs.length) {
        gsap.set(bgs[0], { opacity: 0 });
        gsap.set(bgs[1], { opacity: 0 });
        gsap.set(bgs[2], { opacity: 1 });
      }
      return;
    }

    gsap.set(mediaInner, {
      scale: 0.3,
      borderRadius: "1.2rem",
      transformOrigin: "center top",
    });
    gsap.set(overlay, { opacity: 0 });
    gsap.set(panels[0], { opacity: 1 });
    gsap.set([panels[1], panels[2]], { opacity: 0 });
    if (bgs.length >= 3) {
      gsap.set(bgs[0], { opacity: 1 });
      gsap.set([bgs[1], bgs[2]], { opacity: 0 });
    }

    gsap.to(mediaInner, {
      scale: 1,
      borderRadius: "0rem",
      ease: "none",
      scrollTrigger: {
        trigger: stage,
        scroller: document.documentElement,
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    });

    /* 핀 구간: 타임라인 0~1을 3등분 → 패널 0 → 1 → 2 순서 전환 (scrub) */
    var third = 1 / 3;
    var fade = 0.1;
    var cross1 = third - fade * 0.5;
    var cross2 = 2 * third - fade * 0.5;

    function setActivePanelFromProgress(progress) {
      var p = Math.min(1, Math.max(0, progress));
      var step = p < third ? 0 : p < 2 * third ? 1 : 2;
      stage.dataset.businessPanelStep = String(step);
      panels.forEach(function (el, i) {
        if (i === step) {
          el.removeAttribute("inert");
        } else {
          el.setAttribute("inert", "");
        }
      });
    }

    /* endMark(플로우 높이)까지 스크롤해야 핀 해제 → 2·3패널 구간 스크롤 확보 */
    var pinTl = gsap.timeline({
      scrollTrigger: {
        trigger: stage,
        scroller: document.documentElement,
        start: "top top",
        endTrigger: endMark,
        end: "bottom bottom",
        pin: stage,
        pinReparent: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onToggle: function (self) {
          stage.classList.toggle("is-business-pinned", self.isActive);
          if (!self.isActive) {
            stage.removeAttribute("data-business-panel-step");
            panels.forEach(function (el) {
              el.removeAttribute("inert");
            });
          } else {
            setActivePanelFromProgress(self.progress);
          }
        },
        onUpdate: function (self) {
          if (self.isActive) {
            setActivePanelFromProgress(self.progress);
          }
        },
      },
    });

    pinTl.fromTo(overlay, { opacity: 0 }, { opacity: 1, ease: "none", duration: 0.12 }, 0);

    if (bgs.length >= 3) {
      pinTl.to(bgs[1], { opacity: 1, ease: "none", duration: 0.08 }, 0);
      pinTl.to(bgs[0], { opacity: 0, ease: "none", duration: 0.08 }, 0.04);
      pinTl.to(bgs[2], { opacity: 1, ease: "none", duration: 0.1 }, cross2);
      pinTl.to(bgs[1], { opacity: 0, ease: "none", duration: 0.1 }, cross2 + 0.04);
    }

    pinTl.fromTo(panels[0], { opacity: 1 }, { opacity: 0, ease: "none", duration: fade }, cross1);
    pinTl.fromTo(panels[1], { opacity: 0 }, { opacity: 1, ease: "none", duration: fade }, cross1);

    pinTl.fromTo(panels[1], { opacity: 1 }, { opacity: 0, ease: "none", duration: fade }, cross2);
    pinTl.fromTo(panels[2], { opacity: 0 }, { opacity: 1, ease: "none", duration: fade }, cross2);

    pinTl.to(overlay, { opacity: 0.85, ease: "none", duration: 0.08 }, third);

    var onResize = debounce(function () {
      ScrollTrigger.refresh();
    }, 200);
    window.addEventListener("resize", onResize, { passive: true });

    window.addEventListener(
      "load",
      function () {
        ScrollTrigger.refresh();
      },
      { once: true }
    );

    ScrollTrigger.refresh();
  }

  function debounce(fn, ms) {
    var t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, ms);
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
