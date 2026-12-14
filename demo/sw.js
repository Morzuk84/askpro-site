self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#070D22;color:#c9cfdb;font:16px system-ui,sans-serif;text-align:center;padding:24px">Немає зʼєднання з інтернетом.<br>Демо відкриється, щойно зʼявиться мережа.</body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
