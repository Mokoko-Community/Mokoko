const CACHE_NAME = "mokoko-wiki-v15";
const CORE_ASSETS = [
  "/", "/index.html",
  "/getting-started/welcome.html", "/getting-started/joining.html", "/getting-started/rules.html",
  "/gameplay/survival.html", "/gameplay/economy.html", "/gameplay/claims.html",
  "/gameplay/enchantments.html", "/gameplay/limits.html", "/gameplay/tv.html",
  "/fishing/index.html", "/fishing/selling.html", "/fishing/augments.html", "/fishing/baits.html",
  "/tycoon/restaurant-tycoon.html",
  "/community/ranks.html", "/community/events.html", "/community/faq.html",
  "/assets/style.css", "/assets/shell.js", "/assets/app.js", "/assets/logo.png", "/assets/manifest.json", "/assets/holiday-bg.svg",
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

// Cloudflare Pages redirects ".html" URLs to their clean equivalent. When a
// redirected response is cached and later returned to a navigation request the
// browser rejects it with net::ERR_FAILED, so strip the redirect flag first.
function cleanResponse(response){
  if(!response || !response.redirected) return response;
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  });
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          const clean = cleanResponse(response);
          if (clean && clean.status === 200) {
            const copy = clean.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return clean;
        })
        .catch(() => cached ? cleanResponse(cached) : Response.error());
      return cached ? cleanResponse(cached) : networkFetch;
    })
  );
});
