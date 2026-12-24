/* Scattergories — mode keenam Seven Scop (butuh game.js, ludo.js, net.js & scatter_words.js dimuat lebih dulu).
 * - Pilih kategori (Negara / Hewan / Buah / Benda / Merek, boleh lebih dari satu), 2-4 pemain, 3 atau 5 ronde.
 * - Tiap ronde 60 detik: ketik nama sebanyak-banyaknya. Kata yang ada di daftar = +1 poin.
 * - Semua pemain menulis bersamaan dari daftar yang SAMA: kata yang sudah disebut siapa pun (termasuk nama
 *   lain/bahasa Inggrisnya) tidak bisa dipakai lagi oleh pemain lain di ronde itu.
 * - Poin dijumlah semua ronde; poin terbanyak menang. Lawan PC "mengetik" sendiri dengan kecepatan acak.
 * Tampilan main dibuat dengan HTML (bukan canvas) supaya keyboard HP bisa dipakai mengetik.
 */
'use strict';

// ======================= TEKS =======================
Object.assign(TXT.en, {
  g_scat: '🔤 Scattergories', h_scat: 'Scattergories',
  sc_cat: 'Category (pick one or more)', sc_players: 'Players', sc_rounds: 'Rounds', sc_start: 'START',
  sc_negara: '🌍 Countries', sc_hewan: '🐾 Animals', sc_buah: '🍎 Fruits', sc_benda: '📦 Objects', sc_merk: '🏷️ Brands', sc_pick1: 'Pick at least one category',
  sc_round: 'ROUND {r}/{t}', sc_ph: 'type a name starting with {l}…', sc_ok: 'OK',
  sc_good: '✓ +1 point', sc_bad: '✗ "{w}" is not on the list', sc_dup: '↺ you already wrote "{w}"', sc_taken: '✋ "{w}" was already said by {name}', sc_all: 'Words already said',
  sc_letter: 'LETTER', sc_wrongl: '✗ "{w}" must start with {l}', sc_lroll: 'Picking the letter…',
  sc_typing: 'typing', sc_pts: 'pts', sc_total: 'total', sc_yours: 'Your words', sc_none: 'no words yet…',
  sc_timeup: "TIME'S UP!", sc_res: 'ROUND {r} RESULT', sc_next: 'NEXT ROUND ({s})', sc_final: 'SEE RESULT', sc_others: 'Other answers',
  sc_waith: 'waiting for the host…',
  sc_alang: 'Answer language', sc_wlang: '✗ "{w}" — answer in {lang}',
  sc_fin: 'FINAL ROUND', sc_fin_n: 'FINAL ROUND {n}', sc_fin_next: 'FINAL ROUND ({s})', sc_watch: '👀 You watch the final round', sc_fin_log: 'Tie! Final round between {names}',
  sc_draw: "IT'S A DRAW!", sc_go: 'GO!', sc_log: 'Scattergories {n} players, {r} rounds',
  sc_log_round: 'Round {r}: {name} +{p} ({total} total)', sc_log_end: 'Game over! Winner: {name}',
});
Object.assign(TXT.id, {
  g_scat: '🔤 Scattergories', h_scat: 'Scattergories',
  sc_cat: 'Kategori (boleh pilih lebih dari satu)', sc_players: 'Pemain', sc_rounds: 'Ronde', sc_start: 'MULAI',
  sc_negara: '🌍 Negara', sc_hewan: '🐾 Hewan', sc_buah: '🍎 Buah', sc_benda: '📦 Benda', sc_merk: '🏷️ Merek', sc_pick1: 'Pilih minimal satu kategori',
  sc_round: 'RONDE {r}/{t}', sc_ph: 'ketik nama berawalan {l}…', sc_ok: 'OK',
  sc_good: '✓ +1 poin', sc_bad: '✗ "{w}" tidak ada di daftar', sc_dup: '↺ "{w}" sudah kamu tulis', sc_taken: '✋ "{w}" sudah disebut {name}', sc_all: 'Kata yang sudah disebut',
  sc_letter: 'HURUF', sc_wrongl: '✗ "{w}" harus berawalan {l}', sc_lroll: 'Mengacak huruf…',
  sc_typing: 'mengetik', sc_pts: 'poin', sc_total: 'total', sc_yours: 'Kata kamu', sc_none: 'belum ada kata…',
  sc_timeup: 'WAKTU HABIS!', sc_res: 'HASIL RONDE {r}', sc_next: 'RONDE BERIKUTNYA ({s})', sc_final: 'LIHAT HASIL', sc_others: 'Jawaban lain',
  sc_waith: 'menunggu host…',
  sc_alang: 'Bahasa jawaban', sc_wlang: '✗ "{w}" — jawab pakai bahasa {lang}',
  sc_fin: 'RONDE FINAL', sc_fin_n: 'RONDE FINAL {n}', sc_fin_next: 'RONDE FINAL ({s})', sc_watch: '👀 Kamu menonton ronde final', sc_fin_log: 'Seri! Ronde final antara {names}',
  sc_draw: 'SERI!', sc_go: 'MULAI!', sc_log: 'Scattergories {n} pemain, {r} ronde',
  sc_log_round: 'Ronde {r}: {name} +{p} (total {total})', sc_log_end: 'Selesai! Menang: {name}',
});

// ======================= KAMUS =======================
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const scNorm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
const SC_PREFIX_ID = { negara: ['negara', 'republik', 'kerajaan'], hewan: ['hewan', 'binatang', 'burung', 'ikan', 'ular', 'seekor'], buah: ['buah', 'jeruk'], benda: ['sebuah', 'benda'], merk: ['merek', 'merk', 'brand'] };
const SC_PREFIX_EN = { negara: ['the', 'republicof', 'kingdomof'], hewan: ['the', 'a'], buah: ['the', 'a'], benda: ['the', 'an', 'a'], merk: ['the', 'brand'] };
// kamus per bahasa jawaban: SC_DICTS.id / SC_DICTS.en. Baris "Indonesia ; English" dipecah jadi dua.
const SC_DICTS = { id: {}, en: {} };
for (const cat in SCAT_WORDS) {
  const rows = SCAT_WORDS[cat].trim().split('\n').map(l => { const [a, b] = l.includes(';') ? l.split(';') : [l, l]; return { id: a, en: b }; });
  for (const lg of ['id', 'en']) {
    const entries = rows.map(r => r[lg].split('|').map(x => x.trim()).filter(Boolean)).filter(al => al.length);
    const map = new Map();
    entries.forEach((al, i) => al.forEach(a => { const k = scNorm(a); if (k && !map.has(k)) map.set(k, i); }));
    SC_DICTS[lg][cat] = { entries, map };
  }
}
let SC_DICT = SC_DICTS.id;                       // kamus yang sedang dipakai (sesuai bahasa jawaban)
// cari kata di kategori -> nomor entri, atau -1. Coba juga tanpa awalan ("buah apel", "ikan hiu").
function scLookup(cat, word, letter) {
  const d = SC_DICT[cat], k = scNorm(word);
  if (!k) return -1;
  const ok = key => !letter || key[0] === letter;                 // harus berawalan huruf ronde ini
  if (d.map.has(k) && ok(k)) return d.map.get(k);
  let wrong = d.map.has(k);
  for (const p of ((SC_DICT === SC_DICTS.en ? SC_PREFIX_EN : SC_PREFIX_ID)[cat] || [])) {
    const r = k.slice(p.length);
    if (k.startsWith(p) && r && d.map.has(r)) { if (ok(r)) return d.map.get(r); wrong = true; }   // "burung kepodang" dihitung huruf K
  }
  if (wrong) return -2;                                     // ada di daftar tapi hurufnya salah
  return -1;
}
// nama (alias) dari entri yang berawalan huruf tertentu
const scAlias = (cat, i, l) => {
  const al = SC_DICT[cat].entries[i].filter(a => scNorm(a)[0] === l);
  // utamakan nama utama; hindari singkatan (RRC) & bentuk "Republik ..." kalau ada pilihan lain
  return al.find(a => a === SC_DICT[cat].entries[i][0]) || al.find(a => a.length > 3 && !/^republik /i.test(a)) || al[0] || SC_DICT[cat].entries[i][0];
};
const scHas = (cat, i, l) => SC_DICT[cat].entries[i].some(a => scNorm(a)[0] === l);
// huruf yang layak dimainkan: minimal 6 jawaban di kategori itu
function scLetters(cat) {
  const cnt = {};
  SC_DICT[cat].entries.forEach(al => new Set(al.map(a => scNorm(a)[0]).filter(Boolean)).forEach(l => cnt[l] = (cnt[l] || 0) + 1));
  return Object.keys(cnt).filter(l => /[a-z]/.test(l) && cnt[l] >= 6);
}

// ======================= STATE =======================
const SC = {
  cfg: { cats: ['negara'], n: 2, rounds: 3, lang: (typeof S !== 'undefined' && S.lang === 'en') ? 'en' : 'id' },
  round: 0, cat: 'negara', order: [], total: [], pts: [], mine: [], used: new Set(), owner: new Map(), said: [], pc: [],
  phase: 'idle', t0: 0, dur: 60000, cdT0: 0, resT0: 0, lastTick: -1, letter: 'a', usedL: [], rollSeq: [], fin: null, finN: 0,
};
try { const c = JSON.parse(localStorage.getItem('sevenScop.scatCfg') || 'null'); if (c && c.cats && c.cats.length) Object.assign(SC.cfg, c); } catch (e) { }

// ======================= SETUP (papan centang) =======================
function scatSetup() {
  const C = SC.cfg;
  UI.screen = 'scat';
  netEl.classList.remove('hidden'); netBox.classList.remove('wide'); netBox.classList.add('setup');
  const pick = (id, items, on) => `<div class="onpick" id="${id}">${items.map(([v, lab]) => `<button class="tb ${on(v) ? 'yel' : 'off'}" data-v="${v}">${lab}</button>`).join('')}</div>`;
  netBox.innerHTML = `
    <h2>🔤 Scattergories</h2>
    <div class="onrow"><span>${t('sc_cat')}</span>${pick('scCat', [['negara', t('sc_negara')], ['hewan', t('sc_hewan')], ['buah', t('sc_buah')], ['benda', t('sc_benda')], ['merk', t('sc_merk')]], v => C.cats.includes(v))}</div>
    <div class="onrow"><span>${t('sc_alang')}</span>${pick('scL', [['id', '🇮🇩 Indonesia'], ['en', '🇬🇧 English']], v => v === C.lang)}</div>
    <div class="onrow"><span>${t('sc_players')}</span>${pick('scN', [[2, '2'], [3, '3'], [4, '4']], v => v === C.n)}</div>
    <div class="onrow"><span>${t('sc_rounds')}</span>${pick('scR', [[3, t('on_rnd', { n: 3 })], [5, t('on_rnd', { n: 5 })]], v => v === C.rounds)}</div>
    <div class="onerr" id="scErr"></div>
    <div class="onbtns"><button class="tb pink" id="scCancel">${t('on_cancel')}</button><button class="tb green" id="scGo">${t('sc_start')}</button></div>`;
  const q = s => netBox.querySelector(s), err = q('#scErr');
  // kategori: centang/hapus centang (minimal satu)
  q('#scCat').querySelectorAll('button').forEach(b => b.onclick = () => {
    const v = b.dataset.v, has = C.cats.includes(v);
    if (has && C.cats.length === 1) { err.textContent = t('sc_pick1'); return; }
    C.cats = has ? C.cats.filter(x => x !== v) : [...C.cats, v];
    b.className = 'tb ' + (has ? 'off' : 'yel'); err.textContent = '';
  });
  const radio = (id, key) => q(id).querySelectorAll('button').forEach(b => b.onclick = () => {
    C[key] = +b.dataset.v; q(id).querySelectorAll('button').forEach(x => x.className = 'tb ' + (x === b ? 'yel' : 'off'));
  });
  radio('#scN', 'n'); radio('#scR', 'rounds');
  q('#scL').querySelectorAll('button').forEach(b => b.onclick = () => { C.lang = b.dataset.v; q('#scL').querySelectorAll('button').forEach(x => x.className = 'tb ' + (x === b ? 'yel' : 'off')); });
  q('#scCancel').onclick = () => { netHide(); };
  q('#scGo').onclick = () => {
    try { localStorage.setItem('sevenScop.scatCfg', JSON.stringify(C)); } catch (e) { }
    netHide();
    fadeSwap(() => { ST.mode = 'scatter'; if (typeof matchStop === 'function') { matchStop(); MATCH.done = false; } showDeal(C.n); });
  };
}

// ======================= ONLINE =======================
// Host = wasit: semua kata dicek host dulu supaya dua orang tidak dapat kata yang sama. Huruf & kategori
// tiap ronde diacak dari "seed" yang sama di semua HP, jadi hasilnya sama tanpa perlu dikirim.
const scOn = () => typeof NET !== 'undefined' && NET.on && NET.inGame && NET.start && NET.start.game === 'scatter';
const scHost = () => !scOn() || NET.isHost;
function scSeed(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t2 = Math.imul(a ^ a >>> 15, 1 | a); t2 = t2 + Math.imul(t2 ^ t2 >>> 7, 61 | t2) ^ t2; return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296; }; }
const scRand = () => SC.rng ? SC.rng() : Math.random();
const shuffleR = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(scRand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const scBot = i => scOn() ? !!(NET.seats[netG(i)] && NET.seats[netG(i)].bot) : i !== 0;
function scSend(k, o) { if (scOn()) netSend('sc', Object.assign({ k, r: SC.round }, o)); }
// satu kata resmi jadi milik pemain l (dipanggil host / offline). Host lalu mengumumkan ke semua.
function scatClaim(l, idx, w) {
  if (SC.used.has(idx)) return false;
  SC.pts[l]++; if (l === 0) SC.mine.push(w);
  scatSay(idx, l, w); scatRenderScores();
  if (scOn() && NET.isHost) scSend('say', { g: netG(l), idx, w });
  return true;
}
function scatFb(msg, cls) { const fb = document.getElementById('scFb'); if (!fb) return; fb.textContent = msg; fb.className = 'scfb ' + cls; void fb.offsetWidth; fb.classList.add('pop'); }
function scatNetRecv(p) {
  if (ST.mode !== 'scatter' || !scOn()) return;
  if (p.k === 'next') { if (!NET.isHost && p.r === SC.round) scatNext(true); return; }
  if (p.r !== SC.round) return;                                  // pesan ronde lama
  const l = p.g != null ? netL(p.g) : -1;
  if (p.k === 'try' && NET.isHost) {                              // pemain lain mengajukan kata
    if (SC.phase !== 'play' && SC.phase !== 'wait') return;
    if (!scatClaim(l, p.idx, p.w)) scSend('deny', { g: p.g, idx: p.idx, w: p.w, owner: netG(SC.owner.get(p.idx)) });
  } else if (p.k === 'say' && !NET.isHost) {                      // host mengesahkan kata seseorang
    if (SC.used.has(p.idx)) return;
    SC.pts[l]++; if (l === 0) SC.mine.push(p.w);
    scatSay(p.idx, l, p.w); scatRenderScores();
    if (l === 0) { scatFb(t('sc_good'), 'good'); scatBeep('good'); }
  } else if (p.k === 'deny' && l === 0) {
    scatFb(t('sc_taken', { w: p.w, name: ST.players[netL(p.owner)].name }), 'dup'); scatBeep('dup'); scatShake(); scatBlink(p.idx);
  } else if (p.k === 'end' && !NET.isHost) {                      // waktu habis menurut host: poin resmi
    SC.pts = ST.players.map((_, i) => p.pts[netG(i)] || 0);
    scatTimeUp();
  }
}

// ======================= ALUR GAME =======================
function scatStart(n) {
  GEN++; tweens = []; stopSound();
  ST.mode = 'scatter';
  ST.dialog = null; ST.overlay = null; ST.fx = []; ST.comics = []; ST.emos = [];
  ST.players = [];
  for (let i = 0; i < n; i++) ST.players.push({ name: i === 0 ? `P1-${t('you')}` : `PC ${i}`, hand: [], dead: [], human: i === 0 });
  netSeatPlayers();
  ST.active = true; ST.busy = false; ST.hand = []; ST.current = 0;
  SC.cfg.n = n;
  if (scOn()) {                                                 // online: pakai pilihan host
    const c = NET.start.scat || {};
    if (!SC.offCfg) SC.offCfg = Object.assign({}, SC.cfg);
    SC.cfg = Object.assign({}, SC.cfg, { cats: c.cats || ['negara'], lang: c.lang || 'id', rounds: c.rounds || 3, n });
    SC.rng = scSeed(c.seed || 1);
  } else {
    if (SC.offCfg) { SC.cfg = Object.assign(SC.offCfg, { n }); SC.offCfg = null; }
    SC.rng = null;
  }
  SC_DICT = SC_DICTS[SC.cfg.lang === 'en' ? 'en' : 'id'];   // jawaban hanya diterima dalam bahasa yang dipilih
  SC.total = ST.players.map(() => 0); SC.round = 0; SC.order = []; SC.usedL = []; SC.fin = null; SC.finN = 0;
  logLine(t('sc_log', { n, r: SC.cfg.rounds }));
  refresh();
  scatRound();
}

function scatRound() {
  SC.round++;
  // kategori bergiliran acak dari yang dicentang
  if (!SC.order.length) SC.order = shuffleR([...SC.cfg.cats]);
  SC.cat = SC.order.shift();
  SC.pts = ST.players.map(() => 0); SC.mine = []; SC.used = new Set(); SC.owner = new Map(); SC.said = []; SC.lastTick = -1;
  // huruf ronde ini (diusahakan tidak sama dengan ronde sebelumnya)
  const Ls = scLetters(SC.cat), fresh = Ls.filter(l => !SC.usedL.includes(l));
  SC.letter = (fresh.length ? fresh : Ls)[Math.floor(scRand() * (fresh.length || Ls.length))];
  SC.usedL.push(SC.letter);
  // urutan huruf yang "berputar" di animasi acak: cepat di awal, makin pelan, berhenti di huruf terpilih
  const AZ = 'ABCDEFGHIJKLMNOPRSTUWY'; SC.rollSeq = [];
  let tt = 0, gap = 55;
  while (tt < 2300) { SC.rollSeq.push({ t: tt, l: AZ[Math.floor(Math.random() * AZ.length)] }); tt += gap; gap *= 1.09; }
  SC.rollSeq.push({ t: tt, l: SC.letter.toUpperCase(), last: true }); SC.rollEnd = tt;
  // rencana PC: berapa kata (sesuai banyaknya jawaban berawalan huruf itu) & kapan "ditemukan"
  const avail = SC_DICT[SC.cat].entries.filter((_, j) => scHas(SC.cat, j, SC.letter)).length;
  SC.pc = ST.players.map((p, i) => {
    if (i === 0) return null;
    if (SC.fin && !SC.fin.includes(i)) return { times: [], got: [], typingT: 0 };   // bukan finalis: tidak ikut
    if (!scBot(i) || !scHost()) return null;                                        // manusia (online) / PC diurus host
    const k = Math.max(2, Math.min(10, Math.round(avail * (0.14 + Math.random() * 0.14))));
    const times = Array.from({ length: k }, () => 4000 + Math.pow(Math.random(), 1.2) * 55000).sort((a, b) => a - b);
    return { times, got: [], typingT: 0 };
  });
  SC.phase = 'letter'; SC.cdT0 = now(); SC.rollI = -1;
  showBanner(SC.fin ? 'FINAL ROUND' : `ROUND ${SC.round}`, SC.fin ? PINK : YEL, 1500);
  scatRender(true);
}

function scatTick() {
  if (ST.mode !== 'scatter' || !ST.active) return;
  const tn = now();
  if (SC.phase === 'letter') {
    const el = tn - SC.cdT0 - 900;                       // tunggu banner ROUND dulu
    let i = -1; SC.rollSeq.forEach((r, j) => { if (r.t <= el) i = j; });
    if (i !== SC.rollI && i >= 0) {
      SC.rollI = i; const r = SC.rollSeq[i], c = document.getElementById('scRoll');
      if (c) { c.textContent = r.l; c.classList.remove('flip', 'land'); void c.offsetWidth; c.classList.add(r.last ? 'land' : 'flip'); }
      scatBeep(r.last ? 'land' : 'roll');
    }
    if (el >= SC.rollEnd + 1300) { SC.phase = 'play'; SC.t0 = tn; scatRender(true); if (scatIPlay()) scatFocus(); scatBeep('go'); }
    return;
  }
  if (SC.phase !== 'play') return;
  const el = tn - SC.t0, left = SC.dur - el;
  // PC menemukan kata sesuai jadwal
  SC.pc.forEach((pc, i) => {
    if (!pc) return;
    while (pc.got.length < pc.times.length && pc.times[pc.got.length] <= el) {
      // PC hanya bisa memakai kata yang BELUM disebut siapa pun
      const free = SC_DICT[SC.cat].entries.map((_, j) => j).filter(j => !SC.used.has(j) && scHas(SC.cat, j, SC.letter));
      if (!free.length) { pc.times.length = pc.got.length; break; }
      const idx = free[Math.floor(Math.random() * free.length)];
      pc.got.push(idx); pc.typingT = tn;
      scatClaim(i, idx, scAlias(SC.cat, idx, SC.letter));
    }
  });
  // detik-detik terakhir: bunyi tik
  const sLeft = Math.ceil(left / 1000);
  if (sLeft <= 5 && sLeft >= 1 && sLeft !== SC.lastTick) { SC.lastTick = sLeft; scatBeep('tick'); }
  if (left <= 0) {
    if (scHost()) { if (scOn()) scSend('end', { pts: ST.players.map((_, g) => SC.pts[netL(g)] || 0) }); scatTimeUp(); }
    else if (SC.phase === 'play') { SC.phase = 'wait'; const inp = document.getElementById('scInput'); if (inp) { inp.disabled = true; inp.blur(); } scatFb(t('sc_waith'), 'dup'); }
  }
}

function scatTimeUp() {
  SC.phase = 'result'; SC.resT0 = now();
  SC.pts.forEach((p, i) => { SC.total[i] += p; logLine(t('sc_log_round', { r: SC.round, name: ST.players[i].name, p, total: SC.total[i] })); });
  showBanner(t('sc_timeup'), RED, 1300);
  scatBeep('end');
  const inp = document.getElementById('scInput'); if (inp) inp.blur();
  scatRender(true);
}

// pemain yang seri di posisi teratas (di antara finalis kalau sedang ronde final)
function scatTied() {
  const pool = SC.fin || ST.players.map((_, i) => i), mx = Math.max(...pool.map(i => SC.total[i]));
  return pool.filter(i => SC.total[i] === mx);
}
const scatIPlay = () => !SC.fin || SC.fin.includes(0);
// sesudah ronde ini: 'next' (ronde biasa berikutnya), 'final' (seri -> ronde final), 'end'
function scatAfter() {
  if (!SC.fin && SC.round < SC.cfg.rounds) return 'next';
  return scatTied().length > 1 ? 'final' : 'end';
}
function scatNext(fromNet) {
  if (SC.phase !== 'result') return;
  if (scOn()) { if (!NET.isHost && !fromNet) return; if (NET.isHost) scSend('next', {}); }
  const a = scatAfter();
  if (a === 'end') { scatEnd(); return; }
  if (a === 'final') {
    SC.fin = scatTied(); SC.finN++;
    logLine(t('sc_fin_log', { names: SC.fin.map(i => ST.players[i].name).join(' & ') }));
  }
  scatRound();
}

function scatEnd() {
  SC.phase = 'end'; ST.active = false;
  const mx = Math.max(...SC.total), wins = SC.total.map((p, i) => p === mx ? i : -1).filter(i => i >= 0);
  const name = wins.map(i => ST.players[i].name).join(' & '), me = wins.includes(0);
  logLine(t('sc_log_end', { name }));
  const detail = SC.total.map((p, i) => [i, p]).sort((a, b) => b[1] - a[1]).map(([i, p], k) => `${k + 1}. ${ST.players[i].name}: ${p} ${t('sc_pts')}`).join('\n');
  scatRender(true);
  const on = scOn(); if (on) NET.final = true;                 // online: kotak hasil -> ditutup kembali ke lobby
  showOverlay(wins.length > 1 && me ? t('sc_draw') : me ? t('win') : t('lose'), '', detail, me, `🏆 ${name} (${mx} ${t('sc_pts')})`);
  if (on) NET.final = false;
}

// kamu mengetik satu kata
function scatSubmit() {
  const inp = document.getElementById('scInput'); if (!inp || SC.phase !== 'play' || !scatIPlay()) return;
  const w = inp.value.trim(); inp.value = '';
  if (!w) return;
  const idx = scLookup(SC.cat, w, SC.letter), fb = document.getElementById('scFb');
  const say = (msg, cls) => { fb.textContent = msg; fb.className = 'scfb ' + cls; void fb.offsetWidth; fb.classList.add('pop'); };
  if (idx === -2 || (idx < 0 && scNorm(w)[0] !== SC.letter)) { say(t('sc_wrongl', { w, l: SC.letter.toUpperCase() }), 'bad'); scatBeep('bad'); scatShake(); return; }
  if (idx < 0) {
    // ada di kamus bahasa lain? beri tahu harus pakai bahasa yang dipilih
    const other = SC_DICTS[SC.cfg.lang === 'en' ? 'id' : 'en'][SC.cat];
    const msg = other.map.has(scNorm(w)) ? t('sc_wlang', { w, lang: SC.cfg.lang === 'en' ? 'English' : 'Indonesia' }) : t('sc_bad', { w });
    say(msg, 'bad'); scatBeep('bad'); scatShake(); return;
  }
  if (SC.used.has(idx)) {
    const o = SC.owner.get(idx);
    if (o === 0) say(t('sc_dup', { w }), 'dup'); else say(t('sc_taken', { w, name: ST.players[o].name }), 'dup');
    scatBeep('dup'); scatShake(); scatBlink(idx); return;
  }
  if (scOn() && !NET.isHost) { scSend('try', { g: NET.mySeat, idx, w }); say('⏳ ' + scTitle(w) + '…', 'dup'); return; }   // tunggu disahkan host
  scatClaim(0, idx, w);
  say(t('sc_good'), 'good'); scatBeep('good');
}
// catat kata yang disebut seseorang + tampilkan di papan bersama (warna sesuai pemain)
function scatSay(idx, who, word) {
  SC.used.add(idx); SC.owner.set(idx, who); SC.said.push({ idx, who, w: scTitle(word) });
  const col = document.getElementById('scW' + who);               // kolom kata milik pemain itu
  if (col) {
    const c = document.createElement('span'); c.className = `scchip new p${who}`; c.dataset.i = idx;
    c.textContent = scTitle(word);
    col.appendChild(c); col.scrollTop = col.scrollHeight;
    col.classList.toggle('more', col.scrollHeight > col.clientHeight + 2);   // tanda: masih ada kata di atas (geser untuk lihat)
  }
}
function scatBlink(idx) { const c = document.querySelector(`#scatGame .scwords .scchip[data-i="${idx}"]`); if (!c) return; c.classList.remove('blink'); void c.offsetWidth; c.classList.add('blink'); c.scrollIntoView({ block: 'nearest' }); }
const scTitle = w => w.replace(/\s+/g, ' ').replace(/(^|\s|-)(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
function scatShake() { const r = document.getElementById('scInRow'); if (!r) return; r.classList.remove('shake'); void r.offsetWidth; r.classList.add('shake'); }
function scatFocus() { const inp = document.getElementById('scInput'); if (inp && SC.phase === 'play') try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); } }

// ======================= SUARA (dibuat browser) =======================
function scatBeep(kind) {
  const ac = typeof ludAudio === 'function' ? ludAudio() : null; if (!ac) return;
  const t0 = ac.currentTime + 0.005;
  const tone = (f, at, len, type = 'sine', vol = 0.25, f2) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0 + at); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + at + len);
    g.gain.setValueAtTime(0.0001, t0 + at); g.gain.exponentialRampToValueAtTime(vol, t0 + at + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len);
    o.connect(g); g.connect(ac.destination); o.start(t0 + at); o.stop(t0 + at + len + 0.02);
  };
  if (kind === 'good') { tone(880, 0, 0.09, 'triangle', 0.3); tone(1320, 0.07, 0.14, 'triangle', 0.3); }
  else if (kind === 'bad') { tone(180, 0, 0.22, 'square', 0.12, 120); }
  else if (kind === 'dup') { tone(520, 0, 0.08, 'triangle', 0.2); tone(440, 0.08, 0.1, 'triangle', 0.2); }
  else if (kind === 'tick') { tone(1500, 0, 0.05, 'square', 0.12); }
  else if (kind === 'cd') { tone(660, 0, 0.15, 'triangle', 0.3); }
  else if (kind === 'go') { tone(990, 0, 0.32, 'triangle', 0.35); }
  else if (kind === 'roll') { tone(700 + Math.random() * 500, 0, 0.04, 'square', 0.08); }
  else if (kind === 'land') { tone(523, 0, 0.12, 'triangle', 0.32); tone(784, 0.1, 0.14, 'triangle', 0.32); tone(1047, 0.2, 0.3, 'triangle', 0.32); }
  else if (kind === 'end') { tone(330, 0, 0.5, 'sawtooth', 0.14, 160); tone(220, 0.05, 0.6, 'square', 0.08, 110); }
}

// ======================= TAMPILAN (HTML) =======================
const scEl = document.createElement('div');
scEl.id = 'scatGame'; scEl.className = 'hidden';
document.body.appendChild(scEl);
const SC_ICON = { negara: '🌍', hewan: '🐾', buah: '🍎', benda: '📦', merk: '🏷️' };

function scatRender(full) {
  if (!full) return;
  const P = SC.phase, n = SC.cfg.rounds, L = SC.letter.toUpperCase(), done = P === 'result' || P === 'end';
  const catLab = t('sc_' + SC.cat);
  const head = `<div class="schead"><span class="sccat">${catLab}</span><span class="sclang">${SC.cfg.lang === 'en' ? '🇬🇧 EN' : '🇮🇩 ID'}</span>
      <span class="sclet"><small>${t('sc_letter')}</small><b>${P === 'letter' ? '?' : L}</b></span>
      <span class="scrnd">${SC.fin ? (SC.finN > 1 ? t('sc_fin_n', { n: SC.finN }) : t('sc_fin')) : done ? t('sc_res', { r: SC.round }) : t('sc_round', { r: SC.round, t: n })}</span>${done ? '' : `<span class="sctime" id="scTime">60</span>`}</div>
      ${done ? '' : `<div class="scbar"><i id="scBar"></i></div>`}`;
  // satu kolom per pemain: daftar kata yang dia isi, kartu nama + poin di bawahnya
  const cols = `<div class="sccols">${ST.players.map((p, i) => `<div class="sccol p${i}${SC.fin && !SC.fin.includes(i) ? ' out' : ''}">
      <div class="scwords" id="scW${i}">${SC.said.filter(o => o.who === i).map(o => `<span class="scchip p${i}" data-i="${o.idx}">${esc(o.w)}</span>`).join('')}</div>
      <div id="scC${i}"></div></div>`).join('')}</div>`;
  let bottom = '';
  if (done) {
    const others = shuffle(SC_DICT[SC.cat].entries.map((e, i) => i).filter(i => !SC.used.has(i) && scHas(SC.cat, i, SC.letter))).slice(0, 8).map(i => scAlias(SC.cat, i, SC.letter));
    bottom = `<div class="scothers"><span class="sclab">${t('sc_others')}:</span>${others.length ? others.map(w => `<span class="scchip ghost">${esc(w)}</span>`).join('') : '—'}</div>
      ${P === 'result' && !scHost() ? `<div class="scbtns"><span class="scwait">${t('sc_waith')}</span></div>` : ''}
      ${P === 'result' && scHost() ? `<div class="scbtns"><button class="tb green" id="scNext">${{ next: t('sc_next', { s: 8 }), final: t('sc_fin_next', { s: 8 }), end: t('sc_final') }[scatAfter()]}</button></div>` : ''}`;
  } else {
    bottom = `<div class="scfb" id="scFb">&nbsp;</div>
      <div class="scin" id="scInRow"><span class="scinl">${P === 'letter' ? '?' : L}</span><input id="scInput" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="send" maxlength="40" placeholder="${!scatIPlay() ? t('sc_watch', { names: SC.fin.map(i => ST.players[i].name).join(' & ') }) : P === 'letter' ? t('sc_lroll') : t('sc_ph', { l: L })}" ${P === 'play' && scatIPlay() ? '' : 'disabled'}><button class="tb yel" id="scOk">${t('sc_ok')}</button></div>`;
  }
  const roll = P === 'letter' ? `<div class="scroll"><div class="scrollcap">${t('sc_letter')}</div><div class="scrolltile" id="scRoll">?</div></div>` : '';
  scEl.innerHTML = `<div class="scmain"><div class="scwrap">${head}${cols}${bottom}</div>${roll}</div>`;
  scatRenderScores();
  const inp = scEl.querySelector('#scInput');
  if (inp) {
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); scatSubmit(); } e.stopPropagation(); });
    scEl.querySelector('#scOk').onclick = () => { scatSubmit(); scatFocus(); };
  }
  const nb = scEl.querySelector('#scNext'); if (nb) nb.onclick = scatNext;
}

// kartu tiap pemain (di bawah kolom katanya): nama + kotak poin besar
function scatRenderScores() {
  const live = SC.phase === 'play', done = SC.phase === 'result' || SC.phase === 'end', tn = now();
  ST.players.forEach((p, i) => {
    const box = document.getElementById('scC' + i); if (!box) return;
    const pc = SC.pc[i], typing = live && pc && pc.got.length < pc.times.length;
    const flash = pc && tn - pc.typingT < 400 ? ' flash' : '';
    const tot = SC.total[i] + (done ? 0 : SC.pts[i] || 0);
    box.innerHTML = `<div class="scrow p${i} ${i === 0 ? 'me' : ''}${flash}">
      <div class="scwho"><div class="scnm"><i class="scdot p${i}"></i>${esc(p.name)}</div>
      <div class="scsub">${typing ? `<span class="dots">${t('sc_typing')}<i>.</i><i>.</i><i>.</i></span>` : `${t('sc_total')} ${tot}`}</div></div>
      <div class="scpt">${done ? '+' : ''}${SC.pts[i] || 0}</div></div>`;
  });
}

// dipanggil tiap frame: posisi panel, waktu, hitung mundur
function scatPlace() {
  const show = ST.scene === 'game' && ST.mode === 'scatter' && ST.players.length > 0 && !ST.overlay && !ST.dialog && SC.round > 0;
  scEl.classList.toggle('hidden', !show);
  if (ST.mode !== 'scatter' || ST.scene !== 'game') return;
  scatTick();
  if (!show) return;
  const a = gameArea(), m = COMPACT ? 6 : 14;
  // keyboard HP terbuka -> panel menyusut ke area yang masih terlihat, kotak ketik tetap di atas keyboard
  const vv = window.visualViewport;
  let top = a.y + m, h = a.h - 2 * m;
  if (vv && vv.height < innerHeight * 0.85) { top = Math.max(vv.offsetTop + 4, 4); h = vv.height - 8; }
  Object.assign(scEl.style, { left: (a.x + m) + 'px', top: top + 'px', width: (a.w - 2 * m) + 'px', height: h + 'px' });
  scEl.classList.toggle('kb', !!(vv && vv.height < innerHeight * 0.85));
  scEl.classList.toggle('compact', COMPACT);
  if (SC.phase === 'play') {
    const left = Math.max(0, SC.dur - (now() - SC.t0)), s = Math.ceil(left / 1000);
    const te = document.getElementById('scTime'), bar = document.getElementById('scBar');
    if (te && te.textContent !== String(s)) { te.textContent = s; te.classList.toggle('warn', s <= 10); }
    if (bar) { bar.style.width = (left / SC.dur * 100) + '%'; bar.classList.toggle('warn', s <= 10); }
    if (Math.floor(now() / 400) % 2 === 0) { /* titik "mengetik" dianimasikan lewat CSS */ }
  } else if (SC.phase === 'result') {
    const nb = document.getElementById('scNext'), s = Math.max(0, 8 - Math.floor((now() - SC.resT0) / 1000));
    const af = scatAfter();
    if (nb && af !== 'end') { const lab = t(af === 'final' ? 'sc_fin_next' : 'sc_next', { s }); if (nb.textContent !== lab) nb.textContent = lab; }
    if (s <= 0 && scHost()) scatNext();
  }
}

// layar belakang (canvas): latar senja saja
function drawScatGame(dtf) {
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  fitView(CW, CH, gameArea());
  const [vx0, vy0, vx1, vy1] = visibleBase();
  const gr = ctx.createLinearGradient(0, 0, 0, CH);
  [[0, SKY_TOP], [0.45, SKY_MID], [0.66, SKY_LOW], [0.70, FLOOR], [1, '#2a1c3e']].forEach(([a, c]) => gr.addColorStop(a, c));
  ctx.fillStyle = gr; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  cv.style.cursor = (ST.dialog && dialogHit(...ST.pointer) >= 0) ? 'pointer' : '';
  drawFx(dtf);
  drawOverlay(dtf);
  drawDialog();
}
// tombol keyboard saat input tidak fokus: huruf apa pun langsung ke kotak ketik
function scatKey(e) {
  if (SC.phase === 'play' && e.key.length === 1 && !e.ctrlKey && !e.metaKey) { scatFocus(); return false; }
  if (SC.phase === 'result' && (e.key === 'Enter' || e.key === ' ')) { scatNext(); return true; }
  return false;
}

window.__SC = { SC, scLookup, scatStart, scatSubmit, scatSetup, get SC_DICT() { return SC_DICT; }, SC_DICTS };
