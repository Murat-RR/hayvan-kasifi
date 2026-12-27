// Upgrade tablets that still have the previous v2 service worker.
const CACHE = "buyuk-macera-v2-1";
const HOME = new URL("./", self.registration.scope).href;
self.addEventListener("install", event => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate" ||
      !request.url.startsWith(HOME)) return;
  const response = fetch(request, {cache:"no-cache"});
  const isHome = [HOME, HOME+"index.html"].includes(request.url.split("?")[0]);
  if (isHome) {
    event.waitUntil(response.then(r => {
      if (!r.ok) return;
      const copy = r.clone();
      return caches.open(CACHE).then(c => c.put(HOME, copy));
    }).catch(() => {}));
  }
  event.respondWith(response.catch(async () => {
    const cached = await caches.open(CACHE).then(c => c.match(HOME));
    return cached || await caches.match(HOME) || Response.error();
  }));
});
