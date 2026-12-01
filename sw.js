/* NIGHT WEIGHT V1.0 service worker: cache index.html for offline use. Registration failure is ignored by the app. */
const CACHE = "night-weight-v1";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "./index.html"])).catch(() => {}));
});
self.addEventListener("fetch", (e) => {
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)).catch(() => caches.match("./index.html")));
});
