// Registered only by the installed app (see pwa.js). It never writes to the cache:
// the network always wins, and the saved copy is used only when the network fails.
var CACHE = "mr-amr-app";

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (event) { event.waitUntil(self.clients.claim()); });

self.addEventListener("fetch", function (event) {
  var request = event.request;
  var url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin || /^\/(api|admin)(\/|$)/.test(url.pathname)) return;

  var network = request.mode === "navigate" ? fetch(request) : fetch(request, { cache: "no-cache" });
  event.respondWith(
    network.catch(function (error) {
      return caches.open(CACHE).then(function (cache) {
        return cache.match(request.url).then(function (hit) {
          // A page saved without its query (e.g. /quiz/take) can still be shown.
          return hit || (request.mode === "navigate" ? cache.match(url.origin + url.pathname) : undefined);
        }).then(function (hit) {
          if (hit) return hit;
          if (request.mode === "navigate") return cache.match(url.origin + "/").then(function (home) { if (home) return home; throw error; });
          throw error;
        });
      });
    })
  );
});
