const CACHE_NAME = 'da-lieu-cache-v20261215a';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest?v=20261215a',
  './css/style.css?v=20261215a',
  './js/app.js?v=20261215a',
  './js/lessons.js?v=20261215a',
  './js/tools.js?v=20261215a',
  './js/questions-part1.js?v=20261215a',
  './js/questions-part2.js?v=20261215a',
  './js/questions-part3.js?v=20261215a',
  './js/questions-part4.js?v=20261215a',
  './js/questions-part5.js?v=20261215a',
  './js/questions-part6.js?v=20261215a',
  './js/questions-part7.js?v=20261215a',
  './js/questions-part8.js?v=20261215a',
  './js/questions-part9.js?v=20261215a',
  './js/questions-part10.js?v=20261215a',
  './js/questions-part11.js?v=20261215a',
  './js/questions-part12.js?v=20261215a',
  './icons/icon-192.png?v=20261215a',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png?v=20261215a',
  './assets/images/image1.png',
  './assets/images/image2.png',
  './assets/images/image3.png',
  './assets/images/image4.png',
  './assets/images/image5.png',
  './assets/images/image6.png',
  './assets/images/image7.png',
  './assets/images/image8.png',
  './assets/images/image9.png',
  './assets/images/image10.png',
  './assets/images/image11.png',
  './assets/images/image12.png',
  './assets/images/image13.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) {
    return;
  }

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request, { ignoreSearch: true }));
    })
  );
});
