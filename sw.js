const VERSION = '468fd7a8ae'; // mis à jour par outils/preparer_ipad.py
const CODE = ["./", "sons/liste.json", "style.css", "manifest.webmanifest", "js/enregistreur.worklet.js", "js/interface.js", "js/voix.worker.js", "icones/180.png", "icones/192.png", "icones/512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open('studio-maison-' + VERSION).then(c => c.addAll(CODE.map(u => new Request(u, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('studio-maison-') && k !== 'studio-maison-' + VERSION && k !== 'studio-maison-sons') await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', e => { if (e.data === 'installer') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const q = e.request.mode === 'navigate' ? './' : e.request, o = { ignoreSearch: true };
  e.respondWith((async () => (await (await caches.open('studio-maison-' + VERSION)).match(q, o)) || (await (await caches.open('studio-maison-sons')).match(q, o)) || fetch(e.request))());
});
