// Panthera tigris: keeps a copy of the tool so it opens without internet.
// The page always comes fresh from the internet when there is a connection; the copy is only for when there isn't.
// Saving to the wiki (/api/) and pictures from the wiki are never kept here.
// build.mjs puts the version in, so each new version replaces the old copy.
var V = "panthera-tigris-__VERSION__";
var CORE = ["./", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("panthera-tigris-") === 0 && k !== V; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin || url.pathname.indexOf("/api/") >= 0) return;
  // the tool itself: newest from the internet, the saved copy without it
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(function (r) {
      if (r.ok) { var copy = r.clone(); caches.open(V).then(function (c) { c.put("./", copy); }); }
      return r;
    }).catch(function () { return caches.match("./"); }));
    return;
  }
  // icons and the install file: the saved copy first
  e.respondWith(caches.match(req).then(function (hit) { return hit || fetch(req); }));
});
