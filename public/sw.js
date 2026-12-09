/**
 * QuickHire Production Service Worker
 * Version: 1.3.0
 * 
 * Strategy:
 * 1. Network-Only for all Supabase API, authentication, database mutations, and sensitive endpoints.
 * 2. Network-First with SPA Shell Cache Fallback for HTML navigations.
 * 3. Cache-First for same-origin static build assets and public icons.
 * 4. Network-Only for every other GET request so private/dynamic data is never cached.
 */

const CACHE_VERSION = 'v1.3.0';
const PRECACHE_NAME = `quickhire-precache-${CACHE_VERSION}`;
const RUNTIME_CACHE_NAME = `quickhire-runtime-${CACHE_VERSION}`;

// Core files must be available for a reliable offline app-shell launch.
// Optional icons are cached independently so one missing icon cannot cancel the whole install.
const CORE_SHELL_URLS = ['/', '/index.html', '/offline.html', '/manifest.webmanifest'];
const OPTIONAL_PUBLIC_ASSETS = [
  '/manifest.json',
  '/favicon.svg',
  '/icons/favicon-32.png',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/icons/icon-maskable-192.png',
  '/icons/icon-maskable-512.png',
  '/icons/apple-touch-icon.png'
];

// Domains and endpoints that MUST NEVER be cached under any circumstances
function isSensitiveOrDynamic(url) {
  const hostname = url.hostname.toLowerCase();
  const pathname = url.pathname.toLowerCase();

  // Supabase Auth, REST, RPC, Storage and Edge Functions must never enter Cache Storage.
  if (hostname === 'supabase.co' || hostname.endsWith('.supabase.co')) return true;
  if (pathname.startsWith('/auth/v1/')) return true;
  if (pathname.startsWith('/rest/v1/')) return true;
  if (pathname.startsWith('/storage/v1/')) return true;
  if (pathname.startsWith('/functions/v1/')) return true;

  // SMS / OTP providers and geocoding requests can contain private user data.
  if (hostname.includes('fast2sms') || pathname.includes('send-sms')) return true;
  if (hostname === 'nominatim.openstreetmap.org') return true;

  return false;
}

// 1. INSTALL EVENT — Cache the core shell, then best-effort cache optional public assets.
// The new worker waits for the user to accept the in-app update prompt.
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(PRECACHE_NAME).then(async (cache) => {
      // Fail installation if a required shell document cannot be cached.
      await cache.addAll(CORE_SHELL_URLS);

      // Optional icons and legacy manifest are independent; a missing one must not
      // prevent the app shell from being installed or launched offline.
      const results = await Promise.allSettled(
        OPTIONAL_PUBLIC_ASSETS.map((asset) => cache.add(asset))
      );
      results.forEach((result, index) => {
        if (result.status === 'rejected') {
          console.warn('[QuickHire SW] Optional asset was not precached:', OPTIONAL_PUBLIC_ASSETS[index]);
        }
      });
    })
  );
});

// 2. ACTIVATE EVENT — Clean up outdated caches from previous versions
self.addEventListener('activate', (event) => {
  const allowedCaches = [PRECACHE_NAME, RUNTIME_CACHE_NAME];
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((name) => {
            if (!allowedCaches.includes(name)) {
              console.log('[QuickHire SW] Purging obsolete cache:', name);
              return caches.delete(name);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

// 3. FETCH EVENT — Enforce security & appropriate caching policies
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // A. Non-GET requests (POST, PUT, DELETE, PATCH): Always Network-Only
  if (request.method !== 'GET') {
    return;
  }

  // Development bypass: Never intercept Vite internal modules, HMR, or local dev paths
  if (
    url.pathname.startsWith('/@vite') ||
    url.pathname.startsWith('/@fs') ||
    url.pathname.startsWith('/src/') ||
    url.pathname.startsWith('/node_modules/') ||
    url.searchParams.has('t')
  ) {
    return;
  }

  // B. Security: Never cache Supabase, Auth, RPC, or SMS requests
  if (isSensitiveOrDynamic(url)) {
    event.respondWith(
      fetch(request).catch(() => {
        return new Response(
          JSON.stringify({
            error: 'Network offline. Action requires internet connection.',
            offline: true
          }),
          {
            status: 503,
            headers: { 'Content-Type': 'application/json' }
          }
        );
      })
    );
    return;
  }

  // C. HTML Navigation Requests: Network-First with SPA Shell Fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // If network returns a valid page, update the precache for index.html & root
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(PRECACHE_NAME).then((cache) => {
              cache.put('/index.html', responseClone);
            });
          }
          return response;
        })
        .catch(async () => {
          // Never cache the requested URL (it may contain private query parameters).
          // Use only the known public app shell, then the standalone offline explanation.
          const cache = await caches.open(PRECACHE_NAME);
          const cachedIndex = (await cache.match('/index.html')) || (await cache.match('/'));

          if (cachedIndex) {
            return cachedIndex;
          }

          const offlinePage = await cache.match('/offline.html');
          if (offlinePage) {
            return offlinePage;
          }

          return new Response('Offline — Please check your network connection.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        })
    );
    return;
  }

  // D. Static Vite Assets (JS, CSS, Web Fonts, Images): Cache-First with Network Fallback
  const isStaticAsset =
    url.origin === self.location.origin &&
    (url.pathname.startsWith('/assets/') ||
      url.pathname.startsWith('/icons/') ||
      url.pathname === '/favicon.svg' ||
      url.pathname === '/quickhire-logo.svg' ||
      url.pathname.endsWith('.woff2') ||
      url.pathname.endsWith('.woff'));

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              const responseClone = networkResponse.clone();
              caches.open(RUNTIME_CACHE_NAME).then((cache) => {
                cache.put(request, responseClone);
              });
            }
            return networkResponse;
          })
          .catch(() => {
            // Return empty fallback or 404 for missing static resource
            return new Response('', { status: 404, statusText: 'Resource Not Cached' });
          });
      })
    );
    return;
  }

  // E. All other GET requests (including same-origin API routes) are network-only.
  // Do not cache profile, job, payment, dashboard, or other dynamic responses.
  event.respondWith(fetch(request));
});

// 4. MESSAGE EVENT — Support SKIP_WAITING for instant user-triggered updates
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

