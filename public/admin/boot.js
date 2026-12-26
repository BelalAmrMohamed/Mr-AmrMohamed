// Runs in <head> before the page is drawn: theme, language and sidebar size.
// The theme and language keys are the same ones the main website uses.
(function () {
  "use strict";
  var d = document.documentElement;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function theme() {
    var dark = (get("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark")) === "dark";
    d.classList.toggle("dark", dark);
    d.classList.toggle("light", !dark);
  }
  theme();
  var ar = get("lang") === "ar";
  if (ar) { d.lang = "ar"; d.dir = "rtl"; }

  var mode = get("admin-sidebar");
  if (mode !== "expanded" && mode !== "collapsed") mode = "hover";
  var width = Math.min(360, Math.max(200, Number(get("admin-sidebar-width")) || 224));
  d.style.setProperty("--side-w", (mode === "expanded" ? width : 64) + "px");
  d.style.setProperty("--side-space", (mode === "expanded" ? width : 64) + "px");

  window.adminPrefs = {
    ar: ar, mode: mode, width: width, set: set,
    toggleTheme: function () { set("theme", d.classList.contains("dark") ? "light" : "dark"); theme(); },
    toggleLang: function () { set("lang", ar ? "en" : "ar"); location.reload(); },
  };
  // Follow a change made on the website or in another tab.
  addEventListener("storage", function (e) {
    if (e.key === "theme") theme();
    if (e.key === "lang" && (e.newValue === "ar") !== ar) location.reload();
  });
})();
