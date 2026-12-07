// Offline helper: keeps a copy of the calculator on the phone.
// Opens instantly from the saved copy; when online it also fetches the latest version in the
// background, so an update shows up the next time the app is opened.
const CACHE = "option-calc";
const FILES = ["./", "./index.html", "./manifest.webmanifest",
               "./icon-180.png", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const update = caches.open(CACHE).then((cache) =>
    fetch(event.request).then((resp) => {
      if (resp.ok) cache.put(event.request, resp.clone());
      return resp;
    }).catch(() => undefined));
  event.waitUntil(update);
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) =>
      cached || update.then((resp) => resp || Response.error())));
});
