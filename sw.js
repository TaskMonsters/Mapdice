/**
 * Service Worker for Map Dice PWA
 * Enables offline support and caching
 */

const CACHE_NAME = 'map-dice-v1';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './css/app.css',
  './js/terrain-data.js',
  './js/state.js',
  './js/dice-engine.js',
  './js/dice-3d.js',
  './js/map-generator.js',
  './js/ui.js',
  './js/app.js',
  'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js'
];

// Install event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(urlsToCache).catch((error) => {
        console.warn('Cache addAll error:', error);
        // Continue even if some resources fail to cache
        return Promise.resolve();
      });
    })
  );
  self.skipWaiting();
});

// Activate event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch event - Network first, fallback to cache
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  // Skip external resources that might not be cacheable
  if (event.request.url.includes('analytics') || event.request.url.includes('tracking')) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Don't cache non-successful responses
        if (!response || response.status !== 200 || response.type === 'error') {
          return response;
        }

        // Clone the response
        const responseToCache = response.clone();

        // Cache successful responses
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return response;
      })
      .catch(() => {
        // Return cached version on network failure
        return caches.match(event.request).then((response) => {
          if (response) {
            return response;
          }

          // Return offline page if available
          if (event.request.destination === 'document') {
            return caches.match('./index.html');
          }

          return new Response('Offline - Resource not available', {
            status: 503,
            statusText: 'Service Unavailable',
            headers: new Headers({
              'Content-Type': 'text/plain'
            })
          });
        });
      })
  );
});

// Handle messages from clients
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
