const CACHE_NAME = 'ambient-toolbox-v46';

const urlsToCache = [
  '/',
  '/manifest.json',
  '/assets/preloader.js',
  '/assets/blog.css',
  '/assets/ae-seo-guide.css',
  '/assets/site-core.js',
  '/assets/site-config.json',
  '/assets/courses-custom.json',
  '/assets/i18n.js',
  '/assets/profile-drawer.js',
  '/assets/course-world-prod.css',
  '/assets/course-world-prod.js',
  '/assets/course-studio.js',
  '/assets/icons/icon-192.png',
  '/assets/icons/icon-512.png',
  '/assets/og-cover.png'
];

self.addEventListener('install', event => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(
        urlsToCache.map(url =>
          fetch(url, { cache: 'no-cache' }).then(res => {
            if (res && res.ok) return cache.put(url, res);
          }).catch(() => {})
        )
      )
    )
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

  // HTML / CSS / JS / JSON 採用 Network-First + no-cache 重新驗證，確保正式站更新與動態上架課程即時生效
  if (isCodeOrDoc) {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then(response => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request, { ignoreSearch: true }).then(res => res || caches.match('/')))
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
