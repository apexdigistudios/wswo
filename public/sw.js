const CACHE_NAME = "wwso-shell-v2";
const ICON_ASSETS = [
  "/manifest.json",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-512-maskable.png",
  "/icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const shellResponse = await fetch("/", { cache: "reload" });
    if (!shellResponse.ok) {
      throw new Error(`Unable to precache app shell: ${shellResponse.status}`);
    }

    const html = await shellResponse.clone().text();
    const assets = new Set();
    const attributePattern = /(?:src|href)=["']([^"']+)["']/gi;
    let match;
    while ((match = attributePattern.exec(html)) !== null) {
      const assetUrl = new URL(match[1], self.location.origin);
      if (
        assetUrl.origin === self.location.origin &&
        /\.(?:js|mjs|css)$/i.test(assetUrl.pathname)
      ) {
        assets.add(assetUrl.href);
      }
    }

    await cache.put("/", shellResponse.clone());
    await cache.put("/index.html", shellResponse);
    await cache.addAll([...ICON_ASSETS, ...assets]);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name.startsWith("wwso-shell-") && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    (url.pathname.startsWith("/videos/") && /\.mp4$/i.test(url.pathname))
  ) {
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put("/index.html", response.clone());
        }
        return response;
      } catch {
        const cachedShell = await caches.match("/index.html");
        if (cachedShell) return cachedShell;
        throw new Error("App shell is unavailable offline.");
      }
    })());
    return;
  }

  if (
    url.pathname === "/manifest.json" ||
    url.pathname.startsWith("/icons/")
  ) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        const cached = await caches.match(request);
        if (cached) return cached;
        throw new Error("PWA asset is unavailable offline.");
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;

    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, response.clone());
    }
    return response;
  })());
});
