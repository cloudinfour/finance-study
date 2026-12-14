/* 离线缓存：首次联网打开时缓存全部文件，之后完全离线可用 */
const PREFIX = "finapp-" + self.registration.scope + "-";
const CACHE = PREFIX + "bb0972b3";
const FILES = ["./", "pronunciation.txt", "index.html", "app.js", "app.css", "manifest.webmanifest", "content/index.js", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "content/U01.js", "content/U02.js", "content/U03.js", "content/U04.js", "content/U05.js", "content/U06.js", "content/U07.js", "content/U08.js", "content/U09.js", "content/U10.js", "content/U11.js", "content/U12.js", "content/U13.js", "content/U14.js", "content/U15.js", "content/U16.js", "content/U17.js", "content/U18.js", "content/U19.js", "content/U20.js", "content/U21.js", "content/U22.js", "content/U23.js", "content/U24.js", "content/U25.js", "content/U26.js", "content/U27.js", "content/U28.js", "content/U29.js", "content/U30.js", "content/U31.js", "content/U32.js", "content/U33.js", "content/U34.js", "content/U35.js", "content/U36.js", "content/U37.js", "content/U38.js", "content/U39.js", "content/U40.js", "content/U41.js", "content/U42.js", "content/U43.js", "content/U44.js", "content/U45.js", "content/U46.js", "content/U47.js", "content/U48.js", "content/U49.js", "content/U50.js", "content/U51.js", "content/U52.js", "content/U53.js", "content/U54.js", "content/U55.js", "content/U56.js", "content/U57.js", "content/U58.js", "content/U59.js", "content/U60.js", "content/U61.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (!e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(e.request, {ignoreSearch:true});
    if (hit) return hit;
    try { return await fetch(e.request); }
    catch { return e.request.mode === "navigate" ? (await cache.match("./index.html") || Response.error()) : Response.error(); }
  }));
});
