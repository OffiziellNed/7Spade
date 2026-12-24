/* Seven Scop — versi web (port dari versi Python/tkinter)
 * Semua digambar di satu <canvas> dengan ukuran dasar tetap, lalu diperbesar/diperkecil
 * mengikuti layar (seperti maximize di versi desktop).
 */
'use strict';

// ======================= DATA KARTU & ATURAN =======================
const SUITS = ['♠', '♥', '♦', '♣'];
const SUIT_ORDER = { '♠': 0, '♥': 1, '♦': 2, '♣': 3 };
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const RANK_VALUES = { A: [1, 14], 2: [2], 3: [3], 4: [4], 5: [5], 6: [6], 7: [7], 8: [8], 9: [9], 10: [10], J: [11], Q: [12], K: [13] };
const RANK_POINTS = { A: 15, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, J: 11, Q: 12, K: 13 };
const RANK_SORT = { A: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, J: 11, Q: 12, K: 13 };
const VAL_LABEL = { 1: 'A', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7', 8: '8', 9: '9', 10: '10', 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
const isRed = s => s === '♥' || s === '♦';
const cardKey = c => c.s + c.r;
const cardStr = c => c.r + c.s;

// ======================= TEKS (2 BAHASA) =======================
const TXT = {
  en: {
    suits: ['Spades', 'Hearts', 'Diamonds', 'Clubs'],
    new_game: 'New Game', options: 'Options', exit: 'Exit', back: '◄ Back',
    p2: '2 Players', p3: '3 Players', p4: '4 Players', language: 'Language', lang_now: 'Language: {lang}',
    menu_hint: '↑ ↓  choose   •   Enter  select   •   Esc  back',
    btn_menu: '◄ Back', btn_restart: '↻ Restart', sort_suit: 'Sort Suit', sort_rank: 'Sort Rank', settings: '⚙ Settings',
    last_card: 'LAST\nCARD', your_cards: 'YOUR CARDS',
    you: 'YOU', your_turn: 'YOUR TURN!', pick_green: 'PICK GREEN!', no68: 'NOT 6/8!',
    closed: 'CLOSED!', cheers: ['POW!', 'PERFECT!', 'YES!', 'BOOM!'], discard: 'DISCARD!',
    disc_info: '{name}\nDISCARD\n{card}',
    log_ready: 'Ready! Pick New Game from the main menu.',
    log_start: '{n}-player game - {name} starts with ♠7',
    log_play: '{name} plays {card}', log_disc: '{name} discards {card}',
    log_end: 'Game over! Winner: {name} ({pts}pts)',
    cant: 'Pick a green card', rule: "You can't discard a 6/8 yet!",
    ace_t: 'ACE', ace: 'Where does this Ace go?', ace_top: 'TOP  K → A', ace_bottom: 'BOTTOM  2 → A',
    win: 'YOU WIN!', lose: 'AWW, YOU LOST...', res_win: 'WINNER', res_lose: 'LOSER',
    click_close: 'click anywhere to close', dealing: 'DEALING CARDS', dealing_dom: 'SHUFFLING TILES', loading: 'Loading',
    cheer_lose: "DON'T GIVE UP,\nYOU PLAYED GREAT!", cheer_win: 'EXCELLENT!',
    quit_t: 'MAIN MENU', quit: 'Back to the main menu?\nThis game will end.', yes: 'YES', no: 'NO',
    set_title: '⚙ TOON SETTINGS', set_anim: 'Animations on', set_fx: 'Stars & comic text',
    set_bob: 'Wobble green/orange cards', set_sound: 'Sound on', set_speed: 'Animation speed:', ok: 'OK!',
    speed_names: { Lambat: 'Slow', Normal: 'Normal', Cepat: 'Fast' },
    bye: 'THANKS FOR PLAYING!\nClose this tab to exit.',
    rotate: 'Rotate your phone to landscape',
  },
  id: {
    suits: ['Sekop', 'Hati', 'Wajik', 'Keriting'],
    new_game: 'Main Baru', options: 'Pengaturan', exit: 'Keluar', back: '◄ Kembali',
    p2: '2 Pemain', p3: '3 Pemain', p4: '4 Pemain', language: 'Bahasa', lang_now: 'Bahasa: {lang}',
    menu_hint: '↑ ↓  pilih   •   Enter  oke   •   Esc  kembali',
    btn_menu: '◄ Kembali', btn_restart: '↻ Main Lagi', sort_suit: 'Sort Warna', sort_rank: 'Sort Angka', settings: '⚙ Setelan',
    last_card: 'KARTU\nTERAKHIR', your_cards: 'KARTU KAMU',
    you: 'KAMU', your_turn: 'GILIRANMU!', pick_green: 'PILIH HIJAU!', no68: '6/8 JANGAN!',
    closed: 'TUTUP!', cheers: ['POW!', 'MANTAP!', 'YES!', 'BOOM!'], discard: 'BUANG!',
    disc_info: '{name}\nBUANG\n{card}',
    log_ready: 'Siap! Pilih Main Baru di menu utama.',
    log_start: 'Game {n} pemain - {name} mulai ♠7',
    log_play: '{name} main {card}', log_disc: '{name} buang {card}',
    log_end: 'Selesai! Menang: {name} ({pts}pts)',
    cant: 'Pilih hijau', rule: 'Gak boleh buang 6/8 dulu!',
    ace_t: 'AS', ace: 'As ini mau ditaruh di mana?', ace_top: 'ATAS  K → As', ace_bottom: 'BAWAH  2 → As',
    win: 'KAMU MENANG!', lose: 'YAAH, KALAH...', res_win: 'MENANG', res_lose: 'KALAH',
    click_close: 'klik di mana saja untuk tutup', dealing: 'KARTU DIBAGIKAN', dealing_dom: 'BATU DIKOCOK', loading: 'Memuat',
    cheer_lose: 'JANGAN PATAH SEMANGAT,\nKAMU SUDAH BERMAIN BAGUS!', cheer_win: 'ISTIMEWA!',
    quit_t: 'MENU UTAMA', quit: 'Balik ke menu utama?\nGame ini akan berakhir.', yes: 'YA', no: 'TIDAK',
    set_title: '⚙ SETELAN TOON', set_anim: 'Animasi aktif', set_fx: 'Efek bintang & teks komik',
    set_bob: 'Kartu hijau/orange goyang', set_sound: 'Suara aktif', set_speed: 'Kecepatan animasi:', ok: 'OKE!',
    speed_names: { Lambat: 'Lambat', Normal: 'Normal', Cepat: 'Cepat' },
    bye: 'TERIMA KASIH SUDAH MAIN!\nTutup tab ini untuk keluar.',
    rotate: 'Putar HP kamu ke posisi miring',
  },
};
const LANG_NAMES = { en: 'English', id: 'Bahasa Indonesia' };

// ======================= WARNA & UKURAN =======================
const INK = '#1d1d2c', BAR = '#2e2048', BAR2 = '#3e2d5c';
const SKY_TOP = '#8e90d8', SKY_MID = '#9a6fa8', SKY_LOW = '#c98a86', FLOOR = '#3a2850', LAMP = '#ffb98a';
const PANEL = '#124a12', PANEL_H = '#124a12', PANEL_LINE = '#3fcf86', SLOT = '#2f7d34';   // hijau papan semua game
const FACE = '#fffaf0', DISC_FACE = '#ffd8c2', RED = '#e63946', PLAY_C = '#7bed6a', DISC_C = '#ff9f43', ACE_C = '#ffc2d1';
const DIM_FACE = '#cfd3d6', DIM_INK = '#7a7f85', SKY = '#4cc9f0', PINK = '#ff5d8f', YEL = '#ffd93d', PURP = '#9b5de5';
const PARTY = [YEL, PINK, SKY, PURP, PLAY_C, DISC_C, '#ffffff'];
const FONT = '"Hey Comic","Comic Sans MS","Chalkboard SE",cursive';
const SPEEDS = { Lambat: 0.6, Normal: 1.0, Cepat: 1.8 };

// papan main (ukuran dasar)
const CW = 1360, CH = 770;
const BOARD_BOX = [20, 14, 1110, 500], RIGHT_BOX = [1130, 14, 1340, 500], HAND_BOX = [20, 514, 1340, 760];
const BCARD_W = 58, BCARD_H = 82, ROW_Y = [89, 201, 313, 425], ROW_X0 = 190, ROW_STEP = 66;
const HAND_W = 62, HAND_H = 88, HAND_STEP = 70, SUIT_GAP = 16;
const HAND_CX = (HAND_BOX[0] + HAND_BOX[2]) / 2;
const LAST_C = [1235, 262], LAST_W = 112, LAST_H = 156;
// 7 Spade: panel kanan berisi lawan (P2, P3, P4) bertumpuk dari atas ke bawah
function sevenSeat(i) {
  const k = ST.players.length - 1, top = RIGHT_BOX[1] + 12, h = (RIGHT_BOX[3] - RIGHT_BOX[1] - 24) / Math.max(1, k);
  return [(RIGHT_BOX[0] + RIGHT_BOX[2]) / 2, top + h * (i - 1) + h / 2, h];
}
// judul panel kartu: "<USERNAME> CARDS" (kalau belum ada username -> "YOUR CARDS"/"KARTU KAMU")
function youCardsLabel() {
  let nm = '';
  try { nm = (typeof NET !== 'undefined' && NET.on && ST.players[0]) ? ST.players[0].name : netSavedName(); } catch (e) { }
  return nm ? (nm + ' CARDS').toUpperCase() : t('your_cards');
}
const YOU_X = 140;          // judul "KARTU KAMU" (di kirinya ada tempat emoticon)
const SEVEN_STATS = [1090, 534, HAND_BOX[2] - 18, HAND_BOX[3] - 18];          // panel skor besar di kanan bawah
const SEVEN_DEAD = () => [(SEVEN_STATS[0] + SEVEN_STATS[2]) / 2 + 52, SEVEN_STATS[3] - 30];   // 💀 kartu buangan kamu
// halaman depan & layar bagi kartu (ukuran dasar)
const MW = 1380, MH = 890;
const MENU_X = 300, MENU_Y0 = 430, MENU_STEP = 86, MENU_BW = 340, MENU_BH = 64;
const LOGO_H = 280, LOGO_Y = 180;
const DEAL_MS = 5000;
const OV_CHAR_H = 450, CHAR_TRIM_R = { win: 0, lose: 22 }, OV_RADIUS = 22;

// posisi tombol menu: tiap tombol boleh punya baris (row) & kolom (col) sendiri
// tombol back berbentuk ikon di sudut kiri atas layar (ukuran layar -> koordinat menu)
function menuCorner() {
  const R = COMPACT ? 28 : 32, cx = SAFE.l + 22 + R, cy = SAFE.t + 22 + R;
  return [(cx - view.ox) / view.s, (cy - view.oy) / view.s, R / view.s];
}
function menuPos(i) {
  if (ST.menuItems[i].corner) { const [x, y, r] = menuCorner(); return [x, y, r * 2]; }
  const it = ST.menuItems[i], row = it.row !== undefined ? it.row : i, w = it.w || MENU_BW;
  const x = it.col ? MENU_X + MENU_BW / 2 + 40 + w / 2 : MENU_X;      // kolom kanan (Domino) di samping tombol utama
  return [x, menuY0() + row * menuStep(), w];
}
// menu 5 baris (ada Online): tombol sedikit lebih rapat & pendek supaya tetap muat di HP
const menuRows = () => ST.menuItems.reduce((m, it, i) => it.corner ? m : Math.max(m, (it.row !== undefined ? it.row : i) + 1), 0);
const menuStep = () => menuRows() > 4 ? 70 : MENU_STEP;
const menuY0 = () => menuRows() > 4 ? MENU_Y0 - 18 : MENU_Y0;
const menuBH = () => menuRows() > 4 ? 56 : MENU_BH;
const menuRow = i => { const it = ST.menuItems[i]; return it.row !== undefined ? it.row : i; };
const menuCol = i => ST.menuItems[i].col || 0;

const slotPos = (s, v) => [ROW_X0 + (v - 1) * ROW_STEP, ROW_Y[SUIT_ORDER[s]]];

// ======================= ALAT BANTU =======================
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const easeInOut = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOutBack = (t, s = 1.70158) => { t -= 1; return t * t * ((s + 1) * t + s) + 1; };
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const now = () => performance.now();
const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);

// ======================= SETELAN (disimpan di browser) =======================
const SET_KEY = 'sevenScop.settings';
const S = {
  lang: (navigator.language || 'en').toLowerCase().startsWith('id') ? 'id' : 'en',
  speed: 'Normal', anim: true, fx: true, bob: true, sound: true,
};
try { Object.assign(S, JSON.parse(localStorage.getItem(SET_KEY) || '{}')); } catch (e) { /* abaikan */ }
function saveSettings() { try { localStorage.setItem(SET_KEY, JSON.stringify(S)); } catch (e) { /* abaikan */ } }
const t = (k, o) => { const v = (TXT[S.lang] || TXT.en)[k]; return o ? fmt(v, o) : v; };
const mult = () => SPEEDS[S.speed] || 1;
const dur = ms => S.anim ? ms / mult() : 0;

// ======================= ASET =======================
const IMG = {};
for (const [k, f] of Object.entries({ menu: 'menu.jpg', deal: 'deal.jpg', dealDomino: 'deal_domino.jpg', dealLudo: 'deal_ludo.jpg', dealScatter: 'deal_scatter_v2.jpg', dealSnake: 'deal_snake.jpg', logo: 'logo.png', win: 'win.png', lose: 'lose.png' })) {
  const im = new Image(); im.src = 'assets/img/' + f; IMG[k] = im;
}
const SND = {};
for (const k of ['deal', 'pow', 'perfect', 'yes', 'boom', 'win', 'lose', 'hiihuu']) {
  const a = new Audio('assets/snd/' + k + '.mp3'); a.preload = 'auto'; SND[k] = a;
}
const CHEER_SND = ['pow', 'perfect', 'yes', 'boom'];
function stopSound() { for (const a of Object.values(SND)) { try { a.pause(); a.currentTime = 0; } catch (e) { } } }
let audioUnlocked = false;
function unlockAudio() {
  if (audioUnlocked) return; audioUnlocked = true;
  for (const a of Object.values(SND)) {
    try {
      a._unlocking = true; a.muted = true;
      const p = a.play();
      const fin = () => { if (a._unlocking) { a.pause(); a.currentTime = 0; } a._unlocking = false; a.muted = false; };
      if (p && p.then) p.then(fin).catch(fin); else fin();
    } catch (e) { }
  }
}
function playSound(k) {
  if (!S.sound || !SND[k]) return;
  stopSound();
  SND[k]._unlocking = false; SND[k].muted = false;
  try { SND[k].currentTime = 0; const p = SND[k].play(); if (p && p.catch) p.catch(() => { }); } catch (e) { }
}
const imgReady = im => im && im.complete && im.naturalWidth > 0;

// ======================= KANVAS & SKALA =======================
const cv = document.getElementById('stage');
const ctx = cv.getContext('2d');
const topbar = document.getElementById('topbar');
const logEl = document.getElementById('log');
let DPR = 1, VW = 0, VH = 0;
// transform aktif: koordinat dasar -> layar
const view = { s: 1, ox: 0, oy: 0 };

// mode HP: COMPACT = HP posisi miring (bar di samping), PORTRAIT = HP posisi tegak (minta diputar)
let COMPACT = false, PORTRAIT = false;
const SAFE = { t: 0, r: 0, b: 0, l: 0 };
function readSafe() {
  const cs = getComputedStyle(document.getElementById('safe'));
  SAFE.t = parseFloat(cs.paddingTop) || 0; SAFE.r = parseFloat(cs.paddingRight) || 0;
  SAFE.b = parseFloat(cs.paddingBottom) || 0; SAFE.l = parseFloat(cs.paddingLeft) || 0;
}
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  // ukuran layar yang BENAR-BENAR kelihatan (di HP, bar alamat browser tidak ikut dihitung)
  const vv = window.visualViewport;
  VW = Math.round(vv ? vv.width : window.innerWidth); VH = Math.round(vv ? vv.height : window.innerHeight);
  cv.width = Math.round(VW * DPR); cv.height = Math.round(VH * DPR);
  // ukuran tampil kanvas dikunci sama persis -> gambar tidak melar/terpotong
  cv.style.width = VW + 'px'; cv.style.height = VH + 'px';
  const small = Math.min(VW, VH) <= 560;
  const wasC = COMPACT;
  COMPACT = small && VW > VH; PORTRAIT = small && VH >= VW;
  document.body.classList.toggle('compact', COMPACT);
  document.body.classList.toggle('portrait', PORTRAIT);
  readSafe();
  if (wasC !== COMPACT && typeof applyLang === 'function') { applyLang(); if (ST.players.length) layoutHand(); }
}
window.addEventListener('resize', resize);
if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
window.addEventListener('orientationchange', () => setTimeout(resize, 200));

function fitView(bw, bh, area, alignX = 0.5, bx0 = 0, by0 = 0) {
  const s = Math.max(0.2, Math.min(area.w / bw, area.h / bh));
  view.s = s; view.ox = area.x + (area.w - bw * s) * alignX - bx0 * s; view.oy = area.y + (area.h - bh * s) / 2 - by0 * s;
  ctx.setTransform(DPR * s, 0, 0, DPR * s, DPR * view.ox, DPR * view.oy);
}
function screenTransform() { ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
const toBase = (x, y) => [(x - view.ox) / view.s, (y - view.oy) / view.s];
// area kelihatan dalam koordinat dasar
const visibleBase = () => [-view.ox / view.s, -view.oy / view.s, (VW - view.ox) / view.s, (VH - view.oy) / view.s];

// ======================= ALAT GAMBAR TOON =======================
function rrPath(x1, y1, x2, y2, r) {
  r = Math.max(0, Math.min(r, (x2 - x1) / 2, (y2 - y1) / 2));
  ctx.beginPath();
  ctx.moveTo(x1 + r, y1); ctx.lineTo(x2 - r, y1); ctx.quadraticCurveTo(x2, y1, x2, y1 + r);
  ctx.lineTo(x2, y2 - r); ctx.quadraticCurveTo(x2, y2, x2 - r, y2);
  ctx.lineTo(x1 + r, y2); ctx.quadraticCurveTo(x1, y2, x1, y2 - r);
  ctx.lineTo(x1, y1 + r); ctx.quadraticCurveTo(x1, y1, x1 + r, y1); ctx.closePath();
}
function polyPath(pts) { ctx.beginPath(); ctx.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]); ctx.closePath(); }
function starPts(cx, cy, r1, r2, n = 5, rot = 0) {
  const p = [];
  for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1, a = rot + Math.PI * i / n - Math.PI / 2; p.push(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
  return p;
}
const font = px => `bold ${Math.max(6, px)}px ${FONT}`;
// teks bergaris tepi (outline) + banyak baris
function text(str, x, y, size, fill, { stroke = 0, align = 'center', base = 'middle', lh = 1.32, strokeColor = INK } = {}) {
  ctx.font = font(size); ctx.textAlign = align; ctx.textBaseline = base === 'top' ? 'top' : 'middle';
  const lines = String(str).split('\n'), L = size * lh;
  let y0 = base === 'top' ? y : y - (lines.length - 1) * L / 2;
  for (const ln of lines) {
    if (stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = stroke * 2.2; ctx.strokeStyle = strokeColor; ctx.strokeText(ln, x, y0); }
    ctx.fillStyle = fill; ctx.fillText(ln, x, y0); y0 += L;
  }
}
const measure = (str, size) => { ctx.font = font(size); return Math.max(...String(str).split('\n').map(l => ctx.measureText(l).width)); };

function toonPanel(x1, y1, x2, y2, fill) {
  rrPath(x1 + 6, y1 + 7, x2 + 6, y2 + 7, 22); ctx.fillStyle = INK; ctx.fill();
  rrPath(x1, y1, x2, y2, 22); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineCap = 'round'; ctx.lineWidth = 5; ctx.strokeStyle = PANEL_LINE;
  ctx.beginPath(); ctx.moveTo(x1 + 22, y1 + 11); ctx.lineTo(x1 + 90, y1 + 11); ctx.stroke();
  ctx.fillStyle = PANEL_LINE; ctx.beginPath(); ctx.arc(x1 + 103.5, y1 + 11.5, 3.5, 0, Math.PI * 2); ctx.fill();
}

// panel berpola belah ketupat emas tipis (tanpa lis). Dasar: ungu tua, atau warna lain lewat 'base' (7 Spade: kartu kamu & lawan)
const GOLD = '#d8b35c';
var FANCY_BASE = '#2f2350';                       // warna dasar panel berpola emas
function fancyPanel(x1, y1, x2, y2, base = FANCY_BASE) {
  rrPath(x1 + 6, y1 + 7, x2 + 6, y2 + 7, 22); ctx.fillStyle = INK; ctx.fill();
  rrPath(x1, y1, x2, y2, 22); ctx.fillStyle = base; ctx.fill();
  ctx.save(); rrPath(x1, y1, x2, y2, 22); ctx.clip();
  // vinyet halus di tepi
  const gr = ctx.createRadialGradient((x1 + x2) / 2, (y1 + y2) / 2, 10, (x1 + x2) / 2, (y1 + y2) / 2, Math.max(x2 - x1, y2 - y1) * 0.7);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(8,4,16,0.45)');
  ctx.fillStyle = gr; ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
  // pola belah ketupat
  const step = 34, H = y2 - y1;
  ctx.beginPath();
  for (let d = -H; d <= x2 - x1 + H; d += step) {
    ctx.moveTo(x1 + d, y1); ctx.lineTo(x1 + d + H, y2);
    ctx.moveTo(x1 + d, y1); ctx.lineTo(x1 + d - H, y2);
  }
  ctx.lineWidth = 1.2; ctx.strokeStyle = 'rgba(216,179,92,0.08)'; ctx.stroke();
  // titik emas kecil di tiap persilangan
  ctx.fillStyle = 'rgba(216,179,92,0.17)';
  for (let yy = y1; yy <= y2; yy += step / 2) for (let xx = x1 + ((Math.round((yy - y1) / (step / 2)) % 2) ? step / 2 : 0); xx <= x2; xx += step) {
    ctx.beginPath(); ctx.arc(xx, yy, 1.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  rrPath(x1, y1, x2, y2, 22); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
}

// bingkai kayu walnut di sekeliling papan (x1..y2 = papan dalam, F = tebal bingkai)
function woodFrame(x1, y1, x2, y2, F, r = 26) {
  rrPath(x1 - F + 7, y1 - F + 8, x2 + F + 7, y2 + F + 8, r); ctx.fillStyle = INK; ctx.fill();
  const wood = ctx.createLinearGradient(x1 - F, y1 - F, x2 + F, y2 + F);
  wood.addColorStop(0, '#8a5530'); wood.addColorStop(0.5, '#6b3d20'); wood.addColorStop(1, '#4e2a14');
  rrPath(x1 - F, y1 - F, x2 + F, y2 + F, r); ctx.fillStyle = wood; ctx.fill(); ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.save(); rrPath(x1 - F, y1 - F, x2 + F, y2 + F, r); ctx.clip();
  ctx.strokeStyle = 'rgba(30,12,4,0.18)'; ctx.lineWidth = 1;
  for (let k = 0; k < 26; k++) { const yy = y1 - F + (k + 0.5) * ((y2 - y1 + 2 * F) / 26); ctx.beginPath(); ctx.moveTo(x1 - F, yy); ctx.bezierCurveTo(x1 + (x2 - x1) / 3, yy + 4 * Math.sin(k), x1 + 2 * (x2 - x1) / 3, yy - 4 * Math.cos(k), x2 + F, yy); ctx.stroke(); }
  ctx.restore();
  rrPath(x1 - F + 3, y1 - F + 3, x2 + F - 3, y2 + F - 3, r - 3); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,220,170,0.25)'; ctx.stroke();
}

function drawCard(cx, cy, w, h, card, { mode = 'full', face = FACE, dim = false, shadow = true } = {}) {
  const x1 = cx - w / 2, y1 = cy - h / 2, x2 = cx + w / 2, y2 = cy + h / 2, r = Math.min(w, h) * 0.2;
  let col = isRed(card.s) ? RED : INK, line = INK;
  if (dim) { col = DIM_INK; face = DIM_FACE; line = '#4a4a55'; }
  if (shadow) { rrPath(x1 + 4, y1 + 5, x2 + 4, y2 + 5, r); ctx.fillStyle = INK; ctx.fill(); }
  rrPath(x1, y1, x2, y2, r); ctx.fillStyle = face; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = line; ctx.stroke();
  if (w < h * 0.35) return;
  const fs1 = Math.max(6, h * 0.2), fs2 = Math.max(6, h * 0.42);
  text(card.r, x1 + w * 0.25, y1 + h * 0.15, fs1, col);
  text(card.s, cx, cy + h * 0.07, fs2, col);
  if (mode === 'big') text(card.r, x2 - w * 0.25, y2 - h * 0.15, fs1, col);
}
function drawBack(cx, cy, w, h) {
  const x1 = cx - w / 2, y1 = cy - h / 2, x2 = cx + w / 2, y2 = cy + h / 2, r = Math.min(w, h) * 0.2;
  rrPath(x1 + 4, y1 + 5, x2 + 4, y2 + 5, r); ctx.fillStyle = INK; ctx.fill();
  rrPath(x1, y1, x2, y2, r); ctx.fillStyle = PURP; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  if (w > 16) {
    ctx.setLineDash([4, 3]); rrPath(x1 + 6, y1 + 6, x2 - 6, y2 - 6, r * 0.6); ctx.lineWidth = 2; ctx.strokeStyle = YEL; ctx.stroke(); ctx.setLineDash([]);
    const rr = Math.min(w, h) * 0.22; polyPath(starPts(cx, cy, rr, rr * 0.45)); ctx.fillStyle = YEL; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  }
}

// ikon jenis kartu sebagai bentuk vektor (rapi di semua HP, tidak tergantung font)
function suitPath(s, cx, cy, S) {
  const r = S / 2;
  ctx.beginPath();
  if (s === '♥') {
    ctx.moveTo(cx, cy + r * 0.92);
    ctx.bezierCurveTo(cx - r * 1.25, cy + r * 0.05, cx - r * 0.95, cy - r * 1.05, cx, cy - r * 0.42);
    ctx.bezierCurveTo(cx + r * 0.95, cy - r * 1.05, cx + r * 1.25, cy + r * 0.05, cx, cy + r * 0.92);
  } else if (s === '♦') {
    ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * 0.72, cy); ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r * 0.72, cy);
  } else if (s === '♠') {
    ctx.moveTo(cx, cy - r);
    ctx.bezierCurveTo(cx + r * 0.35, cy - r * 0.55, cx + r * 1.15, cy - r * 0.15, cx + r * 0.85, cy + r * 0.38);
    ctx.bezierCurveTo(cx + r * 0.62, cy + r * 0.72, cx + r * 0.18, cy + r * 0.62, cx + r * 0.08, cy + r * 0.42);
    ctx.lineTo(cx + r * 0.32, cy + r); ctx.lineTo(cx - r * 0.32, cy + r); ctx.lineTo(cx - r * 0.08, cy + r * 0.42);
    ctx.bezierCurveTo(cx - r * 0.18, cy + r * 0.62, cx - r * 0.62, cy + r * 0.72, cx - r * 0.85, cy + r * 0.38);
    ctx.bezierCurveTo(cx - r * 1.15, cy - r * 0.15, cx - r * 0.35, cy - r * 0.55, cx, cy - r);
  } else {                       // ♣
    const cr = r * 0.4;
    ctx.arc(cx, cy - r * 0.48, cr, 0, Math.PI * 2);
    ctx.moveTo(cx - r * 0.42 + cr, cy + r * 0.08); ctx.arc(cx - r * 0.42, cy + r * 0.08, cr, 0, Math.PI * 2);
    ctx.moveTo(cx + r * 0.42 + cr, cy + r * 0.08); ctx.arc(cx + r * 0.42, cy + r * 0.08, cr, 0, Math.PI * 2);
    ctx.moveTo(cx - r * 0.1, cy); ctx.lineTo(cx + r * 0.1, cy); ctx.lineTo(cx + r * 0.32, cy + r); ctx.lineTo(cx - r * 0.32, cy + r); ctx.closePath();
  }
  ctx.closePath();
}
function drawSuit(s, cx, cy, size, fill) {
  ctx.save(); ctx.lineJoin = 'round';
  suitPath(s, cx + 3, cy + 4, size); ctx.fillStyle = 'rgba(29,29,44,0.55)'; ctx.fill('nonzero');      // bayangan
  suitPath(s, cx, cy, size); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();  // garis tepi hitam
  ctx.fillStyle = fill; ctx.fill('nonzero');
  ctx.restore();
}

// pita miring ala toon
function ribbonSize(str, px) { return [measure(str, px) + 60, str.split('\n').length * px * 1.3 + 34]; }
function drawRibbon(cx, cy, scale, angle, r) {
  if (scale < 0.06) return;
  let [w, h] = ribbonSize(r.text, r.px); w *= scale; h *= scale;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-angle * Math.PI / 180);
  const x1 = -w / 2, y1 = -h / 2, x2 = w / 2, y2 = h / 2, e = 18 * scale, m = 4 * scale;
  const ends = [x1 - e, y1 + 8 * scale, x2 + e, y1 + 8 * scale, x2 + m, 4 * scale, x2 + e, y2 + 8 * scale, x1 - e, y2 + 8 * scale, x1 - m, 4 * scale];
  ctx.save(); ctx.translate(6, 7); polyPath(ends); ctx.fillStyle = INK; ctx.fill(); rrPath(x1, y1, x2, y2, 14 * scale); ctx.fill(); ctx.restore();
  polyPath(ends); ctx.fillStyle = r.tail; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
  rrPath(x1, y1, x2, y2, 14 * scale); ctx.fillStyle = r.fill; ctx.fill(); ctx.lineWidth = 4; ctx.stroke();
  ctx.lineCap = 'round'; ctx.lineWidth = 4; ctx.strokeStyle = '#fff';
  ctx.beginPath(); ctx.moveTo(x1 + 18 * scale, y1 + 11 * scale); ctx.lineTo(x1 + 60 * scale, y1 + 11 * scale); ctx.stroke();
  text(r.text, 0, 2 * scale, r.px * scale, r.tcol, { stroke: r.stroke });
  ctx.restore();
}

// ======================= TWEEN & JADWAL =======================
let tweens = [];
function tween(ms, fn, done) {
  const d = dur(ms);
  if (d <= 0) { fn(1); if (done) done(); return; }
  tweens.push({ t0: now(), d, fn, done });
}
function runTweens() {
  const tnow = now(), list = tweens; tweens = [];
  const keep = [];
  for (const tw of list) {
    const p = Math.min(1, (tnow - tw.t0) / tw.d);
    tw.fn(p);
    if (p >= 1) { if (tw.done) tw.done(); } else keep.push(tw);
  }
  tweens = keep.concat(tweens);
}
// setTimeout yang batal sendiri kalau game sudah diganti
let GEN = 0;
function later(ms, fn) { const g = GEN; setTimeout(() => { if (g === GEN) fn(); }, ms); }

// ======================= STATE =======================
const ST = {
  scene: 'intro', introT0: 0, introDone: false, mode: 'seven',   // mode: 'seven' (7 Spade) atau 'capsa' (Capsa Banting)
  // game
  players: [], board: {}, current: 0, isFirst: true, active: false, busy: false, sort: 'warna',
  last: null, lastAnim: null, hidden: null, pop: null, fly: null, fx: [], comics: [],
  hand: [], hover: -1, wiggle: {}, dialog: null, overlay: null, pointer: [-1, -1],
  // menu
  menuItems: [], menuState: [], menuSel: 0, menuHeader: null, menuT0: 0, menuPending: false, floaters: [], bye: null,
  // bagi kartu
  dealT0: 0, dealN: 4, dealTok: 0,
};

function logLine(s) {
  const d = document.createElement('div'); d.textContent = s; logEl.appendChild(d);
  while (logEl.childNodes.length > 60) logEl.removeChild(logEl.firstChild);
  logEl.scrollTop = logEl.scrollHeight;
}

// ======================= LOGIKA GAME =======================
function getPlayable(hand) {
  const res = [];
  for (const c of hand) {
    const vals = RANK_VALUES[c.r];
    if (ST.isFirst) { if (c.s === '♠' && c.r === '7') res.push({ c, target: 7 }); continue; }
    const b = ST.board[c.s];
    if (!b.has7) { if (c.r === '7') res.push({ c, target: 7 }); }
    else {
      if (!b.lowClosed && vals.includes(b.low - 1)) res.push({ c, target: b.low - 1 });
      if (!b.highClosed && vals.includes(b.high + 1)) res.push({ c, target: b.high + 1 });
    }
  }
  return res;
}
function getDiscardable(hand) { const n = hand.filter(c => c.r !== '6' && c.r !== '8'); return n.length ? n : hand.slice(); }
const points = p => p.dead.concat(p.hand).reduce((a, c) => a + RANK_POINTS[c.r], 0);

function startGame(n) {
  GEN++; tweens = []; stopSound();
  ST.mode = 'seven';
  ST.dialog = null; ST.overlay = null; ST.fly = null; ST.pop = null; ST.hidden = null; ST.fx = []; ST.comics = []; ST.wiggle = {};
  let deck = []; for (const s of SUITS) for (const r of RANKS) deck.push({ s, r });
  deck = netShuffled(deck);
  ST.players = [];
  for (let i = 0; i < n; i++) ST.players.push({ name: i === 0 ? `P1-${t('you')}` : `PC ${i}`, hand: [], dead: [], human: i === 0 });
  deck.forEach((c, i) => ST.players[i % n].hand.push(c));
  netSeatPlayers();
  ST.board = {}; for (const s of SUITS) ST.board[s] = { has7: false, low: 7, high: 7, lowClosed: false, highClosed: false, placed: new Set() };
  ST.isFirst = true; ST.active = true; ST.busy = false; ST.last = null; ST.lastAnim = null;
  let starter = ST.players.findIndex(p => p.hand.some(c => c.s === '♠' && c.r === '7'));
  ST.current = Math.max(0, starter);
  logLine(t('log_start', { n, name: ST.players[ST.current].name }));
  dealAnim([565, 257], i => i === 0 ? [HAND_CX, 650, HAND_W, HAND_H] : [sevenSeat(i)[0], sevenSeat(i)[1], 34, 48], 'card', () => {
    ST.busy = false; refresh();
    netTurn(scheduleBot, () => comic(HAND_CX, 512, t('your_turn'), SKY, 24));
  });
}

function scheduleBot() { later(S.anim ? 650 / mult() : 300, botTurn); }

function refresh() { layoutHand(); updateScores(); }

function cardOrigin(pi, card) {
  if (pi === 0) { const h = ST.hand.find(h => cardKey(h.c) === cardKey(card)); if (h) return [h.x, h.y + h.off, h.w, h.h]; }
  const [x, y] = sevenSeat(pi); return [x, y, 34, 48];
}

function playCard(pi, card, target) {
  netOut(pi, 'play', { c: cardKey(card), t: target });
  const p = ST.players[pi], b = ST.board[card.s], g = GEN;
  ST.busy = true;
  const start = cardOrigin(pi, card);
  const dest = b.has7 ? target : 7;
  p.hand = p.hand.filter(c => cardKey(c) !== cardKey(card));
  refresh();
  const [dx, dy] = slotPos(card.s, dest);
  fly(start, [dx, dy, BCARD_W, BCARD_H], card, !p.human, 'big', dest === 1 || dest === 14 ? ACE_C : FACE, () => {
    if (g !== GEN) return;
    if (!b.has7) { b.has7 = true; b.low = 7; b.high = 7; b.placed.add(7); }
    else if (target < 7) { b.low = target; b.placed.add(target); if (target === 1) b.lowClosed = true; }
    else if (target > 7) { b.high = target; b.placed.add(target); if (target === 14) b.highClosed = true; }
    ST.isFirst = false;
    popCard(card.s, dest);
    burst(dx, dy, 12, 'star');
    if (dest === 1 || dest === 14) comic(dx, dy - 52, t('closed'), PINK, 22);
    else if (p.human) { const i = Math.floor(Math.random() * 4); comic(dx, dy - 52, t('cheers')[i], RED, 22); playSound(CHEER_SND[i]); }
    ST.last = { card, kind: 'play', name: p.name };
    tween(380, k => ST.lastAnim = { scale: lerp(0.55, 1, easeOutBack(k)), dx: 0 }, () => ST.lastAnim = null);
    logLine(t('log_play', { name: p.name, card: cardStr(card) }));
    later(dur(240), nextTurn);
  });
}

function discardCard(pi, card) {
  netOut(pi, 'disc', { c: cardKey(card) });
  const p = ST.players[pi], g = GEN;
  ST.busy = true;
  const start = cardOrigin(pi, card);
  p.hand = p.hand.filter(c => cardKey(c) !== cardKey(card));
  refresh();
  // kartu buangan terbang ke tumpukan buangan pemiliknya (kursi lawan / kotak 💀 kamu)
  const [tx, ty] = pi === 0 ? SEVEN_DEAD() : sevenSeat(pi);
  fly(start, [tx, ty, 40, 56], card, !p.human, 'big', DISC_FACE, () => {
    if (g !== GEN) return;
    p.dead.push(card);
    ST.last = { card, kind: 'disc', name: p.name };
    ST.discPop = { pi, t0: now() };
    burst(tx, ty, 9, 'smoke');
    comic(pi === 0 ? tx : tx, ty - (pi === 0 ? 58 : 70), t('discard'), DISC_C, 20);
    logLine(t('log_disc', { name: p.name, card: cardStr(card) }));
    updateScores();
    later(dur(260), nextTurn);
  });
}

function nextTurn() {
  ST.busy = false;
  if (ST.players.every(p => p.hand.length === 0)) { refresh(); endGame(); return; }
  const n = ST.players.length;
  for (let i = 0; i < n; i++) { ST.current = (ST.current + 1) % n; if (ST.players[ST.current].hand.length) break; }
  refresh();
  netTurn(scheduleBot, () => comic(HAND_CX, 512, t('your_turn'), SKY, 24));
}

function botTurn() {
  if (!ST.active || ST.busy) return;
  if (ST.dialog) { later(200, botTurn); return; }
  const pi = ST.current; if (pi === 0) return;
  const p = ST.players[pi];
  if (!p.hand.length) { nextTurn(); return; }
  const pl = getPlayable(p.hand);
  if (pl.length) {
    pl.sort((a, b) => Math.abs(a.target - 7) - Math.abs(b.target - 7));
    let { c, target } = pl[0];
    const same = pl.filter(x => cardKey(x.c) === cardKey(c)).map(x => x.target);
    if (same.length > 1) target = same.includes(14) ? 14 : 1;
    playCard(pi, c, target);
  } else {
    const d = getDiscardable(p.hand).slice().sort((a, b) => RANK_POINTS[a.r] - RANK_POINTS[b.r]);
    discardCard(pi, d[0]);
  }
}

function humanClick(card) {
  if (ST.dialog || ST.overlay) return;
  if (!ST.active || ST.current !== 0 || ST.busy) return;
  const hand = ST.players[0].hand;
  const pl = getPlayable(hand);
  if (pl.length) {
    const m = pl.filter(x => cardKey(x.c) === cardKey(card));
    if (!m.length) { nope(card, t('pick_green'), t('cant')); return; }
    if (m.length > 1) {
      openDialog({
        title: t('ace_t'), msg: t('ace'), labels: [t('ace_top'), t('ace_bottom')], bw: 210, sel: 0, cancel: -1,
        onChoose: i => { if (i >= 0) playCard(0, card, i === 0 ? 14 : 1); },
      });
      return;
    }
    playCard(0, card, m[0].target);
  } else {
    if (!getDiscardable(hand).some(c => cardKey(c) === cardKey(card))) { nope(card, t('no68'), t('rule')); return; }
    discardCard(0, card);
  }
}

function nope(card, comicText, logText) {
  ST.wiggle[cardKey(card)] = now();
  const h = ST.hand.find(h => cardKey(h.c) === cardKey(card));
  if (S.fx && S.anim) comic(h ? h.x : HAND_CX, (h ? h.y : 600) - 78, comicText, RED, 18);
  else logLine(logText);
}

function endGame() {
  ST.active = false; updateScores();
  const scores = ST.players.map(p => ({ name: p.name, m: -points(p) }));
  let winner = scores[0];
  for (const s of scores) if (s.m > winner.m) winner = s;
  // yang kalah = minus terbanyak di antara pemain LAIN (kalau seri, tidak menulis pemenang dua kali)
  let loser = null;
  for (const s of scores) if (s !== winner && (!loser || s.m < loser.m)) loser = s;
  const humanWin = winner.name === ST.players[0].name;
  logLine(t('log_end', { name: winner.name, pts: winner.m }));
  const rnd = netRoundWin(scores.map((x, i) => x.m === winner.m ? i : -1).filter(i => i >= 0));
  showOverlay(humanWin ? t('win') : t('lose'),
    `${t('res_win')}: ${winner.name} ${winner.m}pts\n${t('res_lose')}: ${loser.name} ${loser.m}pts${rnd}`,
    scores.map(s => `${s.name}: ${s.m}pts`).join('\n'), humanWin);
}

// ======================= TANGAN PEMAIN =======================
function layoutHand() {
  if (ST.mode === 'capsa' || ST.mode === 'warzone') { capLayout(); return; }
  if (ST.mode === 'domino') { domLayout(); return; }
  if (ST.mode === 'ludo' || ST.mode === 'scatter' || ST.mode === 'snake' || ST.mode === 'chess') { ST.hand = []; return; }
  const old = {}; for (const h of ST.hand) old[cardKey(h.c)] = h.off;
  ST.hand = [];
  if (!ST.players.length) return;
  const human = ST.players[0];
  const sorted = human.hand.slice().sort(ST.sort === 'warna'
    ? (a, b) => SUIT_ORDER[a.s] - SUIT_ORDER[b.s] || RANK_SORT[a.r] - RANK_SORT[b.r]
    : (a, b) => RANK_SORT[a.r] - RANK_SORT[b.r] || SUIT_ORDER[a.s] - SUIT_ORDER[b.s]);
  const myTurn = ST.active && ST.current === 0 && !ST.busy;
  const pl = myTurn ? getPlayable(human.hand) : [];
  const playSet = new Set(pl.map(x => cardKey(x.c)));
  const discSet = myTurn && !pl.length ? new Set(getDiscardable(human.hand).map(cardKey)) : new Set();
  const rows = []; for (let i = 0; i < sorted.length; i += 13) rows.push(sorted.slice(i, i + 13));
  const multi = rows.length > 1;
  // kartu selalu rata kiri dengan "KARTU KAMU"; panel skor besar di kanan
  const rowY = multi ? [602, 690] : [650];
  ST.youY = multi ? 540 : 556;              // judul "KARTU KAMU" ikut naik supaya isi panel pas di tengah
  const maxW = SEVEN_STATS[0] - 24 - YOU_X;
  const natural = r => { let x = 0, prev = null; for (const c of r) { if (ST.sort === 'warna' && prev && prev !== c.s) x += SUIT_GAP; x += HAND_STEP; prev = c.s; } return x - HAND_STEP + HAND_W; };
  const widest = Math.max(...rows.map(natural), 1);
  const hs = Math.min(COMPACT && !multi ? 1.22 : multi ? 0.92 : 1, maxW / widest), CWd = HAND_W * hs, CHt = HAND_H * hs;
  rows.forEach((row, ri) => {
    let x = YOU_X + CWd / 2, prev = null;
    row.forEach(c => {
      if (ST.sort === 'warna' && prev && prev !== c.s) x += SUIT_GAP * hs;
      const k = cardKey(c), play = playSet.has(k), disc = discSet.has(k);
      ST.hand.push({ c, x, y: rowY[Math.min(ri, rowY.length - 1)], w: CWd, h: CHt, play, disc, dim: !myTurn, off: old[k] || 0 });
      x += HAND_STEP * hs; prev = c.s;
    });
  });
}

function updateScores() {
  const box = document.getElementById('scores'); box.innerHTML = '';
  ST.players.forEach((p, i) => {
    const d = document.createElement('div');
    const turn = i === ST.current && ST.active;
    d.className = 'score' + (turn ? ' turn' : '');
    d.textContent = (turn ? '▶ ' : '') + p.name;
    box.appendChild(d);
  });
}

// ======================= ANIMASI GAME =======================
function fly(start, end, card, faceDown, endMode, endFace, onDone) {
  const [x0, y0, w0, h0] = start, [x1, y1, w1, h1] = end;
  const arc = Math.min(150, Math.hypot(x1 - x0, y1 - y0) * 0.35);
  ST.fly = { card, faceDown, endMode, endFace, x0, y0, w0, h0, x1, y1, w1, h1, arc, p: 0, prev: [x0, y0], lines: null };
  tween(540, k => { if (ST.fly) ST.fly.p = k; }, () => { ST.fly = null; onDone(); });
}
function popCard(s, v) {
  ST.hidden = s + v; ST.pop = { s, v, k: 0 };
  tween(420, k => { if (ST.pop) ST.pop.k = k; }, () => { if (ST.hidden === s + v) ST.hidden = null; ST.pop = null; });
}
function burst(x, y, n, kind) {
  if (!(S.fx && S.anim)) return;
  const parts = [];
  for (let i = 0; i < n; i++) {
    const a = rnd(0, Math.PI * 2), sp = kind === 'star' ? rnd(3, 7) : rnd(1, 3);
    parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (kind === 'star' ? 2 : 1),
      col: kind === 'star' ? pick(PARTY) : pick(['#eeeeee', '#cfcfcf', '#b8b8b8']),
      r: kind === 'star' ? rnd(5, 9) : rnd(8, 14), rot: rnd(0, 6.28) });
  }
  ST.fx.push({ kind, parts, t0: now(), d: dur(620), last: now() });
}
function comic(x, y, str, color, size = 28) {
  if (!(S.fx && S.anim)) return;
  ST.comics.push({ x, y, str, color, size, t0: now(), d: dur(800) });
}

// ======================= DIALOG TOON (Back & As) =======================
function openDialog(o) {
  ST.dialog = Object.assign({ oy: -560, sel: 1, bw: 150, cancel: 1 }, o);
  tween(480, k => { if (ST.dialog) ST.dialog.oy = lerp(-560, 0, easeOutBack(k, 1.4)); });
}
function closeDialog(i) {
  const d = ST.dialog; if (!d) return;
  ST.dialog = null; cv.style.cursor = '';
  if (d.onChoose) d.onChoose(i);
}
function askMenu() {
  if (ST.overlay || !ST.active) { fadeSwap(showMenu); return; }
  if (ST.dialog) return;
  openDialog({ title: t('quit_t'), msg: t('quit'), labels: [t('yes'), t('no')], sel: 1, cancel: 1, onChoose: i => { if (i === 0) fadeSwap(showMenu); } });
}
function dlgBox() { const d = ST.dialog, W = 540, H = 300; return [CW / 2 - W / 2, CH / 2 - H / 2 + d.oy, CW / 2 + W / 2, CH / 2 + H / 2 + d.oy]; }
function dlgButtons() { const [x1, , x2, y2] = dlgBox(), cx = (x1 + x2) / 2, gap = ST.dialog.bw / 2 + 40; return [[cx - gap, y2 - 58], [cx + gap, y2 - 58]]; }
function drawDialog() {
  const d = ST.dialog; if (!d) return;
  const [vx0, vy0, vx1, vy1] = visibleBase();
  ctx.fillStyle = 'rgba(29,29,44,0.55)'; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  const [x1, y1, x2, y2] = dlgBox(), cx = (x1 + x2) / 2;
  rrPath(x1 + 8, y1 + 9, x2 + 8, y2 + 9, 26); ctx.fillStyle = INK; ctx.fill();
  rrPath(x1, y1, x2, y2, 26); ctx.fillStyle = BAR2; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  // jendela langit senja
  const hx1 = x1 + 16, hy1 = y1 + 16, hx2 = x2 - 16, hy2 = y1 + 100;
  const gr = ctx.createLinearGradient(0, hy1, 0, hy2); gr.addColorStop(0, SKY_TOP); gr.addColorStop(0.55, SKY_MID); gr.addColorStop(1, SKY_LOW);
  ctx.fillStyle = gr; ctx.fillRect(hx1, hy1, hx2 - hx1, hy2 - hy1);
  ctx.fillStyle = '#6a4f86';
  for (const [bx, bw, bh] of [[hx1 + 10, 46, 30], [hx1 + 70, 30, 42], [hx2 - 120, 38, 36], [hx2 - 70, 56, 26]]) ctx.fillRect(bx, hy2 - bh, bw, bh);
  for (const lx of [hx1 + 90, hx2 - 150]) {
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(lx, hy1); ctx.lineTo(lx, hy1 + 14); ctx.stroke();
    polyPath([lx - 16, hy1 + 28, lx - 9, hy1 + 14, lx + 9, hy1 + 14, lx + 16, hy1 + 28]); ctx.fillStyle = LAMP; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(lx, hy1 + 28, 5, 4, 0, 0, Math.PI * 2); ctx.fillStyle = '#fff1c9'; ctx.fill(); ctx.lineWidth = 1; ctx.stroke();
  }
  ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.strokeRect(hx1, hy1, hx2 - hx1, hy2 - hy1);
  text(d.title, cx, (hy1 + hy2) / 2 + 6, 30, YEL, { stroke: 3 });
  text(d.msg, cx, y1 + 148, 19, '#fff');
  dlgButtons().forEach(([bx, by], i) => {
    const on = i === d.sel, sc = on ? 1.08 : 1, w = d.bw * sc, h = 52 * sc;
    const fill = i === 0 ? (on ? YEL : '#c9b06a') : (on ? SKY_TOP : '#6f6aa8');
    rrPath(bx - w / 2 + 5, by - h / 2 + 6, bx + w / 2 + 5, by + h / 2 + 6, 16); ctx.fillStyle = INK; ctx.fill();
    rrPath(bx - w / 2, by - h / 2, bx + w / 2, by + h / 2, 16); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineCap = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff';
    ctx.beginPath(); ctx.moveTo(bx - w / 2 + 14, by - h / 2 + 9); ctx.lineTo(bx - w / 2 + 44, by - h / 2 + 9); ctx.stroke();
    text(d.labels[i], bx, by, 22 * sc * (d.bw > 160 ? 0.82 : 1), INK);
  });
}
function dialogHit(x, y) { let r = -1; dlgButtons().forEach(([bx, by], i) => { if (Math.abs(x - bx) <= ST.dialog.bw / 2 + 6 && Math.abs(y - by) <= 30) r = i; }); return r; }

// ======================= POP UP MENANG / KALAH =======================
function showOverlay(title, summary, detail, win, big = '') {
  if (typeof NET !== 'undefined' && NET.on && NET.inGame && !NET.final) { netRoundEnd(win); return; }   // online: langsung YOU WIN / YOU LOST
  if (typeof MATCH !== 'undefined' && MATCH.on && !MATCH.final) { matchRoundEnd(win); return; }       // main baru: sistem ronde
  const o = { title, summary, detail, win, big, oy: -650, alpha: 0, rib: 0, swing: 0, t0: now(), conf: null };
  ST.overlay = o;
  playSound(win ? 'win' : 'lose');
  const g = GEN;
  if (S.anim) {
    tween(700, k => o.oy = lerp(-650, 0, easeOutBack(k, 1.3)));
    later(dur(450), () => {
      if (ST.overlay !== o) return;
      tween(600, k => o.alpha = k, () => {
        tween(520, k => { o.rib = Math.max(0.05, easeOutBack(k, 1.7)); o.swing = -14 * (1 - k) * Math.cos(k * Math.PI * 2.5); }, () => { o.rib = 1; o.swing = 0; });
      });
    });
    if (win && S.fx) {
      o.conf = Array.from({ length: 90 }, () => ({ x: rnd(0, CW), y: rnd(-400, -10), vx: rnd(-1.5, 1.5), vy: rnd(2.5, 5.5), c: pick(PARTY), p: rnd(0, 6.28) }));
      o.confEnd = now() + 3500 / mult();
    }
  } else { o.oy = 0; o.alpha = 1; o.rib = 1; }
  void g;
}
function closeOverlay() { ST.overlay = null; stopSound(); if (NET.on && NET.inGame) netBackToLobby(); }

function drawOverlay(dtf) {
  const o = ST.overlay; if (!o) return;
  const [vx0, vy0, vx1, vy1] = visibleBase();
  ctx.fillStyle = 'rgba(29,29,44,0.55)'; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  const bx1 = CW / 2 - 420, bx2 = CW / 2 + 420, by1 = 150 + o.oy, by2 = 620 + o.oy, tx = bx1 + 235;
  const pfill = o.win ? PURP : '#4a4e69';
  toonPanel(bx1, by1, bx2, by2, pfill);
  const ox = o.big ? 28 : 0, oy = o.big ? 26 : 0;          // hasil akhir online: isi sedikit turun & ke kanan
  text(o.title, tx + (o.win ? 0 : 22) + ox, by1 + 68 + oy, 44, YEL, { stroke: 3 });
  // hasil akhir online: baris besar (juara) di atas, lalu pemenang tiap ronde
  const fs = 22, LH = fs * 1.32, BIG = o.big ? 38 : 0, DATA_Y = by1 + (o.big ? 112 : 124) + (o.big ? BIG + 14 : 0) + oy, DX = bx1 + 48 + ox;
  if (o.ludo && o.win && typeof ludWinBlock === 'function') ludWinBlock(o, DX, by1 + oy);   // Ludo menang: piala + nama besar + waktu
  else if (o.big) text(o.big, DX, by1 + 112 + oy, BIG, o.win ? YEL : '#ffd6a0', { stroke: 3, align: 'left', base: 'top' });
  // lebih dari 3 baris ronde: ronde 4 dst pindah ke kolom kanan (tinggi tidak bertambah)
  let col1 = o.summary, col2 = '';
  if (o.big) { const ls = o.summary.split('\n'); col1 = ls.slice(0, 3).join('\n'); col2 = ls.slice(3).join('\n'); }
  const nLines = s => s ? s.split('\n').length : 0;
  const LIST_Y = DATA_Y + nLines(col1) * LH + (o.detail ? 10 : 0);
  const dataBottom = LIST_Y + nLines(o.detail) * LH;
  text(col1, DX, DATA_Y, fs, '#fff', { stroke: 2, align: 'left', base: 'top' });
  if (col2) text(col2, DX + measure(col1, fs) + 44, DATA_Y, fs, '#fff', { stroke: 2, align: 'left', base: 'top' });
  if (o.detail) text(o.detail, bx1 + 48, LIST_Y, fs, '#fff', { stroke: 2, align: 'left', base: 'top' });
  // karakter: fade in, pas di garis kanan & bawah, terpotong rapi di dalam kotak
  const im = o.win ? IMG.win : IMG.lose;
  if (imgReady(im) && o.alpha > 0) {
    const h = OV_CHAR_H, w = im.naturalWidth * h / im.naturalHeight, trim = CHAR_TRIM_R[o.win ? 'win' : 'lose'];
    ctx.save(); rrPath(bx1, by1, bx2, by2, OV_RADIUS); ctx.clip();
    ctx.globalAlpha = o.alpha;
    ctx.drawImage(im, bx2 - 2 + trim - w, by2 + 1 - h, w, h);
    ctx.restore();
    rrPath(bx1, by1, bx2, by2, 22); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  }
  // pita di bawah nilai
  if (o.rib > 0) {
    const r = o.win ? { text: t('cheer_win'), px: o.big ? 46 : 34, fill: YEL, tail: RED, tcol: RED, stroke: 2, angle: 3 }
      : { text: t('cheer_lose'), px: o.big ? 22 : 18, fill: DISC_C, tail: PURP, tcol: INK, stroke: 0, angle: 3 };
    const [rw, rh] = ribbonSize(r.text, r.px), left = bx1 + 48 + ox, th = r.angle * Math.PI / 180, rcx = left + 18 + rw / 2;
    const dataW = Math.max(measure(o.summary, fs), measure(o.detail, fs));
    const xr = Math.min(left + dataW, rcx + rw / 2);
    let rcy = dataBottom + 6 + rh / 2 * Math.cos(th) + Math.max(0, xr - rcx) * Math.sin(th) + 3;
    if (o.big) rcy = Math.max(rcy, by2 - 108);              // hasil akhir online: pita turun ke bagian bawah kotak
    const bob = (S.anim && o.rib >= 1) ? Math.round(Math.sin(now() / 1000 * 2.4 + 1) * 3) : 0;
    drawRibbon(rcx, rcy + bob, o.rib, r.angle + o.swing, r);
  }
  text(t('click_close'), (bx1 + bx2) / 2, by2 - 16, 13, SKY, { stroke: 1 });
  // confetti
  if (o.conf && now() < o.confEnd) {
    for (const q of o.conf) {
      q.x += (q.vx + Math.sin(q.p) * 1.2) * dtf; q.y += q.vy * dtf; q.p += 0.15 * dtf;
      const w = 6 * Math.abs(Math.cos(q.p)) + 1;
      ctx.fillStyle = q.c; ctx.fillRect(q.x - w, q.y - 4, w * 2, 8); ctx.lineWidth = 1; ctx.strokeStyle = INK; ctx.strokeRect(q.x - w, q.y - 4, w * 2, 8);
    }
  }
}

// ======================= GAMBAR LAYAR GAME =======================
function gameArea() {
  if (COMPACT) {          // HP miring: bar di kiri, papan memakai seluruh tinggi layar
    const side = topbar.offsetWidth || 66;
    return { x: side + 4, y: 4 + SAFE.t, w: VW - side - 8 - SAFE.r, h: VH - 8 - SAFE.t - SAFE.b };
  }
  const top = topbar.offsetHeight || 60, bottom = 10;               // catatan permainan di bawah sudah tidak ditampilkan
  return { x: 10, y: top + 4, w: VW - 20, h: VH - top - bottom - 8 };
}
function drawGame(dtf) {
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  fitView(CW, CH, gameArea());
  // latar senja
  const [vx0, vy0, vx1, vy1] = visibleBase();
  const gr = ctx.createLinearGradient(0, 0, 0, CH);
  [[0, SKY_TOP], [0.45, SKY_MID], [0.66, SKY_LOW], [0.70, FLOOR], [1, '#2a1c3e']].forEach(([a, c]) => gr.addColorStop(a, c));
  ctx.fillStyle = gr; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  fancyPanel(...BOARD_BOX, PANEL); fancyPanel(...RIGHT_BOX); fancyPanel(...HAND_BOX);   // meja hijau & panel ungu, sama-sama berpola
  // ikon jenis kartu besar di kiri tiap baris (tanpa tulisan): hati & wajik merah, sekop & keriting hitam
  SUITS.forEach((s, i) => drawSuit(s, 100, ROW_Y[i], 56, isRed(s) ? RED : '#9580dd'));   // sekop & keriting: ungu lilac senada langit senja
  text(youCardsLabel(), YOU_X, ST.youY || 556, 18, YEL, { stroke: 2, align: 'left' });

  // papan
  for (const s of SUITS) {
    const b = ST.board[s], placed = b ? b.placed : new Set();
    for (let v = 1; v <= 14; v++) {
      const [x, y] = slotPos(s, v);
      if (placed.has(v)) { if (ST.hidden !== s + v) drawCard(x, y, BCARD_W, BCARD_H, { s, r: VAL_LABEL[v] }, { mode: 'big', face: v === 1 || v === 14 ? ACE_C : FACE }); }
      else {
        ctx.setLineDash(v === 7 ? [5, 4] : [3, 5]); rrPath(x - BCARD_W / 2, y - BCARD_H / 2, x + BCARD_W / 2, y + BCARD_H / 2, 11);
        ctx.lineWidth = v === 7 ? 3 : 2; ctx.strokeStyle = SLOT; ctx.stroke(); ctx.setLineDash([]);
        if (v === 7) text('7', x, y, 26, SLOT);
      }
    }
  }
  if (ST.pop) {
    const { s, v, k } = ST.pop, [x, y] = slotPos(s, v), q = Math.sin(k * Math.PI * 3) * (1 - k);
    drawCard(x, y, BCARD_W * (1 + 0.25 * q), BCARD_H * (1 - 0.2 * q), { s, r: VAL_LABEL[v] }, { mode: 'big', face: v === 1 || v === 14 ? ACE_C : FACE });
  }

  // lawan di panel kanan
  for (let i = 1; i < ST.players.length; i++) drawSevenSeat(i);

  // tangan pemain (goyang + naik saat disorot)
  const ph = now() / 1000 * 4.5, kSm = 1 - Math.pow(0.55, dtf * 15 / 40);
  let hoverIdx = -1;
  if (!ST.dialog && !ST.overlay) {
    const [px, py] = ST.pointer;
    for (let i = ST.hand.length - 1; i >= 0; i--) {
      const h = ST.hand[i];
      if ((h.play || h.disc) && Math.abs(px - h.x) <= h.w / 2 && Math.abs(py - (h.y + h.off)) <= h.h / 2) { hoverIdx = i; break; }
    }
  }
  ST.hover = hoverIdx;
  ST.hand.forEach((h, i) => {
    let target = 0;
    if ((h.play || h.disc) && !h.dim) {
      if (S.bob && S.anim) target -= 3.5 * Math.sin(ph + i * 0.6);
      if (i === hoverIdx) target -= 12;
    }
    h.off += (target - h.off) * kSm;
  });
  const order = ST.hand.map((h, i) => i).filter(i => i !== hoverIdx); if (hoverIdx >= 0) order.push(hoverIdx);
  for (const i of order) {
    const h = ST.hand[i], w0 = ST.wiggle[cardKey(h.c)];
    let wx = 0;
    if (w0) { const k = (now() - w0) / Math.max(1, dur(360)); if (k >= 1) delete ST.wiggle[cardKey(h.c)]; else wx = Math.sin(k * Math.PI * 6) * 7 * (1 - k); }
    drawCard(h.x + wx, h.y + h.off, h.w, h.h, h.c, { face: h.play ? PLAY_C : h.disc ? DISC_C : FACE, dim: h.dim });
  }
  cv.style.cursor = (hoverIdx >= 0 || (ST.dialog && dialogHit(...ST.pointer) >= 0)) ? 'pointer' : '';

  // panel skor besar (kanan bawah)
  if (ST.players.length) {
    const p = ST.players[0], [x1, y1, x2, y2] = SEVEN_STATS, cx = (x1 + x2) / 2;
    rrPath(x1 + 5, y1 + 6, x2 + 5, y2 + 6, 18); ctx.fillStyle = INK; ctx.fill();
    rrPath(x1, y1, x2, y2, 18); ctx.fillStyle = BAR2; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    text(S.lang === 'id' ? 'NILAI' : 'SCORE', cx, y1 + 26, 17, SKY, { stroke: 2 });
    const pts = -points(p);
    text(String(pts), cx, y1 + 92, pts <= -100 ? 64 : 76, pts === 0 ? PLAY_C : YEL, { stroke: 3 });
    text('pts', cx, y1 + 142, 16, '#e0d8ff');
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1 + 20, y2 - 54); ctx.lineTo(x2 - 20, y2 - 54); ctx.stroke();
    text(`🃏 ${p.hand.length}`, cx - 52, y2 - 30, 20, '#fff'); text(`💀 ${p.dead.length}`, cx + 52, y2 - 30, 20, '#fff');
  }

  // kartu terbang
  const f = ST.fly;
  if (f) {
    const e = easeInOut(f.p), grow = 1 + 0.28 * Math.sin(Math.PI * e);
    const x = lerp(f.x0, f.x1, e), y = lerp(f.y0, f.y1, e) - Math.sin(Math.PI * e) * f.arc;
    let w = lerp(f.w0, f.w1, e) * grow, h = lerp(f.h0, f.h1, e) * grow, back = false;
    if (f.faceDown) { w *= Math.max(0.06, Math.abs(Math.cos(Math.PI * e))); back = e < 0.5; }
    const vx = x - f.prev[0], vy = y - f.prev[1], d = Math.hypot(vx, vy), sp = d / Math.max(dtf, 0.05);  // kecepatan per ~15 ms
    if (sp > 3 && d > 0 && f.p < 0.95) {
      const ux = -vx / d, uy = -vy / d, pxn = -uy, pyn = ux, L = Math.min(40, sp * 3);
      ctx.lineCap = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff';
      for (const kk of [-1, 0, 1]) {
        const bx = x + ux * (w * 0.5 + 6) + pxn * kk * h * 0.25, by = y + uy * (h * 0.3 + 6) + pyn * kk * h * 0.25;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + ux * L, by + uy * L); ctx.stroke();
      }
    }
    f.prev = [x, y];
    if (back) drawBack(x, y, w, h); else drawCard(x, y, w, h, f.card, { mode: e > 0.75 ? f.endMode : 'full', face: f.endFace });
  }

  drawFx(dtf);
  drawOverlay(dtf);
  drawDialog();
}

function drawSevenSeat(i) {
  const p = ST.players[i], [sx, y, h] = sevenSeat(i), k = p.hand.length, turn = ST.active && ST.current === i;
  const x1 = RIGHT_BOX[0] + 14, x2 = RIGHT_BOX[2] - 14, y1 = y - h / 2 + 4, y2 = y + h / 2 - 4;
  rrPath(x1, y1, x2, y2, 14); ctx.fillStyle = turn ? 'rgba(255,217,61,0.16)' : 'rgba(29,29,44,0.16)'; ctx.fill();
  if (turn) { ctx.lineWidth = 4; ctx.strokeStyle = YEL; ctx.stroke(); }
  const compact = h < 130;
  text((turn ? '▶ ' : '') + p.name, sx, y1 + (compact ? 16 : 20), compact ? 14 : 16, turn ? YEL : '#fff', { stroke: 2 });
  text(`🃏 ${k}   💀 ${p.dead.length}`, sx, y2 - (compact ? 12 : 16), compact ? 13 : 15, '#fff', { stroke: 2 });
  // kartu tertutup memenuhi kotak: cari susunan baris dengan kartu sebesar mungkin
  const W = x2 - x1 - 16, top = y1 + (compact ? 30 : 38), H = y2 - (compact ? 26 : 32) - top;
  let best = null;
  for (let r = 1; r <= 5 && k; r++) {
    const per = Math.ceil(k / r), chh = Math.min(56, H / r - (r > 1 ? 10 : 0)), cww = chh * 0.72;
    const step = per > 1 ? Math.min(cww + 4, (W - cww) / (per - 1)) : 0;
    if (cww > W || (per > 1 && step < cww * 0.2)) continue;
    if (!best || chh > best.ch + 0.5 || (Math.abs(chh - best.ch) <= 0.5 && step > best.step)) best = { r, per, ch: chh, cw: cww, step };
  }
  if (!best) return;
  const pop = ST.discPop && ST.discPop.pi === i ? Math.max(0, 1 - (now() - ST.discPop.t0) / 400) : 0;
  const rowH = H / best.r;
  for (let j = 0; j < k; j++) {
    const row = Math.floor(j / best.per), inRow = Math.min(best.per, k - row * best.per), col = j - row * best.per;
    const tw = (inRow - 1) * best.step + best.cw;
    drawBack(sx - tw / 2 + best.cw / 2 + col * best.step + Math.sin(pop * 20) * 4 * pop, top + rowH * (row + 0.5), best.cw, best.ch);
  }
}

function drawFx(dtf) {
  const tn = now();
  ST.fx = ST.fx.filter(fx => {
    const k = Math.min(1, (tn - fx.t0) / fx.d);
    for (const p of fx.parts) {
      p.x += p.vx * dtf; p.y += p.vy * dtf;
      if (fx.kind === 'star') {
        p.vy += 0.35 * dtf; p.rot += 0.3 * dtf;
        const r = p.r * (1 - k); if (r < 1) continue;
        polyPath(starPts(p.x, p.y, r, r * 0.45, 5, p.rot)); ctx.fillStyle = p.col; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
      } else {
        const r = p.r * (0.6 + k) * (1 - k) * 1.6; if (r < 1) continue;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fillStyle = p.col; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
      }
    }
    return k < 1;
  });
  ST.comics = ST.comics.filter(cm => {
    const k = Math.min(1, (tn - cm.t0) / cm.d);
    let sc = easeOutBack(Math.min(1, k * 2.5)); if (k > 0.75) sc *= Math.max(0, (1 - k) / 0.25);
    if (sc > 0.05) {
      const yy = cm.y - 26 * k, R = (cm.str.length * cm.size * 0.36 + cm.size * 0.7) * sc;
      polyPath(starPts(cm.x + 4, yy + 5, R, R * 0.72, 14, 0.2)); ctx.fillStyle = INK; ctx.fill();
      polyPath(starPts(cm.x, yy, R, R * 0.72, 14, 0.2)); ctx.fillStyle = YEL; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke();
      text(cm.str, cm.x, yy, cm.size * sc, cm.color, { stroke: 2 });
    }
    return k < 1;
  });
}

// ======================= HALAMAN DEPAN =======================
function setMenu(header, items, sel = 0) {
  ST.menuHeader = header; ST.menuItems = items; ST.menuState = items.map(() => ({ h: 0, press: 0 }));
  ST.menuSel = sel; ST.menuT0 = now();
}
function menuMain(sel = 0) {
  setMenu(null, [
    { lab: () => t('new_game'), act: () => menuNew(0), style: 'main' },
    { lab: () => t('g_online'), act: () => menuOnline(0), style: 'online' },
    { lab: () => t('options'), act: () => menuOptions(0), style: 'main' },
    { lab: () => t('exit'), act: doExit, style: 'exit' },
  ], sel);
}
function menuNew(sel = 0) {
  setMenu('new_game', [
    { lab: () => t('g_seven'), act: () => gameSetup('seven'), style: 'main', row: 0 },
    { lab: () => t('g_domino'), act: () => gameSetup('domino'), style: 'main', row: 0, col: 1 },
    { lab: () => t('g_ludo'), act: () => gameSetup('ludo'), style: 'main', row: 1, col: 1 },
    { lab: () => t('g_scat'), act: () => scatSetup(), style: 'main', row: 2, col: 1 },
    { lab: () => t('g_capsa'), act: () => gameSetup('capsa'), style: 'main', row: 1 },
    { lab: () => t('g_warzone'), act: () => gameSetup('warzone'), style: 'main', row: 2 },
    { lab: () => t('g_chess'), act: () => gameSetup('chess'), style: 'main', row: 3 },
    { lab: () => t('g_snake'), act: () => gameSetup('snake'), style: 'main', row: 3, col: 1 },
    { lab: () => t('back'), act: () => menuMain(0), style: 'back', corner: true, row: 4 },
  ], sel);
}
function menuOnline(sel = 0) {
  setMenu('h_online', [
    { lab: () => t('on_create'), act: () => netShow('create'), style: 'main' },
    { lab: () => t('on_join'), act: () => netShow('join'), style: 'main' },
    { lab: () => '🌐 ' + t('on_global'), act: () => netShow('global'), style: 'online' },
    { lab: () => t('back'), act: () => menuMain(1), style: 'back' },
  ], sel);
}
function menuRounds(mode, n) {
  const go = r => fadeSwap(() => { ST.mode = mode; matchBegin(r, n); showDeal(n); });
  setMenu('h_' + mode, [
    { lab: () => t('on_rnd', { n: 3 }), act: () => go(3), style: 'main' },
    { lab: () => t('on_rnd', { n: 5 }), act: () => go(5), style: 'main' },
    { lab: () => t('back'), act: () => menuPlayers(mode), style: 'back' },
  ], 0);
  ST.menuRoundsOf = mode;
}
function menuPlayers(mode) {
  ST.menuRoundsOf = null;
  if (mode === 'ludo') {                     // Ludo: 2-6 pemain, tanpa ronde
    const goL = n => fadeSwap(() => { ST.mode = 'ludo'; if (typeof matchStop === 'function') { matchStop(); MATCH.done = false; } showDeal(n); });
    setMenu('h_ludo', [
      { lab: () => t('p2'), act: () => goL(2), style: 'main', row: 0 },
      { lab: () => t('p3'), act: () => goL(3), style: 'main', row: 1 },
      { lab: () => t('p4'), act: () => goL(4), style: 'main', row: 2 },
      { lab: () => t('p5'), act: () => goL(5), style: 'main', row: 0, col: 1 },
      { lab: () => t('p6'), act: () => goL(6), style: 'main', row: 1, col: 1 },
      { lab: () => t('back'), act: () => menuNew(2), style: 'back', row: 3 },
    ], 2);
    return;
  }
  const go = n => menuRounds(mode, n);
  setMenu('h_' + mode, [
    { lab: () => t('p2'), act: () => go(2), style: 'main' },
    { lab: () => t('p3'), act: () => go(3), style: 'main' },
    { lab: () => t('p4'), act: () => go(4), style: 'main' },
    { lab: () => t('back'), act: () => menuNew({ seven: 0, domino: 1, capsa: 4, warzone: 5 }[mode]), style: 'back' },
  ], 2);
}
// Board pengaturan (mirip Scattergories): pilih jumlah pemain & ronde di satu board, lalu MULAI
function gameSetup(mode) {
  if (mode === 'chess') { chessSetup(); return; }
  let C = { n: 2, rounds: 3 };
  try { C = Object.assign(C, JSON.parse(localStorage.getItem('sevenScop.setup.' + mode) || '{}')); } catch (e) { }
  const maxN = mode === 'ludo' ? 6 : 4, ludo = mode === 'ludo' || mode === 'snake';   // Ludo & Snakes & Ladders: tanpa ronde
  if (C.n > maxN) C.n = 2;
  UI.screen = 'scat';
  netEl.classList.remove('hidden'); netBox.classList.remove('wide'); netBox.classList.add('setup');
  const pick = (id, items, on) => `<div class="onpick" id="${id}">${items.map(([v, lab]) => `<button class="tb ${on(v) ? 'yel' : 'off'}" data-v="${v}">${lab}</button>`).join('')}</div>`;
  const ns = []; for (let i = 2; i <= maxN; i++) ns.push([i, String(i)]);
  netBox.innerHTML = `
    <h2>${t(NET_GAMES[mode] || 'g_' + mode)}</h2>
    <div class="onrow"><span>${t('sc_players')}</span>${pick('gsN', ns, v => v === C.n)}</div>
    ${ludo ? '' : `<div class="onrow"><span>${t('sc_rounds')}</span>${pick('gsR', [[3, t('on_rnd', { n: 3 })], [5, t('on_rnd', { n: 5 })]], v => v === C.rounds)}</div>`}
    <div class="onbtns"><button class="tb pink" id="gsCancel">${t('on_cancel')}</button><button class="tb green" id="gsGo">${t('sc_start')}</button></div>`;
  const q = x => netBox.querySelector(x);
  const radio = (id, key) => { const el = q(id); if (el) el.querySelectorAll('button').forEach(b => b.onclick = () => {
    C[key] = +b.dataset.v; el.querySelectorAll('button').forEach(x => x.className = 'tb ' + (x === b ? 'yel' : 'off'));
  }); };
  radio('#gsN', 'n'); radio('#gsR', 'rounds');
  q('#gsCancel').onclick = () => netHide();
  q('#gsGo').onclick = () => {
    try { localStorage.setItem('sevenScop.setup.' + mode, JSON.stringify(C)); } catch (e) { }
    netHide();
    if (ludo) fadeSwap(() => { ST.mode = mode; if (typeof matchStop === 'function') { matchStop(); MATCH.done = false; } showDeal(C.n); });
    else fadeSwap(() => { ST.mode = mode; matchBegin(C.rounds, C.n); showDeal(C.n); });
  };
}
// board pengaturan Catur: lawan (PC / 2 pemain), level PC, warna kamu
function chessSetup() {
  let C = { vs: 'pc', level: 1, color: 'w' };
  try { C = Object.assign(C, JSON.parse(localStorage.getItem('sevenScop.setup.chess') || '{}')); } catch (e) { }
  UI.screen = 'scat';
  netEl.classList.remove('hidden'); netBox.classList.remove('wide'); netBox.classList.add('setup');
  const pick = (id, key, items) => `<div class="onpick" id="${id}" data-k="${key}">${items.map(([v, lab]) => `<button class="tb ${String(C[key]) === String(v) ? 'yel' : 'off'}" data-v="${v}">${lab}</button>`).join('')}</div>`;
  netBox.innerHTML = `
    <h2>${t('g_chess')}</h2>
    <div class="onrow"><span>${t('ch_vs')}</span>${pick('gsVs', 'vs', [['pc', t('ch_pc')], ['2p', t('ch_2p')]])}</div>
    <div class="onrow chpc"><span>${t('ch_lvl')}</span>${pick('gsLv', 'level', [[0, t('ch_easy')], [1, t('ch_mid')], [2, t('ch_hard')]])}</div>
    <div class="onrow chpc"><span>${t('ch_color')}</span>${pick('gsCol', 'color', [['w', t('ch_white')], ['b', t('ch_black')], ['r', t('ch_rand')]])}</div>
    <div class="onbtns"><button class="tb pink" id="gsCancel">${t('on_cancel')}</button><button class="tb green" id="gsGo">${t('sc_start')}</button></div>`;
  const q = x => netBox.querySelector(x);
  const dim = () => netBox.querySelectorAll('.chpc').forEach(r => r.classList.toggle('dis', C.vs === '2p'));
  netBox.querySelectorAll('.onpick').forEach(el => el.querySelectorAll('button').forEach(b => b.onclick = () => {
    const k = el.dataset.k; if (k !== 'vs' && C.vs === '2p') return;
    C[k] = k === 'level' ? +b.dataset.v : b.dataset.v;
    el.querySelectorAll('button').forEach(x => x.className = 'tb ' + (x === b ? 'yel' : 'off'));
    dim();
  }));
  dim();
  q('#gsCancel').onclick = () => netHide();
  q('#gsGo').onclick = () => {
    try { localStorage.setItem('sevenScop.setup.chess', JSON.stringify(C)); } catch (e) { }
    CH_CFG = Object.assign({}, C);
    netHide();
    fadeSwap(() => { ST.mode = 'chess'; if (typeof matchStop === 'function') { matchStop(); MATCH.done = false; } showDeal(2); });
  };
}
function menuOptions(sel = 0) {
  setMenu('options', [
    { lab: () => S.lang === 'id' ? 'Bahasa' : 'Language', act: menuLanguage, style: 'main' },
    { lab: () => 'Username', act: () => netShow('uname'), style: 'main' },
    { lab: () => t('back'), act: () => menuMain(2), style: 'back' },
  ], sel);
}
function menuLanguage() {
  const pickL = code => { S.lang = code; saveSettings(); applyLang(); };
  setMenu('language', [
    { lab: () => LANG_NAMES.en + (S.lang === 'en' ? '  ✓' : ''), act: () => pickL('en'), style: 'main' },
    { lab: () => LANG_NAMES.id + (S.lang === 'id' ? '  ✓' : ''), act: () => pickL('id'), style: 'main' },
    { lab: () => t('back'), act: () => menuOptions(0), style: 'back' },
  ], S.lang === 'en' ? 0 : 1);
}
function menuBack() {
  if (ST.menuHeader === 'language') menuOptions(0);
  else if (ST.menuHeader === 'options') menuMain(2);
  else if (ST.menuHeader === 'new_game') menuMain(0);
  else if (ST.menuRoundsOf && ST.menuHeader === 'h_' + ST.menuRoundsOf) menuPlayers(ST.menuRoundsOf);
  else if (ST.menuHeader === 'h_seven') menuNew(0);
  else if (ST.menuHeader === 'h_capsa') menuNew(4);
  else if (ST.menuHeader === 'h_warzone') menuNew(5);
  else if (ST.menuHeader === 'h_ludo') menuNew(2);
  else if (ST.menuHeader === 'h_domino') menuNew(1);
  else if (ST.menuHeader === 'h_online') menuMain(1);
}
function doExit() {
  try { window.close(); } catch (e) { }
  ST.bye = now();          // browser biasanya tidak mengizinkan menutup tab -> tampilkan pesan
}
function menuActivate() {
  const i = ST.menuSel; if (ST.menuPending || i < 0 || i >= ST.menuItems.length) return;
  ST.menuState[i].press = 1; ST.menuPending = true;
  const act = ST.menuItems[i].act;
  setTimeout(() => { ST.menuPending = false; act(); }, S.anim ? 120 : 1);
}
function menuHit(x, y) {
  for (let i = 0; i < ST.menuItems.length; i++) { const [cx, cy, w] = menuPos(i); if (ST.menuItems[i].corner) { if (Math.hypot(x - cx, y - cy) <= w / 2 + 8) return i; continue; } if (Math.abs(x - cx) <= w / 2 + 10 && Math.abs(y - cy) <= menuBH() / 2 + 4) return i; }
  return -1;
}
function menuDrawCorner(it, st, i, dtf) {
  const tgt = i === ST.menuSel ? 1 : 0, kSm = 1 - Math.pow(0.65, dtf * 15 / 30);
  st.h += (tgt - st.h) * (S.anim ? kSm : 1); st.press *= Math.pow(0.75, dtf * 15 / 30);
  const [x, y, d] = menuPos(i), r = d / 2 * (1 + 0.08 * st.h - 0.1 * st.press);
  const fill = st.h > 0.5 ? YEL : '#4a4e69', tcol = st.h > 0.5 ? INK : '#fff';
  ctx.beginPath(); ctx.arc(x + 4, y + 5, r, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 4 / Math.max(0.5, view.s) * 0.8; ctx.strokeStyle = INK; ctx.stroke();
  // panah kembali
  const a = r * 0.42; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = tcol; ctx.lineWidth = r * 0.17;
  ctx.beginPath(); ctx.moveTo(x + a * 0.9, y); ctx.lineTo(x - a, y); ctx.moveTo(x - a * 0.2, y - a * 0.8); ctx.lineTo(x - a, y); ctx.lineTo(x - a * 0.2, y + a * 0.8); ctx.stroke(); ctx.restore();
}
function drawCoverImage(im, anchorY = 0) {
  screenTransform();
  ctx.fillStyle = '#1a1230'; ctx.fillRect(0, 0, VW, VH);
  if (!imgReady(im)) return;
  const s = Math.max(VW / im.naturalWidth, VH / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s;
  ctx.drawImage(im, (VW - w) / 2, -(h - VH) * anchorY, w, h);
}
function drawMenu(dtf) {
  drawCoverImage(IMG.menu, 0);
  if (COMPACT) fitView(MW, 700, { x: SAFE.l, y: 0, w: VW - SAFE.l, h: VH }, 0, 0, 28);   // HP: perbesar logo & tombol
  else fitView(MW, MH, { x: 0, y: 0, w: VW, h: VH }, 0);
  // logo & tombol diletakkan di tengah bagian kiri layar (kiri dari karakter)
  view.ox = SAFE.l + (VW - SAFE.l) * 0.21 - MENU_X * view.s;
  // dan pas di tengah tinggi layar (logo atas = 40, tombol ke-4 bawah = 720 dalam ukuran dasar)
  view.oy = VH / 2 - ((LOGO_Y - LOGO_H / 2) + (MENU_Y0 + 3 * MENU_STEP + MENU_BH / 2)) / 2 * view.s;
  // HP di New Game: logo disembunyikan, tombol pas di tengah tinggi layar
  const noLogo = COMPACT && ST.menuHeader === 'new_game';
  if (noLogo) { view.oy = VH / 2 - (menuY0() + (menuRows() - 1) * menuStep() / 2) * view.s; view.ox -= 50; }   // geser kiri: tidak menabrak wajah
  ctx.setTransform(DPR * view.s, 0, 0, DPR * view.s, DPR * view.ox, DPR * view.oy);
  const tn = now() / 1000, anim = S.anim, ph = tn * 2;
  // simbol kartu melayang
  if (!ST.floaters.length) ST.floaters = Array.from({ length: 10 }, () => ({ x: rnd(MENU_X - 280, MENU_X + 280), y: rnd(0, MH), v: rnd(0.3, 0.9), ch: pick(SUITS), sz: rnd(18, 34), p: rnd(0, 6.28) }));
  for (const f of ST.floaters) {
    if (anim) { f.y -= f.v * dtf / 2; f.p += 0.01 * dtf; if (f.y < -30) { f.y = MH + 30; f.x = rnd(MENU_X - 280, MENU_X + 280); } }
    text(f.ch, f.x + Math.sin(f.p) * 12, f.y, f.sz, isRed(f.ch) ? '#c07a9a' : '#8a78c0');
  }
  // logo
  const bob = anim ? Math.sin(ph) * 6 : 0;
  if (imgReady(IMG.logo) && !noLogo) {
    const h = LOGO_H, w = IMG.logo.naturalWidth * h / IMG.logo.naturalHeight;
    // logo diam di tengah kolom tombol utama (tidak ikut bergeser saat pindah menu)
    ctx.drawImage(IMG.logo, MENU_X - w / 2, LOGO_Y - h / 2 + bob, w, h);
  }   // logo belum termuat: biarkan kosong (tanpa tulisan)
  // tombol
  const el = (now() - ST.menuT0) / 1000;
  const kSm = 1 - Math.pow(0.65, dtf * 15 / 30);
  ST.menuItems.forEach((it, i) => {
    const st = ST.menuState[i];
    if (it.corner) { menuDrawCorner(it, st, i, dtf); return; }
    const ap = anim ? clamp((el - i * 0.08) / 0.4, 0, 1) : 1, e = ap < 1 ? easeOutBack(ap) : 1;
    const tgt = i === ST.menuSel ? 1 : 0; st.h += (tgt - st.h) * (anim ? kSm : 1); st.press *= Math.pow(0.75, dtf * 15 / 30);
    const [mx, y, bw] = menuPos(i), h = st.h, x = mx + (1 - e) * -560 + h * (menuCol(i) ? 6 : 16), sc = 1 + 0.06 * h - 0.1 * st.press;
    const w = bw * sc, hh = menuBH() * sc;
    let fill, tcol;
    if (h > 0.5) { fill = it.style === 'exit' ? PINK : YEL; tcol = INK; }
    else { fill = { back: '#4a4e69', exit: '#7b2d3b', online: '#1d6f8f' }[it.style] || BAR2; tcol = '#fff'; }
    rrPath(x - w / 2 + 6, y - hh / 2 + 7, x + w / 2 + 6, y + hh / 2 + 7, 18); ctx.fillStyle = INK; ctx.fill();
    rrPath(x - w / 2, y - hh / 2, x + w / 2, y + hh / 2, 18); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    text(it.lab(), x, y, 26 * sc, tcol);
    if (h > 0.5 && !menuCol(i)) text('▶', x - w / 2 - 30 + (anim ? Math.sin(ph * 4) * 4 : 0), y, 26, YEL, { stroke: 2 });
  });
  if (!COMPACT) { screenTransform(); text(t('menu_hint'), 24 + SAFE.l, VH - 18, 13, '#e0d8ff', { align: 'left' }); ctx.setTransform(DPR * view.s, 0, 0, DPR * view.s, DPR * view.ox, DPR * view.oy); }
  // pesan keluar
  if (ST.bye) {
    const k = (now() - ST.bye) / 3200;
    if (k >= 1) ST.bye = null;
    else {
      const sc = Math.max(0.05, easeOutBack(Math.min(1, k * 4), 1.7)) * (k > 0.85 ? Math.max(0.05, (1 - k) / 0.15) : 1);
      drawRibbon(MENU_X + 260, COMPACT ? MENU_Y0 + 270 : MH - 120, sc, 3, { text: t('bye'), px: 20, fill: YEL, tail: RED, tcol: INK, stroke: 0 });
    }
  }
  cv.style.cursor = menuHit(...ST.pointer) >= 0 ? 'pointer' : '';
}

// ======================= LAYAR "KARTU DIBAGIKAN" =======================
function showDeal(n) {
  GEN++; tweens = []; stopSound();
  ST.active = false; ST.busy = false; ST.dialog = null; ST.overlay = null; ST.fly = null; ST.fx = []; ST.comics = [];
  ST.dealN = n; ST.scene = 'deal'; ST.dealT0 = now(); ST.dealTok++;
  // Ludo tidak punya kartu: tombol sort disembunyikan
  document.querySelectorAll('#btns [data-act=sortSuit],#btns [data-act=sortRank]').forEach(b => b.style.display = (ST.mode === 'ludo' || ST.mode === 'scatter' || ST.mode === 'snake' || ST.mode === 'chess') ? 'none' : '');
  topbar.classList.add('hidden'); logEl.classList.add('hidden');
  const tok = ST.dealTok;
  setTimeout(() => { if (tok === ST.dealTok && ST.scene === 'deal') dealFinish(); }, DEAL_MS);
}
function dealFinish() {
  if (ST.scene !== 'deal' || FADING) return;
  ST.dealTok++;
  fadeSwap(() => {
    stopSound();
    ST.scene = 'game';
    topbar.classList.remove('hidden'); logEl.classList.remove('hidden');
    if (ST.mode === 'capsa') capStart(ST.dealN);
    else if (ST.mode === 'warzone') capStart(ST.dealN, true);
    else if (ST.mode === 'domino') domStart(ST.dealN);
    else if (ST.mode === 'ludo') ludoStart(ST.dealN);
    else if (ST.mode === 'snake') snakeStart(ST.dealN);
    else if (ST.mode === 'chess') chessStart();
    else if (ST.mode === 'scatter') scatStart(ST.dealN);
    else startGame(ST.dealN);
  });
}
// layar loading: cukup gambar latar + lingkaran muter besar di kanan bawah
function drawDeal() {
  const domino = ST.mode === 'domino';
  const ludo = ST.mode === 'ludo';                     // Ludo punya gambar loading sendiri
  if (ludo && imgReady(IMG.dealLudo)) drawCoverImage(IMG.dealLudo, 0);          // rata atas: topi tidak terpotong
  else if (ST.mode === 'scatter' && imgReady(IMG.dealScatter)) drawCoverImage(IMG.dealScatter, 0.15);   // Scattergories: gambar sendiri
  else if (ST.mode === 'snake' && imgReady(IMG.dealSnake)) drawCoverImage(IMG.dealSnake, 0.15);          // Snakes & Ladders: gambar sendiri
  else drawCoverImage(domino && imgReady(IMG.dealDomino) ? IMG.dealDomino : IMG.deal, domino ? 0.45 : 1 / 3);
  screenTransform();
  const el = (now() - ST.dealT0) / 1000, r = COMPACT ? 22 : 30, lw = COMPACT ? 6 : 8;
  const cx = VW - 26 - r - SAFE.r, cy = VH - 26 - r - SAFE.b;
  const rot = S.anim ? el * Math.PI * 2.2 : 0, sweep = S.anim ? 1.1 + 0.9 * Math.sin(el * 3) : 1.6;
  ctx.save(); ctx.globalAlpha = clamp(el / 0.6, 0, 1); ctx.lineCap = 'round';
  // bayangan gelap supaya tetap kelihatan di latar terang
  ctx.lineWidth = lw + 5; ctx.strokeStyle = 'rgba(20,14,36,0.45)';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = lw; ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = YEL;
  ctx.beginPath(); ctx.arc(cx, cy, r, rot, rot + sweep); ctx.stroke();
  ctx.restore();
  cv.style.cursor = 'pointer';
}

// ======================= ANIMASI BAGI KARTU (semua game) =======================
// Kartu/batu terbang satu per satu dari tumpukan di tengah meja ke tiap pemain (bergiliran),
// tangan pemain terisi saat kartunya mendarat. Setelah selesai baru giliran pertama dimulai.
const DEALFX = { on: false, fly: [], left: 0, queued: 0, kind: 'card', deck: [0, 0], g: 0, done: null };
function dealAnim(deck, target, kind, done) {
  ST.emos = [];
  const full = ST.players.map(p => p.hand);
  if (!S.anim) { refresh(); done(); return; }
  ST.players.forEach(p => p.hand = []);
  ST.busy = true; refresh();
  // online: tampilkan "ROUND n" besar dulu, baru kartu dibagikan
  const online = typeof NET !== 'undefined' && NET.on && NET.inGame, offline = typeof MATCH !== 'undefined' && MATCH.on;
  if ((online || offline) && !ST.roundShown) {
    ST.roundShown = true;
    showBanner(`ROUND ${online ? NET.rnd : MATCH.rnd}`, YEL, 1700);
    const g0 = GEN;
    setTimeout(() => { if (g0 !== GEN) return; ST.players.forEach((p, i) => p.hand = full[i]); dealAnim(deck, target, kind, done); }, 1700);
    return;
  }
  ST.roundShown = false;
  const order = [], max = Math.max(...full.map(h => h.length));
  for (let k = 0; k < max; k++) full.forEach((h, i) => { if (k < h.length) order.push([i, h[k]]); });
  const g = GEN, stagger = Math.min(80, 2400 / order.length) / mult();
  Object.assign(DEALFX, { on: true, fly: [], left: order.length, queued: order.length, kind, deck, g, done });
  playSound('deal');
  order.forEach(([i, c], j) => setTimeout(() => {
    if (g !== GEN) return;
    const [x1, y1, w1, h1] = target(i);
    DEALFX.queued--;
    DEALFX.fly.push({ i, c, x1, y1, w1, h1, t0: now(), d: 380 / mult(), spin: rnd(-0.6, 0.6) });
  }, j * stagger));
}
function drawDealBack(x, y, w, h) {
  if (DEALFX.kind === 'domino') drawDomino(x, y, h, 0, 0, 0, { back: true });
  else drawBack(x, y, w, h);
}
function drawDealFx() {
  if (!DEALFX.on) return;
  if (DEALFX.g !== GEN) { DEALFX.on = false; return; }
  const [dx, dy] = DEALFX.deck, dom = DEALFX.kind === 'domino', bw = dom ? 30 : 52, bh = dom ? 60 : 74;
  // tumpukan yang belum dibagikan
  const layers = Math.min(6, Math.ceil(DEALFX.queued / 6));
  for (let i = 0; i < layers; i++) drawDealBack(dx - i * 1.5, dy - i * 1.5, bw, bh);
  const tn = now();
  let landed = false;
  DEALFX.fly = DEALFX.fly.filter(f => {
    const k = Math.min(1, (tn - f.t0) / f.d);
    if (k >= 1) { ST.players[f.i].hand.push(f.c); DEALFX.left--; landed = true; return false; }
    const e = easeInOut(k), x = lerp(dx, f.x1, e), y = lerp(dy, f.y1, e) - Math.sin(Math.PI * e) * 46;
    ctx.save(); ctx.translate(x, y); ctx.rotate(f.spin * (1 - e) * Math.PI);
    drawDealBack(0, 0, lerp(bw, f.w1, e), lerp(bh, f.h1, e));
    ctx.restore();
    return true;
  });
  if (landed) refresh();
  if (DEALFX.left <= 0 && !DEALFX.fly.length) { DEALFX.on = false; stopSound(); const fn = DEALFX.done; DEALFX.done = null; if (fn) fn(); }
}

// ======================= BANNER BESAR (ROUND n / YOU WIN! / YOU LOST!) =======================
function showBanner(text, color, ms) { ST.banner = { text, color, t0: now(), ms }; }
function drawBanner() {
  const b = ST.banner; if (!b) return;
  const el = now() - b.t0; if (el > b.ms) { ST.banner = null; return; }
  const k = el / b.ms, inK = clamp(el / 380, 0, 1), outK = clamp((b.ms - el) / 300, 0, 1);
  const sc = easeOutBack(inK, 1.8) * (1 + 0.03 * Math.sin(el / 90));
  screenTransform();
  ctx.save(); ctx.globalAlpha = 0.55 * Math.min(inK, outK); ctx.fillStyle = '#0d0a18'; ctx.fillRect(0, 0, VW, VH); ctx.restore();
  ctx.save(); ctx.globalAlpha = outK; ctx.translate(VW / 2, VH / 2); ctx.rotate(-0.05 + 0.02 * Math.sin(k * 6)); ctx.scale(sc, sc);
  const px = Math.min(VW * 0.13, VH * 0.24);
  text(b.text, 0, 0, px, b.color, { stroke: Math.max(4, px / 14) });
  ctx.restore();
}

// ======================= INTRO: LOGO SAAT APLIKASI DIBUKA =======================
// layar gelap -> logo muncul pelan (fade + sedikit membesar) -> diam sebentar -> fade ke menu utama
const INTRO_IN = 0.9, INTRO_HOLD = 1.6;
function drawIntro() {
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  if (!imgReady(IMG.logo)) return;                 // tunggu logo termuat (tanpa tulisan apa pun)
  if (!ST.introT0) ST.introT0 = now();
  const el = (now() - ST.introT0) / 1000, k = S.anim ? clamp(el / INTRO_IN, 0, 1) : 1;
  const h = Math.min(VH * 0.36, VW * 0.28) * (0.92 + 0.08 * easeInOut(k)), w = IMG.logo.naturalWidth * h / IMG.logo.naturalHeight;
  ctx.save(); ctx.globalAlpha = easeInOut(k);
  ctx.drawImage(IMG.logo, (VW - w) / 2, (VH - h) / 2, w, h);
  ctx.restore();
  if (el > INTRO_IN + INTRO_HOLD) introFinish();
}
function introFinish() {
  if (ST.scene !== 'intro' || ST.introDone) return;
  ST.introDone = true;
  fadeSwap(() => { ST.scene = 'menu'; ST.menuT0 = now(); }, 420, 520);
}

// ======================= TRANSISI FADE =======================
const fader = document.getElementById('fader');
let FADING = false;
function fadeSwap(fn, outMs = 340, inMs = 460) {
  if (!S.anim || !fader) { fn(); return; }
  if (FADING) return;
  FADING = true;
  fader.style.pointerEvents = 'auto';
  fader.style.transition = `opacity ${outMs}ms ease`;
  fader.style.opacity = '1';
  setTimeout(() => {
    try { fn(); } catch (e) { console.error(e); }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      fader.style.transition = `opacity ${inMs}ms ease`;
      fader.style.opacity = '0';
      setTimeout(() => { fader.style.pointerEvents = 'none'; FADING = false; }, inMs);
    }));
  }, outMs);
}

// ======================= PINDAH LAYAR =======================
function showMenu(keepNet = false) {
  if (!keepNet && NET.on) netLeave();
  if (typeof matchStop === 'function') { matchStop(); MATCH.done = false; }
  GEN++; tweens = []; stopSound();
  ST.active = false; ST.busy = false; ST.dialog = null; ST.overlay = null; ST.fly = null; ST.fx = []; ST.comics = [];
  ST.scene = 'menu'; ST.dealTok++;
  topbar.classList.add('hidden'); logEl.classList.add('hidden');
  menuMain();
}
function applyLang() {
  document.documentElement.lang = S.lang;
  const B = { back: 'btn_menu', restart: 'btn_restart', sortSuit: 'sort_suit', sortRank: 'sort_rank', settings: 'settings' };
  const ICON = { back: '◄', restart: '↻', sortSuit: '♠♥', sortRank: '1-9', settings: '⚙' };
  document.querySelectorAll('#btns .tb').forEach(b => {
    b.textContent = COMPACT ? ICON[b.dataset.act] : t(B[b.dataset.act]);
    b.title = t(B[b.dataset.act]); b.setAttribute('aria-label', t(B[b.dataset.act]));
  });
  const rt = document.getElementById('rotateText'); if (rt) rt.textContent = t('rotate');
}

// ======================= SETELAN =======================
const setEl = document.getElementById('settings');
function openSettings() {
  document.getElementById('setTitle').textContent = t('set_title');
  document.getElementById('lblAnim').textContent = t('set_anim');
  document.getElementById('lblFx').textContent = t('set_fx');
  document.getElementById('lblBob').textContent = t('set_bob');
  document.getElementById('lblSound').textContent = t('set_sound');
  document.getElementById('lblSpeed').textContent = t('set_speed');
  document.querySelectorAll('[data-speed]').forEach(e => e.textContent = t('speed_names')[e.dataset.speed]);
  document.getElementById('setOk').textContent = t('ok');
  document.getElementById('optAnim').checked = S.anim; document.getElementById('optFx').checked = S.fx;
  document.getElementById('optBob').checked = S.bob; document.getElementById('optSound').checked = S.sound;
  document.querySelectorAll('input[name=speed]').forEach(r => r.checked = r.value === S.speed);
  setEl.classList.remove('hidden');
}
function closeSettings() {
  S.anim = document.getElementById('optAnim').checked; S.fx = document.getElementById('optFx').checked;
  S.bob = document.getElementById('optBob').checked; S.sound = document.getElementById('optSound').checked;
  const r = document.querySelector('input[name=speed]:checked'); if (r) S.speed = r.value;
  if (!S.sound) stopSound();
  saveSettings(); setEl.classList.add('hidden');
}
document.getElementById('setOk').addEventListener('click', closeSettings);
setEl.addEventListener('click', e => { if (e.target === setEl) closeSettings(); });

// ======================= INPUT =======================
document.getElementById('btns').addEventListener('click', e => {
  const b = e.target.closest('.tb'); if (!b) return;
  const a = b.dataset.act;
  if (a === 'back') askMenu();
  else if (a === 'restart') fadeSwap(() => { if (typeof MATCH !== 'undefined' && (MATCH.on || MATCH.done)) matchBegin(MATCH.rounds, ST.players.length || 4); showDeal(ST.players.length || 4); });
  else if (a === 'sortSuit') { ST.sort = 'warna'; layoutHand(); }
  else if (a === 'sortRank') { ST.sort = 'angka'; layoutHand(); }
  else if (a === 'settings') openSettings();
});

cv.addEventListener('pointermove', e => { ST.pointer = toBase(e.clientX, e.clientY); if (ST.scene === 'menu') { const i = menuHit(...ST.pointer); if (i >= 0) ST.menuSel = i; } if (ST.dialog) { const i = dialogHit(...ST.pointer); if (i >= 0) ST.dialog.sel = i; } });
let fsTried = false;
function tryFullscreen() {
  // Android: layar penuh + kunci posisi miring saat pertama disentuh (iPhone tidak mendukung, diabaikan)
  if (fsTried || !window.matchMedia('(pointer: coarse)').matches) return;
  fsTried = true;
  const el = document.documentElement;
  try {
    const p = el.requestFullscreen ? el.requestFullscreen({ navigationUI: 'hide' }) : null;
    const lock = () => { try { const q = screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape'); if (q && q.catch) q.catch(() => { }); } catch (e) { } };
    if (p && p.then) p.then(lock).catch(() => { }); else lock();
  } catch (e) { }
}
cv.addEventListener('pointerdown', e => {
  if (FADING) return;
  unlockAudio(); tryFullscreen();
  ST.pointer = toBase(e.clientX, e.clientY);
  const [x, y] = ST.pointer;
  if (ST.scene === 'intro') { introFinish(); return; }
  if (ST.scene === 'menu') { const i = menuHit(x, y); if (i >= 0) { ST.menuSel = i; menuActivate(); } return; }
  if (ST.scene === 'deal') { dealFinish(); return; }
  if (ST.overlay) { closeOverlay(); return; }
  if (ST.dialog) {
    const i = dialogHit(x, y);
    if (i >= 0) closeDialog(i);
    else { const [x1, y1, x2, y2] = dlgBox(); if (!(x1 <= x && x <= x2 && y1 <= y && y <= y2)) closeDialog(ST.dialog.cancel); }
    return;
  }
  if (ST.mode === 'capsa' || ST.mode === 'warzone') { capPointer(x, y, e); return; }
  if (ST.mode === 'domino') { domPointer(x, y, e); return; }
  if (ST.mode === 'ludo') { ludPointer(x, y, e); return; }
  if (ST.mode === 'snake') { snPointer(x, y, e); return; }
  if (ST.mode === 'chess') { chPointer(x, y, e); return; }
  if (ST.mode === 'scatter') return;
  for (let i = ST.hand.length - 1; i >= 0; i--) {
    const h = ST.hand[i];
    if (Math.abs(x - h.x) <= h.w / 2 && Math.abs(y - (h.y + h.off)) <= h.h / 2) { humanClick(h.c); return; }
  }
  // jari: pilih kartu terdekat kalau sentuhannya sedikit meleset
  if (e.pointerType === 'touch') {
    let best = null, bd = 1e9;
    for (const h of ST.hand) {
      const dx = Math.max(0, Math.abs(x - h.x) - h.w / 2), dy = Math.max(0, Math.abs(y - (h.y + h.off)) - h.h / 2), d = Math.hypot(dx, dy);
      if (d < bd) { bd = d; best = h; }
    }
    if (best && bd <= 14) humanClick(best.c);
  }
});

document.getElementById('btns').addEventListener('pointerdown', () => unlockAudio());
window.addEventListener('keydown', e => {
  if (FADING) { e.preventDefault(); return; }
  unlockAudio();
  if (!setEl.classList.contains('hidden')) { if (e.key === 'Escape' || e.key === 'Enter') closeSettings(); return; }
  if (typeof netModalOpen === 'function' && netModalOpen()) return;          // sedang mengetik di form online
  if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;      // sedang mengetik (mis. Scattergories)
  if (ST.scene === 'intro') { introFinish(); return; }
  if (ST.scene === 'deal') { if (['Enter', ' ', 'Escape'].includes(e.key)) dealFinish(); return; }
  if (ST.scene === 'menu') {
    const n = ST.menuItems.length; if (!n) return;
    const rows = Math.max(...ST.menuItems.map((_, i) => menuRow(i))) + 1;
    const goRow = d => {
      const r = (menuRow(ST.menuSel) + d + rows) % rows, c = menuCol(ST.menuSel);
      const cand = ST.menuItems.map((_, i) => i).filter(i => menuRow(i) === r);
      if (cand.length) ST.menuSel = cand.find(i => menuCol(i) === c) ?? cand[0];
    };
    const goCol = d => { const j = ST.menuItems.findIndex((_, i) => menuRow(i) === menuRow(ST.menuSel) && menuCol(i) === menuCol(ST.menuSel) + d); if (j >= 0) ST.menuSel = j; };
    if (e.key === 'ArrowUp' || e.key === 'w') goRow(-1);
    else if (e.key === 'ArrowDown' || e.key === 's') goRow(1);
    else if (e.key === 'ArrowRight' || e.key === 'd') goCol(1);
    else if (e.key === 'ArrowLeft' || e.key === 'a') goCol(-1);
    else if (e.key === 'Enter' || e.key === ' ') menuActivate();
    else if (e.key === 'Escape') menuBack();
    e.preventDefault(); return;
  }
  if (ST.dialog) {
    if (['ArrowLeft', 'ArrowRight', 'Tab', 'a', 'd'].includes(e.key)) ST.dialog.sel = 1 - ST.dialog.sel;
    else if (e.key === 'Enter' || e.key === ' ') closeDialog(ST.dialog.sel);
    else if (e.key === 'Escape' || e.key === 'n') closeDialog(ST.dialog.cancel);
    else if (e.key === 'y' && ST.dialog.cancel === 1) closeDialog(0);
    e.preventDefault(); return;
  }
  if (ST.overlay && (e.key === 'Enter' || e.key === 'Escape' || e.key === ' ')) { closeOverlay(); return; }
  if (ST.mode === 'ludo' && !ST.overlay && ST.scene === 'game' && ludKey(e)) { e.preventDefault(); return; }
  if (ST.mode === 'snake' && !ST.overlay && ST.scene === 'game' && snKey(e)) { e.preventDefault(); return; }
  if (ST.mode === 'scatter' && !ST.overlay && !ST.dialog && ST.scene === 'game') { if (scatKey(e)) e.preventDefault(); if (e.key !== 'Escape') return; }
  if ((ST.mode === 'capsa' || ST.mode === 'warzone') && !ST.overlay) {
    if (e.key === 'Enter') { capHumanPlay(); return; }
    if (e.key === 'p' || e.key === 'P') { capHumanPass(); return; }
  }
  if (e.key === 'Escape') askMenu();
});

// ======================= LOOP UTAMA =======================
let lastT = now();
function frame() {
  const tn = now(), dtf = Math.min(4, (tn - lastT) / 15); lastT = tn;   // dtf = 1 pada ~66 fps (sama seperti versi desktop)
  runTweens();
  if (ST.scene === 'intro') drawIntro();
  else if (ST.scene === 'menu') drawMenu(dtf);
  else if (ST.scene === 'deal') drawDeal();
  else if (ST.mode === 'capsa' || ST.mode === 'warzone') drawCapsa(dtf);
  else if (ST.mode === 'domino') drawDominoGame(dtf);
  else if (ST.mode === 'ludo') drawLudoGame(dtf);
  else if (ST.mode === 'snake') drawSnakeGame(dtf);
  else if (ST.mode === 'chess') drawChessGame(dtf);
  else if (ST.mode === 'scatter') drawScatGame(dtf);
  else drawGame(dtf);
  if (ST.scene === 'game') { drawDealFx(); if (typeof drawEmotes === 'function') drawEmotes(); drawBanner(); }
  if (typeof emoPlace === 'function') { emoPlace(); scorePlace(); }
  if (typeof ludTimerPlace === 'function') ludTimerPlace();
  if (typeof scatPlace === 'function') scatPlace();
  document.body.classList.toggle('dealing', ST.scene === 'deal' || ST.scene === 'intro');   // layar pembuka & loading: tombol musik disembunyikan
  requestAnimationFrame(frame);
}

// mulai
resize();
applyLang();
logLine(t('log_ready'));
menuMain();
// tunggu font Hey Comic siap (maks 2,5 detik) supaya tulisan pertama tidak pakai font cadangan
const fontReady = document.fonts && document.fonts.load ? document.fonts.load('40px "Hey Comic"').catch(() => { }) : Promise.resolve();
Promise.race([fontReady, new Promise(r => setTimeout(r, 2500))]).then(() => requestAnimationFrame(frame));

// untuk pengujian otomatis
window.__SS = { ST, S, startGame, showDeal, showMenu, endGame, humanClick, getPlayable, getDiscardable, points, askMenu, closeDialog,
  baseToScreen: (x, y) => [view.ox + x * view.s, view.oy + y * view.s] };
