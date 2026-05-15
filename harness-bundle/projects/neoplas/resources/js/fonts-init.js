(function () {
  function run() {
    if (typeof HarnessFonts === "undefined" || !HarnessFonts.ensureWebFontsFromCdn) return;
    HarnessFonts.ensureWebFontsFromCdn(["Pretendard", "Orbitron", "Inter"]).catch(function () {
      /* non-fatal: fallbacks remain system-ui */
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
})();
