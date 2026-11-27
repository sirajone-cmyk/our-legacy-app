const CACHE_NAME = "our-legacy-v23-learning-access";
const APP_SHELL = ["/", "/index.html"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        const response = await fetch("/offline-assets.json", { cache: "no-store" });
        if (!response.ok) throw new Error("Offline screen manifest unavailable");
        const screenAssets = await response.json();
        await cache.addAll([...APP_SHELL, ...screenAssets]);
      })
    // Use the normal waiting lifecycle: open tabs retain their compatible chunks.
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  event.respondWith(
    // Same-origin static bundles have identical bytes regardless of Vary: Origin.
    caches.match(request, {
      ignoreVary: new URL(request.url).origin === self.location.origin
        && new URL(request.url).pathname.startsWith('/assets/')
        && ['.js', '.css'].some(ext => new URL(request.url).pathname.endsWith(ext)),
    }).then((cached) => {
      if (cached) return cached;

      return fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(async () => request.mode === "navigate"
          ? (await caches.match("/index.html")) ?? Response.error()
          : Response.error());
    })
  );
});


