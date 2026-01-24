const CACHE_NAME = "birdily-cache-v2";

const urlsToCache = [
  "/",
  "/index.html",
  "/css/style.css",
  "/manifest.json",
  "/js/app.js",
  "/js/birdService.js",
  "/js/messageSerrvice.js",
  "/js/storageService.js",
  "/js/ui.js",
  "/assets/icons/birdily.jpg",
  "/assets/icons/icon-512.png",
  "/assets/birdletter.jpg",
  "/assets/clouds.jpg",
  "/ghibli-banner.jpg",
  "/data/messages.json"
];

// Install SW and cache assets
self.addEventListener("install", event => {
    console.log("[SW] Installing Service Worker...");
    self.skipWaiting();
    event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .catch(err => console.error("Cache failed:", err))
  );
});

// Activate SW
self.addEventListener("activate", event => {
    console.log("[SW] Activating Service Worker...")
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys.map(key => {
                    if (key !== CACHE_NAME){
                        console.log("[SW] Deleting old dcache:", key);
                        return caches.delete(key);
                    }
                })
            )
        )
    );
    self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(cachedResp => {
      if (cachedResp) {
        // Return cached version if available
        return cachedResp;
      }
      // Otherwise fetch from network
      return fetch(event.request).then(networkResp => {
        // Only cache GET requests
        if (
          event.request.method === "GET" &&
          !event.request.url.includes("chrome-extension") // ignore extensions
        ) {
          return caches.open(CACHE_NAME).then(cache => {
            cache.put(event.request, networkResp.clone());
            return networkResp;
          });
        } else {
          return networkResp;
        }
      }).catch(() => {
        // Optional: fallback for offline images or pages
        if (event.request.destination === "image") {
          return caches.match("/assets/birdletter.jpg"); // fallback image
        }
      });
    })
  );
});