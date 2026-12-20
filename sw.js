const SHELL_CACHE = 'voidwalker-shell-20261220145108';
const MEDIA_CACHE = 'voidwalker-media-v3';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(async (cache) => {
      try {
        const freshIndex = await fetch(new Request('/', { cache: 'no-store' }));
        if (freshIndex && freshIndex.ok) {
          await cache.put('/', freshIndex.clone());
          const html = await freshIndex.text();
          const matches = [...html.matchAll(/(?:src|href)=["']([^"']*assets\/[^"']+\.(?:js|css))["']/g)];
          const bundleUrls = matches
            .map((m) => new URL(m[1], self.location.origin).href)
            .filter((u) => new URL(u).origin === self.location.origin);
          if (bundleUrls.length > 0) {
            await cache.addAll([...new Set(bundleUrls)]);
          }
        }
      } catch {}
      await cache.addAll([
        '/manifest.webmanifest',
        '/icons/icon-192.png',
        '/icons/icon-512.png',
        '/icons/apple-touch-icon.png',
      ]).catch(() => {});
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

  // Content-hashed pixel atlases, manifests & GLB rigs ('?v=<sha12>'):
  // Immutable Cache-First on exact '?v=' match + automatic eviction of superseded '?v=' entries (ZERO manifest/PNG desync!)
  if (url.pathname.startsWith('/assets/voidwalker/') || url.pathname.startsWith('/icons/')) {
    event.respondWith(
      caches.open(MEDIA_CACHE).then(async (cache) => {
        if (url.searchParams.has('v')) {
          const exact = await cache.match(req);
          if (exact) return exact;
          const freshReq = new Request(req.url, { cache: 'reload' });
          const res = await fetch(freshReq);
          if (res && res.ok) {
            const keys = await cache.keys();
            await Promise.all(
              keys
                .filter((k) => {
                  const ku = new URL(k.url);
                  return ku.pathname === url.pathname && ku.search !== url.search;
                })
                .map((k) => cache.delete(k))
            );
            await cache.put(req, res.clone());
          }
          return res;
        }
        // Unversioned fallback (icons / static assets): Network-First so updates never serve stale half-pairs
        try {
          const res = await fetch(req);
          if (res && res.ok) await cache.put(req, res.clone());
          return res;
        } catch {
          const cached = await cache.match(req);
          if (cached) return cached;
          throw new Error('Offline');
        }
      })
    );
    return;
  }

  // Hashed Vite JS/CSS chunks: Cache-First in SHELL_CACHE (NEVER cache HTML 404 fallback as JS/CSS!)
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const res = await fetch(req);
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (res && res.ok && !ct.includes('text/html')) cache.put(req, res.clone());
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
