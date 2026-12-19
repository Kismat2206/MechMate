const CACHE_NAME = "mechmate-preview-cache-v25";
const APP_SHELL = ["./", "./index.html", "./style.css", "./script.js", "./advanced-modules.js", "./manifest.json", "./mechmate-logo.png"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Only remove older MechMate V2 preview caches. Never delete V1 or other site caches.
    await Promise.all(
      keys
        .filter(key => key.startsWith("mechmate-preview-cache-") && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  // Network-first so website fixes are not hidden behind an old cached app shell.
  event.respondWith((async () => {
    try {
      const response = await fetch(event.request);
      if (response && response.ok && requestUrl.href.startsWith(self.registration.scope)) {
        const copy = response.clone();
        const cache = await caches.open(CACHE_NAME);
        await cache.put(event.request, copy);
      }
      return response;
    } catch (error) {
      return (await caches.match(event.request)) || (await caches.match("./index.html"));
    }
  })());
});
