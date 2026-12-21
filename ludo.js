/* Ludo — mode kelima Seven Scop (butuh game.js dimuat lebih dulu). 2 sampai 6 pemain, TANPA ronde.
 * Papan:
 * - 2-4 pemain: papan klasik bentuk salib (4 lengan). 5-6 pemain: papan bintang 6 lengan.
 * - Tiap lengan 3 kolom x 6 baris. Jalur keliling = 13 kotak per lengan. Kolom tengah = jalan pulang.
 * Aturan:
 * - Tiap pemain punya 4 bidak di kandang. Dadu 6 = boleh keluar ke kotak start.
 * - Dadu 6 = kocok lagi (tapi 6 tiga kali berturut-turut = giliran hangus).
 * - Mendarat di bidak lawan (bukan kotak aman ★/start) = bidak lawan pulang ke kandang + kocok lagi.
 * - Masuk rumah harus pas angkanya. Bidak sampai rumah = kocok lagi.
 * - Siapa yang duluan memasukkan ke-4 bidak ke rumah = MENANG.
 * Online (lockstep): yang mengocok (kamu / host untuk PC) mengirim angka dadu & bidak yang dijalankan.
 */
'use strict';

// ======================= TEKS =======================
Object.assign(TXT.en, {
  g_ludo: '🎲 Ludo', h_ludo: 'Ludo', p5: '5 Players', p6: '6 Players',
  lud_players: 'PLAYERS', lud_turn: 'TURN', lud_roll: 'ROLL!', lud_tap_dice: 'tap the dice to roll',
  lud_pick: 'tap a glowing pawn', lud_wait: 'waiting…', lud_six: 'SIX!', lud_3six: '3× SIX!', lud_hit: 'GOTCHA!',
  lud_home: 'HOME!', lud_out: 'GO!', lud_nomove: 'NO MOVE', lud_again: 'ROLL AGAIN!',
  lud_log_start: 'Ludo {n} players - {name} rolls first', lud_log_roll: '{name} rolls {v}',
  lud_log_hit: '{name} sends {who} home!', lud_log_home: '{name} brings a pawn home ({k}/4)',
  lud_log_3six: '{name} rolled three sixes - turn lost', lud_log_end: 'Game over! Winner: {name}', lud_done: 'home',
  lud_time: 'TIME', lud_best: 'Best', lud_record: 'NEW RECORD!',
});
Object.assign(TXT.id, {
  g_ludo: '🎲 Ludo', h_ludo: 'Ludo', p5: '5 Pemain', p6: '6 Pemain',
  lud_players: 'PEMAIN', lud_turn: 'GILIRAN', lud_roll: 'KOCOK!', lud_tap_dice: 'sentuh dadu untuk mengocok',
  lud_pick: 'sentuh bidak yang menyala', lud_wait: 'menunggu…', lud_six: 'ENAM!', lud_3six: '3× ENAM!', lud_hit: 'KENA!',
  lud_home: 'PULANG!', lud_out: 'KELUAR!', lud_nomove: 'TIDAK BISA JALAN', lud_again: 'KOCOK LAGI!',
  lud_log_start: 'Ludo {n} pemain - {name} mengocok duluan', lud_log_roll: '{name} dapat {v}',
  lud_log_hit: '{name} memulangkan bidak {who}!', lud_log_home: '{name} memasukkan bidak ke rumah ({k}/4)',
  lud_log_3six: '{name} dapat enam 3x - giliran hangus', lud_log_end: 'Selesai! Menang: {name}', lud_done: 'di rumah',
  lud_time: 'WAKTU', lud_best: 'Terbaik', lud_record: 'REKOR BARU!',
});

// ======================= TATA LETAK =======================
// papan Ludo berdiri sendiri (tanpa panel hijau di belakangnya) supaya bisa lebih besar
const LUD_LEFT = [20, 14, 246, 756], LUD_BOARD = [256, 4, 1104, 766], LUD_RIGHT = [1114, 14, 1340, 756];
const LUD_C = [(LUD_BOARD[0] + LUD_BOARD[2]) / 2, (LUD_BOARD[1] + LUD_BOARD[3]) / 2];
const LUD_DICE = [(LUD_RIGHT[0] + LUD_RIGHT[2]) / 2, 330], LUD_DICE_S = 118;
// warna per lengan papan (merah, hijau, kuning, biru, ungu, oranye)
const LUD_COL = ['#e63946', '#2ec46b', '#ffd93d', '#4cc9f0', '#9b5de5', '#ff9f43'];
const LUD_DARK = ['#a3202c', '#178a46', '#c9a400', '#1d8fb5', '#6a32b0', '#c76a12'];
// lengan yang dipakai per jumlah pemain (berdasarkan kursi GLOBAL, jadi sama di semua HP)
const LUD_ARMS = { 2: [0, 2], 3: [0, 1, 2], 4: [0, 1, 2, 3], 5: [0, 1, 2, 3, 4], 6: [0, 1, 2, 3, 4, 5] };

const LUD = {
  k: 4, c: 46, rot: 0, arms: [], tok: [], die: 6, phase: 'roll', sixes: 0, roll: null, hop: null, opts: [],
  seq: 0, hits: [], last: null, winner: -1, popT: 0,
};
const ludL = () => 13 * LUD.k - 2;                 // langkah sampai ujung lengan sendiri (lalu masuk jalan pulang)
const ludDone = () => ludL() + 6;                  // posisi "di rumah"
const ludGlobal = l => (typeof NET !== 'undefined' && NET.on && NET.start) ? netG(l) : l;
const ludArm = p => LUD.arms[p];
const ludColor = p => LUD_COL[ludArm(p)];
const ludHome = p => LUD.tok[p].filter(s => s === ludDone()).length;

// ---- geometri: posisi kotak dihitung dari sudut lengan (bisa 4 atau 6 lengan) ----
const ludTheta = a => LUD.rot + a * Math.PI * 2 / LUD.k;
const ludApo = () => 1.5 / Math.tan(Math.PI / LUD.k);              // jarak pusat -> pangkal lengan (dalam satuan kotak)
function ludCell(a, col, row) {                                     // col -1..1, row 0 (dekat pusat) .. 5 (ujung)
  const th = ludTheta(a), c = LUD.c, d = (ludApo() + row + 0.5) * c;
  const ux = Math.cos(th), uy = Math.sin(th), vx = -uy, vy = ux;    // v = arah ke lengan berikutnya
  return [LUD_C[0] + ux * d + vx * col * c, LUD_C[1] + uy * d + vy * col * c, th];
}
function ludTrack(i) {                                              // indeks jalur 0..13k-1 -> [x, y, sudut]
  const n = 13 * LUD.k; i = ((i % n) + n) % n;
  const a = Math.floor(i / 13), j = i % 13;
  if (j <= 5) return ludCell(a, -1, j);
  if (j === 6) return ludCell(a, 0, 5);
  return ludCell(a, 1, 12 - j);
}
const ludStartIdx = a => a * 13 + 8;                                 // kotak start (berwarna) tiap lengan
const ludSafe = i => { const j = ((i % 13) + 13) % 13; return j === 8 || j === 3; };   // start & ★ aman
const ludAbs = (p, s) => (ludStartIdx(ludArm(p)) + s) % (13 * LUD.k);
// posisi bidak di layar
function ludYardSpot(p, k) {
  const a = ludArm(p), th = ludTheta(a) + Math.PI / LUD.k, c = LUD.c;
  const d = LUD.k === 4 ? 6.36 : 6.15, cx = LUD_C[0] + Math.cos(th) * d * c, cy = LUD_C[1] + Math.sin(th) * d * c;
  const o = (LUD.k === 4 ? 1.15 : 0.62) * c, dx = k % 2 ? o : -o, dy = k < 2 ? -o : o;
  return [cx + dx, cy + dy];
}
function ludYardCenter(a) {
  const th = ludTheta(a) + Math.PI / LUD.k, d = (LUD.k === 4 ? 6.36 : 6.15) * LUD.c;
  return [LUD_C[0] + Math.cos(th) * d, LUD_C[1] + Math.sin(th) * d];
}
function ludSpot(p, s, k) {
  if (s < 0) return ludYardSpot(p, k);
  const L = ludL();
  if (s <= L) { const [x, y] = ludTrack(ludAbs(p, s)); return [x, y]; }
  if (s < ludDone()) { const [x, y] = ludCell(ludArm(p), 0, L + 5 - s); return [x, y]; }
  // di rumah: berkumpul di segitiga tengah milik lengannya
  const th = ludTheta(ludArm(p)), r = ludApo() * LUD.c * 0.55, px = -Math.sin(th), py = Math.cos(th), o = (k - 1.5) * LUD.c * 0.32;
  return [LUD_C[0] + Math.cos(th) * r + px * o, LUD_C[1] + Math.sin(th) * r + py * o];
}

// ======================= SUARA LANGKAH BIDAK =======================
// dibuat langsung di browser (Web Audio), tanpa file: bunyi "tok" kayu tiap lompatan, nadanya naik tiap langkah
let LUD_AC = null;
function ludAudio() {
  if (!S.sound) return null;
  try {
    if (!LUD_AC) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; LUD_AC = new A(); }
    if (LUD_AC.state === 'suspended') LUD_AC.resume();
    return LUD_AC;
  } catch (e) { return null; }
}
['pointerdown', 'keydown', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { if (ST.mode === 'ludo') ludAudio(); }, { passive: true }));
function ludTok(step = 0, land = false) {
  const ac = ludAudio(); if (!ac) return;
  const t0 = ac.currentTime, f = (land ? 330 : 520) * Math.pow(2, Math.min(step, 8) * 1.5 / 12);
  const out = ac.createGain(); out.gain.value = land ? 0.5 : 0.35; out.connect(ac.destination);
  // badan bunyi: nada segitiga yang cepat turun
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(f * 1.6, t0); o.frequency.exponentialRampToValueAtTime(f, t0 + 0.03);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(1, t0 + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t0 + (land ? 0.16 : 0.09));
  o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + 0.2);
  // klik kecil di awal (seperti bidak kayu menyentuh papan)
  const n = ac.createBufferSource(), buf = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.02), ac.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
  const bp = ac.createBiquadFilter(), ng = ac.createGain();
  bp.type = 'bandpass'; bp.frequency.value = land ? 1800 : 2600; bp.Q.value = 1.2; ng.gain.value = land ? 0.5 : 0.3;
  n.buffer = buf; n.connect(bp); bp.connect(ng); ng.connect(out); n.start(t0);
}

// suara lempar dadu, pas dengan animasinya: wuss (melambung) -> TAK (jatuh) -> tak (pantul) -> krek-krek (menggelinding)
function ludNoise(ac, sec) {
  const b = ac.createBuffer(1, Math.max(1, Math.floor(ac.sampleRate * sec)), ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const n = ac.createBufferSource(); n.buffer = b; return n;
}
function ludClack(ac, out, t, vol, pitch) {
  // benturan dadu plastik/kayu ke papan: klik terang + "dung" pendek
  const n = ludNoise(ac, 0.05), bp = ac.createBiquadFilter(), g = ac.createGain();
  bp.type = 'bandpass'; bp.frequency.value = 2400 * pitch; bp.Q.value = 2.5;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  n.connect(bp); bp.connect(g); g.connect(out); n.start(t);
  const o = ac.createOscillator(), og = ac.createGain();
  o.type = 'sine'; o.frequency.setValueAtTime(220 * pitch, t); o.frequency.exponentialRampToValueAtTime(110 * pitch, t + 0.08);
  og.gain.setValueAtTime(vol * 0.9, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
  o.connect(og); og.connect(out); o.start(t); o.stop(t + 0.12);
}
function ludDiceSfx(ms) {
  const ac = ludAudio(); if (!ac || ms <= 0) return;
  const t0 = ac.currentTime + 0.01, T = ms / 1000, out = ac.createGain(); out.gain.value = 0.6; out.connect(ac.destination);
  // 1) kocokan singkat di tangan lalu "wuss" naik-turun selama melambung
  for (let i = 0; i < 3; i++) ludClack(ac, out, t0 + i * 0.035, 0.18, 1.5 + i * 0.1);
  const w = ludNoise(ac, T * 0.5), wf = ac.createBiquadFilter(), wg = ac.createGain(), up = t0 + T * 0.25, dn = t0 + T * 0.5;
  wf.type = 'bandpass'; wf.Q.value = 0.9;
  wf.frequency.setValueAtTime(500, t0); wf.frequency.exponentialRampToValueAtTime(1800, up); wf.frequency.exponentialRampToValueAtTime(600, dn);
  wg.gain.setValueAtTime(0.0001, t0); wg.gain.exponentialRampToValueAtTime(0.22, up); wg.gain.exponentialRampToValueAtTime(0.0001, dn);
  w.connect(wf); wf.connect(wg); wg.connect(out); w.start(t0); w.stop(dn + 0.02);
  // 2) jatuh: TAK keras, 3) pantulan: tak lebih kecil
  ludClack(ac, out, t0 + T * 0.5, 0.9, 1);
  ludClack(ac, out, t0 + T * 0.72, 0.5, 1.1);
  // 4) menggelinding: klik-klik kecil makin jarang & makin pelan
  let tt = t0 + T * 0.72 + 0.05, gap = 0.035, v = 0.32;
  while (tt < t0 + T * 1.0 && v > 0.03) { ludClack(ac, out, tt, v, 1.25 + Math.random() * 0.3); tt += gap; gap *= 1.35; v *= 0.72; }
}

// ======================= ALUR GAME =======================
function ludoStart(n) {
  GEN++; tweens = []; stopSound();
  ST.mode = 'ludo';
  ST.dialog = null; ST.overlay = null; ST.fly = null; ST.pop = null; ST.hidden = null; ST.fx = []; ST.comics = []; ST.wiggle = {}; ST.emos = [];
  ST.players = [];
  for (let i = 0; i < n; i++) ST.players.push({ name: i === 0 ? `P1-${t('you')}` : `PC ${i}`, hand: [], dead: [], human: i === 0 });
  netSeatPlayers();
  const arms = LUD_ARMS[n];
  LUD.k = n <= 4 ? 4 : 6;
  LUD.arms = ST.players.map((_, l) => arms[ludGlobal(l)]);
  LUD.rot = Math.PI / 2 - LUD.arms[0] * Math.PI * 2 / LUD.k;        // lengan kamu selalu di bawah
  // ukuran kotak: papan (plus garis tepi 10px, bingkai kayu & bayangan) pas setinggi area
  const span = LUD.k === 4 ? 15.7 : 17.2, bw = LUD_BOARD[2] - LUD_BOARD[0] - 36, bh = LUD_BOARD[3] - LUD_BOARD[1] - 36;
  LUD.c = Math.min(bw, bh) / span;
  // papan 2-4 pemain: panel PEMAIN & GILIRAN menempel di kiri-kanan papan. 5-6 pemain: posisi biasa.
  const PW = 226, GAP = 16;
  if (LUD.k === 4) {
    const half = 7.5 * LUD.c + 10 + LUD_FRAME;
    LUD_LEFT[2] = LUD_C[0] - half - GAP; LUD_LEFT[0] = LUD_LEFT[2] - PW;
    LUD_RIGHT[0] = LUD_C[0] + half + GAP + 6; LUD_RIGHT[2] = LUD_RIGHT[0] + PW;
  } else { LUD_LEFT[0] = 20; LUD_LEFT[2] = 20 + PW; LUD_RIGHT[0] = 1114; LUD_RIGHT[2] = 1340; }
  LUD_DICE[0] = (LUD_RIGHT[0] + LUD_RIGHT[2]) / 2;
  Object.assign(LUD, { tok: ST.players.map(() => [-1, -1, -1, -1]), die: 6, phase: 'roll', sixes: 0, roll: null, hop: null, opts: [], seq: 0, last: null, winner: -1, popT: now() });
  ST.active = true; ST.busy = false; ST.last = null; ST.hand = [];
  LUD.t0 = now(); LUD.tEnd = 0;                       // waktu bermain
  ST.current = netStarter(n);
  logLine(t('lud_log_start', { n, name: ST.players[ST.current].name }));
  refresh();
  ST.busy = true;
  later(dur(700) + 150, () => { ST.busy = false; ludTurn(); });
}

// siapa yang menjalankan giliran ini: 'me' (kamu), 'bot' (PC di HP ini), 'remote' (pemain lain online)
function ludCtl(pi) {
  if (!(typeof NET !== 'undefined' && NET.on)) return pi === 0 ? 'me' : 'bot';
  if (pi === 0) return 'me';
  const s = NET.seats[netG(pi)];
  return s && s.bot && NET.isHost ? 'bot' : 'remote';
}

function ludTurn() {
  if (!ST.active) return;
  ST.busy = false; LUD.phase = 'roll'; LUD.opts = []; LUD.seq++;
  refresh();
  const c = ludCtl(ST.current);
  if (c === 'bot') later(dur(650) + 120, ludBot);
  else if (c === 'me') comic(LUD_DICE[0], LUD_DICE[1] - 112, t('your_turn'), SKY, 22);
}

function ludRollMe() {
  if (!ST.active || ST.busy || ST.overlay || ST.dialog || ST.current !== 0 || LUD.phase !== 'roll' || ludCtl(0) !== 'me') return;
  ludRoll(0, 1 + Math.floor(Math.random() * 6));
}

function ludRoll(pi, v) {
  netOut(pi, 'roll', { v });
  ST.busy = true; LUD.phase = 'anim'; LUD.seq++;
  const g = GEN, p = ST.players[pi];
  LUD.roll = { t0: now(), v, ms: dur(1250), dir: Math.random() < 0.5 ? -1 : 1, hit: 0 };
  ludDiceSfx(LUD.roll.ms);
  later(LUD.roll.ms + 40, () => {
    if (g !== GEN) return;
    LUD.roll = null; LUD.die = v; LUD.popT = now();
    logLine(t('lud_log_roll', { name: p.name, v }));
    if (v === 6) {
      LUD.sixes++;
      if (LUD.sixes >= 3) {                                  // enam tiga kali: giliran hangus
        comic(LUD_DICE[0], LUD_DICE[1] - 100, t('lud_3six'), RED, 24); burst(LUD_DICE[0], LUD_DICE[1], 7, 'smoke');
        logLine(t('lud_log_3six', { name: p.name }));
        later(dur(900) + 100, () => ludNext(pi, false));
        return;
      }
      comic(LUD_DICE[0], LUD_DICE[1] - 100, t('lud_six'), PINK, 24); burst(LUD_DICE[0], LUD_DICE[1], 10, 'star');
      if (pi === 0) playSound('yes');
    }
    LUD.opts = ludOptions(pi, v);
    if (!LUD.opts.length) {
      if (v !== 6) comic(LUD_DICE[0], LUD_DICE[1] + 100, t('lud_nomove'), DISC_C, 18);
      later(dur(800) + 120, () => ludNext(pi, v === 6));
      return;
    }
    ST.busy = false; LUD.phase = 'move'; LUD.seq++;
    const c = ludCtl(pi);
    if (c === 'bot') later(dur(450) + 80, ludBot);
    else if (c === 'me') {
      // cuma satu pilihan (atau semua pilihan sama hasilnya) -> jalan sendiri
      const distinct = new Set(LUD.opts.map(k => LUD.tok[pi][k]));
      if (distinct.size === 1) later(dur(380) + 60, () => { if (LUD.phase === 'move' && ST.current === pi && !ST.busy) ludMove(pi, LUD.opts[0]); });
    }
  });
}

function ludOptions(pi, v) {
  const out = [], D = ludDone();
  LUD.tok[pi].forEach((s, k) => {
    if (s === D) return;
    if (s < 0) { if (v === 6) out.push(k); return; }
    if (s + v <= D) out.push(k);
  });
  return out;
}

// lompat kotak demi kotak, lalu cek makan bidak lawan / masuk rumah
function ludMove(pi, k) {
  if (!LUD.opts.includes(k)) return;
  netOut(pi, 'move', { k });
  ST.busy = true; LUD.phase = 'anim'; LUD.opts = []; LUD.seq++;
  const g = GEN, p = ST.players[pi], from = LUD.tok[pi][k], v = LUD.die;
  const path = from < 0 ? [0] : Array.from({ length: v }, (_, i) => from + i + 1);
  const stepMs = dur(150);
  let i = 0;
  const step = () => {
    if (g !== GEN) return;
    if (i >= path.length) { LUD.hop = null; ludLand(pi, k); return; }
    const s0 = LUD.tok[pi][k], s1 = path[i++];
    LUD.hop = { p: pi, k, a: ludSpot(pi, s0, k), b: ludSpot(pi, s1, k), t: 0 };
    LUD.tok[pi][k] = s1;
    if (!stepMs) { step(); return; }
    const n = i;
    // bunyi "tok" saat bidak mendarat di tiap kotak; kotak terakhir bunyinya lebih mantap
    tween(150, x => { if (LUD.hop) LUD.hop.t = x; }, () => { if (g === GEN) ludTok(n - 1, n === path.length); step(); });
  };
  if (from < 0) { const [ox, oy] = ludSpot(pi, 0, k); comic(ox, oy - 46, t('lud_out'), YEL, 18); }
  step();
}

function ludLand(pi, k) {
  const p = ST.players[pi], s = LUD.tok[pi][k], D = ludDone(), [x, y] = ludSpot(pi, s, k);
  LUD.last = { p: pi, k, t0: now() };
  let bonus = LUD.die === 6;
  // makan bidak lawan
  if (s <= ludL()) {
    const cell = ludAbs(pi, s);
    if (!ludSafe(cell)) {
      const victims = [];
      ST.players.forEach((_, q) => { if (q !== pi) LUD.tok[q].forEach((t2, kk) => { if (t2 >= 0 && t2 <= ludL() && ludAbs(q, t2) === cell) victims.push([q, kk]); }); });
      if (victims.length) {
        bonus = true;
        comic(x, y - 54, t('lud_hit'), RED, 26); burst(x, y, 14, 'star'); playSound('hiihuu');   // bidak lawan disikat
        for (const [q, kk] of victims) {
          LUD.tok[q][kk] = -1;
          logLine(t('lud_log_hit', { name: p.name, who: ST.players[q].name }));
        }
      }
    }
  }
  if (s === D) {
    bonus = true;
    const h = ludHome(pi);
    comic(LUD_C[0], LUD_C[1] - 70, t('lud_home'), PLAY_C, 26); burst(LUD_C[0], LUD_C[1], 16, 'star');
    if (p.human) playSound('perfect');
    logLine(t('lud_log_home', { name: p.name, k: h }));
    if (h === 4) { later(dur(700) + 100, () => ludEnd(pi)); refresh(); return; }
  }
  refresh();
  later(dur(260) + 40, () => ludNext(pi, bonus));
}

function ludNext(pi, again) {
  if (!ST.active) return;
  if (again && LUD.sixes < 3) {
    const c = ludCtl(pi);
    if (c === 'me') comic(LUD_DICE[0], LUD_DICE[1] + 100, t('lud_again'), YEL, 18);
    ludTurn(); return;
  }
  LUD.sixes = 0;
  ST.current = (pi + 1) % ST.players.length;
  ludTurn();
}

function ludEnd(w) {
  ST.active = false; ST.busy = false; LUD.winner = w; LUD.phase = 'end'; LUD.seq++;
  const name = ST.players[w].name, D = ludDone();
  logLine(t('lud_log_end', { name }));
  refresh();
  const prog = ST.players.map((p, i) => ({ i, home: ludHome(i), steps: LUD.tok[i].reduce((a, s) => a + Math.max(0, s + 1), 0) }))
    .sort((a, b) => b.home - a.home || b.steps - a.steps);
  const detail = prog.map((r, n) => `${n + 1}. ${ST.players[r.i].name}: ${r.home}/4 ${t('lud_done')}`).join('\n');
  // Ludo tidak pakai ronde: online juga langsung kotak hasil (ditutup -> kembali ke lobby)
  const on = typeof NET !== 'undefined' && NET.on;
  if (on) NET.final = true;
  // tampilan sama seperti hasil akhir game lain: nama pemenang besar dengan 🏆, pesan besar di bawah, tanpa detail
  LUD.tEnd = now();
  const ms = LUD.tEnd - LUD.t0, n = ST.players.length;
  let best = ludBestGet(n), record = false;
  if (w === 0 && (!best || ms < best)) { record = true; best = ms; ludBestSet(n, ms); }
  showOverlay(w === 0 ? t('win') : t('lose'), '', '', w === 0, `🏆 ${name}`);
  if (ST.overlay) ST.overlay.ludo = { name, ms, best, record };
  void detail;
  if (on) NET.final = false;
  void D;
}

// ======================= OTAK PC =======================
function ludBot() {
  if (ST.mode !== 'ludo' || !ST.active || ST.busy) return;
  if (ST.dialog) { later(200, ludBot); return; }
  const pi = ST.current; if (ludCtl(pi) !== 'bot') return;
  if (LUD.phase === 'roll') { ludRoll(pi, 1 + Math.floor(Math.random() * 6)); return; }
  if (LUD.phase !== 'move' || !LUD.opts.length) return;
  const v = LUD.die, D = ludDone(), L = ludL();
  let best = LUD.opts[0], bs = -1e9;
  for (const k of LUD.opts) {
    const s0 = LUD.tok[pi][k], s1 = s0 < 0 ? 0 : s0 + v;
    let sc = Math.random() * 2;
    if (s1 === D) sc += 60;                                              // masuk rumah
    if (s0 < 0) sc += 40;                                                // keluar kandang
    if (s1 <= L) {
      const cell = ludAbs(pi, s1);
      if (!ludSafe(cell)) {
        ST.players.forEach((_, q) => { if (q !== pi) LUD.tok[q].forEach(t2 => { if (t2 >= 0 && t2 <= L && ludAbs(q, t2) === cell) sc += 80; }); });
        // bahaya: ada lawan 1-6 kotak di belakang
        ST.players.forEach((_, q) => { if (q !== pi) LUD.tok[q].forEach(t2 => {
          if (t2 < 0 || t2 > L) return; const n = 13 * LUD.k, back = ((cell - ludAbs(q, t2)) % n + n) % n; if (back >= 1 && back <= 6) sc -= 18; }); });
      } else sc += 14;                                                   // kotak aman
    } else sc += 22;                                                     // sudah di jalan pulang (aman)
    if (s0 >= 0 && s0 <= L && !ludSafe(ludAbs(pi, s0))) sc += 6;         // kabur dari kotak tidak aman
    sc += s0 * 0.15;                                                     // dorong yang paling jauh
    if (sc > bs) { bs = sc; best = k; }
  }
  ludMove(pi, best);
}

// ======================= PEMAIN =======================
function ludPointer(x, y, e) {
  const [dx, dy] = LUD_DICE, hs = LUD_DICE_S / 2 + 20;
  if (Math.abs(x - dx) <= hs && Math.abs(y - dy) <= hs + 60 && LUD.phase === 'roll') { ludRollMe(); return; }
  if (LUD.phase !== 'move' || ST.current !== 0 || ST.busy || ludCtl(0) !== 'me') return;
  const tol = e && e.pointerType === 'touch' ? 16 : 6;
  let best = -1, bd = 1e9;
  for (const h of LUD.hits) {
    if (h.p !== 0 || !LUD.opts.includes(h.k)) continue;
    const d = Math.hypot(x - h.x, y - h.y);
    if (d <= h.r + tol && d < bd) { bd = d; best = h.k; }
  }
  if (best >= 0) ludMove(0, best);
}
function ludKey(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    if (LUD.phase === 'roll') ludRollMe();
    else if (LUD.phase === 'move' && ST.current === 0 && !ST.busy && ludCtl(0) === 'me' && LUD.opts.length) ludMove(0, LUD.opts[0]);
    return true;
  }
  return false;
}

// ======================= GAMBAR =======================
// gaya garis papan (bisa diganti): tebal = awal, tipis, lembut (tanpa garis), klasik (grid tipis)
const LUD_STYLES = {
  tebal: { cell: 2.5, line: INK, inset: 1.5, rad: 0.14, board: 4, yard: 3.5, yardIn: 3, mid: 2.5, star: 1.6, pawn: 2.6, shadow: 0, bg: '#fffaf0', boardShadow: 1 },
  tipis: { cell: 1.2, line: '#4a4361', inset: 1.2, rad: 0.12, board: 2.5, yard: 1.8, yardIn: 1.4, mid: 1.2, star: 1, pawn: 1.8, shadow: 0, bg: '#fffaf0', boardShadow: 1 },
  lembut: { cell: 0, line: INK, inset: 3.2, rad: 0.24, board: 4.5, yard: 0, yardIn: 0, mid: 0, star: 0.8, pawn: 1.6, shadow: 1, bg: '#f5e4ac', boardShadow: 1 },
  klasik: { cell: 1, line: '#8f88a3', inset: 0, rad: 0, board: 2, yard: 1.2, yardIn: 1, mid: 1, star: 0.8, pawn: 1.6, shadow: 0, bg: '#ffffff', boardShadow: 0 },
};
const LUD_FRAME = 16;                 // tebal bingkai kayu papan 4 lengan
const LUD_CREAM = '#fff3c4';         // warna kotak jalur & isi kandang (dulu putih)
LUD.style = 'lembut';                // gaya terpilih: ubin lembut tanpa garis
const LS = () => LUD_STYLES[LUD.style] || LUD_STYLES.tebal;
function ludStroke(lw, col) { if (lw > 0) { ctx.lineWidth = lw; ctx.strokeStyle = col || LS().line; ctx.stroke(); } }
function ludSquare(x, y, ang, s, fill) {
  const st = LS();
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
  const h = s / 2 - st.inset, r = st.rad * s;
  if (st.shadow) { rrPath(-h, -h + 2, h, h + 2, r); ctx.fillStyle = 'rgba(40,20,70,0.16)'; ctx.fill(); }
  if (r > 0) rrPath(-h, -h, h, h, r); else { ctx.beginPath(); ctx.rect(-h, -h, 2 * h, 2 * h); }
  ctx.fillStyle = fill; ctx.fill(); ludStroke(st.cell);
  // kilau keramik: terang di atas, sedikit gelap di bawah
  const g = ctx.createLinearGradient(0, -h, 0, h);
  g.addColorStop(0, 'rgba(255,255,255,0.55)'); g.addColorStop(0.45, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(90,60,20,0.13)');
  if (r > 0) rrPath(-h, -h, h, h, r); else { ctx.beginPath(); ctx.rect(-h, -h, 2 * h, 2 * h); }
  ctx.fillStyle = g; ctx.fill();
  ctx.restore();
}
function ludStar(x, y, r, fill) { polyPath(starPts(x, y, r, r * 0.45)); ctx.fillStyle = fill; ctx.fill(); ludStroke(LS().star, INK); }

function ludDrawBoard() {
  const c = LUD.c, k = LUD.k, used = new Set(LUD.arms), st = LS(), BG = st.bg, Y = st.yard ? 4 : 0;
  // alas papan
  ctx.save();
  if (k === 4) {
    const h = 7.5 * c + 10;
    const br = st.rad ? 26 : 6;
    // bingkai kayu walnut di luar papan
    const F = LUD_FRAME, fh = h + F;
    if (st.boardShadow) { rrPath(LUD_C[0] - fh + 7, LUD_C[1] - fh + 8, LUD_C[0] + fh + 7, LUD_C[1] + fh + 8, br + 8); ctx.fillStyle = INK; ctx.fill(); }
    const wood = ctx.createLinearGradient(LUD_C[0] - fh, LUD_C[1] - fh, LUD_C[0] + fh, LUD_C[1] + fh);
    wood.addColorStop(0, '#8a5530'); wood.addColorStop(0.5, '#6b3d20'); wood.addColorStop(1, '#4e2a14');
    rrPath(LUD_C[0] - fh, LUD_C[1] - fh, LUD_C[0] + fh, LUD_C[1] + fh, br + 8); ctx.fillStyle = wood; ctx.fill(); ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.stroke();
    // serat kayu tipis
    ctx.save(); rrPath(LUD_C[0] - fh, LUD_C[1] - fh, LUD_C[0] + fh, LUD_C[1] + fh, br + 8); ctx.clip();
    ctx.strokeStyle = 'rgba(30,12,4,0.18)'; ctx.lineWidth = 1;
    for (let k2 = 0; k2 < 26; k2++) { const yy = LUD_C[1] - fh + (k2 + 0.5) * (2 * fh / 26); ctx.beginPath(); ctx.moveTo(LUD_C[0] - fh, yy); ctx.bezierCurveTo(LUD_C[0] - fh / 3, yy + 4 * Math.sin(k2), LUD_C[0] + fh / 3, yy - 4 * Math.cos(k2), LUD_C[0] + fh, yy); ctx.stroke(); }
    ctx.restore();
    rrPath(LUD_C[0] - fh + 3, LUD_C[1] - fh + 3, LUD_C[0] + fh - 3, LUD_C[1] + fh - 3, br + 6); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,220,170,0.25)'; ctx.stroke();
    // alas krem + tekstur belah ketupat samar
    rrPath(LUD_C[0] - h, LUD_C[1] - h, LUD_C[0] + h, LUD_C[1] + h, br); ctx.fillStyle = BG; ctx.fill();
    ctx.save(); rrPath(LUD_C[0] - h, LUD_C[1] - h, LUD_C[0] + h, LUD_C[1] + h, br); ctx.clip();
    ctx.beginPath(); const H2 = 2 * h, x0 = LUD_C[0] - h, y0 = LUD_C[1] - h;
    for (let d = -H2; d <= H2 * 2; d += 26) { ctx.moveTo(x0 + d, y0); ctx.lineTo(x0 + d + H2, y0 + H2); ctx.moveTo(x0 + d, y0); ctx.lineTo(x0 + d - H2, y0 + H2); }
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(150,110,40,0.10)'; ctx.stroke();
    const vg = ctx.createRadialGradient(LUD_C[0], LUD_C[1], h * 0.3, LUD_C[0], LUD_C[1], h * 1.45); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(120,80,20,0.16)');
    ctx.fillStyle = vg; ctx.fillRect(x0, y0, H2, H2);
    ctx.restore();
    rrPath(LUD_C[0] - h, LUD_C[1] - h, LUD_C[0] + h, LUD_C[1] + h, br); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  } else {
    const pts = [];
    for (let a = 0; a < k; a++) for (const col of [-1, 1]) {
      const th = ludTheta(a), d = (ludApo() + 6) * c + 10, ux = Math.cos(th), uy = Math.sin(th);
      pts.push(LUD_C[0] + ux * d - uy * col * (1.5 * c + 10), LUD_C[1] + uy * d + ux * col * (1.5 * c + 10));
    }
    if (st.boardShadow) { ctx.save(); ctx.translate(7, 8); polyPath(pts); ctx.fillStyle = st.board ? INK : 'rgba(20,10,40,0.35)'; ctx.fill(); ctx.restore(); }
    polyPath(pts); ctx.fillStyle = BG; ctx.fill(); ctx.lineJoin = 'round'; ludStroke(st.board, INK);
  }
  ctx.restore();
  // kandang di sela-sela lengan
  for (let a = 0; a < k; a++) {
    const on = used.has(a), col = on ? LUD_COL[a] : '#e8d18c', [cx, cy] = ludYardCenter(a);
    if (k === 4) {
      const h = 3 * c - (st.inset ? 4 : 0), rr = st.rad ? 20 : 0;
      rrPath(cx - h, cy - h, cx + h, cy + h, rr); ctx.fillStyle = col; ctx.fill(); ludStroke(st.yard);
      const yg = ctx.createLinearGradient(cx, cy - h, cx, cy + h); yg.addColorStop(0, 'rgba(255,255,255,0.32)'); yg.addColorStop(0.5, 'rgba(255,255,255,0)'); yg.addColorStop(1, 'rgba(0,0,0,0.14)');
      rrPath(cx - h, cy - h, cx + h, cy + h, rr); ctx.fillStyle = yg; ctx.fill();
      const h2 = 2.05 * c;
      rrPath(cx - h2, cy - h2, cx + h2, cy + h2, st.rad ? 18 : 0); ctx.fillStyle = st.shadow ? LUD_CREAM : BG; ctx.fill(); ludStroke(st.yardIn);
    } else {
      ctx.beginPath(); ctx.arc(cx, cy, 1.62 * c, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ludStroke(st.yard);
      ctx.beginPath(); ctx.arc(cx, cy, 1.2 * c, 0, Math.PI * 2); ctx.fillStyle = st.shadow ? LUD_CREAM : BG; ctx.fill(); ludStroke(st.yardIn);
    }
    if (on) {
      const p = LUD.arms.indexOf(a);
      for (let j = 0; j < 4; j++) {
        const [sx, sy] = ludYardSpot(p, j);
        ctx.beginPath(); ctx.arc(sx, sy, c * (k === 4 ? 0.5 : 0.36), 0, Math.PI * 2); ctx.fillStyle = col; ctx.globalAlpha = 0.35; ctx.fill(); ctx.globalAlpha = 1;
        ludStroke(Math.min(2, st.yardIn || 0));
      }
    }
  }
  // kotak jalur
  const n = 13 * k;
  for (let i = 0; i < n; i++) {
    const [x, y, th] = ludTrack(i), a = Math.floor(i / 13), j = i % 13, on = used.has(a);
    let fill = LUD_CREAM;
    if (j === 8) fill = on ? LUD_COL[a] : '#ecd897';
    ludSquare(x, y, th, c, fill);
    if (j === 3) ludStar(x, y, c * 0.3, '#ffe27a');
    if (j === 8) {                                                 // panah start
      ctx.save(); ctx.translate(x, y); ctx.rotate(th - Math.PI / 2);
      polyPath([0, -c * 0.26, c * 0.2, c * 0.1, -c * 0.2, c * 0.1]); ctx.fillStyle = '#fff'; ctx.fill(); ludStroke(st.star, INK);
      ctx.restore();
    }
  }
  // jalan pulang (kolom tengah)
  for (let a = 0; a < k; a++) for (let r = 0; r < 5; r++) {
    const [x, y, th] = ludCell(a, 0, r);
    ludSquare(x, y, th, c, used.has(a) ? LUD_COL[a] : '#f0dea2');
  }
  // pusat: segitiga warna tiap lengan
  const R = 1.5 * c / Math.sin(Math.PI / k), V = a => { const th = ludTheta(a) + Math.PI / k; return [LUD_C[0] + Math.cos(th) * R, LUD_C[1] + Math.sin(th) * R]; };
  for (let a = 0; a < k; a++) {
    const p1 = V(a - 1), p2 = V(a);
    polyPath([LUD_C[0], LUD_C[1], ...p1, ...p2]); ctx.fillStyle = used.has(a) ? LUD_COL[a] : '#f0dea2'; ctx.fill();
    ctx.lineJoin = 'round'; if (st.mid) ludStroke(st.mid); else ludStroke(2, BG);
  }
  // medali emas di tengah
  const mg = ctx.createRadialGradient(LUD_C[0] - c * 0.15, LUD_C[1] - c * 0.18, c * 0.05, LUD_C[0], LUD_C[1], c * 0.55);
  mg.addColorStop(0, '#fff3b0'); mg.addColorStop(0.55, '#e8b84a'); mg.addColorStop(1, '#a8741c');
  ctx.beginPath(); ctx.arc(LUD_C[0], LUD_C[1], c * 0.52, 0, Math.PI * 2); ctx.fillStyle = mg; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(LUD_C[0], LUD_C[1], c * 0.4, 0, Math.PI * 2); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(120,70,10,0.6)'; ctx.stroke();
  ludStar(LUD_C[0], LUD_C[1], c * 0.3, '#fff0a8');
}

function ludPawn(x, y, r, col, dark, { glow = false, ph = 0 } = {}) {
  if (glow) {
    const g = r * (1.55 + 0.18 * Math.sin(ph));
    ctx.beginPath(); ctx.arc(x, y + r * 0.1, g, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,217,61,0.45)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = YEL; ctx.stroke();
  }
  // bayangan
  ctx.beginPath(); ctx.ellipse(x + 3, y + r * 0.95 + 3, r * 0.95, r * 0.38, 0, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
  // badan (kerucut) + kepala bulat
  ctx.beginPath();
  ctx.moveTo(x - r * 0.95, y + r * 0.9);
  ctx.quadraticCurveTo(x - r * 0.6, y - r * 0.1, x - r * 0.32, y - r * 0.35);
  ctx.lineTo(x + r * 0.32, y - r * 0.35);
  ctx.quadraticCurveTo(x + r * 0.6, y - r * 0.1, x + r * 0.95, y + r * 0.9);
  ctx.quadraticCurveTo(x, y + r * 1.25, x - r * 0.95, y + r * 0.9);
  ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = LS().pawn; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y - r * 0.62, r * 0.52, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.stroke();
  // kilau
  ctx.beginPath(); ctx.arc(x - r * 0.18, y - r * 0.78, r * 0.16, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(x - r * 0.42, y + r * 0.35, r * 0.1, r * 0.3, 0.3, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fill();
  void dark;
}

function ludDrawPawns() {
  const c = LUD.c, r = c * (LUD.k === 4 ? 0.4 : 0.36), ph = now() / 1000 * 6;
  LUD.hits = [];
  // kelompokkan per kotak supaya bidak yang menumpuk digeser sedikit
  const groups = {};
  ST.players.forEach((_, p) => LUD.tok[p].forEach((s, k) => {
    if (LUD.hop && LUD.hop.p === p && LUD.hop.k === k) return;
    const [x, y] = ludSpot(p, s, k), key = s < 0 || s === ludDone() ? `y${p}${k}${s}` : `${Math.round(x)},${Math.round(y)}`;
    (groups[key] = groups[key] || []).push({ p, k, s, x, y });
  }));
  const list = [];
  for (const key in groups) {
    const g = groups[key], m = g.length;
    g.forEach((o, i) => {
      const off = m > 1 ? (i - (m - 1) / 2) * r * 0.62 : 0;
      list.push({ ...o, x: o.x + off, y: o.y - (m > 1 ? i * 3 : 0) });
    });
  }
  list.sort((a, b) => a.y - b.y);
  const myMove = LUD.phase === 'move' && ST.current === 0 && !ST.busy && ludCtl(0) === 'me';
  for (const o of list) {
    const glow = myMove && o.p === 0 && LUD.opts.includes(o.k);
    let sc = 1;
    if (LUD.last && LUD.last.p === o.p && LUD.last.k === o.k && S.anim) { const q = Math.min(1, (now() - LUD.last.t0) / 420); sc = 1 + 0.25 * Math.sin(q * Math.PI * 2.5) * (1 - q); }
    const rr = r * (o.s === ludDone() ? 0.7 : 1) * sc;
    ludPawn(o.x, o.y, rr, ludColor(o.p), LUD_DARK[ludArm(o.p)], { glow, ph });
    LUD.hits.push({ p: o.p, k: o.k, x: o.x, y: o.y - rr * 0.2, r: rr * 1.1 });
  }
  // bidak yang sedang melompat
  const h = LUD.hop;
  if (h) {
    const e = easeInOut(h.t), x = lerp(h.a[0], h.b[0], e), y = lerp(h.a[1], h.b[1], e) - Math.sin(Math.PI * e) * c * 0.7;
    ludPawn(x, y, r * 1.08, ludColor(h.p), LUD_DARK[ludArm(h.p)]);
  }
}

// dadu toon
const LUD_PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
function ludDice(cx, cy, s, v, ang = 0, fill = '#fffaf0') {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
  const h = s / 2, r = s * 0.2;
  rrPath(-h + 6, -h + 8, h + 6, h + 8, r); ctx.fillStyle = INK; ctx.fill();
  rrPath(-h, -h, h, h, r); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  const d = s * 0.27, pr = s * 0.085;
  ctx.fillStyle = v === 1 ? RED : INK;
  for (const [px, py] of LUD_PIPS[v]) { ctx.beginPath(); ctx.arc(px * d, py * d, v === 1 ? pr * 1.5 : pr, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
}

function ludDrawLeft() {
  const [x1, y1, x2] = LUD_LEFT, n = ST.players.length;
  text(t('lud_players'), (x1 + x2) / 2, y1 + 44, 20, YEL, { stroke: 2 });
  const top = y1 + 74, rh = Math.min(104, (LUD_LEFT[3] - 90 - top) / Math.max(1, n));
  ST.players.forEach((p, i) => {
    const y = top + i * rh, turn = ST.active && ST.current === i, col = ludColor(i);
    rrPath(x1 + 14 + 3, y + 4, x2 - 14 + 3, y + rh - 8 + 4, 16); ctx.fillStyle = INK; ctx.fill();
    rrPath(x1 + 14, y, x2 - 14, y + rh - 8, 16); ctx.fillStyle = turn ? '#3a2d63' : BAR2; ctx.fill();
    ctx.lineWidth = turn ? 4 : 3; ctx.strokeStyle = turn ? YEL : INK; ctx.stroke();
    const cy = y + (rh - 8) / 2;
    ludPawn(x1 + 46, cy + 2, Math.min(17, rh * 0.2), col, LUD_DARK[ludArm(i)]);
    const nm = (turn ? '▶ ' : '') + p.name;
    text(nm, x1 + 76, cy - (rh > 70 ? 13 : 9), rh > 70 ? 17 : 15, turn ? YEL : (i === 0 ? SKY : '#fff'), { stroke: 2, align: 'left' });
    // 4 titik: terisi = sudah di rumah
    const hm = ludHome(i);
    for (let j = 0; j < 4; j++) {
      const dx = x1 + 84 + j * 22, dy = cy + (rh > 70 ? 16 : 11);
      ctx.beginPath(); ctx.arc(dx, dy, 7, 0, Math.PI * 2); ctx.fillStyle = j < hm ? col : 'rgba(255,255,255,0.12)'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
    }
  });
}

function ludDrawRight() {
  const [x1, y1, x2, y2] = LUD_RIGHT, cx = (x1 + x2) / 2;
  text(t('lud_turn'), cx, y1 + 50, 20, YEL, { stroke: 2 });
  if (ST.players.length) {
    const p = ST.current;
    ludPawn(cx - measure(ST.players[p].name, 19) / 2 - 22, y1 + 96, 14, ludColor(p), LUD_DARK[ludArm(p)]);
    text(ST.players[p].name, cx + 12, y1 + 92, 19, p === 0 ? SKY : '#fff', { stroke: 2 });
  }
  if (LUD_TIMER_IN && LUD.t0) text(`⏱ ${ludFmt(ludElapsed())}`, cx, y1 + 134, 20, '#fff', { stroke: 2 });   // layar sempit: waktu di sini
  // dadu
  const [dx, dy] = LUD_DICE, s = LUD_DICE_S, ro = LUD.roll;
  let v = LUD.die, ang = 0, sc = 1, oy = 0, ox = 0, sx = 1, sy = 1, lift = 0;
  if (ro) {
    // lempar dadu: melambung tinggi sambil berputar -> jatuh & memantul -> menggelinding lalu berhenti
    const k = clamp((now() - ro.t0) / Math.max(1, ro.ms), 0, 1), dir = ro.dir, H = 250;
    const bump = q => 4 * q * (1 - q);
    if (k < 0.5) {                                   // melambung
      const q = k / 0.5;
      oy = -H * bump(q); lift = bump(q); ox = dir * Math.sin(Math.PI * q) * 22;
      sc = 1 + 0.62 * bump(q) + 0.16 * Math.sin(q * Math.PI * 7);           // membesar-mengecil sambil terbang
      ang = dir * q * Math.PI * 9;                                            // 4,5 putaran
      if (q < 0.12) { const w = 1 - q / 0.12; sx = 1 + 0.12 * w; sy = 1 - 0.14 * w; }   // ancang-ancang
    } else if (k < 0.72) {                           // pantulan pertama
      const q = (k - 0.5) / 0.22;
      if (!ro.hit) { ro.hit = 1; burst(dx, dy + s / 2, 6, 'smoke'); }
      oy = -58 * bump(q); lift = bump(q) * 0.25; ang = dir * (Math.PI * 9 + q * Math.PI * 2);
      sc = 1 + 0.22 * bump(q) + 0.08 * Math.sin(q * Math.PI * 4);
      if (q < 0.2) { const w = 1 - q / 0.2; sx = 1 + 0.2 * w; sy = 1 - 0.22 * w; }        // gepeng waktu menghantam
    } else {                                          // menggelinding pelan lalu berhenti
      const q = (k - 0.72) / 0.28, e = 1 - Math.pow(1 - q, 3);
      if (ro.hit < 2) { ro.hit = 2; burst(dx, dy + s / 2, 4, 'smoke'); }
      oy = -14 * bump(Math.min(1, q * 1.6)) * (1 - q); ang = dir * (Math.PI * 11 + e * Math.PI * 1);
      sc = 1 + 0.1 * Math.sin(q * Math.PI * 3) * (1 - q);
      ox = dir * Math.sin(q * Math.PI) * 6 * (1 - q);
      if (q < 0.15) { const w = 1 - q / 0.15; sx = 1 + 0.1 * w; sy = 1 - 0.1 * w; }
    }
    v = k > 0.74 ? ro.v : 1 + Math.floor((now() / 45) % 6);
  } else if (S.anim) {
    const q = Math.min(1, (now() - LUD.popT) / 420); sc = 1 + 0.18 * Math.sin(q * Math.PI * 2) * (1 - q);
  }
  const myRoll = ST.active && LUD.phase === 'roll' && ST.current === 0 && !ST.busy && ludCtl(0) === 'me';
  if (myRoll && S.anim) { oy += Math.sin(now() / 180) * 5; }
  if (myRoll) { ctx.beginPath(); ctx.arc(dx, dy + oy, s * 0.82, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,217,61,0.22)'; ctx.fill(); }
  if (ro) {                                          // bayangan di lantai: mengecil saat dadu tinggi
    ctx.beginPath(); ctx.ellipse(dx + ox * 0.5, dy + s / 2 + 10, s * 0.55 * (1 - 0.55 * lift), s * 0.13 * (1 - 0.55 * lift), 0, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(20,10,40,${0.35 - 0.2 * lift})`; ctx.fill();
  }
  ctx.save(); ctx.translate(dx + ox, dy + oy + s / 2); ctx.scale(sx, sy); ctx.translate(0, -s / 2);
  ludDice(0, 0, s * sc, v, ang, myRoll ? '#fff3c4' : '#fffaf0');
  ctx.restore();
  // tombol KOCOK
  const by = dy + s / 2 + 70;
  if (myRoll) {
    const bw = 170, bh = 58;
    rrPath(dx - bw / 2 + 4, by - bh / 2 + 6, dx + bw / 2 + 4, by + bh / 2 + 6, 16); ctx.fillStyle = INK; ctx.fill();
    rrPath(dx - bw / 2, by - bh / 2, dx + bw / 2, by + bh / 2, 16); ctx.fillStyle = PINK; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    text(t('lud_roll'), dx, by + 2, 24, '#fff', { stroke: 2 });
  }
  // petunjuk
  let hint = '';
  if (myRoll) hint = t('lud_tap_dice');
  else if (LUD.phase === 'move' && ST.current === 0 && ludCtl(0) === 'me' && !ST.busy) hint = t('lud_pick');
  else if (ST.active && ST.current !== 0) hint = t('lud_wait');
  if (hint) text(hint, cx, y2 - 120, 14, '#e0ffe9', { stroke: 1.5 });
  // titik di rumah milik kamu
  if (ST.players.length) {
    const xa = x1 + 26, xb = x2 - 26, ya = y2 - 74, yb = ya + 42, my = (ya + yb) / 2;
    rrPath(xa + 4, ya + 5, xb + 4, yb + 5, 14); ctx.fillStyle = INK; ctx.fill();
    rrPath(xa, ya, xb, yb, 14); ctx.fillStyle = BAR2; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    text(ST.mode === 'snake' ? `📍 ${t('sn_square')} ${SN.pos[0]}` : `🏠 ${ludHome(0)}/4`, (xa + xb) / 2, my + 1, 18, YEL);
  }
}

function drawLudoGame(dtf) {
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  fitView(CW, CH, gameArea());
  const [vx0, vy0, vx1, vy1] = visibleBase();
  const gr = ctx.createLinearGradient(0, 0, 0, CH);
  [[0, SKY_TOP], [0.45, SKY_MID], [0.66, SKY_LOW], [0.70, FLOOR], [1, '#2a1c3e']].forEach(([a, c]) => gr.addColorStop(a, c));
  ctx.fillStyle = gr; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  fancyPanel(...LUD_LEFT); fancyPanel(...LUD_RIGHT);                // panel ungu berpola seperti game lain
  if (ST.players.length && LUD.tok.length === ST.players.length) {
    ludDrawBoard();
    ludDrawPawns();
    ludDrawLeft();
    ludDrawRight();
  }
  // kursor tangan di atas dadu / bidak yang bisa dijalankan
  const [px, py] = ST.pointer;
  let hand = false;
  if (!ST.dialog && !ST.overlay && ST.active && ST.current === 0 && !ST.busy) {
    if (LUD.phase === 'roll' && Math.abs(px - LUD_DICE[0]) < LUD_DICE_S / 2 + 20 && Math.abs(py - LUD_DICE[1]) < LUD_DICE_S / 2 + 80) hand = true;
    if (LUD.phase === 'move' && LUD.hits.some(h => h.p === 0 && LUD.opts.includes(h.k) && Math.hypot(px - h.x, py - h.y) <= h.r + 6)) hand = true;
  }
  cv.style.cursor = (hand || (ST.dialog && dialogHit(px, py) >= 0)) ? 'pointer' : '';
  drawFx(dtf);
  drawOverlay(dtf);
  drawDialog();
}

// posisi emoticon: di kanan baris nama pada panel PEMAIN, ekor menunjuk ke kiri
function ludEmoPos(l) {
  const n = ST.players.length, top = LUD_LEFT[1] + 74, rh = Math.min(104, (LUD_LEFT[3] - 90 - top) / Math.max(1, n));
  return [LUD_LEFT[2] + 52, top + l * rh + (rh - 8) / 2, EMO_SC * (n > 4 ? 0.85 : 1), 'l'];
}
const ludSig = () => 'L' + LUD.seq + ':' + LUD.phase;

// ======================= WAKTU BERMAIN =======================
const ludFmt = ms => { const s = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60, p = v => String(v).padStart(2, '0'); return h ? `${h}:${p(m)}:${p(x)}` : `${p(m)}:${p(x)}`; };
const ludElapsed = () => LUD.t0 ? (LUD.tEnd || now()) - LUD.t0 : 0;
// waktu menang tercepat disimpan per jumlah pemain (di HP/browser ini)
function ludBestGet(n) { try { return (JSON.parse(localStorage.getItem('sevenScop.ludoBest') || '{}'))[n] || 0; } catch (e) { return 0; } }
function ludBestSet(n, ms) { try { const o = JSON.parse(localStorage.getItem('sevenScop.ludoBest') || '{}'); o[n] = Math.round(ms); localStorage.setItem('sevenScop.ludoBest', JSON.stringify(o)); } catch (e) { } }
// kotak WAKTU di kanan panel GILIRAN (di luar papan). Kalau layar terlalu sempit, waktu digambar di dalam panel GILIRAN.
const ludTimer = document.createElement('div');
ludTimer.id = 'ludTimer'; ludTimer.className = 'hidden';
ludTimer.innerHTML = '<div class="lthead"></div><div class="ltval">00:00</div>';
document.body.appendChild(ludTimer);
let LUD_TIMER_IN = false;
function ludTimerPlace() {
  const show = ST.scene === 'game' && (ST.mode === 'ludo' || ST.mode === 'snake' || ST.mode === 'capital') && ST.players.length > 0 && !!LUD.t0;
  LUD_TIMER_IN = false;
  if (!show) { ludTimer.classList.add('hidden'); return; }
  const [x1, y1] = toCss(LUD_RIGHT[2] + 16, LUD_RIGHT[1] + 8);
  const sar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sar')) || 0;
  const avail = innerWidth - 10 - sar - x1;
  if (avail < 78) { ludTimer.classList.add('hidden'); LUD_TIMER_IN = true; return; }
  ludTimer.classList.remove('hidden');
  const w = Math.min(210, avail);
  Object.assign(ludTimer.style, { left: x1 + 'px', top: y1 + 'px', width: w + 'px' });
  ludTimer.classList.toggle('narrow', w < 130);
  ludTimer.firstChild.textContent = '⏱ ' + t('lud_time');
  const v = ludFmt(ludElapsed()); if (ludTimer.lastChild.textContent !== v) ludTimer.lastChild.textContent = v;
}

// piala (gambar vektor, bukan emoji)
function ludTrophy(cx, cy, s, ph = 0) {
  const G1 = '#ffd93d', G2 = '#f0a91b', lw = Math.max(2.5, s * 0.045);
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.sin(ph) * 0.05);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const shape = () => {
    // pegangan kiri-kanan
    ctx.beginPath(); ctx.ellipse(-s * 0.36, -s * 0.2, s * 0.17, s * 0.16, 0, Math.PI * 0.5, Math.PI * 1.5); ctx.lineWidth = s * 0.075; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(s * 0.36, -s * 0.2, s * 0.17, s * 0.16, 0, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
  };
  // bayangan
  ctx.save(); ctx.translate(s * 0.05, s * 0.06); ctx.strokeStyle = INK; ctx.fillStyle = INK;
  shape();
  ctx.beginPath(); ctx.moveTo(-s * 0.36, -s * 0.42); ctx.lineTo(s * 0.36, -s * 0.42); ctx.quadraticCurveTo(s * 0.34, s * 0.08, 0, s * 0.12); ctx.quadraticCurveTo(-s * 0.34, s * 0.08, -s * 0.36, -s * 0.42); ctx.fill();
  rrPath(-s * 0.3, s * 0.3, s * 0.3, s * 0.46, s * 0.05); ctx.fill();
  ctx.restore();
  // pegangan: garis hitam tebal lalu emas di atasnya
  ctx.strokeStyle = INK; ctx.lineWidth = s * 0.075 + lw * 2; shape();
  ctx.save(); ctx.strokeStyle = G2; ctx.lineWidth = s * 0.075;
  ctx.beginPath(); ctx.ellipse(-s * 0.36, -s * 0.2, s * 0.17, s * 0.16, 0, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(s * 0.36, -s * 0.2, s * 0.17, s * 0.16, 0, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
  ctx.restore();
  // batang + alas
  ctx.beginPath(); ctx.moveTo(-s * 0.07, s * 0.1); ctx.lineTo(s * 0.07, s * 0.1); ctx.lineTo(s * 0.12, s * 0.3); ctx.lineTo(-s * 0.12, s * 0.3); ctx.closePath();
  ctx.fillStyle = G2; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  rrPath(-s * 0.3, s * 0.3, s * 0.3, s * 0.46, s * 0.05); ctx.fillStyle = '#8a4b2a'; ctx.fill(); ctx.stroke();
  rrPath(-s * 0.18, s * 0.34, s * 0.18, s * 0.42, s * 0.02); ctx.fillStyle = G1; ctx.fill(); ctx.lineWidth = lw * 0.7; ctx.stroke();
  // mangkuk
  ctx.beginPath(); ctx.moveTo(-s * 0.36, -s * 0.42); ctx.lineTo(s * 0.36, -s * 0.42); ctx.quadraticCurveTo(s * 0.34, s * 0.08, 0, s * 0.12); ctx.quadraticCurveTo(-s * 0.34, s * 0.08, -s * 0.36, -s * 0.42); ctx.closePath();
  const gr = ctx.createLinearGradient(-s * 0.36, 0, s * 0.36, 0); gr.addColorStop(0, G2); gr.addColorStop(0.45, G1); gr.addColorStop(1, G2);
  ctx.fillStyle = gr; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke();
  // bibir mangkuk & kilau
  rrPath(-s * 0.4, -s * 0.48, s * 0.4, -s * 0.38, s * 0.04); ctx.fillStyle = G1; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-s * 0.17, -s * 0.18, s * 0.05, s * 0.15, 0.15, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.fill();
  // bintang di tengah
  polyPath(starPts(s * 0.04, -s * 0.16, s * 0.13, s * 0.06)); ctx.fillStyle = '#fff6c8'; ctx.fill(); ctx.lineWidth = lw * 0.6; ctx.stroke();
  ctx.restore();
  // kilauan berkedip
  if (S.anim) for (let i = 0; i < 3; i++) {
    const q = (ph * 0.35 + i / 3) % 1, a = Math.sin(q * Math.PI), sx = cx + [-0.5, 0.48, 0.3][i] * s, sy = cy + [-0.5, -0.6, 0.05][i] * s;
    polyPath(starPts(sx, sy, s * 0.09 * a, s * 0.03 * a, 4)); ctx.fillStyle = '#fff'; ctx.fill();
  }
}
// isi kotak hasil Ludo saat kamu menang: piala, username besar, lalu waktu & waktu terbaik
function ludWinBlock(o, DX, top) {
  const L = o.ludo, ph = now() / 1000 * 3, ts = 104;
  const pop = S.anim ? easeOutBack(clamp((now() - o.t0) / 700, 0, 1), 2) : 1;
  ludTrophy(DX + ts * 0.5, top + 172, ts * pop, ph);
  const nx = DX + ts + 22;
  let fs = 50; while (fs > 26 && measure(L.name, fs) > 400 - ts) fs -= 2;          // nama panjang tetap muat
  text(L.name, nx, top + 160, fs, YEL, { stroke: 3, align: 'left' });
  // waktu kamu & waktu terbaik (di bawah nama, di atas pesan)
  const y2 = top + 212;
  text(`⏱ ${ludFmt(L.ms)}`, nx, y2, 22, '#fff', { stroke: 2, align: 'left' });
  const bx = nx + measure(`⏱ ${ludFmt(L.ms)}`, 22) + 18;
  if (L.record) text(t('lud_record'), bx, y2, 20, PLAY_C, { stroke: 2, align: 'left' });
  else text(`${t('lud_best')}: ${ludFmt(L.best)}`, bx, y2, 20, '#ffe9a8', { stroke: 2, align: 'left' });
}

// untuk pengujian otomatis
window.__LUD = { LUD, ludoStart, ludRoll, ludMove, ludOptions, ludRollMe, ludTrack, ludSpot };
