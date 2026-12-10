const CACHE_NAME = "mingamza-clicker-v11";
const ASSETS = ["./", "./index.html", "./manifest.json", "./icon.svg", "./gacha_config.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
