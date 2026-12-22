const CACHE_VERSION = '20261222024302';
const SHELL_CACHE = 'voidwalker-shell-20261222024302';
const MEDIA_CACHE = 'voidwalker-media-v3';
const STALE_PRUNE_DEBOUNCE_MS = 12000;
const latestVersionByPath = new Map();
let stalePruneTimer = null;
let stalePruneRunning = false;

function offlineResponse() {
  return new Response('Offline', {
    status: 503,
    statusText: 'Offline',
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}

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

async function collectSwStatus() {
  let shellCount = 0;
  let mediaCount = 0;
  try {
    const shell = await caches.open(SHELL_CACHE);
    shellCount = (await shell.keys()).length;
  } catch {}
  try {
    const media = await caches.open(MEDIA_CACHE);
    mediaCount = (await media.keys()).length;
  } catch {}
  return {
    type: 'SW_STATUS',
    version: CACHE_VERSION,
    shellCache: SHELL_CACHE,
    mediaCache: MEDIA_CACHE,
    shellCount,
    mediaCount,
    cachedCount: shellCount + mediaCount,
    offlineReady: shellCount > 0,
  };
}

async function notifyClients(payload) {
  try {
    if (!self.clients || typeof self.clients.matchAll !== 'function') return;
    const clientList = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const client of clientList) {
      try {
        client.postMessage(payload);
      } catch {}
    }
  } catch {}
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(async (cache) => {
      try {
        const freshIndex = await fetch(new Request('/', { cache: 'no-store' }));
        if (freshIndex && freshIndex.ok) {
          await cache.put('/', freshIndex.clone());
          await cache.put('/index.html', freshIndex.clone());
          const html = await freshIndex.text();
          const matches = [...html.matchAll(/(?:src|href)=["']([^"']*assets\/[^"']+\.(?:js|css))["']/g)];
          const bundleUrls = matches
            .map((m) => new URL(m[1], self.location.origin).href)
            .filter((u) => new URL(u).origin === self.location.origin && !u.includes('.vwa'));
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
          .filter(
            (k) =>
              ((k.startsWith('voidwalker-pwa-') || k.startsWith('voidwalker-shell-') || k.startsWith('vw-shell-')) &&
                k !== SHELL_CACHE) ||
              (k.startsWith('voidwalker-media-') && k !== MEDIA_CACHE)
          )
          .map((k) => caches.delete(k))
      )
    )
      .then(() => pruneStaleMediaCache())
      .then(() => self.clients.claim())
      .then(() =>
        notifyClients({
          type: 'SW_ACTIVATED',
          version: CACHE_VERSION,
          shellCache: SHELL_CACHE,
          offlineReady: true,
        })
      )
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'GET_STATUS') {
    const reply = collectSwStatus().then((status) => {
      if (event.ports && event.ports[0]) {
        event.ports[0].postMessage(status);
      } else if (event.source && typeof event.source.postMessage === 'function') {
        event.source.postMessage(status);
      }
    });
    if (typeof event.waitUntil === 'function') {
      event.waitUntil(reply);
    }
  }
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

  // Content-hashed pixel atlases, portraits, manifests, rigs & V2 .vwa ('?v=<sha12>') + unversioned V2 .vwa:
  // Lock-free Runtime Cache-First with zero initial precache bloat and instant offline playback.
  // Stale '?v=' versions are swept asynchronously via debounced background batch pruning.
  if (url.pathname.startsWith('/assets/voidwalker/') || url.pathname.startsWith('/icons/')) {
    let bgWrite = null;
    const responsePromise = caches.open(MEDIA_CACHE).then(async (cache) => {
      if (url.searchParams.has('v')) {
        latestVersionByPath.set(url.pathname, url.search);
        const exact = await cache.match(req);
        if (exact) return exact;
        try {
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
        } catch {
          const fallback = await cache.match(req, { ignoreSearch: true });
          if (fallback) return fallback;
          return offlineResponse();
        }
      }
      // On-demand V2 Overwatch '.vwa' binary atlases (unversioned requests):
      // Runtime Cache-First (zero initial precache bloat, instant repeat & offline playback).
      if (url.pathname.startsWith('/assets/voidwalker/v2/') && url.pathname.endsWith('.vwa')) {
        const hit = (await cache.match(req)) || (await cache.match(req, { ignoreSearch: true }));
        if (hit) return hit;
        try {
          const res = await fetch(req);
          const ct = (res.headers.get('content-type') || '').toLowerCase();
          if (res && res.ok && !ct.includes('text/html')) {
            const copy = res.clone();
            bgWrite = cache.put(req, copy).catch(() => {});
          }
          return res;
        } catch {
          const fallback = await cache.match(req, { ignoreSearch: true });
          if (fallback) return fallback;
          return offlineResponse();
        }
      }
      // Unversioned fallback (icons / unversioned manifests): Network-First so updates never serve stale half-pairs
      try {
        const res = await fetch(req);
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (res && res.ok && !ct.includes('text/html')) {
          const copy = res.clone();
          bgWrite = cache.put(req, copy).catch(() => {});
        }
        return res;
      } catch {
        const cached = (await cache.match(req)) || (await cache.match(req, { ignoreSearch: true }));
        if (cached) return cached;
        return offlineResponse();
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
        try {
          const res = await fetch(req);
          const ct = (res.headers.get('content-type') || '').toLowerCase();
          if (res && res.ok && !ct.includes('text/html')) cache.put(req, res.clone());
          return res;
        } catch {
          return offlineResponse();
        }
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
        if (req.mode === 'navigate') {
          return (await caches.match('/')) || (await caches.match('/index.html')) || offlineResponse();
        }
        return offlineResponse();
      })
  );
});
