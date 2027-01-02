// Fa funzionare la demo anche senza internet. Aumenta il numero di versione a ogni pubblicazione.
const PREFIX = 'cassa-barbiere-demo:' + self.registration.scope + ':';
const CACHE = PREFIX + '10';
const FILES = ['./', 'index.html', 'installa.js', 'manifest.json', 'icone/icona-180.png', 'icone/icona-192.png', 'icone/icona-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// Se sostituisce una versione precedente, ricarica le pagine aperte: così la novità si vede subito.
self.addEventListener('activate', e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(n => n.startsWith(PREFIX) && n !== CACHE);
  await Promise.all(old.map(n => caches.delete(n)));
  await self.clients.claim();
  if (old.length) for (const w of await self.clients.matchAll({ type: 'window' })) w.navigate(w.url).catch(() => {});
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const old = await c.match(e.request, { ignoreSearch: true });
    // La pagina: prima da internet, dalla copia salvata se la rete manca o è lenta
    if (e.request.mode === 'navigate') {
      const page = fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) c.put('./', r.clone()); return r.ok ? r : old || r; });
      if (!old) return page;
      e.waitUntil(page.catch(() => {}));
      return Promise.race([page.catch(() => old), new Promise(ok => setTimeout(ok, 3000, old))]);
    }
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (old) { e.waitUntil(net.catch(() => {})); return old; }
    return net;
  }));
});
