/* Mode ONLINE — main bareng lewat Supabase Realtime (butuh game.js, capsa.js, domino.js dimuat lebih dulu).
 *
 * Cara kerja (lockstep):
 * - Pembuat room = HOST. Saat MULAI, host mengocok dek dan mengirimnya ke semua pemain, beserta urutan kursi.
 * - Semua HP menjalankan game yang sama dari dek itu. Tiap pemain melihat dirinya sebagai "KAMU" (kursi diputar).
 * - Setiap langkah pemain dikirim ke semua HP lalu dijalankan di sana juga. Langkah PC hanya dihitung di HP host.
 * - Room tidak disimpan di database: cukup "channel" Realtime + presence (siapa saja yang ada di room).
 */
'use strict';

const SUPA_URL = 'https://fgrvmsrzveavrwqwrbtc.supabase.co';
const SUPA_KEY = 'sb_publishable_aLcD5J1ygxx75LaOK5ipUw_sklL2OET';
const SUPA_LIB = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js';

// ======================= TEKS =======================
Object.assign(TXT.en, {
  g_online: '🌐 Online', h_online: 'Online', on_create: 'Create Room', on_join: 'Join Room',
  on_t_create: 'CREATE ROOM', on_t_join: 'JOIN ROOM', on_name: 'Username', on_name_ph: 'your name',
  on_game: 'Game', on_players: 'Players', on_code: 'Room code (5 letters & numbers)', on_code_ph: 'e.g. KX7P2', on_rand: 'Random',
  on_do_create: 'CREATE', on_do_join: 'JOIN', on_cancel: 'CANCEL', on_start: 'START!', on_leave: 'LEAVE',
  on_lobby: 'ROOM', on_wait_host: 'Waiting for the host to start…', on_wait_more: 'Empty seats will be played by PC',
  on_host: 'HOST', on_you: 'you', on_empty: 'PC (empty seat)', on_connecting: 'Connecting…',
  e_name: 'Fill in your username (max 10)', e_code: 'Code must be 5 characters: letters AND numbers',
  e_taken: 'That code is already in use, pick another one', e_notfound: 'Room not found. Check the code.',
  e_started: 'That room is already playing', e_full: 'That room is full', e_net: 'Cannot connect. Check your internet.',
  e_hostleft: 'The host left the room', on_left: '{name} left - a PC takes over', on_joined: '{name} joined the room',
  bot: 'PC', on_global: 'Global', on_type: 'Room type', on_t_global: 'GLOBAL ROOMS', on_priv: 'Private Room', on_pub: 'Global',
  on_pub_hint: 'Anyone can see & join this room from the Global list', on_code_priv: 'Private Room code (5 letters & numbers)', on_code_s: 'Room code', on_code_m: '(5 letters & numbers)', sc_cat_s: 'Category', sc_cat_m: '(one or more)',
  on_g_empty: 'No global rooms yet. Make one: Create Room → Global', on_g_join: 'JOIN', on_g_full: 'FULL', on_g_play: 'PLAYING',
  on_g_by: 'by', on_back: 'BACK', on_g_look: 'Looking for rooms…', on_pub_badge: 'GLOBAL',
  on_uname: 'Username: {n}', on_uname_none: 'Username: (not set)', on_t_uname: 'USERNAME', on_uname_hint: 'Used offline & online. Online rooms use this name.', on_save: 'SAVE', on_uname_lock: 'set in Options', on_rounds: 'Rounds', on_rnd: '{n} rounds', on_rnd_of: 'ROUND {r}/{t}', on_rnd_done: 'Round {r}/{t} done', on_next: 'ROUND {r} ▶',
  on_champ: '🏆 CHAMPION: {name}', on_again: 'PLAY AGAIN', on_final: '🏆 {name} ({w}x)', on_round_n: 'Round {r}: {name}', on_wins: 'wins', on_rnd_line: 'Round {r}/{t} • {name} wins',
});
Object.assign(TXT.id, {
  g_online: '🌐 Online', h_online: 'Online', on_create: 'Create Room', on_join: 'Join Room',
  on_t_create: 'BUAT ROOM', on_t_join: 'GABUNG ROOM', on_name: 'Username', on_name_ph: 'nama kamu',
  on_game: 'Game', on_players: 'Jumlah pemain', on_code: 'Kode room (5 huruf & angka)', on_code_ph: 'contoh KX7P2', on_rand: 'Acak',
  on_do_create: 'BUAT', on_do_join: 'GABUNG', on_cancel: 'BATAL', on_start: 'MULAI!', on_leave: 'KELUAR',
  on_lobby: 'ROOM', on_wait_host: 'Menunggu host memulai…', on_wait_more: 'Kursi kosong akan dimainkan PC',
  on_host: 'HOST', on_you: 'kamu', on_empty: 'PC (kursi kosong)', on_connecting: 'Menyambungkan…',
  e_name: 'Isi username dulu (maks 10 huruf)', e_code: 'Kode harus 5 karakter: ada huruf DAN angka',
  e_taken: 'Kode itu sedang dipakai, pilih kode lain', e_notfound: 'Room tidak ditemukan. Cek lagi kodenya.',
  e_started: 'Room itu sedang bermain', e_full: 'Room itu sudah penuh', e_net: 'Gagal tersambung. Cek internetmu.',
  e_hostleft: 'Host keluar dari room', on_left: '{name} keluar - diganti PC', on_joined: '{name} masuk room',
  bot: 'PC', on_global: 'Global', on_type: 'Jenis room', on_t_global: 'ROOM GLOBAL', on_priv: 'Private Room', on_pub: 'Global',
  on_pub_hint: 'Semua orang bisa melihat & gabung room ini dari daftar Global', on_code_priv: 'Kode Private Room (5 huruf & angka)', on_code_s: 'Kode room', on_code_m: '(5 huruf & angka)', sc_cat_s: 'Kategori', sc_cat_m: '(boleh lebih dari satu)',
  on_g_empty: 'Belum ada room global. Buat sendiri: Create Room → Global', on_g_join: 'GABUNG', on_g_full: 'PENUH', on_g_play: 'SEDANG MAIN',
  on_g_by: 'oleh', on_back: 'KEMBALI', on_g_look: 'Mencari room…', on_pub_badge: 'GLOBAL',
  on_uname: 'Username: {n}', on_uname_none: 'Username: (belum diisi)', on_t_uname: 'USERNAME', on_uname_hint: 'Dipakai saat main offline & online. Room online memakai nama ini.', on_save: 'SIMPAN', on_uname_lock: 'diatur di Pengaturan', on_rounds: 'Jumlah ronde', on_rnd: '{n} ronde', on_rnd_of: 'RONDE {r}/{t}', on_rnd_done: 'Ronde {r}/{t} selesai', on_next: 'RONDE {r} ▶',
  on_champ: '🏆 JUARA: {name}', on_again: 'MAIN LAGI', on_final: '🏆 {name} ({w}x)', on_round_n: 'Ronde {r}: {name}', on_wins: 'menang', on_rnd_line: 'Ronde {r}/{t} • {name} menang',
});
const NET_GAMES = { seven: 'g_seven', domino: 'g_domino', ludo: 'g_ludo', scatter: 'g_scat', capsa: 'g_capsa', warzone: 'g_warzone' };
const netMaxN = g => g === 'ludo' ? 6 : 4;            // Ludo sampai 6 pemain
// keterangan singkat room: jumlah ronde, atau untuk Scattergories: ronde + kategori + bahasa jawaban
function netRoomInfo(game, rounds, sc) {
  if (game === 'ludo') return '';
  if (game === 'scatter' && sc) return ` • ${t('on_rnd', { n: sc.rounds || 3 })} • ${(sc.cats || []).map(c => (t('sc_' + c) || '').split(' ')[0]).join('')} ${sc.lang === 'en' ? 'EN' : 'ID'}`;
  return ` • ${t('on_rnd', { n: rounds || 3 })}`;
}

// ======================= STATE =======================
const NET = {
  on: false, ch: null, id: Math.random().toString(36).slice(2, 10), name: '', code: '', isHost: false,
  game: 'capsa', n: 4, members: [], seats: [], mySeat: 0, start: null, round: 0, queue: [], applying: false,
  inGame: false, stall: { sig: '', t: 0 }, rounds: 3, rnd: 0, wins: {}, counted: -1,
};
const netL = g => (g - NET.mySeat + NET.seats.length) % NET.seats.length;      // kursi global -> lokal (0 = kamu)
const netG = l => (l + NET.mySeat) % NET.seats.length;                         // lokal -> global

// ======================= DIPANGGIL DARI GAME =======================
// dek: kalau online pakai dek kiriman host, kalau tidak kocok biasa
function netShuffled(arr) {
  if (NET.on && NET.start) return NET.start.deck.map(x => ({ ...x }));
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
// pemain dibuat urut kursi global -> putar supaya kamu di posisi 0, dan pakai username
function netSeatPlayers() {
  if (!(NET.on && NET.start)) { const nm = netSavedName(); if (nm && ST.players[0]) ST.players[0].name = nm; return; }
  const n = ST.players.length, g = ST.players;
  ST.players = Array.from({ length: n }, (_, l) => {
    const s = NET.seats[netG(l)], p = g[netG(l)];
    return Object.assign(p, { name: s.bot ? `${s.name}` : s.name, human: l === 0 });
  });
}
function netStarter(n) {                     // War Zone: pemain pertama acak (dari host kalau online)
  if (NET.on && NET.start) return netL(NET.start.starter);
  return Math.floor(Math.random() * n);
}
// giliran berikutnya: kamu / PC (dijalankan host) / pemain lain (tunggu kiriman)
function netTurn(botFn, meFn) {
  if (!NET.on) { if (ST.current !== 0) botFn(); else meFn(); return; }
  if (ST.current === 0) { meFn(); return; }
  const s = NET.seats[netG(ST.current)];
  if (s && s.bot && NET.isHost) botFn();
}
// kirim langkah ke pemain lain (hanya langkah milik kita sendiri, atau PC kalau kita host)
function netOut(pi, type, data) {
  if (!NET.on || NET.applying || !NET.ch) return;
  const g = netG(pi), s = NET.seats[g];
  if (!(pi === 0 || (NET.isHost && s && s.bot))) return;
  netSend('act', { round: NET.round, seat: g, type, ...data });
}

// ======================= KONEKSI =======================
function netSend(event, payload) { try { NET.ch && NET.ch.send({ type: 'broadcast', event, payload }); } catch (e) { console.warn(e); } }
function netLoadLib() {
  if (window.supabase && window.supabase.createClient) return Promise.resolve();
  return new Promise((ok, bad) => { const s = document.createElement('script'); s.src = SUPA_LIB; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
}
let SUPA = null;
async function netChannel(code) {
  if (/[?&]net=local/.test(location.search)) return new LocalChannel('ss-' + code);     // untuk uji di 1 browser
  await netLoadLib();
  if (!SUPA) SUPA = window.supabase.createClient(SUPA_URL, SUPA_KEY, { realtime: { params: { eventsPerSecond: 20 } } });
  return SUPA.channel('sevenscop-' + code, { config: { broadcast: { self: false, ack: false }, presence: { key: NET.id } } });
}
// tiruan channel pakai BroadcastChannel (antar-tab di 1 browser) — untuk pengujian tanpa internet
class LocalChannel {
  constructor(name) { this.bc = new BroadcastChannel(name); this.h = { b: {}, sync: [] }; this.state = {}; this.me = null; this.bc.onmessage = e => this._on(e.data); }
  on(kind, f, cb) { if (kind === 'broadcast') (this.h.b[f.event] = this.h.b[f.event] || []).push(cb); else if (f.event === 'sync') this.h.sync.push(cb); return this; }
  subscribe(cb) { setTimeout(() => { this.bc.postMessage({ k: 'hello' }); cb('SUBSCRIBED'); }, 30); return this; }
  async track(meta) { this.me = meta; this.state[NET.id] = [meta]; this.bc.postMessage({ k: 'pres', id: NET.id, meta }); this._sync(); }
  async untrack() { delete this.state[NET.id]; this.bc.postMessage({ k: 'bye', id: NET.id }); }
  presenceState() { return this.state; }
  send(m) { this.bc.postMessage({ k: 'bc', event: m.event, payload: m.payload }); }
  unsubscribe() { this.untrack(); setTimeout(() => this.bc.close(), 50); }
  _sync() { this.h.sync.forEach(f => f()); }
  _on(m) {
    if (m.k === 'hello' && this.me) this.bc.postMessage({ k: 'pres', id: NET.id, meta: this.me });
    else if (m.k === 'pres') { this.state[m.id] = [m.meta]; this._sync(); }
    else if (m.k === 'bye') { delete this.state[m.id]; this._sync(); }
    else if (m.k === 'bc') (this.h.b[m.event] || []).forEach(f => f({ payload: m.payload }));
  }
}

function netMembers() {
  const st = NET.ch ? NET.ch.presenceState() : {}, out = [];
  for (const k in st) { const m = st[k] && st[k][0]; if (m && m.id) out.push(m); }
  return out.sort((a, b) => (b.host - a.host) || (a.joined - b.joined));
}
const wait = ms => new Promise(r => setTimeout(r, ms));

async function netConnect(code) {
  const ch = await netChannel(code);
  NET.ch = ch; NET.code = code;
  ch.on('presence', { event: 'sync' }, netOnSync);
  ch.on('broadcast', { event: 'start' }, ({ payload }) => netOnStart(payload));
  ch.on('broadcast', { event: 'act' }, ({ payload }) => { if (payload.round === NET.round) NET.queue.push(payload); });
  ch.on('broadcast', { event: 'seat' }, ({ payload }) => { if (NET.seats[payload.g]) NET.seats[payload.g].bot = true; });
  ch.on('broadcast', { event: 'emo' }, ({ payload }) => { if (typeof emoRecv === 'function') emoRecv(payload); });
  ch.on('broadcast', { event: 'sc' }, ({ payload }) => { if (typeof scatNetRecv === 'function') scatNetRecv(payload); });   // Scattergories
  ch.on('broadcast', { event: 'lobby' }, () => { if (NET.on && !NET.isHost && NET.inGame && !ST.overlay) netBackToLobby(); });   // masih lihat hasil: tunggu ditutup
  if (!(await netSubscribe(ch))) throw new Error('net');
  await wait(1400);                                     // tunggu daftar orang di room terkirim
}
function netHostMeta(started, joined = 0) {
  return { id: NET.id, name: NET.name, host: true, joined, game: NET.game, n: NET.n, started, rounds: NET.rounds, rnd: NET.rnd, scat: NET.scat || null };
}
function netSubscribe(ch) {
  return new Promise(res => {
    const tm = setTimeout(() => res(false), 9000);
    ch.subscribe(st => { if (st === 'SUBSCRIBED') { clearTimeout(tm); res(true); } else if (st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { clearTimeout(tm); res(false); } });
  });
}

// ======================= DAFTAR ROOM GLOBAL =======================
// Satu channel bersama "LOBBY": host room global mengumumkan room-nya lewat presence
// (nama host, game, jumlah orang). Siapa pun yang membuka menu Global melihat daftarnya.
const GLOBAL = { ch: null, rooms: [], listed: false, opening: null };
async function globalOpen() {
  if (GLOBAL.ch) return true;
  if (GLOBAL.opening) return GLOBAL.opening;
  GLOBAL.opening = (async () => {
    const ch = await netChannel('LOBBY');
    ch.on('presence', { event: 'sync' }, globalSync);
    const ok = await netSubscribe(ch);
    if (ok) GLOBAL.ch = ch; else try { ch.unsubscribe(); } catch (e) { }
    GLOBAL.opening = null;
    return ok;
  })();
  return GLOBAL.opening;
}
function globalClose() {
  if (!GLOBAL.ch || GLOBAL.listed) return;               // host room global tetap terhubung
  try { GLOBAL.ch.unsubscribe(); } catch (e) { }
  GLOBAL.ch = null; GLOBAL.rooms = [];
}
function globalSync() {
  const st = GLOBAL.ch ? GLOBAL.ch.presenceState() : {}, out = [];
  for (const k in st) { const m = st[k] && st[k][0]; if (m && m.room) out.push(m); }
  GLOBAL.rooms = out.sort((a, b) => (a.started - b.started) || (a.t - b.t));
  if (UI.screen === 'global') netRenderGlobal();
}
// host mengumumkan / memperbarui room-nya di daftar global
async function globalPublish() {
  if (!NET.on || !NET.isHost || !NET.pub) return;
  if (!(await globalOpen())) return;
  GLOBAL.listed = true;
  GLOBAL.ch.track({ id: NET.id, room: NET.code, host: NET.name, game: NET.game, n: NET.n,
    count: Math.min(NET.members.length || 1, NET.n), started: !!NET.inGame, t: NET.pubT, rounds: NET.rounds, scat: NET.scat || null });
}
function globalUnpublish() {
  if (!GLOBAL.listed) return;
  GLOBAL.listed = false;
  try { GLOBAL.ch && GLOBAL.ch.untrack(); } catch (e) { }
  globalClose();
}

async function netCreate(name, game, n, code, pub = false, rounds = 3, scat = null) {
  await netConnect(code);
  if (netMembers().length) { netDisconnect(); throw new Error('taken'); }
  Object.assign(NET, { on: true, isHost: true, name, game, n, round: 0, inGame: false, pub, pubT: Date.now(), rounds, rnd: 0, wins: {}, scat });
  await NET.ch.track(netHostMeta(false, Date.now()));
  if (pub) globalPublish();
}
async function netJoin(name, code) {
  await netConnect(code);
  let ms = netMembers(), host = ms.find(m => m.host);
  for (let i = 0; !host && i < 4; i++) { await wait(600); ms = netMembers(); host = ms.find(m => m.host); }
  if (!host) { netDisconnect(); throw new Error('notfound'); }
  if (host.started) { netDisconnect(); throw new Error('started'); }
  if (ms.length >= host.n) { netDisconnect(); throw new Error('full'); }
  Object.assign(NET, { on: true, isHost: false, name, game: host.game, n: host.n, round: 0, inGame: false, rounds: host.rounds || 3, rnd: host.rnd || 0, wins: {}, scat: host.scat || null });
  await NET.ch.track({ id: NET.id, name, host: false, joined: Date.now() });
}
function netDisconnect() {
  globalUnpublish();
  try { if (NET.ch) { NET.ch.untrack && NET.ch.untrack(); NET.ch.unsubscribe(); } } catch (e) { }
  Object.assign(NET, { on: false, ch: null, isHost: false, members: [], seats: [], start: null, queue: [], inGame: false, hadHost: false, pub: false, joinedPub: false });
  document.querySelector('#btns [data-act=restart]').style.display = '';
}
function netLeave() { netDisconnect(); netHide(); }

function netOnSync() {
  const prev = NET.members.map(m => m.id), now_ = netMembers();
  NET.members = now_;
  if (!NET.on) return;
  const ids = now_.map(m => m.id);
  // ada yang baru masuk / keluar
  for (const m of now_) if (!prev.includes(m.id) && m.id !== NET.id && prev.length) logLine(t('on_joined', { name: m.name }));
  for (const id of prev) if (!ids.includes(id)) {
    const s = NET.seats.find(s => s.id === id), who = s || { name: '?' };
    if (s && s.host && !NET.isHost) { netFail(t('e_hostleft')); return; }
    if (NET.inGame && s && !s.bot) {
      s.bot = true; logLine(t('on_left', { name: who.name }));
      if (NET.isHost) netSend('seat', { g: NET.seats.indexOf(s) });
    }
  }
  const hostNow = now_.some(m => m.host);
  if (!NET.isHost && NET.hadHost && !hostNow) { netFail(t('e_hostleft')); return; }
  NET.hadHost = hostNow;
  if (NET.isHost && NET.pub) globalPublish();          // jumlah orang di daftar global ikut berubah
  if (UI.screen === 'lobby') netRenderLobby();
}

// host menekan MULAI
function netHostStart() {
  if (!NET.isHost) return;
  const humans = NET.members.slice(0, NET.n);
  const seats = humans.map(m => ({ id: m.id, name: m.name, bot: false, host: !!m.host }));
  for (let i = seats.length, h = seats.length; i < NET.n; i++) seats.push({ id: 'bot' + i, name: `${t('bot')} ${i - h + 1}`, bot: true });
  let deck;
  if (NET.game === 'ludo' || NET.game === 'scatter') deck = [];
  else if (NET.game === 'domino') { deck = []; for (let a = 0; a <= 6; a++) for (let b = a; b <= 6; b++) deck.push({ a: b, b: a }); }
  else { deck = []; for (const s of SUITS) for (const r of RANKS) deck.push({ s, r }); }
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  // ronde: lanjut ke ronde berikutnya, atau mulai pertandingan baru kalau sudah selesai
  const fresh = !NET.rnd || NET.rnd >= NET.rounds;
  const p = { game: NET.game, n: NET.n, seats, deck, starter: Math.floor(Math.random() * NET.n), round: NET.round + 1,
    rounds: NET.rounds, rnd: fresh ? 1 : NET.rnd + 1, wins: fresh ? {} : NET.wins,
    scat: NET.game === 'scatter' ? Object.assign({}, NET.scat, { seed: Math.floor(Math.random() * 2e9) }) : null };
  netSend('start', p);
  NET.inGame = true; globalPublish();
  NET.ch.track(netHostMeta(true));
  netOnStart(p);
}
function netOnStart(p) {
  const me = p.seats.findIndex(s => s.id === NET.id);
  if (me < 0) return;                                   // tidak kebagian kursi
  Object.assign(NET, { start: p, seats: p.seats, mySeat: me, round: p.round, game: p.game, n: p.n, queue: [], inGame: true,
    rounds: p.rounds || 3, rnd: p.rnd || 1, wins: JSON.parse(JSON.stringify(p.wins || {})) });
  if (NET.rnd === 1) NET.hist = [];
  if (p.game !== 'ludo' && p.game !== 'scatter') logLine(t('on_rnd_of', { r: NET.rnd, t: NET.rounds }));
  document.querySelector('#btns [data-act=restart]').style.display = 'none';
  netHide();
  ST.roundShown = false;
  if (p.rnd > 1 && ST.scene === 'game') {
    // ronde berikutnya: langsung lanjut (tanpa layar loading)
    fadeSwap(() => {
      GEN++; tweens = []; stopSound();
      ST.mode = p.game; ST.dealN = p.n; ST.overlay = null; ST.banner = null; ST.scene = 'game';
      if (p.game === 'capsa') capStart(p.n); else if (p.game === 'warzone') capStart(p.n, true);
      else if (p.game === 'domino') domStart(p.n); else if (p.game === 'ludo') ludoStart(p.n); else if (p.game === 'scatter') scatStart(p.n); else startGame(p.n);
    });
  } else fadeSwap(() => { ST.mode = p.game; showDeal(p.n); });
}
// hasil akhir pertandingan: pemenang tiap ronde + juara (tulisan besar). Ditutup -> kembali ke lobby.
function netFinalResult() {
  const st = netStandings(), top = st[0] ? st[0].w : 0, champs = st.filter(x => x.w === top);
  const meWin = champs.some(x => x.name === NET.seats[NET.mySeat].name);
  const big = t('on_final', { name: champs.map(x => x.name).join(', '), w: top });
  const rounds = (NET.hist || []).sort((a, b) => a.r - b.r).map(h => t('on_round_n', { r: h.r, name: h.names })).join('\n');
  NET.final = true;
  showOverlay(meWin ? t('win') : t('lose'), rounds, '', meWin, big);
  NET.final = false;
}
// satu game selesai (online): tampilkan YOU WIN! / YOU LOST!, lalu ronde berikutnya otomatis
function netRoundEnd(win) {
  ST.active = false; ST.busy = false;
  showBanner(win ? 'YOU WIN!' : 'YOU LOST!', win ? PLAY_C : DISC_C, 2600);
  playSound(win ? 'win' : 'lose');
  const round = NET.round;
  setTimeout(() => {
    if (!NET.on || NET.round !== round) return;
    if (NET.rnd < NET.rounds) { if (NET.isHost) netHostStart(); }      // host memulai ronde berikutnya
    else netFinalResult();                                                // pertandingan selesai: kotak hasil akhir
  }, 2900);
}
// selesai main: kembali ke lobby (room tetap terbuka)
function netBackToLobby() {
  if (!NET.inGame) return;
  NET.inGame = false;
  if (NET.isHost) { NET.ch.track(netHostMeta(false)); netSend('lobby', {}); globalPublish(); }
  fadeSwap(() => { showMenu(true); netShow('lobby'); });
}
function netFail(msg) {
  const wasGame = ST.scene !== 'menu';
  netDisconnect();
  const go = () => { showMenu(); netShow('msg', msg); };
  if (wasGame) fadeSwap(go); else go();
}

// ======================= RONDE =======================
// dipanggil tiap game selesai (pemenang = indeks pemain lokal). Mengembalikan teks tambahan untuk layar hasil.
function netRoundWin(locals) {
  if (MATCH.on && !(NET.on && NET.inGame)) { matchRecord(locals); return ''; }
  if (!NET.on || !NET.inGame || !NET.seats.length) return '';
  if (NET.counted !== NET.round) {
    NET.counted = NET.round;
    for (const l of locals) {
      const s = NET.seats[netG(l)]; if (!s) continue;
      const w = NET.wins[s.id] || (NET.wins[s.id] = { name: s.name, w: 0 });
      w.w++;
    }
  }
  const names = locals.map(l => ST.players[l].name).join(', ');
  NET.hist = NET.hist || [];
  if (!NET.hist.some(h => h.r === NET.rnd)) NET.hist.push({ r: NET.rnd, names });
  logLine(t('on_rnd_line', { r: NET.rnd, t: NET.rounds, name: names }));
  const tab = Object.values(NET.wins).sort((a, b) => b.w - a.w).map(w => `${w.name} ${w.w}`).join(' • ');
  return `\n${t('on_rnd_of', { r: NET.rnd, t: NET.rounds })} — ${tab}`;
}
function netStandings() {
  const rows = NET.seats.map(s => ({ name: s.name, w: (NET.wins[s.id] || {}).w || 0, bot: s.bot }));
  return rows.sort((a, b) => b.w - a.w);
}

// ======================= MENJALANKAN LANGKAH DARI PEMAIN LAIN =======================
function netApply(l, a) {
  const p = ST.players[l], m = ST.mode;
  const findC = k => p.hand.find(c => cardKey(c) === k);
  if (m === 'seven') {
    const c = findC(a.c); if (!c) return false;
    if (a.type === 'play') playCard(l, c, a.t); else discardCard(l, c);
  } else if (m === 'capsa' || m === 'warzone') {
    if (a.type === 'pass') capPass(l);
    else { const cs = a.cs.map(findC); if (cs.some(x => !x)) return false; capPlay(l, capClassify(cs)); }
  } else if (m === 'domino') {
    const d = p.hand.find(x => domKey(x) === a.d); if (!d) return false;
    domPlay(l, d, a.side);
  } else if (m === 'ludo') {
    if (a.type === 'roll') { if (LUD.phase !== 'roll') return false; ludRoll(l, a.v); }
    else { if (LUD.phase !== 'move' || !LUD.opts.includes(a.k)) return false; ludMove(l, a.k); }
  }
  return true;
}
const NET_BOT = { seven: () => botTurn(), capsa: () => capBot(), warzone: () => capBot(), domino: () => domBot(), ludo: () => ludBot() };
function netPump() {
  if (!NET.on || !NET.inGame || ST.scene !== 'game' || !ST.active) return;
  if (ST.busy || DEALFX.on || ST.overlay) { NET.stall.t = now(); return; }
  if (NET.queue.length) {
    const a = NET.queue[0], l = netL(a.seat);
    if (l === ST.current) {
      NET.queue.shift();
      NET.applying = true;
      try { if (!netApply(l, a)) console.warn('langkah tidak cocok', a); } finally { NET.applying = false; }
      NET.stall.t = now();
      return;
    }
  }
  // jaga-jaga: host menjalankan PC kalau giliran PC macet (mis. pemain keluar di tengah giliran)
  const sig = ST.mode === 'ludo' ? ludSig() : ST.current + ':' + ST.players.map(p => p.hand.length).join(',');
  if (sig !== NET.stall.sig) { NET.stall = { sig, t: now() }; return; }
  const s = NET.seats[netG(ST.current)];
  if (NET.isHost && ST.current !== 0 && s && s.bot && now() - NET.stall.t > 2500) { NET.stall.t = now(); NET_BOT[ST.mode] && NET_BOT[ST.mode](); }
}
setInterval(netPump, 80);

// ======================= TAMPILAN (form & lobby) =======================
const UI = { screen: null, game: 'capsa', n: 4, pub: false, rounds: 3, scCats: ['negara'], scLang: 'id' };
const netEl = (() => {
  const d = document.createElement('div');
  d.id = 'online'; d.className = 'modal hidden';
  d.innerHTML = '<div class="box onbox"></div>';
  document.body.appendChild(d);
  return d;
})();
const netBox = netEl.querySelector('.box');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function netModalOpen() { return !netEl.classList.contains('hidden'); }
function netHide() { if (UI.screen === 'global') globalClose(); netEl.classList.add('hidden'); UI.screen = null; }
function netSavedName() { try { return localStorage.getItem('sevenScop.name') || ''; } catch (e) { return ''; } }
const netNameLocked = () => { try { return localStorage.getItem('sevenScop.nameSet') === '1' && !!netSavedName(); } catch (e) { return false; } };
// kolom username di form online: terkunci kalau sudah diisi di Pengaturan
const nameField = () => netNameLocked()
  ? `<div class="onrow"><span>${t('on_name')} <em class="onlock">🔒 ${t('on_uname_lock')}</em></span><input id="onName" maxlength="10" value="${esc(netSavedName())}" readonly class="locked"></div>`
  : `<div class="onrow"><span>${t('on_name')}</span><input id="onName" maxlength="10" autocomplete="off" placeholder="${t('on_name_ph')}" value="${esc(netSavedName())}"></div>`;
function netRandCode() {
  const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ', D = '23456789', A = L + D;
  for (;;) { let c = ''; for (let i = 0; i < 5; i++) c += A[Math.floor(Math.random() * A.length)]; if (/[A-Z]/.test(c) && /\d/.test(c)) return c; }
}
const codeOk = c => /^[A-Z0-9]{5}$/.test(c) && /[A-Z]/.test(c) && /\d/.test(c);

function netShow(screen, msg) {
  UI.screen = screen;
  netEl.classList.remove('hidden'); netBox.classList.remove('wide', 'setup');
  if (screen === 'create' || screen === 'join') {
    const create = screen === 'create';
    netBox.classList.toggle('wide', !!create);                 // Create Room: tanpa scroll (HP: dua kolom rapi)
    netBox.innerHTML = `
      <h2>${t(create ? 'on_t_create' : 'on_t_join')}</h2>
      ${create ? `<div class="ongrid">
      <div class="full">${nameField()}</div>
      <div class="onrow full"><span>${t('on_game')}</span><div class="onpick" id="onGame">${Object.keys(NET_GAMES).map(g => `<button class="tb ${g === UI.game ? 'yel' : 'off'}" data-g="${g}">${esc(t(NET_GAMES[g]))}</button>`).join('')}</div></div>
      <div class="onrow scopt" id="onScCat"><span>${t('sc_cat_s')} <small class="onmore">${t('sc_cat_m')}</small></span><div class="onpick">${['negara', 'hewan', 'buah', 'benda', 'merk'].map(c => `<button class="tb ${UI.scCats.includes(c) ? 'yel' : 'off'}" data-c="${c}">${t('sc_' + c)}</button>`).join('')}</div></div>
      <div class="onrow scopt" id="onScLang"><span>${t('sc_alang')}</span><div class="onpick">${[['id', '🇮🇩 Indonesia'], ['en', '🇬🇧 English']].map(([v, l]) => `<button class="tb ${UI.scLang === v ? 'yel' : 'off'}" data-l="${v}">${l}</button>`).join('')}</div></div>
      <div class="onrow"><span>${t('on_players')}</span><div class="onpick" id="onN"></div></div>
      <div class="onrow" id="onRRow"><span>${t('on_rounds')}</span><div class="onpick" id="onR">${[3, 5].map(k => `<button class="tb ${k === UI.rounds ? 'yel' : 'off'}" data-r="${k}">${t('on_rnd', { n: k })}</button>`).join('')}</div></div>
      <div class="onrow"><span>${t('on_type')}</span><div class="onpick" id="onType"><button class="tb ${UI.pub ? 'yel' : 'off'}" data-p="1">🌐 ${t('on_pub')}</button><button class="tb ${UI.pub ? 'off' : 'yel'}" data-p="0">🔒 ${t('on_priv')}</button></div></div>
      <div class="onrow" id="onCodeRow"><span>${t('on_code_s')} <small class="onmore">${t('on_code_m')}</small></span><div class="oncode"><input id="onCode" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${t('on_code_ph')}">${create ? `<button class="tb sky" id="onRand">${t('on_rand')}</button>` : ''}</div></div>
      ${create ? `<div class="onrow onhint full" id="onPubHint">${t('on_pub_hint')}</div>` : ''}
      </div>` : `
      ${nameField()}
      <div class="onrow" id="onCodeRow"><span>${create ? t('on_code_priv') : t('on_code')}</span><div class="oncode"><input id="onCode" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${t('on_code_ph')}">${create ? `<button class="tb sky" id="onRand">${t('on_rand')}</button>` : ''}</div></div>`}
      <div class="onerr" id="onErr"></div>
      <div class="onbtns"><button class="tb pink" id="onCancel">${t('on_cancel')}</button><button class="tb green" id="onGo">${t(create ? 'on_do_create' : 'on_do_join')}</button></div>`;
    const code = netBox.querySelector('#onCode');
    code.addEventListener('input', () => { code.value = code.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5); });
    if (create) {
      // jumlah pemain ikut game: Ludo 2-6, lainnya 2-4. Ludo tidak pakai ronde.
      const nUi = () => {
        const mx = netMaxN(UI.game); if (UI.n > mx) UI.n = mx;
        const box = netBox.querySelector('#onN');
        box.innerHTML = Array.from({ length: mx - 1 }, (_, i) => i + 2).map(k => `<button class="tb ${k === UI.n ? 'yel' : 'off'}" data-n="${k}">${k}</button>`).join('');
        box.querySelectorAll('button').forEach(b => b.onclick = () => { UI.n = +b.dataset.n; box.querySelectorAll('button').forEach(x => x.className = 'tb ' + (x === b ? 'yel' : 'off')); });
        netBox.querySelector('#onRRow').style.display = UI.game === 'ludo' ? 'none' : '';
        // pilihan Scattergories (kategori & bahasa jawaban) hanya aktif kalau game-nya Scattergories; selain itu abu-abu
        netBox.querySelectorAll('.scopt').forEach(r => r.classList.toggle('dis', UI.game !== 'scatter'));
      };
      netBox.querySelectorAll('#onGame button').forEach(b => b.onclick = () => { UI.game = b.dataset.g; netBox.querySelectorAll('#onGame button').forEach(x => x.className = 'tb ' + (x === b ? 'yel' : 'off')); nUi(); });
      netBox.querySelectorAll('#onScCat button').forEach(b => b.onclick = () => {
        const c = b.dataset.c, has = UI.scCats.includes(c);
        if (has && UI.scCats.length === 1) return;                 // minimal satu kategori
        UI.scCats = has ? UI.scCats.filter(x => x !== c) : [...UI.scCats, c]; b.className = 'tb ' + (has ? 'off' : 'yel');
      });
      netBox.querySelectorAll('#onScLang button').forEach(b => b.onclick = () => { UI.scLang = b.dataset.l; netBox.querySelectorAll('#onScLang button').forEach(x => x.className = 'tb ' + (x === b ? 'yel' : 'off')); });
      nUi();
      netBox.querySelectorAll('#onR button').forEach(b => b.onclick = () => { UI.rounds = +b.dataset.r; netBox.querySelectorAll('#onR button').forEach(x => x.className = 'tb ' + (x === b ? 'yel' : 'off')); });
      netBox.querySelector('#onRand').onclick = () => { code.value = netRandCode(); };
      const typeUi = () => {
        netBox.querySelector('#onCodeRow').style.display = UI.pub ? 'none' : '';
        netBox.querySelector('#onPubHint').style.display = UI.pub ? '' : 'none';
        netBox.querySelectorAll('#onType button').forEach(x => x.className = 'tb ' + ((x.dataset.p === '1') === UI.pub ? 'yel' : 'off'));
      };
      netBox.querySelectorAll('#onType button').forEach(b => b.onclick = () => { UI.pub = b.dataset.p === '1'; typeUi(); });
      typeUi();
    }
    netBox.querySelector('#onCancel').onclick = netHide;
    netBox.querySelector('#onGo').onclick = () => netSubmit(create);
    netBox.querySelectorAll('input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') netSubmit(create); e.stopPropagation(); }));
  } else if (screen === 'lobby') {
    globalClose();
    netRenderLobby();
  } else if (screen === 'global') {
    netRenderGlobal(true);
    globalOpen().then(ok => { if (ok) setTimeout(() => netRenderGlobal(), 1200); if (!ok && UI.screen === 'global') { const e = netBox.querySelector('#onErr'); if (e) e.textContent = t('e_net'); } });
  } else if (screen === 'uname') {
    netBox.innerHTML = `
      <h2>${t('on_t_uname')}</h2>
      <div class="onrow"><input id="onName" maxlength="10" autocomplete="off" placeholder="${t('on_name_ph')}" value="${esc(netSavedName())}"></div>
      <div class="onrow onhint">${t('on_uname_hint')}</div>
      <div class="onerr" id="onErr"></div>
      <div class="onbtns"><button class="tb pink" id="onCancel">${t('on_cancel')}</button><button class="tb green" id="onGo">${t('on_save')}</button></div>`;
    const inp = netBox.querySelector('#onName');
    const save = () => {
      const v = inp.value.trim().slice(0, 10);
      if (!v) { netBox.querySelector('#onErr').textContent = t('e_name'); return; }
      try { localStorage.setItem('sevenScop.name', v); localStorage.setItem('sevenScop.nameSet', '1'); } catch (e) { }
      netHide(); if (ST.menuHeader === 'options') menuOptions(1);
    };
    netBox.querySelector('#onCancel').onclick = netHide;
    netBox.querySelector('#onGo').onclick = save;
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') save(); e.stopPropagation(); });
    setTimeout(() => inp.focus(), 50);
  } else if (screen === 'msg') {
    netBox.innerHTML = `<h2>${t('h_online').toUpperCase()}</h2><p class="onmsg">${esc(msg)}</p><div class="onbtns"><button class="tb yel" id="onOk">${t('ok')}</button></div>`;
    netBox.querySelector('#onOk').onclick = netHide;
  }
}
async function netSubmit(create) {
  const err = netBox.querySelector('#onErr'), go = netBox.querySelector('#onGo');
  const name = netBox.querySelector('#onName').value.trim().slice(0, 10), pub = create && UI.pub;
  const code = pub ? netRandCode() : netBox.querySelector('#onCode').value.trim();   // room global: kode dibuat otomatis
  if (!name) { err.textContent = t('e_name'); return; }
  if (!codeOk(code)) { err.textContent = t('e_code'); return; }
  try { localStorage.setItem('sevenScop.name', name); } catch (e) { }
  err.textContent = t('on_connecting'); go.disabled = true;
  try {
    const one = UI.game === 'ludo' || UI.game === 'scatter';          // tanpa sistem ronde pertandingan (Scattergories punya ronde sendiri)
    if (create) await netCreate(name, UI.game, UI.n, code, pub, one ? 1 : UI.rounds, UI.game === 'scatter' ? { cats: [...UI.scCats], lang: UI.scLang, rounds: UI.rounds } : null); else await netJoin(name, code);
    netShow('lobby');
  } catch (e) {
    console.warn(e);
    err.textContent = t({ taken: 'e_taken', notfound: 'e_notfound', started: 'e_started', full: 'e_full' }[e.message] || 'e_net');
    go.disabled = false;
  }
}
function netRenderGlobal(first) {
  if (UI.screen !== 'global') return;
  if (first || !netBox.querySelector('#gWrap')) {
    netBox.innerHTML = `
      <h2>🌐 ${t('on_t_global')}</h2>
      ${nameField()}
      <div id="gWrap"></div>
      <div class="onerr" id="onErr"></div>
      <div class="onbtns"><button class="tb pink" id="onCancel">${t('on_back')}</button></div>`;
    netBox.querySelector('#onCancel').onclick = netHide;
    netBox.querySelector('#onName').addEventListener('keydown', e => e.stopPropagation());
  }
  // hanya daftar room yang diperbarui (input username tidak ikut ter-reset)
  const wrap = netBox.querySelector('#gWrap');
  const list = GLOBAL.rooms.map(r => {
    const full = r.count >= r.n, busy = r.started, dis = full || busy;
    return `<li class="gitem${dis ? ' dis' : ''}"><div class="ginfo"><b>${esc(t(NET_GAMES[r.game] || 'g_capsa'))}</b>
      <span>👑 ${esc(r.host)}${netRoomInfo(r.game, r.rounds, r.scat)}</span></div><div class="gcnt">👥 ${r.count}/${r.n}</div>
      <button class="tb ${dis ? 'off' : 'green'}" data-room="${esc(r.room)}" ${dis ? 'disabled' : ''}>${busy ? t('on_g_play') : full ? t('on_g_full') : t('on_g_join')}</button></li>`;
  }).join('');
  wrap.innerHTML = list ? `<ul class="glist">${list}</ul>` : `<p class="onmsg">${GLOBAL.ch ? t('on_g_empty') : t('on_g_look')}</p>`;
  wrap.querySelectorAll('button[data-room]').forEach(b => b.onclick = async () => {
    const err = netBox.querySelector('#onErr'), ni = netBox.querySelector('#onName'), name = ni.value.trim().slice(0, 10);
    if (!name) { err.textContent = t('e_name'); ni.focus(); return; }
    try { localStorage.setItem('sevenScop.name', name); } catch (e) { }
    err.textContent = t('on_connecting'); wrap.querySelectorAll('button').forEach(x => x.disabled = true);
    try { await netJoin(name, b.dataset.room); NET.joinedPub = true; netShow('lobby'); }
    catch (e) {
      err.textContent = t({ notfound: 'e_notfound', started: 'e_started', full: 'e_full' }[e.message] || 'e_net');
      wrap.querySelectorAll('button').forEach(x => x.disabled = x.classList.contains('off'));
    }
  });
}
function netRenderLobby() {
  if (UI.screen !== 'lobby') return;
  // papan skor ronde (setelah ronde pertama selesai)
  let standings = '', startLab = t('on_start');
  if (NET.rnd > 0 && NET.seats.length && NET.game !== 'ludo' && NET.game !== 'scatter') {
    const st = netStandings(), over = NET.rnd >= NET.rounds, top = st[0];
    const champs = st.filter(x => x.w === top.w).map(x => x.name).join(', ');
    standings = `<div class="onstand"><b>${over ? t('on_champ', { name: esc(champs) }) : t('on_rnd_done', { r: NET.rnd, t: NET.rounds })}</b>
      <div>${st.map(x => `<span>${esc(x.name)} <i>${x.w}</i></span>`).join('')}</div></div>`;
    startLab = over ? t('on_again') : t('on_next', { r: NET.rnd + 1 });
  }
  const ms = NET.members.slice(0, NET.n), rows = [];
  for (let i = 0; i < NET.n; i++) {
    const m = ms[i];
    rows.push(m ? `<li class="${m.id === NET.id ? 'me' : ''}">${m.host ? '👑 ' : ''}${esc(m.name)}${m.id === NET.id ? ` <em>(${t('on_you')})</em>` : ''}${m.host ? ` <b>${t('on_host')}</b>` : ''}</li>`
      : `<li class="empty">${t('on_empty')}</li>`);
  }
  netBox.innerHTML = `
    <h2>${t('on_lobby')} ${NET.pub || NET.joinedPub ? `<span class="oncodebig pub">🌐 ${t('on_pub_badge')}</span>` : `<span class="oncodebig">${esc(NET.code)}</span>`}</h2>
    <p class="ongame">${esc(t(NET_GAMES[NET.game]))} • ${NET.n} ${S.lang === 'id' ? 'pemain' : 'players'}${netRoomInfo(NET.game, NET.rounds, NET.scat)}</p>
    ${standings}
    <ol class="onlist">${rows.join('')}</ol>
    <p class="onmsg">${NET.isHost ? t('on_wait_more') : t('on_wait_host')}</p>
    <div class="onbtns"><button class="tb pink" id="onLeave">${t('on_leave')}</button>${NET.isHost ? `<button class="tb green" id="onStart">${startLab}</button>` : ''}</div>`;
  netBox.querySelector('#onLeave').onclick = netLeave;
  const st = netBox.querySelector('#onStart'); if (st) st.onclick = netHostStart;
}

// untuk pengujian otomatis
window.__NET = { GLOBAL, globalOpen, NET, netCreate, netJoin, netHostStart, netLeave, netShow, netMembers, netL, netG };

// tab/aplikasi ditutup: keluar dari room supaya pemain lain langsung tahu
window.addEventListener('pagehide', () => { if (NET.on) netDisconnect(); });


// ======================= RONDE UNTUK MAIN BARU (lawan PC) =======================
// Sama seperti online: ROUND n -> main -> YOU WIN!/YOU LOST! -> ronde berikutnya otomatis -> hasil akhir.
const MATCH = { on: false, rounds: 3, rnd: 0, wins: [], hist: [], counted: false, final: false, tok: 0 };
function matchBegin(rounds, n) { Object.assign(MATCH, { on: true, rounds, rnd: 1, wins: Array(n).fill(0), hist: [], counted: false, final: false }); MATCH.tok++; }
function matchStop() { MATCH.on = false; MATCH.tok++; }
function matchRecord(locals) {
  if (MATCH.counted) return;
  MATCH.counted = true;
  locals.forEach(l => { MATCH.wins[l] = (MATCH.wins[l] || 0) + 1; });
  MATCH.hist.push({ r: MATCH.rnd, names: locals.map(l => ST.players[l].name).join(', ') });
  logLine(t('on_rnd_line', { r: MATCH.rnd, t: MATCH.rounds, name: locals.map(l => ST.players[l].name).join(', ') }));
}
function matchRoundEnd(win) {
  ST.active = false; ST.busy = false;
  showBanner(win ? 'YOU WIN!' : 'YOU LOST!', win ? PLAY_C : DISC_C, 2600);
  playSound(win ? 'win' : 'lose');
  const tok = MATCH.tok;
  setTimeout(() => {
    if (!MATCH.on || tok !== MATCH.tok || ST.scene !== 'game') return;
    if (MATCH.rnd < MATCH.rounds) {
      MATCH.rnd++; MATCH.counted = false; ST.roundShown = false;
      fadeSwap(() => {                               // ronde berikutnya: langsung lanjut (tanpa layar loading)
        GEN++; tweens = []; stopSound(); ST.overlay = null; ST.banner = null;
        const n = ST.dealN, m = ST.mode;
        if (m === 'capsa') capStart(n); else if (m === 'warzone') capStart(n, true); else if (m === 'domino') domStart(n); else startGame(n);
      });
    } else matchFinal();
  }, 2900);
}
function matchFinal() {
  const top = Math.max(...MATCH.wins), champs = ST.players.map((p, i) => i).filter(i => MATCH.wins[i] === top);
  const big = t('on_final', { name: champs.map(i => ST.players[i].name).join(', '), w: top });
  const rounds = MATCH.hist.map(h => t('on_round_n', { r: h.r, name: h.names })).join('\n');
  MATCH.final = true;
  showOverlay(champs.includes(0) ? t('win') : t('lose'), rounds, '', champs.includes(0), big);
  MATCH.final = false; MATCH.on = false;              // pertandingan selesai (↻ = pertandingan baru)
  MATCH.done = true;
}
