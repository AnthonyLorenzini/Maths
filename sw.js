/* Site installé comme une app : le réseau passe toujours en premier, pour que
   les élèves voient chaque nouveauté dès qu'ils sont connectés. Chaque page
   déjà ouverte est gardée en copie et reste consultable hors connexion. */
var CACHE = "maths-lorenzini-v1";

self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(function (rep) {
      if (rep && rep.ok) {
        var copie = rep.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copie); });
      }
      return rep;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (r) {
        return r || new Response(
          "<!doctype html><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>" +
          "<body style='font-family:sans-serif;padding:40px 24px;text-align:center;color:#1B2333;background:#F6F8FD'>" +
          "<h1 style='font-size:1.5rem'>Pas de connexion</h1>" +
          "<p>Cette page n'a pas encore été ouverte sur cet appareil.<br>Reconnecte-toi pour la voir.</p></body>",
          { headers: { "Content-Type": "text/html; charset=utf-8" } }
        );
      });
    })
  );
});
