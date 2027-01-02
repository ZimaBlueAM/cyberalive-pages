const CACHE_VERSION = '20270102105714';
const SHELL_CACHE = 'voidwalker-shell-20270102105714';
const CHUNKS_CACHE = 'voidwalker-chunks-v1';
const MEDIA_CACHE = 'voidwalker-media-v4';
const MAX_CHUNKS_ENTRIES = 160;
const NAV_NETWORK_FAST_RACE_MS = 180;
const STALE_PRUNE_DEBOUNCE_MS = 12000;
const latestVersionByPath = new Map();
let stalePruneTimer = null;
let stalePruneRunning = false;
let activePrewarmId = 0;
let skipWaitingInFlight = null;
let activationReason = 'activate';

function isTrustedMessageEvent(event) {
  if (!event) return false;
  if (
    typeof event.origin === 'string' &&
    event.origin.length > 0 &&
    event.origin !== self.location.origin
  ) {
    return false;
  }
  const srcUrl = event.source && typeof event.source.url === 'string' ? event.source.url : '';
  if (srcUrl) {
    try {
      const parsed = new URL(srcUrl);
      if (parsed.origin !== self.location.origin) return false;
    } catch {
      return false;
    }
  }
  return true;
}

function replyToMessage(event, payload) {
  try {
    if (event.ports && event.ports[0] && typeof event.ports[0].postMessage === 'function') {
      event.ports[0].postMessage(payload);
      return;
    }
    if (event.source && typeof event.source.postMessage === 'function') {
      event.source.postMessage(payload);
    }
  } catch {}
}

function requestSkipWaiting(reason) {
  if (reason) activationReason = reason;
  if (skipWaitingInFlight) return skipWaitingInFlight;
  let result;
  try {
    result = typeof self.skipWaiting === 'function' ? self.skipWaiting() : undefined;
  } catch {
    return Promise.resolve();
  }
  skipWaitingInFlight = Promise.resolve(result)
    .catch(() => {})
    .finally(() => {
      skipWaitingInFlight = null;
    });
  return skipWaitingInFlight;
}

// A late background download must not replace a foreground pose or a
// verified repair. Only in-flight prewarms hold a ticket, never a body.
const posePrewarms = new Map();
function isPoseMedia(url) {
  const p = url.pathname;
  return (p.startsWith('/assets/voidwalker/v2/') || p.startsWith('/assets/voidwalker/daybar/')) &&
    (p.endsWith('.vwc') || p.endsWith('.vwa'));
}

function offlineResponse() {
  return new Response('Offline', {
    status: 503,
    statusText: 'Offline',
    headers: { 'content-type': 'text/plain; charset=utf-8' },
  });
}

function isImmutableMediaUrl(url) {
  if (url.searchParams.has('v')) return true;
  const p = url.pathname;
  if (
    p.startsWith('/assets/voidwalker/daybar/') ||
    p.startsWith('/assets/voidwalker/v2/cast/') ||
    p.startsWith('/assets/voidwalker/v2/fit/') ||
    p.startsWith('/assets/voidwalker/v2/impact/') ||
    p.startsWith('/assets/voidwalker/v2/stride/') ||
    p.startsWith('/assets/voidwalker/v2/hands/') ||
    p.startsWith('/assets/voidwalker/v2/reaction/') ||
    p.startsWith('/assets/voidwalker/mechs/') ||
    p.startsWith('/assets/voidwalker/baked/') ||
    p.startsWith('/assets/voidwalker/decor/v1/') ||
    p.startsWith('/assets/voidwalker/weapons/v1/')
  ) {
    return true;
  }
  return /[._-][0-9a-f]{8,}\.(?:vwc|vwa|vwa2|gz|bin|png|jpg|webp|json)$/i.test(p);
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

async function pruneOldChunksCache() {
  try {
    const cache = await caches.open(CHUNKS_CACHE);
    const keys = await cache.keys();
    if (keys.length <= MAX_CHUNKS_ENTRIES) return;
    const excess = keys.length - MAX_CHUNKS_ENTRIES;
    await Promise.all(keys.slice(0, excess).map((k) => cache.delete(k)));
  } catch {}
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
  let chunksCount = 0;
  let mediaCount = 0;
  try {
    const shell = await caches.open(SHELL_CACHE);
    shellCount = (await shell.keys()).length;
  } catch {}
  try {
    const chunks = await caches.open(CHUNKS_CACHE);
    chunksCount = (await chunks.keys()).length;
  } catch {}
  try {
    const media = await caches.open(MEDIA_CACHE);
    mediaCount = (await media.keys()).length;
  } catch {}
  return {
    type: 'SW_STATUS',
    version: CACHE_VERSION,
    shellCache: SHELL_CACHE,
    chunksCache: CHUNKS_CACHE,
    mediaCache: MEDIA_CACHE,
    shellCount,
    chunksCount,
    mediaCount,
    cachedCount: shellCount + chunksCount + mediaCount,
    offlineReady: shellCount > 0 || chunksCount > 0,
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

async function cacheBundlesFromHtml(html) {
  try {
    const chunksCache = await caches.open(CHUNKS_CACHE);
    const matches = [...html.matchAll(/(?:src|href)=["']([^"']*assets\/[^"']+\.(?:js|css))["']/g)];
    const bundleUrls = [...new Set(
      matches
        .map((m) => new URL(m[1], self.location.origin).href)
        .filter((u) => new URL(u).origin === self.location.origin && !u.includes('.vwa'))
    )];
    for (const u of bundleUrls) {
      const hit = await chunksCache.match(u);
      if (hit) continue;
      try {
        const res = await fetch(u);
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (res && res.ok && !ct.includes('text/html')) {
          await chunksCache.put(u, res.clone());
        }
      } catch {}
    }
  } catch {}
}

async function runPrewarmQueue(urls, concurrency, tag, runId) {
  const clean = [...new Set(
    (Array.isArray(urls) ? urls : [])
      .map((u) => {
        try {
          const parsed = new URL(String(u), self.location.origin);
          if (isPoseMedia(parsed) && parsed.searchParams.has('poseRetry')) return null;
          return parsed.origin === self.location.origin ? parsed.href : null;
        } catch {
          return null;
        }
      })
      .filter(Boolean)
  )];
  const total = clean.length;
  let downloaded = 0;
  let skipped = 0;
  let failed = 0;
  let cursor = 0;
  const workers = Math.max(1, Math.min(3, Number(concurrency) || 2));
  const mediaCache = await caches.open(MEDIA_CACHE);
  const chunksCache = await caches.open(CHUNKS_CACHE);

  const report = (done) => {
    notifyClients({
      type: 'PREWARM_PROGRESS',
      tag: tag || 'core',
      total,
      downloaded,
      skipped,
      failed,
      cached: downloaded + skipped,
      done,
    });
  };

  async function worker() {
    while (cursor < total && runId === activePrewarmId) {
      const target = clean[cursor++];
      const parsed = new URL(target);
      const isMedia = parsed.pathname.startsWith('/assets/voidwalker/') || parsed.pathname.startsWith('/icons/');
      const targetCache = isMedia ? mediaCache : chunksCache;
      const ticket = isPoseMedia(parsed) ? {} : null;
      if (ticket) posePrewarms.set(parsed.pathname, ticket);
      try {
        const hit = await targetCache.match(target);
        if (hit) {
          skipped++;
        } else {
          const res = await fetch(target);
          const ct = (res.headers.get('content-type') || '').toLowerCase();
          if (res && res.ok && (!ticket || res.status === 200) && !ct.includes('text/html')) {
            // fetch resolves at headers. Check ownership again only after the
            // final byte so a stalled stream cannot clobber a repaired key.
            const body = ticket ? await res.blob() : null;
            if (ticket && await targetCache.match(target)) {
              skipped++;
            } else if (ticket && (runId !== activePrewarmId || posePrewarms.get(parsed.pathname) !== ticket)) {
              failed++;
            } else {
              await targetCache.put(target, body ? new Response(body) : res.clone());
              downloaded++;
            }
          } else {
            failed++;
          }
        }
      } catch {
        failed++;
      } finally {
        if (ticket && posePrewarms.get(parsed.pathname) === ticket) posePrewarms.delete(parsed.pathname);
      }
      if ((downloaded + skipped + failed) % 3 === 0 || downloaded + skipped + failed === total) {
        report(false);
      }
    }
  }

  report(false);
  await Promise.all(Array.from({ length: workers }, () => worker()));
  if (runId === activePrewarmId) {
    report(true);
  }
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
          await cacheBundlesFromHtml(html);
        }
      } catch {}
      await cache.addAll([
        '/manifest.webmanifest',
        '/icons/cyber-alive-48-0d2fd7ad.png',
        '/icons/cyber-alive-180-11f41006.png',
        '/icons/cyber-alive-192-e0bba617.png',
        '/icons/cyber-alive-512-9fd8aeb0.png',
        '/icons/cyber-alive-mask-fb9497fd.png',
      ]).catch(() => {});
    }).catch(() => {}).then(() => requestSkipWaiting('install'))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const prunePromise = Promise.all([pruneStaleMediaCache(), pruneOldChunksCache()]).catch(() => {});
      try {
        const keys = await caches.keys();
        await Promise.all(
          keys
            .filter(
              (k) =>
                ((k.startsWith('voidwalker-pwa-') || k.startsWith('voidwalker-shell-') || k.startsWith('vw-shell-')) &&
                  k !== SHELL_CACHE) ||
                (k.startsWith('voidwalker-media-') && k !== MEDIA_CACHE) ||
                (k.startsWith('voidwalker-chunks-') && k !== CHUNKS_CACHE)
            )
            .map((k) => caches.delete(k).catch(() => false))
        );
      } catch {}
      if (self.clients && typeof self.clients.claim === 'function') {
        try {
          await self.clients.claim();
        } catch {}
      }
      await notifyClients({
        type: 'SW_ACTIVATED',
        version: CACHE_VERSION,
        shellCache: SHELL_CACHE,
        chunksCache: CHUNKS_CACHE,
        mediaCache: MEDIA_CACHE,
        offlineReady: true,
        reason: activationReason,
      });
      await prunePromise;
    })()
  );
});

self.addEventListener('message', (event) => {
  if (!isTrustedMessageEvent(event)) return;
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  if (data.type === 'SKIP_WAITING') {
    const expectedVersion =
      typeof data.expectedVersion === 'string' && data.expectedVersion.length > 0
        ? data.expectedVersion
        : typeof data.version === 'string' && data.version.length > 0
          ? data.version
          : null;
    if (
      expectedVersion &&
      CACHE_VERSION !== '__VW_CACHE_' + 'VERSION__' &&
      expectedVersion !== CACHE_VERSION
    ) {
      replyToMessage(event, {
        type: 'SKIP_WAITING_ACK',
        accepted: false,
        reason: 'version-mismatch',
        version: CACHE_VERSION,
        expectedVersion,
      });
      return;
    }
    const reason =
      typeof data.reason === 'string' && data.reason.length > 0
        ? data.reason
        : 'client-request';
    const skipPromise = requestSkipWaiting(reason).then(() => {
      replyToMessage(event, {
        type: 'SKIP_WAITING_ACK',
        accepted: true,
        reason,
        version: CACHE_VERSION,
        shellCache: SHELL_CACHE,
      });
    });
    if (typeof event.waitUntil === 'function') {
      event.waitUntil(skipPromise);
    }
    return;
  }
  if (data.type === 'CANCEL_PREWARM') {
    activePrewarmId++;
    return;
  }
  if (data.type === 'PREWARM_ASSETS' && Array.isArray(data.urls)) {
    const runId = ++activePrewarmId;
    const job = runPrewarmQueue(data.urls, data.concurrency, data.tag, runId);
    if (typeof event.waitUntil === 'function') {
      event.waitUntil(job);
    }
    return;
  }
  if (data.type === 'GET_STATUS') {
    const reply = collectSwStatus().then((status) => {
      replyToMessage(event, status);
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
  if (url.pathname.startsWith('/live/city/')) return;

  if (url.pathname === '/sw.js' || url.pathname === '/combat-preview.html' || url.pathname === '/grip-lab.html' || url.pathname === '/mocap-lab.html' || url.pathname === '/action-lab.html' || url.pathname === '/standard-34-motion-review.html' || url.pathname === '/split-body-630-review.html') {
    event.respondWith(
      fetch(new Request(req, { cache: 'no-store' })).catch(async () => {
        const cached = await caches.match(req);
        return cached || offlineResponse();
      })
    );
    return;
  }

  // Content-addressed & versioned game assets ('?v=<sha12>', daybar/*.vwc, v2/cast/*.vwc, v2/fit/*.vwc, icons):
  // Instant 0ms Cache-First from persistent MEDIA_CACHE — never re-download 15MB on repeat launches!
  if (url.pathname.startsWith('/assets/voidwalker/') || url.pathname.startsWith('/icons/')) {
    let bgWrite = null;
    const immutable = isImmutableMediaUrl(url) || url.pathname.startsWith('/icons/');
    const pose = isPoseMedia(url);
    if (pose) {
      posePrewarms.delete(url.pathname);
      // The client validates this body and replaces the exact original
      // entry. Never cache its transient URL or fall back across versions.
      if (url.searchParams.has('poseRetry') || req.cache === 'no-store') {
        event.respondWith(fetch(new Request(req, { cache: 'no-store' })));
        return;
      }
    }
    const responsePromise = (async () => {
      let cache;
      try { cache = await caches.open(MEDIA_CACHE); } catch { return fetch(req); }
      if (immutable) {
        if (url.searchParams.has('v')) {
          latestVersionByPath.set(url.pathname, url.search);
        }
        let exact;
        try { exact = await cache.match(req); } catch { return fetch(req); }
        if (exact) return exact;
        try {
          const res = await fetch(req);
          const ct = (res.headers.get('content-type') || '').toLowerCase();
          if (res && res.ok && (!pose || res.status === 200) && !ct.includes('text/html')) {
            if (pose) posePrewarms.delete(url.pathname);
            const copy = res.clone();
            bgWrite = cache
              .put(req, copy)
              .then(() => { if (url.searchParams.has('v')) scheduleStaleMediaPrune(); })
              .catch(() => {});
          }
          return res;
        } catch {
          const fallback = await cache.match(req, { ignoreSearch: true });
          if (fallback) return fallback;
          return offlineResponse();
        }
      }
      // OSM city geometry (/assets/voidwalker/osm/*.json, e.g. 2MB shanghai_west_v1.json):
      // Stale-While-Revalidate -> 0ms instant open from disk while silently refreshing updates in background!
      if (url.pathname.startsWith('/assets/voidwalker/osm/')) {
        const cached = await cache.match(req);
        const netRefresh = fetch(req)
          .then((res) => {
            const ct = (res.headers.get('content-type') || '').toLowerCase();
            if (res && res.ok && !ct.includes('text/html')) {
              cache.put(req, res.clone()).catch(() => {});
            }
            return res;
          })
          .catch(() => null);
        if (cached) {
          bgWrite = netRefresh;
          return cached;
        }
        const net = await netRefresh;
        return net || offlineResponse();
      }
      // Other unversioned mutable files (e.g. live review boards): Network-First with offline cache fallback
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
    })();
    event.respondWith(responsePromise);
    event.waitUntil(responsePromise.then(() => bgWrite).catch(() => {}));
    return;
  }

  // Hashed Vite JS/CSS chunks: Permanent Cache-First in CHUNKS_CACHE (survives across deploys!)
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.open(CHUNKS_CACHE).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const res = await fetch(req);
          const ct = (res.headers.get('content-type') || '').toLowerCase();
          if (res && res.ok && !ct.includes('text/html')) {
            cache.put(req, res.clone()).catch(() => {});
          }
          return res;
        } catch {
          return offlineResponse();
        }
      })
    );
    return;
  }

  // Instant-Open Navigation Boot (SPA root '/' or '/index.html' only):
  // If cached shell exists, race fresh network against 450ms deadline so slow/global/offline
  // launches open INSTANTLY from disk while silently refreshing HTML + new chunks in background!
  // Standalone pages (/review.html, /concepts.html, etc.) fall through to Network-First under their own URL.
  if (req.mode === 'navigate' && (url.pathname === '/' || url.pathname === '/index.html')) {
    const bgUpdate = fetch(new Request(req.url, { cache: 'no-cache' }))
      .then(async (res) => {
        if (res && res.ok) {
          const cloneForCache = res.clone();
          const cloneForParse = res.clone();
          const shell = await caches.open(SHELL_CACHE);
          await shell.put('/', cloneForCache.clone());
          await shell.put('/index.html', cloneForCache);
          cloneForParse.text().then((html) => cacheBundlesFromHtml(html)).catch(() => {});
          return res;
        }
        return null;
      })
      .catch(() => null);

    event.waitUntil(bgUpdate.catch(() => {}));
    event.respondWith(
      (async () => {
        const shell = await caches.open(SHELL_CACHE);
        const cached = (await shell.match('/')) || (await shell.match('/index.html')) || (await caches.match('/'));
        if (!cached) {
          const net = await bgUpdate;
          return net || offlineResponse();
        }
        const fastNet = await Promise.race([
          bgUpdate,
          new Promise((resolve) => setTimeout(() => resolve(null), NAV_NETWORK_FAST_RACE_MS)),
        ]);
        return fastNet || cached;
      })()
    );
    return;
  }

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(req);
        return cached || offlineResponse();
      })
  );
});
