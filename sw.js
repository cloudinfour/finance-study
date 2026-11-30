/* 离线缓存：首次联网打开时缓存全部文件，之后完全离线可用 */
const CACHE = "finapp-896cc96b";
const FILES = ["./", "index.html", "app.js", "app.css", "manifest.webmanifest", "content/index.js", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "content/U01.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("message", e => { if (e.data === "skip") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).catch(() => caches.match("./index.html"))));
});
