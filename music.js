/* Musik latar Seven Scop: 4 lagu diputar acak bergantian. Tombol 🔊 di pojok kanan bawah untuk matikan/nyalakan.
 * Lagu diambil utuh (fetch) lalu diputar dari blob, supaya tersimpan service worker & tetap jalan saat offline.
 * Browser baru mengizinkan suara setelah pemain menyentuh layar, jadi musik mulai di sentuhan pertama.
 */
'use strict';
const MUSIC_FILES = ['fm_mirage', 'neon_nocturne', 'aquarium_after_hours', 'battle_of_the_bits'].map(n => `assets/music/${n}.mp3`);
const MUSIC_VOL = 0.32;
const MUSIC = { el: new Audio(), on: true, started: false, order: [], idx: 0, url: null, loading: false };
try { MUSIC.on = localStorage.getItem('sevenScop.music') !== 'off'; } catch (e) { }
MUSIC.el.volume = MUSIC_VOL;
MUSIC.el.preload = 'auto';

function musicShuffle() {
  const a = MUSIC_FILES.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  // jangan mengulang lagu terakhir di awal putaran berikutnya
  if (MUSIC.order.length && a[0] === MUSIC.order[MUSIC.order.length - 1]) a.push(a.shift());
  MUSIC.order = a; MUSIC.idx = 0;
}
async function musicPlayNext() {
  if (!MUSIC.on || MUSIC.loading) return;
  if (MUSIC.idx >= MUSIC.order.length) musicShuffle();
  const src = MUSIC.order[MUSIC.idx++];
  MUSIC.loading = true;
  try {
    const r = await fetch(src);
    if (!r.ok) throw new Error('gagal');
    const url = URL.createObjectURL(await r.blob());
    if (MUSIC.url) URL.revokeObjectURL(MUSIC.url);
    MUSIC.url = url; MUSIC.el.src = url;
    MUSIC.loading = false;
    if (MUSIC.on && !document.hidden) await MUSIC.el.play();
  } catch (e) {
    MUSIC.loading = false;
    // lagu ini belum tersimpan & sedang offline: coba lagu berikutnya sebentar lagi
    setTimeout(() => { if (MUSIC.on && MUSIC.el.paused) musicPlayNext(); }, 4000);
  }
}
MUSIC.el.addEventListener('ended', () => musicPlayNext());
function musicStart() {
  if (MUSIC.started || !MUSIC.on) return;
  MUSIC.started = true;
  musicShuffle(); musicPlayNext();
}
function musicSet(on) {
  MUSIC.on = on;
  try { localStorage.setItem('sevenScop.music', on ? 'on' : 'off'); } catch (e) { }
  if (on) { if (!MUSIC.started) musicStart(); else if (MUSIC.el.src) MUSIC.el.play().catch(() => { }); else musicPlayNext(); }
  else MUSIC.el.pause();
  musicIcon();
}
function musicIcon() {
  const b = document.getElementById('musicBtn'); if (!b) return;
  b.classList.toggle('off', !MUSIC.on);
  b.setAttribute('aria-label', MUSIC.on ? 'Matikan musik' : 'Nyalakan musik');
  b.innerHTML = MUSIC.on
    ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>'
    : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/></svg>';
}
(function musicInit() {
  const b = document.getElementById('musicBtn');
  if (b) {
    b.addEventListener('pointerdown', e => e.stopPropagation());
    b.addEventListener('click', e => { e.stopPropagation(); musicSet(!MUSIC.on); });
  }
  musicIcon();
  const first = () => { musicStart(); window.removeEventListener('pointerdown', first, true); window.removeEventListener('keydown', first, true); };
  window.addEventListener('pointerdown', first, true);
  window.addEventListener('keydown', first, true);
  // berhenti saat aplikasi/tab disembunyikan, lanjut saat kembali
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) MUSIC.el.pause();
    else if (MUSIC.on && MUSIC.started && MUSIC.el.src) MUSIC.el.play().catch(() => { });
  });
})();
