/* NIGHT WEIGHT V1.1 service worker: cache index.html for offline use. Registration failure is ignored by the app.
 * V1.1での変更点：キャッシュ名を night-weight-v1 から night-weight-v1.1 に変更し、V1.0の古いキャッシュを
 * 使い続けないようにした（中身の取得ロジックはV1.0と同じ）。 */
const CACHE = "night-weight-v1.1";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(["./", "./index.html"])).catch(() => {}));
});
self.addEventListener("fetch", (e) => {
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)).catch(() => caches.match("./index.html")));
});
