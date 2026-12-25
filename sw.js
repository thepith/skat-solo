"use strict";
// Macht die App offline nutzbar. Der Spielstand liegt woanders (localStorage) und wird hier nie berührt.
const CACHE = "skat-solo-1", FILES = ["./", "./index.html", "./icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  // Nur eigene alte Zwischenspeicher aufräumen: andere Apps teilen sich dieselbe Adresse
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith("skat-solo-") && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request, url = new URL(r.url);
  if (r.method !== "GET" || url.origin !== location.origin) return;
  if (r.mode !== "navigate" && !url.pathname.endsWith("/icon.png")) return;
  // Erst Netz (aktuelle Version), nach 3 Sekunden oder ohne Netz die gespeicherte
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), key = r.mode === "navigate" ? "./index.html" : "./icon.png";
    const net = fetch(r.url, { cache: "no-cache" }).then(async a => { if (!a.ok) throw 0; await cache.put(key, a.clone()); return a; });
    e.waitUntil(net.catch(() => {}));
    const slow = new Promise((_, no) => setTimeout(no, 3000));
    try { return await Promise.race([net, slow]); } catch (x) { return (await cache.match(key)) || net; }
  })());
});
