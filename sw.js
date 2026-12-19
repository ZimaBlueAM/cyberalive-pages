const SHELL_CACHE = 'voidwalker-shell-20261219160005';
const MEDIA_CACHE = 'voidwalker-media-v2';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(async (cache) => {
      await cache.addAll([
        '/',
        '/manifest.webmanifest',
        '/icons/icon-192.png',
        '/icons/icon-512.png',
        '/icons/apple-touch-icon.png',
      ]);
      try {
        const indexRes = await cache.match('/');
        if (indexRes) {
          const html = await indexRes.clone().text();
          const matches = [...html.matchAll(/(?:src|href)=["']([^"']*assets\/[^"']+\.(?:js|css))["']/g)];
          const bundleUrls = matches
            .map((m) => new URL(m[1], self.location.origin).href)
            .filter((u) => new URL(u).origin === self.location.origin);
          if (bundleUrls.length > 0) {
            await cache.addAll([...new Set(bundleUrls)]);
          }
        }
      } catch {}
    }).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => ((k.startsWith('voidwalker-pwa-') || k.startsWith('voidwalker-shell-')) && k !== SHELL_CACHE) || (k.startsWith('voidwalker-media-') && k !== MEDIA_CACHE))
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname === '/sw.js') {
    event.respondWith(fetch(new Request(req, { cache: 'no-store' })));
    return;
  }

  // Persistent pixel atlases, manifests & GLB rigs: Stale-While-Revalidate in MEDIA_CACHE
  if (url.pathname.startsWith('/assets/voidwalker/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        const net = fetch(req).then((res) => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
    return;
  }

  // Hashed Vite JS/CSS chunks: Cache-First in SHELL_CACHE
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const res = await fetch(req);
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      })
    );
    return;
  }

  const fetchReq = req.mode === 'navigate' ? new Request(req.url, { cache: 'reload' }) : req;
  event.respondWith(
    fetch(fetchReq)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req);
        if (cached) return cached;
        if (req.mode === 'navigate') return caches.match('/');
        throw new Error('Offline');
      })
  );
});
