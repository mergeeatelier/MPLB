const C = 'ngern-v3';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./manifest.json', './icon-192.png', './icon-512.png'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const html = e.request.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(e.request.url).pathname);
  const req = html ? new Request(e.request.url, {cache: 'no-store', credentials: 'same-origin'}) : e.request;
  e.respondWith(fetch(req).then(r => { if (r.ok && (new URL(e.request.url).origin === location.origin || /jsdelivr|fonts\.g|unpkg/.test(e.request.url))) { const cp = r.clone(); caches.open(C).then(c => c.put(html ? './index.html' : e.request, cp)); } return r; }).catch(() => caches.match(html ? './index.html' : e.request).then(m => m || caches.match('./index.html'))));
});
