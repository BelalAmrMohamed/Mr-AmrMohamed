// Installable app, "online first":
//  - only the installed app saves anything; ordinary visitors never register or cache.
//  - online: the server's copy is always used, and the saved copy is refreshed.
//  - offline: the saved copy is shown with a small banner.
// There is no version number to remember: every online visit overwrites the saved files.
(function () {
  "use strict";
  var CACHE = "mr-amr-app"; // same name as in sw.js
  var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

  // "Install the app" buttons (elements with data-install) appear only when the browser offers it.
  var offer = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    offer = e;
    document.querySelectorAll("[data-install]").forEach(function (b) { b.hidden = false; });
  });
  document.addEventListener("click", function (e) {
    if (offer && e.target.closest("[data-install]")) { offer.prompt(); offer = null; e.target.closest("[data-install]").hidden = true; }
  });

  if (!standalone || !("serviceWorker" in navigator) || !window.caches) return;

  var done = new Set();
  function wanted(url) {
    var u = new URL(url, location.href);
    return u.origin === location.origin && !/^\/(api|admin)(\/|$)/.test(u.pathname);
  }
  function save(url) {
    var href = new URL(url, location.href).href.split("#")[0];
    if (!wanted(href) || done.has(href)) return Promise.resolve();
    done.add(href);
    return caches.open(CACHE).then(function (cache) {
      return fetch(href, { cache: "no-cache" }).then(function (r) {
        if (!r.ok || r.redirected) return;
        var copy = r.clone();
        return cache.put(href, r).then(function () {
          if (!(copy.headers.get("content-type") || "").includes("text/html")) return;
          // Save the files a page needs as well, so it works offline even if not opened yet.
          return copy.text().then(function (html) {
            var files = html.match(/(?:src|href)="\/[^"]+\.(?:js|css|png|jpg|woff2)[^"]*"/g) || [];
            return Promise.all(files.map(function (m) { return save(m.slice(m.indexOf('"') + 1, -1).replace(/&amp;/g, "&")); }));
          });
        });
      });
    }).catch(function () { done.delete(href); });
  }

  function refresh() {
    if (!navigator.onLine) return;
    ["/", "/quiz", location.href, "/manifest.json"].forEach(save);
    performance.getEntriesByType("resource").forEach(function (r) { save(r.name); });
  }

  navigator.serviceWorker.register("/sw.js").then(function () {
    return navigator.serviceWorker.ready;
  }).then(function () {
    refresh();
    if (window.PerformanceObserver) {
      new PerformanceObserver(function (list) { list.getEntries().forEach(function (r) { save(r.name); }); }).observe({ type: "resource" });
    }
  }).catch(function (e) { console.warn("[app]", e); });

  var banner = null;
  function show() {
    if (banner) return;
    banner = document.createElement("div");
    banner.setAttribute("role", "status");
    banner.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:2147483647;display:flex;justify-content:center;align-items:center;gap:8px;padding:2px 8px calc(2px + env(safe-area-inset-bottom));background:#152844;color:#fff;font:12px/1.4 system-ui,sans-serif";
    banner.textContent = "You are offline";
    var x = document.createElement("button");
    x.type = "button";
    x.textContent = "\u2715";
    x.setAttribute("aria-label", "Dismiss");
    x.style.cssText = "background:none;border:0;color:#fff;font-size:13px;padding:4px 10px;cursor:pointer";
    x.onclick = hide;
    banner.appendChild(x);
    document.body.appendChild(banner);
  }
  function hide() { if (banner) { banner.remove(); banner = null; } }

  window.addEventListener("offline", show);
  window.addEventListener("online", function () { hide(); done.clear(); refresh(); });
  // navigator.onLine can say "online" on a dead network, so also ask the server.
  if (!navigator.onLine) show();
  else fetch("/manifest.json", { method: "HEAD", cache: "no-store" }).catch(show);
})();
