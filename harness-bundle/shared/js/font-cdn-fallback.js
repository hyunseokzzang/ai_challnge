/**
 * Web font CDN fallback (no build step).
 * If document.fonts reports a family as unavailable, injects a known-good stylesheet URL.
 *
 * Usage (after this file loads):
 *   HarnessFonts.ensureWebFontsFromCdn(["Pretendard", "Orbitron", "Inter"]);
 *
 * Custom entry:
 *   HarnessFonts.ensureWebFontsFromCdn([
 *     { family: "MyFont", href: "https://example.com/font.css", id: "my-font-cdn", probe: '400 16px "MyFont"' }
 *   ]);
 */
(function (global) {
  "use strict";

  /** @type {Record<string, { href: string, id: string, probe: string }>} */
  var PRESETS = {
    Pretendard: {
      href: "https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css",
      id: "harness-font-cdn-pretendard",
      probe: '500 16px "Pretendard"',
    },
    Orbitron: {
      href: "https://fonts.googleapis.com/css2?family=Orbitron:wght@600&display=swap",
      id: "harness-font-cdn-orbitron",
      probe: '600 16px "Orbitron"',
    },
    Inter: {
      href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap",
      id: "harness-font-cdn-inter",
      probe: '400 16px "Inter"',
    },
  };

  /**
   * @param {string} href
   * @param {string} id
   * @returns {HTMLLinkElement|null}
   */
  function injectStylesheet(href, id) {
    if (!href || !id) return null;
    if (document.getElementById(id)) {
      return /** @type {HTMLLinkElement} */ (document.getElementById(id));
    }
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.id = id;
    link.setAttribute("data-harness-font-cdn", "1");
    document.head.appendChild(link);
    return link;
  }

  /**
   * @param {HTMLLinkElement} link
   * @param {number} timeoutMs
   * @returns {Promise<void>}
   */
  function waitForStylesheet(link, timeoutMs) {
    return new Promise(function (resolve) {
      var done = false;
      function finish() {
        if (done) return;
        done = true;
        resolve();
      }
      var t = setTimeout(finish, timeoutMs);
      link.addEventListener(
        "load",
        function () {
          clearTimeout(t);
          finish();
        },
        { once: true }
      );
      link.addEventListener(
        "error",
        function () {
          clearTimeout(t);
          finish();
        },
        { once: true }
      );
    });
  }

  /**
   * @param {string} probe
   * @returns {boolean}
   */
  function fontProbeOk(probe) {
    try {
      return !!(document.fonts && document.fonts.check(probe));
    } catch (e) {
      return false;
    }
  }

  /**
   * @param {string|string[]|{ family?: string, href: string, id: string, probe: string }} specOrKey
   * @returns {{ family: string, href: string, id: string, probe: string }|null}
   */
  function normalizeSpec(specOrKey) {
    if (typeof specOrKey === "string") {
      var preset = PRESETS[specOrKey];
      if (!preset) return null;
      return {
        family: specOrKey,
        href: preset.href,
        id: preset.id,
        probe: preset.probe,
      };
    }
    if (specOrKey && typeof specOrKey === "object" && specOrKey.href && specOrKey.id && specOrKey.probe) {
      return {
        family: specOrKey.family || "custom",
        href: specOrKey.href,
        id: specOrKey.id,
        probe: specOrKey.probe,
      };
    }
    return null;
  }

  /**
   * @param {Array<string|{ family?: string, href: string, id: string, probe: string }>} families
   * @param {{ timeoutMs?: number, waitAfterInjectMs?: number }} [options]
   * @returns {Promise<{ injected: string[], skipped: string[], failed: string[] }>}
   */
  function ensureWebFontsFromCdn(families, options) {
    options = options || {};
    var timeoutMs = options.timeoutMs != null ? options.timeoutMs : 2500;
    var waitAfterInjectMs = options.waitAfterInjectMs != null ? options.waitAfterInjectMs : 6000;

    var list = Array.isArray(families) ? families : [];
    var injected = [];
    var skipped = [];
    var failed = [];

    return Promise.resolve()
      .then(function () {
        if (document.fonts && document.fonts.ready) {
          return Promise.race([
            document.fonts.ready,
            new Promise(function (r) {
              setTimeout(r, timeoutMs);
            }),
          ]);
        }
      })
      .then(function () {
        if (!document.fonts) {
          for (var i = 0; i < list.length; i++) {
            var spec0 = normalizeSpec(list[i]);
            if (!spec0) {
              failed.push(String(list[i]));
              continue;
            }
            injectStylesheet(spec0.href, spec0.id);
            injected.push(spec0.family);
          }
          return { injected: injected, skipped: skipped, failed: failed };
        }

        var tasks = list.map(function (entry) {
          return Promise.resolve().then(function () {
            var spec = normalizeSpec(entry);
            if (!spec) {
              failed.push(String(entry));
              return;
            }
            if (fontProbeOk(spec.probe)) {
              skipped.push(spec.family);
              return;
            }
            var link = injectStylesheet(spec.href, spec.id);
            if (!link) {
              failed.push(spec.family);
              return;
            }
            return waitForStylesheet(link, waitAfterInjectMs).then(function () {
              return document.fonts.load(spec.probe).then(
                function () {
                  injected.push(spec.family);
                },
                function () {
                  injected.push(spec.family);
                }
              );
            });
          });
        });

        return Promise.all(tasks).then(function () {
          return { injected: injected, skipped: skipped, failed: failed };
        });
      });
  }

  var api = {
    PRESETS: PRESETS,
    ensureWebFontsFromCdn: ensureWebFontsFromCdn,
    injectStylesheet: injectStylesheet,
    fontProbeOk: fontProbeOk,
  };

  global.HarnessFonts = global.HarnessFonts || api;
  Object.assign(global.HarnessFonts, api);

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
