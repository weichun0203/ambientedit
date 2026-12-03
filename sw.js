const CACHE_NAME = 'ambient-toolbox-v10';

const urlsToCache = [
  '/',
  '/manifest.json',
  '/assets/blog.css',
  '/assets/course-world.css',
  '/assets/course-world.js',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png',
  '/assets/og-cover.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const accept = event.request.headers.get('accept') || '';
  const isCodeOrDoc =
    event.request.mode === 'navigate' ||
    accept.includes('text/html') ||
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.json');

  // HTML / CSS / JS 採用 Network-First，確保樣式與內容更新即時生效，離線時退回快取
  if (isCodeOrDoc) {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then(res => res || caches.match('/')))
    );
    return;
  }

  // 圖片與圖示資源採用 Cache-First 加速載入
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames =>
      Promise.all(
        cacheNames
          .filter(cacheName => cacheName !== CACHE_NAME)
          .map(cacheName => caches.delete(cacheName))
      )
    ).then(() => self.clients.claim())
  );
});
