// 구마티콘: 한 번 열면 인터넷이 없어도 쓸 수 있게 저장해 둡니다. 내용을 바꾸면 V 숫자를 올리세요.
const V = 'gumaticon-2';
const FILES = ['./', 'manifest.webmanifest', 'jua-ko.woff2', 'jua-en.woff2', 'icon-180.png', 'icon-192.png',
  ...Array.from({ length: 34 }, (_, i) => String(i + 1).padStart(2, '0') + '.png')];
self.addEventListener('install', e => e.waitUntil(
  caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('gumaticon-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
