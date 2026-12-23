// Permite abrir la app sin cobertura; las novedades se ven en la siguiente apertura
const CACHE = "metros-v2", FICHEROS = ["./", "index.html", "manifest.json", "icon.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHEROS))));
self.addEventListener("fetch", e => {
  e.respondWith(caches.open(CACHE).then(async c => {
    const guardado = await c.match(e.request, { ignoreSearch: true });
    const red = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (guardado) { e.waitUntil(red.catch(() => {})); return guardado; }
    return red;
  }));
});
