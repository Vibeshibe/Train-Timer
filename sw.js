const scope = self.registration.scope;
const cachePrefix = `train-timer:${scope}:`;
const cacheName = `${cachePrefix}1`;
const appPage = new URL("index.html", scope);
const appRoot = new URL(scope);
const appFiles = new Set([
  "index.html",
  "manifest.webmanifest",
  "assets/icon.svg",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "assets/styles.css",
  "assets/landscapes.js",
  "assets/trains.js",
  "src/timer.js",
  "src/i18n.js",
  "src/scene.js",
  "src/sound.js",
  "src/app.js",
  "src/pwa.js",
].map((path) => new URL(path, scope).href));

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([...appFiles].map((url) => new Request(url, { cache: "reload" })));
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function loadAppFile(request, cacheKey) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok) await cache.put(cacheKey, response.clone()).catch(() => {});
    return response;
  } catch {
    return (await cache.match(cacheKey)) ?? Response.error();
  }
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== appRoot.origin) return;

  const appNavigation = request.mode === "navigate"
    && (url.pathname === appRoot.pathname || url.pathname === appPage.pathname);
  if (appNavigation) event.respondWith(loadAppFile(request, appPage.href));
  else if (appFiles.has(url.href)) event.respondWith(loadAppFile(request, url.href));
});
