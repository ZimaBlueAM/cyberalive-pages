const SHELL_CACHE = 'voidwalker-shell-20261221074509';
const MEDIA_CACHE = 'voidwalker-media-v3';
const STALE_PRUNE_DEBOUNCE_MS = 12000;
const latestVersionByPath = new Map();
let stalePruneTimer = null;
let stalePruneRunning = false;

async function pruneStaleMediaCache() {
  if (stalePruneRunning) return;
  stalePruneRunning = true;
  try {
    const cache = await caches.open(MEDIA_CACHE);
    const keys = await cache.keys();
    const byPath = new Map();
    for (const entryReq of keys) {
      const ku = new URL(entryReq.url);
      if (!ku.searchParams.has('v')) continue;
      let list = byPath.get(ku.pathname);
      if (!list) {
        list = [];
        byPath.set(ku.pathname, list);
      }
      list.push({ req: entryReq, search: ku.search });
    }
    const deletions = [];
    for (const [pathname, list] of byPath) {
      if (list.length <= 1) continue;
      const preferred = latestVersionByPath.get(pathname);
      const hasPreferred = preferred !== undefined && list.some((item) => item.search === preferred);
      const keepSearch = hasPreferred ? preferred : list[list.length - 1].search;
      for (const item of list) {
        if (item.search !== keepSearch) {
          deletions.push(cache.delete(item.req));
        }
      }
    }
    if (deletions.length > 0) {
      await Promise.all(deletions);
    }
  } catch {} finally {
    stalePruneRunning = false;
  }
}

function scheduleStaleMediaPrune() {
  if (stalePruneTimer !== null) clearTimeout(stalePruneTimer);
  stalePruneTimer = setTimeout(() => {
    stalePruneTimer = null;
    pruneStaleMediaCache().catch(() => {});
  }, STALE_PRUNE_DEBOUNCE_MS);
}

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
    )
      .then(() => pruneStaleMediaCache())
      .then(() => self.clients.claim())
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

  // Content-hashed pixel atlases, portraits, manifests & GLB rigs ('?v=<sha12>'):
  // Lock-free Immutable Cache-First on exact '?v=' match (no hot-path key scans, standard HTTP cache reuse).
  // Stale '?v=' versions are swept asynchronously via debounced background batch pruning.
  if (url.pathname.startsWith('/assets/voidwalker/') || url.pathname.startsWith('/icons/')) {
    let bgWrite = null;
    const responsePromise = caches.open(MEDIA_CACHE).then(async (cache) => {
      if (url.searchParams.has('v')) {
        latestVersionByPath.set(url.pathname, url.search);
        const exact = await cache.match(req);
        if (exact) return exact;
        const res = await fetch(req);
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (res && res.ok && !ct.includes('text/html')) {
          const copy = res.clone();
          bgWrite = cache
            .put(req, copy)
            .then(() => scheduleStaleMediaPrune())
            .catch(() => {});
        }
        return res;
      }
      // Unversioned fallback (icons / static assets): Network-First so updates never serve stale half-pairs
      try {
        const res = await fetch(req);
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (res && res.ok && !ct.includes('text/html')) {
          const copy = res.clone();
          bgWrite = cache.put(req, copy).catch(() => {});
        }
        return res;
      } catch {
        const cached = await cache.match(req);
        if (cached) return cached;
        throw new Error('Offline');
      }
    });
    event.respondWith(responsePromise);
    event.waitUntil(responsePromise.then(() => bgWrite).catch(() => {}));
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
