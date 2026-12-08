// PPR 2025 offline app — caches everything on first visit, then works without internet.
const CACHE = 'ppr2025-18494f3b87';
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./fonts/fonts.css", "./fonts/noto-sans-bengali-bengali-400-normal.woff2", "./fonts/noto-sans-bengali-bengali-600-normal.woff2", "./fonts/noto-sans-bengali-bengali-700-normal.woff2", "./fonts/noto-sans-bengali-latin-400-normal.woff2", "./fonts/noto-sans-bengali-latin-600-normal.woff2", "./fonts/noto-sans-bengali-latin-700-normal.woff2", "./fonts/noto-serif-bengali-bengali-700-normal.woff2", "./fonts/noto-serif-bengali-latin-700-normal.woff2", "./icons/apple-touch-icon.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (r.mode === 'navigate') {
    // newest version when online, cached copy when offline
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp)); return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r, {ignoreSearch: true}).then(m => m || fetch(r).then(res => {
    const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); return res; })));
});
