// Service worker mínimo: permite instalar como app e abrir offline.
// Páginas e código: rede primeiro (sempre pega a versão nova quando há internet); cache só como reserva.
// Imagens: a cópia guardada aparece na hora, e a rede atualiza a cópia por trás para a próxima vez.
// Folhas de retratos levam ?v= no endereço: versão nova = endereço novo, nunca usa a cópia antiga.
const CACHE = 'put-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
async function image(e) {
  const cache = await caches.open(CACHE);
  const old = await cache.match(e.request);
  const fresh = fetch(e.request).then(async (res) => {
    if (res.ok) {
      const copy = res.clone();
      if (!old) await cache.delete(e.request, { ignoreSearch: true }); // apaga a cópia de outro ?v=
      await cache.put(e.request, copy);
    }
    return res;
  });
  if (!old) return fresh.catch(async () => (await cache.match(e.request, { ignoreSearch: true })) || Response.error());
  e.waitUntil(fresh.catch(() => {}));
  return old;
}
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (/\/assets\/.+\.(png|webp)$/.test(new URL(req.url).pathname)) { e.respondWith(image(e)); return; }
  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match('./')))
  );
});
