/* Mostra os avisos do Fechamento Audiovisual, mesmo com o site fechado. Não guarda páginas nem dados. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (ev) => ev.waitUntil(self.clients.claim()));

self.addEventListener('push', (ev) => {
  let aviso = {};
  try { aviso = ev.data.json(); } catch (e) { /* o iPhone exige mostrar algo a cada aviso recebido */ }
  ev.waitUntil(self.registration.showNotification(aviso.titulo || 'Fechamento Audiovisual', {
    body: aviso.texto || 'Há uma novidade. Entre no site para ver.',
    icon: 'icone-192.png', lang: 'pt-BR', data: { tela: aviso.tela || '' }
  }));
});

self.addEventListener('notificationclick', (ev) => {
  const { tela } = ev.notification.data || {};
  ev.notification.close();
  ev.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((abertas) => {
    if (!abertas.length) return self.clients.openWindow('./' + (tela ? '#' + tela : ''));
    if (tela) abertas[0].postMessage({ tela });
    return abertas[0].focus();
  }));
});
