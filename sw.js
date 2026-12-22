/* Seven Scop service worker: simpan semua file game supaya bisa main OFFLINE (lawan PC).
 * Mode online (Supabase) tetap butuh internet.
 * Naikkan VERSION setiap kali daftar file berubah supaya cache lama dibuang.
 */
const VERSION = 'v2';
const CACHE = 'sevenscop-' + VERSION;
const FILES = [
"/",
"style.css",
"manifest.webmanifest",
"game.js",
"capsa.js",
"domino.js",
"ludo.js",
"snake.js",
"capital.js",
"scatter_words.js",
"net.js",
"scatter.js",
"emote.js",
"music.js",
"assets/snd/boom.mp3",
"assets/snd/deal.mp3",
"assets/snd/hiihuu.mp3",
"assets/snd/lose.mp3",
"assets/snd/perfect.mp3",
"assets/snd/pow.mp3",
"assets/snd/win.mp3",
"assets/snd/yes.mp3",
"assets/img/apple-touch-icon.png",
"assets/img/capital_center.jpg",
"assets/img/deal.jpg",
"assets/img/deal_capital_v2.jpg",
"assets/img/deal_domino.jpg",
"assets/img/deal_ludo.jpg",
"assets/img/deal_scatter_v2.jpg",
"assets/img/deal_snake.jpg",
"assets/img/favicon.png",
"assets/img/icon-192.png",
"assets/img/icon-512.png",
"assets/img/logo.png",
"assets/img/lose.png",
"assets/img/menu.jpg",
"assets/img/win.png",
"assets/fonts/HeyComic.ttf",
"assets/fonts/HeyComic.woff"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(f => c.add(f).catch(() => null)))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sevenscop-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// file game (html/js/css): coba internet dulu supaya selalu versi terbaru, kalau offline pakai simpanan.
// gambar/suara/font: pakai simpanan dulu (cepat), sambil diperbarui di belakang.
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const isAsset = url.pathname.startsWith('/assets/');
  if (isAsset) {
    e.respondWith(caches.open(CACHE).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true });
      const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => null);
      return hit || (await net) || Response.error();
    }));
    return;
  }
  e.respondWith(fetch(req).then(r => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }
    return r;
  }).catch(async () => {
    const c = await caches.open(CACHE);
    return (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? c.match('/') : Response.error());
  }));
});
