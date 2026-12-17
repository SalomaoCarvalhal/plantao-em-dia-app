// Substitui o service worker do endereço antigo: apaga o app guardado no aparelho e recarrega as abas,
// que então caem na página de redirecionamento para o endereço novo.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const chaves = await caches.keys()
    await Promise.all(chaves.map((k) => caches.delete(k)))
    await self.registration.unregister()
    const abas = await self.clients.matchAll({ type: 'window' })
    abas.forEach((aba) => aba.navigate(aba.url))
  })())
})
