const CACHE_NAME = "mokoko-wiki-v5";
const CORE_ASSETS = [
  "/", "/index.html",
  "/getting-started/welcome.html", "/getting-started/joining.html", "/getting-started/rules.html",
  "/gameplay/survival.html", "/gameplay/economy.html", "/gameplay/claims.html",
  "/gameplay/enchantments.html", "/gameplay/limits.html", "/gameplay/tv.html",
  "/fishing/index.html", "/fishing/selling.html", "/fishing/augments.html", "/fishing/baits.html",
  "/tycoon/restaurant-tycoon.html",
  "/community/ranks.html", "/community/events.html", "/community/faq.html",
  "/assets/style.css", "/assets/shell.js", "/assets/app.js", "/assets/logo.png", "/assets/manifest.json",
  "/assets/icon-192.png", "/assets/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
