// O Reserva foi substituído pelo Agendamentos (17/12/2026).
// Este arquivo apaga o modo offline antigo para o celular sempre buscar a página de aviso.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', evt => {
  evt.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll())
      .then(cs => cs.forEach(c => c.navigate(c.url)))
  );
});
