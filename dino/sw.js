const CACHE = "trex-runner-v2";

const FILES = [
  "./",
  "index.html",
  "offline.css",
  "offline.js",
  "page.js",
  "100-offline-sprite.png",
  "200-offline-sprite.png",
  "../asset/img/favicon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name.startsWith("trex-runner-") && name !== CACHE)
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const sameOrigin = new URL(request.url).origin === self.location.origin;
  if (request.method !== "GET" || !sameOrigin) return;

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const fresh = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => null);

      if (cached) return cached;

      return fresh.then((response) => {
        if (response) return response;
        if (request.mode === "navigate") return caches.match("index.html");
        return new Response("", { status: 504 });
      });
    })
  );
});
