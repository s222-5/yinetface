const cacheName = "yinetface-4-6";
const files = [
  "./",
  "./index.html",
  "./studio.js",
  "./geometry.js",
  "./mobile.css",
  "./app.webmanifest",
  "./192.png",
  "./512.png",
];
self.addEventListener("install", (event) =>
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(files))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((ids) =>
        Promise.all(
          ids
            .filter((k) => (k.startsWith("cizgi-") || k.startsWith("vekrit-") || k.startsWith("yinetface-")) && k !== cacheName)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  ),
);
self.addEventListener("fetch", (event) => {
  const req = event.request,
    u = new URL(req.url);
  if (
    req.method !== "GET" ||
    u.origin !== location.origin ||
    !files.some((f) => new URL(f, location.href).pathname === u.pathname)
  )
    return;
  event.respondWith(
    fetch(req).catch(() => caches.match(req, { ignoreSearch: true })),
  );
});
