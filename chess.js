/* Catur — mode Seven Scop (butuh game.js & ludo.js dimuat lebih dulu).
 * Lawan PC (Mudah / Sedang / Sulit) atau 2 pemain gantian di satu perangkat.
 * Aturan lengkap: rokade, en passant, promosi (otomatis jadi Ratu), skak, skakmat, remis
 * (pat / stalemate, bahan tidak cukup, aturan 50 langkah, posisi sama 3x).
 * Papan, panel & waktu memakai gaya yang sama dengan Ludo / Ular Tangga.
 */
'use strict';

Object.assign(TXT.en, {
  g_chess: '♞ Chess', h_chess: 'Chess', ch_vs: 'Opponent', ch_pc: '🤖 PC', ch_2p: '👥 2 Players', ch_lvl: 'Level',
  ch_easy: 'Easy', ch_mid: 'Medium', ch_hard: 'Hard', ch_color: 'Your color', ch_white: '⚪ White', ch_black: '⚫ Black', ch_rand: '🎲 Random',
  ch_check: 'CHECK!', ch_mate: 'CHECKMATE!', ch_draw: 'DRAW', ch_stale: 'Stalemate', ch_mat: 'Not enough pieces', ch_50: '50-move rule',
  ch_rep: 'Same position 3 times', ch_resign: '🏳 RESIGN', ch_undo: '↶ UNDO', ch_think: 'thinking…', ch_tap: 'tap a piece to move',
  ch_resigned: '{name} resigns', ch_matewin: 'Checkmate — {name} wins', ch_wturn: 'White', ch_bturn: 'Black',
  ch_log_start: 'Chess: {w} (white) vs {b} (black)', ch_log_end: 'Game over: {r}', ch_promo: 'QUEEN!',
});
Object.assign(TXT.id, {
  g_chess: '♞ Catur', h_chess: 'Catur', ch_vs: 'Lawan', ch_pc: '🤖 PC', ch_2p: '👥 2 Pemain', ch_lvl: 'Level',
  ch_easy: 'Mudah', ch_mid: 'Sedang', ch_hard: 'Sulit', ch_color: 'Warna kamu', ch_white: '⚪ Putih', ch_black: '⚫ Hitam', ch_rand: '🎲 Acak',
  ch_check: 'SKAK!', ch_mate: 'SKAKMAT!', ch_draw: 'SERI', ch_stale: 'Pat (raja tidak bisa jalan)', ch_mat: 'Bidak tidak cukup', ch_50: 'Aturan 50 langkah',
  ch_rep: 'Posisi sama 3 kali', ch_resign: '🏳 MENYERAH', ch_undo: '↶ ULANG', ch_think: 'berpikir…', ch_tap: 'sentuh bidak untuk jalan',
  ch_resigned: '{name} menyerah', ch_matewin: 'Skakmat — {name} menang', ch_wturn: 'Putih', ch_bturn: 'Hitam',
  ch_log_start: 'Catur: {w} (putih) vs {b} (hitam)', ch_log_end: 'Selesai: {r}', ch_promo: 'RATU!',
});

// ======================= MESIN CATUR =======================
// papan: array 64, indeks = baris*8 + kolom, baris 0 = baris ke-8 (atas, sisi hitam). Huruf besar = putih, kecil = hitam.
const CH_START = 'rnbqkbnrpppppppp' + '.'.repeat(32) + 'PPPPPPPPRNBQKBNR';
const chWhite = p => p !== '.' && p === p.toUpperCase();
const chColor = p => p === '.' ? null : (chWhite(p) ? 'w' : 'b');
const CH_VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const CH_N = [-17, -15, -10, -6, 6, 10, 15, 17], CH_KD = [-9, -8, -7, -1, 1, 7, 8, 9];
const chRow = i => i >> 3, chCol = i => i & 7;
function chNew() {
  return { b: CH_START.split(''), turn: 'w', cs: { K: 1, Q: 1, k: 1, q: 1 }, ep: -1, half: 0, full: 1 };
}
const chKey = s => s.b.join('') + s.turn + (s.cs.K ? 'K' : '') + (s.cs.Q ? 'Q' : '') + (s.cs.k ? 'k' : '') + (s.cs.q ? 'q' : '') + s.ep;
// apakah kotak sq diserang oleh warna by
function chAttacked(b, sq, by) {
  const r = chRow(sq), c = chCol(sq), W = by === 'w';
  // pion
  const pr = W ? r + 1 : r - 1;
  if (pr >= 0 && pr < 8) for (const dc of [-1, 1]) { const cc = c + dc; if (cc >= 0 && cc < 8 && b[pr * 8 + cc] === (W ? 'P' : 'p')) return true; }
  // kuda
  for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
    const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === (W ? 'N' : 'n')) return true;
  }
  // raja
  for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
    if (!dr && !dc) continue; const rr = r + dr, cc = c + dc;
    if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === (W ? 'K' : 'k')) return true;
  }
  // garis lurus & diagonal
  const R = W ? 'R' : 'r', B = W ? 'B' : 'b', Q = W ? 'Q' : 'q';
  for (const [dr, dc, diag] of [[-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0], [-1, -1, 1], [-1, 1, 1], [1, -1, 1], [1, 1, 1]]) {
    let rr = r + dr, cc = c + dc;
    while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
      const p = b[rr * 8 + cc];
      if (p !== '.') { if (p === Q || p === (diag ? B : R)) return true; break; }
      rr += dr; cc += dc;
    }
  }
  return false;
}
const chKingSq = (b, col) => b.indexOf(col === 'w' ? 'K' : 'k');
const chInCheck = (s, col) => chAttacked(s.b, chKingSq(s.b, col), col === 'w' ? 'b' : 'w');
// langkah: {f, t, p (bidak), x (dimakan), pr (promosi), ep (makan en passant), ck (rokade: kotak benteng dari/ke)}
function chPseudo(s) {
  const b = s.b, me = s.turn, W = me === 'w', out = [];
  const add = (f, t, extra) => out.push(Object.assign({ f, t, p: b[f], x: b[t] }, extra || {}));
  for (let f = 0; f < 64; f++) {
    const p = b[f]; if (p === '.' || chColor(p) !== me) continue;
    const r = chRow(f), c = chCol(f), k = p.toLowerCase();
    if (k === 'p') {
      const dir = W ? -1 : 1, r1 = r + dir, last = W ? 0 : 7, startR = W ? 6 : 1;
      if (r1 >= 0 && r1 < 8 && b[r1 * 8 + c] === '.') {
        add(f, r1 * 8 + c, r1 === last ? { pr: W ? 'Q' : 'q' } : null);
        if (r === startR && b[(r + 2 * dir) * 8 + c] === '.') add(f, (r + 2 * dir) * 8 + c, { dbl: 1 });
      }
      for (const dc of [-1, 1]) {
        const cc = c + dc; if (cc < 0 || cc > 7 || r1 < 0 || r1 > 7) continue;
        const t = r1 * 8 + cc, q = b[t];
        if (q !== '.' && chColor(q) !== me) add(f, t, r1 === last ? { pr: W ? 'Q' : 'q' } : null);
        else if (t === s.ep) add(f, t, { ep: r * 8 + cc, x: W ? 'p' : 'P' });
      }
    } else if (k === 'n') {
      for (const [dr, dc] of [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]]) {
        const rr = r + dr, cc = c + dc; if (rr < 0 || rr > 7 || cc < 0 || cc > 7) continue;
        const t = rr * 8 + cc; if (chColor(b[t]) !== me) add(f, t);
      }
    } else if (k === 'k') {
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        if (!dr && !dc) continue; const rr = r + dr, cc = c + dc; if (rr < 0 || rr > 7 || cc < 0 || cc > 7) continue;
        const t = rr * 8 + cc; if (chColor(b[t]) !== me) add(f, t);
      }
      // rokade
      const home = W ? 60 : 4, opp = W ? 'b' : 'w';
      if (f === home && !chAttacked(b, home, opp)) {
        if (s.cs[W ? 'K' : 'k'] && b[home + 1] === '.' && b[home + 2] === '.' && b[home + 3] === (W ? 'R' : 'r')
          && !chAttacked(b, home + 1, opp) && !chAttacked(b, home + 2, opp)) add(f, home + 2, { ck: [home + 3, home + 1] });
        if (s.cs[W ? 'Q' : 'q'] && b[home - 1] === '.' && b[home - 2] === '.' && b[home - 3] === '.' && b[home - 4] === (W ? 'R' : 'r')
          && !chAttacked(b, home - 1, opp) && !chAttacked(b, home - 2, opp)) add(f, home - 2, { ck: [home - 4, home - 1] });
      }
    } else {
      const dirs = k === 'r' ? [[-1, 0], [1, 0], [0, -1], [0, 1]] : k === 'b' ? [[-1, -1], [-1, 1], [1, -1], [1, 1]]
        : [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [-1, 1], [1, -1], [1, 1]];
      for (const [dr, dc] of dirs) {
        let rr = r + dr, cc = c + dc;
        while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
          const t = rr * 8 + cc, q = b[t];
          if (q === '.') add(f, t); else { if (chColor(q) !== me) add(f, t); break; }
          rr += dr; cc += dc;
        }
      }
    }
  }
  return out;
}
function chApply(s, m) {
  const b = s.b.slice(), W = s.turn === 'w';
  b[m.t] = m.pr || b[m.f]; b[m.f] = '.';
  if (m.ep != null) b[m.ep] = '.';
  if (m.ck) { b[m.ck[1]] = b[m.ck[0]]; b[m.ck[0]] = '.'; }
  const cs = Object.assign({}, s.cs);
  if (m.p === 'K') cs.K = cs.Q = 0; if (m.p === 'k') cs.k = cs.q = 0;
  for (const sq of [m.f, m.t]) { if (sq === 63) cs.K = 0; if (sq === 56) cs.Q = 0; if (sq === 7) cs.k = 0; if (sq === 0) cs.q = 0; }
  return { b, turn: W ? 'b' : 'w', cs, ep: m.dbl ? (m.f + m.t) / 2 : -1,
    half: (m.p.toLowerCase() === 'p' || m.x !== '.') ? 0 : s.half + 1, full: s.full + (W ? 0 : 1) };
}
function chLegal(s) { return chPseudo(s).filter(m => !chInCheck(chApply(s, m), s.turn)); }
function chInsufficient(b) {
  const rest = b.filter(p => p !== '.' && p.toLowerCase() !== 'k');
  if (!rest.length) return true;
  if (rest.length === 1 && 'nNbB'.includes(rest[0])) return true;
  return false;
}

// ======================= OTAK PC =======================
// nilai posisi bidak (sudut pandang putih, baris 0 = atas). Sederhana tapi cukup untuk main santai.
const CH_PST = {
  p: [0, 0, 0, 0, 0, 0, 0, 0, 50, 50, 50, 50, 50, 50, 50, 50, 10, 10, 20, 30, 30, 20, 10, 10, 5, 5, 10, 25, 25, 10, 5, 5, 0, 0, 0, 20, 20, 0, 0, 0, 5, -5, -10, 0, 0, -10, -5, 5, 5, 10, 10, -20, -20, 10, 10, 5, 0, 0, 0, 0, 0, 0, 0, 0],
  n: [-50, -40, -30, -30, -30, -30, -40, -50, -40, -20, 0, 0, 0, 0, -20, -40, -30, 0, 10, 15, 15, 10, 0, -30, -30, 5, 15, 20, 20, 15, 5, -30, -30, 0, 15, 20, 20, 15, 0, -30, -30, 5, 10, 15, 15, 10, 5, -30, -40, -20, 0, 5, 5, 0, -20, -40, -50, -40, -30, -30, -30, -30, -40, -50],
  b: [-20, -10, -10, -10, -10, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 10, 10, 5, 0, -10, -10, 5, 5, 10, 10, 5, 5, -10, -10, 0, 10, 10, 10, 10, 0, -10, -10, 10, 10, 10, 10, 10, 10, -10, -10, 5, 0, 0, 0, 0, 5, -10, -20, -10, -10, -10, -10, -10, -10, -20],
  r: [0, 0, 0, 0, 0, 0, 0, 0, 5, 10, 10, 10, 10, 10, 10, 5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, -5, 0, 0, 0, 0, 0, 0, -5, 0, 0, 0, 5, 5, 0, 0, 0],
  q: [-20, -10, -10, -5, -5, -10, -10, -20, -10, 0, 0, 0, 0, 0, 0, -10, -10, 0, 5, 5, 5, 5, 0, -10, -5, 0, 5, 5, 5, 5, 0, -5, 0, 0, 5, 5, 5, 5, 0, -5, -10, 5, 5, 5, 5, 5, 0, -10, -10, 0, 5, 0, 0, 0, 0, -10, -20, -10, -10, -5, -5, -10, -10, -20],
  k: [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20],
};
function chEval(s) {            // nilai untuk pemain yang sedang jalan
  let v = 0;
  for (let i = 0; i < 64; i++) {
    const p = s.b[i]; if (p === '.') continue;
    const k = p.toLowerCase(), W = p !== k;
    const sc = CH_VAL[k] + CH_PST[k][W ? i : (7 - chRow(i)) * 8 + chCol(i)];
    v += W ? sc : -sc;
  }
  return s.turn === 'w' ? v : -v;
}
const chOrder = ms => ms.sort((a, b) => ((b.x !== '.' ? CH_VAL[b.x.toLowerCase()] * 10 - CH_VAL[b.p.toLowerCase()] : 0) + (b.pr ? 800 : 0))
  - ((a.x !== '.' ? CH_VAL[a.x.toLowerCase()] * 10 - CH_VAL[a.p.toLowerCase()] : 0) + (a.pr ? 800 : 0)));
let CH_NODES = 0;
function chQuiet(s, a, bt, d) {
  CH_NODES++;
  const stand = chEval(s);
  if (d <= 0 || stand >= bt) return stand;
  if (stand > a) a = stand;
  for (const m of chOrder(chPseudo(s).filter(m => m.x !== '.'))) {
    const n = chApply(s, m); if (chInCheck(n, s.turn)) continue;
    const v = -chQuiet(n, -bt, -a, d - 1);
    if (v >= bt) return v; if (v > a) a = v;
  }
  return a;
}
function chSearch(s, depth, a, bt, ply) {
  CH_NODES++;
  if (depth <= 0) return chQuiet(s, a, bt, 4);
  const ms = chOrder(chLegal(s));
  if (!ms.length) return chInCheck(s, s.turn) ? -100000 + ply : 0;
  if (s.half >= 100) return 0;
  let best = -Infinity;
  for (const m of ms) {
    const v = -chSearch(chApply(s, m), depth - 1, -bt, -a, ply + 1);
    if (v > best) best = v; if (v > a) a = v; if (a >= bt) break;
  }
  return best;
}
// level: 0 mudah, 1 sedang, 2 sulit
function chBestMove(s, level) {
  const ms = chOrder(chLegal(s)); if (!ms.length) return null;
  const depth = [1, 2, 3][level], noise = [120, 25, 0][level];
  CH_NODES = 0;
  let best = null, bv = -Infinity;
  for (const m of ms) {
    let v = -chSearch(chApply(s, m), depth - 1, -Infinity, Infinity, 1);
    v += noise ? (Math.random() - 0.5) * noise : 0;           // level mudah/sedang: kadang pilih langkah yang kurang bagus
    // hindari mengulang posisi (remis) kalau sedang unggul
    if (CHS.rep[chKey(chApply(s, m))] >= 2 && chEval(s) > 50) v -= 300;
    if (v > bv) { bv = v; best = m; }
  }
  return best;
}

// ======================= ALUR GAME =======================
const CHS = { s: null, hist: [], rep: {}, sel: -1, moves: [], last: null, anim: null, flip: false, vsPC: true, level: 1, human: 'w',
  cap: { w: [], b: [] }, result: null, thinking: false, checkT0: 0 };
let CH_CFG = { vs: 'pc', level: 1, color: 'w' };
let CH_BOARD = [332, 37, 1028, 733];
const CH_FRAME = 16;
const chSq = () => (CH_BOARD[2] - CH_BOARD[0]) / 8;
// kotak papan -> tengah di layar (dibalik kalau kamu main hitam)
function chXY(i) {
  let r = chRow(i), c = chCol(i); if (CHS.flip) { r = 7 - r; c = 7 - c; }
  const q = chSq(); return [CH_BOARD[0] + (c + 0.5) * q, CH_BOARD[1] + (r + 0.5) * q];
}
function chAt(x, y) {
  const q = chSq(); let c = Math.floor((x - CH_BOARD[0]) / q), r = Math.floor((y - CH_BOARD[1]) / q);
  if (c < 0 || c > 7 || r < 0 || r > 7) return -1;
  if (CHS.flip) { r = 7 - r; c = 7 - c; }
  return r * 8 + c;
}
// pemain l -> warna. l = 0 selalu kamu (lawan PC) / P1 (2 pemain = putih)
const chColorOf = l => l === 0 ? CHS.human : (CHS.human === 'w' ? 'b' : 'w');
const chPlayerOf = col => col === CHS.human ? 0 : 1;

function chessStart() {
  GEN++; tweens = []; stopSound();
  ST.mode = 'chess';
  ST.dialog = null; ST.overlay = null; ST.fly = null; ST.pop = null; ST.hidden = null; ST.fx = []; ST.comics = []; ST.wiggle = {}; ST.emos = [];
  const cfg = CH_CFG;
  CHS.vsPC = cfg.vs !== '2p'; CHS.level = cfg.level;
  CHS.human = CHS.vsPC ? (cfg.color === 'r' ? (Math.random() < 0.5 ? 'w' : 'b') : cfg.color) : 'w';
  CHS.flip = CHS.vsPC && CHS.human === 'b';
  ST.players = [
    { name: `P1-${t('you')}`, hand: [], dead: [], human: true },
    { name: CHS.vsPC ? 'PC' : 'P2', hand: [], dead: [], human: !CHS.vsPC },
  ];
  if (typeof netSeatPlayers === 'function') netSeatPlayers();
  // papan persegi + bingkai kayu, panel PEMAIN & GILIRAN menempel di kiri-kanan (seperti Ludo)
  const size = 696, cx = LUD_C[0], PW = 226, GAP = 16;
  CH_BOARD = [cx - size / 2, (CH - size) / 2, cx + size / 2, (CH + size) / 2];
  LUD_LEFT[2] = CH_BOARD[0] - CH_FRAME - GAP; LUD_LEFT[0] = LUD_LEFT[2] - PW;
  LUD_RIGHT[0] = CH_BOARD[2] + CH_FRAME + GAP + 6; LUD_RIGHT[2] = LUD_RIGHT[0] + PW;
  LUD_DICE[0] = (LUD_RIGHT[0] + LUD_RIGHT[2]) / 2;
  LUD.arms = [0, 1]; LUD.k = 4; LUD.tok = [[], []];
  Object.assign(CHS, { s: chNew(), hist: [], rep: {}, sel: -1, moves: [], last: null, anim: null, cap: { w: [], b: [] }, result: null, thinking: false, checkT0: 0, aiTok: 0 });
  CHS.rep[chKey(CHS.s)] = 1;
  LUD.t0 = now(); LUD.tEnd = 0;
  ST.active = true; ST.busy = false; ST.hand = [];
  ST.current = chPlayerOf('w');
  logLine(t('ch_log_start', { w: ST.players[chPlayerOf('w')].name, b: ST.players[chPlayerOf('b')].name }));
  refresh();
  ST.busy = true;
  later(dur(600) + 120, () => { ST.busy = false; chTurn(); });
}
const chBotTurn = () => CHS.vsPC && CHS.s.turn !== CHS.human;
function chTurn() {
  if (!ST.active) return;
  ST.current = chPlayerOf(CHS.s.turn);
  refresh();
  if (chBotTurn()) {
    CHS.thinking = true; const tok = ++CHS.aiTok, g = GEN;
    later(dur(450) + 150, () => {
      if (g !== GEN || tok !== CHS.aiTok || !ST.active) return;
      const m = chBestMove(CHS.s, CHS.level);
      CHS.thinking = false;
      if (m) chDo(m);
    });
  }
}
function chDo(m) {
  const s = CHS.s, mover = s.turn, g = GEN;
  CHS.hist.push({ s, cap: { w: CHS.cap.w.slice(), b: CHS.cap.b.slice() }, last: CHS.last, rep: Object.assign({}, CHS.rep) });
  CHS.sel = -1; CHS.moves = [];
  ST.busy = true;
  const from = chXY(m.f), to = chXY(m.t);
  CHS.anim = { p: m.p, from, to, t: 0, hide: m.f };
  const fin = () => {
    if (g !== GEN) return;
    CHS.anim = null;
    if (m.x !== '.') { CHS.cap[mover].push(m.x); burst(to[0], to[1], 8, 'star'); }
    CHS.s = chApply(s, m); CHS.last = { f: m.f, t: m.t, t0: now() };
    const k = chKey(CHS.s); CHS.rep[k] = (CHS.rep[k] || 0) + 1;
    ludTok(0, true);
    if (m.x !== '.') playSound(chPlayerOf(mover) === 0 || !CHS.vsPC ? 'yes' : 'hiihuu');
    if (m.pr) comic(to[0], to[1] - 50, t('ch_promo'), YEL, 22);
    ST.busy = false;
    chAfter();
  };
  if (!S.anim) { fin(); return; }
  tween(230, k => { if (CHS.anim) CHS.anim.t = k; }, fin);
}
function chAfter() {
  const s = CHS.s, ms = chLegal(s), check = chInCheck(s, s.turn);
  if (!ms.length) {
    if (check) { chEnd(chPlayerOf(s.turn === 'w' ? 'b' : 'w'), t('ch_mate')); return; }
    chEnd(-1, t('ch_stale')); return;
  }
  if (chInsufficient(s.b)) { chEnd(-1, t('ch_mat')); return; }
  if (s.half >= 100) { chEnd(-1, t('ch_50')); return; }
  if (CHS.rep[chKey(s)] >= 3) { chEnd(-1, t('ch_rep')); return; }
  if (check) {
    CHS.checkT0 = now();
    const [x, y] = chXY(chKingSq(s.b, s.turn)); comic(x, y - 54, t('ch_check'), RED, 24);
  }
  chTurn();
}
function chBestGet(k) { try { return (JSON.parse(localStorage.getItem('sevenScop.chessBest') || '{}'))[k] || 0; } catch (e) { return 0; } }
function chBestSet(k, ms) { try { const o = JSON.parse(localStorage.getItem('sevenScop.chessBest') || '{}'); o[k] = Math.round(ms); localStorage.setItem('sevenScop.chessBest', JSON.stringify(o)); } catch (e) { } }
// w = pemain pemenang (0/1), -1 = seri
function chEnd(w, reason) {
  ST.active = false; ST.busy = false; CHS.thinking = false; CHS.aiTok++; CHS.sel = -1; CHS.moves = [];
  CHS.result = { w, reason };
  LUD.tEnd = now();
  const ms = LUD.tEnd - LUD.t0;
  logLine(t('ch_log_end', { r: reason }));
  refresh();
  if (w < 0) { showOverlay(t('ch_draw'), reason, '', false, '🤝'); return; }
  const name = ST.players[w].name, iWin = !CHS.vsPC || w === 0;
  const key = CHS.vsPC ? 'pc' + CHS.level : '2p';
  let best = chBestGet(key), record = false;
  if (iWin && (!best || ms < best)) { record = true; best = ms; chBestSet(key, ms); }
  showOverlay(iWin ? t('win') : t('lose'), reason, '', iWin, `🏆 ${name}`);
  if (ST.overlay && iWin) ST.overlay.ludo = { name, ms, best, record };
}
function chResign() {
  if (!ST.active || ST.overlay || ST.dialog) return;
  const loser = CHS.vsPC ? 0 : chPlayerOf(CHS.s.turn);
  openDialog({ title: t('ch_resign'), msg: t('ch_resigned', { name: ST.players[loser].name }) + '?', labels: [t('ch_resign').replace('🏳 ', ''), t('ka_cancel')], sel: 1, cancel: 1, bw: 170,
    onChoose: c => { if (c === 0) chEnd(1 - loser, t('ch_resigned', { name: ST.players[loser].name })); } });
}
function chUndo() {
  if (!ST.active || ST.busy || CHS.anim || !CHS.hist.length || ST.dialog) return;
  // lawan PC: mundur sampai giliran kamu lagi (2 langkah); 2 pemain: 1 langkah
  let n = CHS.vsPC ? (CHS.s.turn === CHS.human ? 2 : 1) : 1;
  CHS.aiTok++; CHS.thinking = false;
  let h = null;
  while (n-- > 0 && CHS.hist.length) h = CHS.hist.pop();
  if (!h) return;
  CHS.s = h.s; CHS.cap = h.cap; CHS.last = h.last; CHS.rep = h.rep; CHS.sel = -1; CHS.moves = [];
  refresh();
  chTurn();
}

// ======================= INPUT =======================
// tombol di panel GILIRAN (koordinat dasar)
const chBtns = () => {
  const [x1, , x2, y2] = LUD_RIGHT, cx = (x1 + x2) / 2;
  return { undo: [cx, y2 - 150, 170, 48], resign: [cx, y2 - 88, 170, 48] };
};
const chHitBtn = (x, y, [cx, cy, w, h]) => Math.abs(x - cx) <= w / 2 && Math.abs(y - cy) <= h / 2;
function chPointer(x, y) {
  if (!ST.active || ST.overlay || ST.dialog) return;
  const B = chBtns();
  if (chHitBtn(x, y, B.undo)) { chUndo(); return; }
  if (chHitBtn(x, y, B.resign)) { chResign(); return; }
  if (ST.busy || CHS.anim || chBotTurn()) return;
  const sq = chAt(x, y); if (sq < 0) { CHS.sel = -1; CHS.moves = []; return; }
  const p = CHS.s.b[sq];
  if (CHS.sel >= 0) {
    const m = CHS.moves.find(m => m.t === sq);
    if (m) { chDo(m); return; }
  }
  if (p !== '.' && chColor(p) === CHS.s.turn) {
    if (CHS.sel === sq) { CHS.sel = -1; CHS.moves = []; return; }
    CHS.sel = sq; CHS.moves = chLegal(CHS.s).filter(m => m.f === sq);
    ludTok(0, false);
  } else { CHS.sel = -1; CHS.moves = []; }
}
function chKey2(e) { return false; }
function chEmoPos(l) {
  const top = LUD_LEFT[1] + 74, rh = 150;
  return [LUD_LEFT[2] + 52, top + l * rh + (rh - 8) / 2, EMO_SC, 'l'];
}

// ======================= GAMBAR BIDAK =======================
// bentuk bidak dalam satuan -50..50 (alas di +40), digambar dengan isi + garis tepi tebal gaya kartun
const CH_SHAPE = {
  p: c => { c.moveTo(-16, 22); c.quadraticCurveTo(-12, 4, -7, -2); c.lineTo(7, -2); c.quadraticCurveTo(12, 4, 16, 22); c.closePath();
    c.moveTo(13, -16); c.arc(0, -16, 13, 0, Math.PI * 2); },
  r: c => { c.moveTo(-16, 22); c.lineTo(-14, -14); c.lineTo(14, -14); c.lineTo(16, 22); c.closePath();
    c.moveTo(-22, -14); c.lineTo(-22, -34); c.lineTo(-13, -34); c.lineTo(-13, -26); c.lineTo(-4, -26); c.lineTo(-4, -34); c.lineTo(4, -34); c.lineTo(4, -26);
    c.lineTo(13, -26); c.lineTo(13, -34); c.lineTo(22, -34); c.lineTo(22, -14); c.closePath(); },
  b: c => { c.moveTo(-15, 22); c.quadraticCurveTo(-10, 8, -8, 0); c.lineTo(8, 0); c.quadraticCurveTo(10, 8, 15, 22); c.closePath();
    c.moveTo(0, -34); c.bezierCurveTo(16, -22, 16, -6, 9, 0); c.lineTo(-9, 0); c.bezierCurveTo(-16, -6, -16, -22, 0, -34); c.closePath();
    c.moveTo(5, -38); c.arc(0, -38, 5, 0, Math.PI * 2); },
  n: c => { c.moveTo(18, 22); c.lineTo(20, -4); c.quadraticCurveTo(18, -26, 4, -34); c.lineTo(2, -42); c.lineTo(-5, -34);
    c.quadraticCurveTo(-18, -28, -27, -12); c.quadraticCurveTo(-30, -4, -24, -1); c.quadraticCurveTo(-16, 0, -8, -6);
    c.quadraticCurveTo(-16, 6, -17, 22); c.closePath(); },
  q: c => { c.moveTo(-19, 22); c.lineTo(-27, -20); c.lineTo(-12, -6); c.lineTo(-6, -28); c.lineTo(0, -8); c.lineTo(6, -28); c.lineTo(12, -6);
    c.lineTo(27, -20); c.lineTo(19, 22); c.closePath();
    for (const [x, y] of [[-27, -24], [-6, -32], [6, -32], [27, -24]]) { c.moveTo(x + 5, y); c.arc(x, y, 5, 0, Math.PI * 2); } },
  k: c => { c.moveTo(-19, 22); c.lineTo(-24, -10); c.quadraticCurveTo(0, -22, 24, -10); c.lineTo(19, 22); c.closePath();
    c.moveTo(-4, -16); c.lineTo(-4, -26); c.lineTo(-11, -26); c.lineTo(-11, -33); c.lineTo(-4, -33); c.lineTo(-4, -41); c.lineTo(4, -41);
    c.lineTo(4, -33); c.lineTo(11, -33); c.lineTo(11, -26); c.lineTo(4, -26); c.lineTo(4, -16); c.closePath(); },
};
function chPiece(p, x, y, size, lift = 0) {
  const k = p.toLowerCase(), W = p !== k, sc = size / 100;
  const fill = W ? '#fbf6e9' : '#3b3152', line = W ? 'rgba(42,27,61,0.25)' : 'rgba(255,255,255,0.18)';
  ctx.save(); ctx.translate(x, y);
  // bayangan
  ctx.beginPath(); ctx.ellipse(3 * sc, 40 * sc, 30 * sc, 8 * sc, 0, 0, Math.PI * 2); ctx.fillStyle = 'rgba(20,10,30,0.28)'; ctx.fill();
  ctx.translate(0, -lift); ctx.scale(sc, sc);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // alas
  const base = () => { ctx.beginPath(); rrPathCtx(-28, 24, 28, 38, 6); };
  base(); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); CH_SHAPE[k](ctx); ctx.fillStyle = fill; ctx.fill('nonzero'); ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.stroke();
  // detail kecil
  ctx.lineWidth = 2.5; ctx.strokeStyle = line; ctx.beginPath();
  if (k === 'b') { ctx.moveTo(-3, -24); ctx.lineTo(5, -14); }
  if (k === 'n') { ctx.moveTo(-6, -22); ctx.arc(-8, -22, 2.5, 0, Math.PI * 2); }
  if (k === 'k' || k === 'q') { ctx.moveTo(-20, 8); ctx.lineTo(20, 8); }
  if (k === 'r') { ctx.moveTo(-15, 0); ctx.lineTo(15, 0); }
  ctx.stroke();
  if (k === 'n') { ctx.beginPath(); ctx.arc(-8, -22, 3, 0, Math.PI * 2); ctx.fillStyle = W ? INK : '#fbf6e9'; ctx.fill(); }
  // kilau
  ctx.beginPath(); ctx.ellipse(-8, k === 'p' ? -20 : 6, 4, 7, -0.4, 0, Math.PI * 2); ctx.fillStyle = W ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.16)'; ctx.fill();
  ctx.restore();
}
// rrPath versi tanpa beginPath (dipakai di dalam transformasi bidak)
function rrPathCtx(x1, y1, x2, y2, r) {
  ctx.moveTo(x1 + r, y1); ctx.lineTo(x2 - r, y1); ctx.quadraticCurveTo(x2, y1, x2, y1 + r); ctx.lineTo(x2, y2 - r); ctx.quadraticCurveTo(x2, y2, x2 - r, y2);
  ctx.lineTo(x1 + r, y2); ctx.quadraticCurveTo(x1, y2, x1, y2 - r); ctx.lineTo(x1, y1 + r); ctx.quadraticCurveTo(x1, y1, x1 + r, y1); ctx.closePath();
}

// ======================= GAMBAR PAPAN & PANEL =======================
const CH_LIGHT = '#f1e2bc', CH_DARK = '#4e7d45';
function chDrawBoard() {
  const [x1, y1, x2, y2] = CH_BOARD, q = chSq(), s = CHS.s;
  woodFrame(x1, y1, x2, y2, CH_FRAME, 22);
  ctx.save(); rrPath(x1, y1, x2, y2, 10); ctx.clip();
  for (let i = 0; i < 64; i++) {
    const [cx, cy] = chXY(i), dark = (chRow(i) + chCol(i)) % 2 === 1;
    ctx.fillStyle = dark ? CH_DARK : CH_LIGHT; ctx.fillRect(cx - q / 2, cy - q / 2, q + 0.5, q + 0.5);
    // kilau ubin
    ctx.fillStyle = dark ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.45)'; ctx.fillRect(cx - q / 2, cy - q / 2, q, 3);
    ctx.fillStyle = 'rgba(40,25,10,0.10)'; ctx.fillRect(cx - q / 2, cy + q / 2 - 3, q, 3);
  }
  // langkah terakhir
  if (CHS.last) for (const i of [CHS.last.f, CHS.last.t]) { const [cx, cy] = chXY(i); ctx.fillStyle = 'rgba(255,217,61,0.38)'; ctx.fillRect(cx - q / 2, cy - q / 2, q, q); }
  // bidak terpilih
  if (CHS.sel >= 0) { const [cx, cy] = chXY(CHS.sel); ctx.fillStyle = 'rgba(143,227,255,0.55)'; ctx.fillRect(cx - q / 2, cy - q / 2, q, q); }
  // raja yang sedang diskak
  if (ST.active && chInCheck(s, s.turn)) {
    const [cx, cy] = chXY(chKingSq(s.b, s.turn)), pulse = S.anim ? 0.45 + 0.2 * Math.sin(now() / 160) : 0.55;
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, q * 0.7); g.addColorStop(0, `rgba(255,60,80,${pulse})`); g.addColorStop(1, 'rgba(255,60,80,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - q / 2, cy - q / 2, q, q);
  }
  // bayangan lembut di tepi papan
  const vg = ctx.createRadialGradient((x1 + x2) / 2, (y1 + y2) / 2, (x2 - x1) * 0.3, (x1 + x2) / 2, (y1 + y2) / 2, (x2 - x1) * 0.75);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(60,40,10,0.18)'); ctx.fillStyle = vg; ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
  ctx.restore();
  rrPath(x1, y1, x2, y2, 10); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  // huruf & angka koordinat di pinggir kotak
  for (let k = 0; k < 8; k++) {
    const file = 'abcdefgh'[CHS.flip ? 7 - k : k], rank = String(CHS.flip ? k + 1 : 8 - k);
    const dkF = (7 + k) % 2 === 1, dkR = k % 2 === 1;
    text(file, x1 + (k + 1) * q - 8, y2 - 9, 13, dkF ? CH_LIGHT : CH_DARK, { stroke: 0 });
    text(rank, x1 + 8, y1 + k * q + 11, 13, dkR ? CH_LIGHT : CH_DARK, { stroke: 0 });
  }
  // titik langkah yang boleh
  for (const m of CHS.moves) {
    const [cx, cy] = chXY(m.t);
    if (s.b[m.t] !== '.' || m.ep != null) { ctx.beginPath(); ctx.arc(cx, cy, q * 0.44, 0, Math.PI * 2); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(42,27,61,0.45)'; ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(cx, cy, q * 0.14, 0, Math.PI * 2); ctx.fillStyle = 'rgba(42,27,61,0.35)'; ctx.fill(); }
  }
  // bidak
  for (let i = 0; i < 64; i++) {
    const p = s.b[i]; if (p === '.' || (CHS.anim && CHS.anim.hide === i)) continue;
    const [cx, cy] = chXY(i);
    let lift = 0;
    if (i === CHS.sel && S.anim) lift = 6 + 3 * Math.sin(now() / 140);
    if (CHS.last && CHS.last.t === i && S.anim) { const k = Math.min(1, (now() - CHS.last.t0) / 360); lift += Math.sin(k * Math.PI) * 8 * (1 - k); }
    chPiece(p, cx, cy + q * 0.02, q * 0.86, lift);
  }
  const a = CHS.anim;
  if (a) {
    const e = easeInOut(a.t), x = lerp(a.from[0], a.to[0], e), y = lerp(a.from[1], a.to[1], e) - Math.sin(Math.PI * e) * q * 0.35;
    chPiece(a.p, x, y + q * 0.02, q * 0.9);
  }
}
// bidak yang dimakan oleh warna col, digambar kecil berjajar
function chCaptured(col, x, y, w) {
  const list = CHS.cap[col].slice().sort((a, b) => CH_VAL[b.toLowerCase()] - CH_VAL[a.toLowerCase()]);
  const sz = 24, step = Math.min(17, (w - sz) / Math.max(1, list.length - 1));
  list.forEach((p, i) => chPiece(p, x + sz / 2 + i * step, y, sz));
}
const chMaterial = col => CHS.cap[col].reduce((a, p) => a + CH_VAL[p.toLowerCase()], 0);
function chDrawLeft() {
  const [x1, y1, x2] = LUD_LEFT;
  text(t('lud_players'), (x1 + x2) / 2, y1 + 44, 20, YEL, { stroke: 2 });
  const top = y1 + 74, rh = 150;
  [0, 1].forEach(l => {
    const col = chColorOf(l), p = ST.players[l], y = top + l * rh, turn = ST.active && CHS.s.turn === col;
    rrPath(x1 + 14 + 3, y + 4, x2 - 14 + 3, y + rh - 14 + 4, 16); ctx.fillStyle = INK; ctx.fill();
    rrPath(x1 + 14, y, x2 - 14, y + rh - 14, 16); ctx.fillStyle = turn ? '#3a2d63' : BAR2; ctx.fill();
    ctx.lineWidth = turn ? 4 : 3; ctx.strokeStyle = turn ? YEL : INK; ctx.stroke();
    chPiece(col === 'w' ? 'K' : 'k', x1 + 46, y + 40, 46);
    text((turn ? '▶ ' : '') + p.name, x1 + 76, y + 30, 16, turn ? YEL : (l === 0 ? SKY : '#fff'), { stroke: 2, align: 'left' });
    text(t(col === 'w' ? 'ch_wturn' : 'ch_bturn'), x1 + 76, y + 54, 14, '#e0d8ff', { stroke: 1.5, align: 'left' });
    chCaptured(col, x1 + 26, y + 98, x2 - x1 - 92);
    const adv = chMaterial(col) - chMaterial(col === 'w' ? 'b' : 'w');
    if (adv > 0) text('+' + Math.round(adv / 100), x2 - 36, y + 98, 20, PLAY_C, { stroke: 2 });
  });
}
function chDrawRight() {
  const [x1, y1, x2, y2] = LUD_RIGHT, cx = (x1 + x2) / 2, s = CHS.s;
  text(t('lud_turn'), cx, y1 + 50, 20, YEL, { stroke: 2 });
  const col = s.turn, l = chPlayerOf(col), nm = ST.players[l].name;
  chPiece(col === 'w' ? 'K' : 'k', cx, y1 + 150, 110, S.anim && ST.active ? 4 + 4 * Math.sin(now() / 260) : 0);
  text(nm, cx, y1 + 232, 19, l === 0 ? SKY : '#fff', { stroke: 2 });
  let status = '';
  if (ST.active) {
    if (chInCheck(s, s.turn)) status = t('ch_check');
    else if (CHS.thinking) status = t('ch_think');
    else if (!chBotTurn()) status = t('ch_tap');
  } else if (CHS.result) status = CHS.result.reason;
  text(status, cx, y1 + 266, status === t('ch_check') ? 24 : 14, status === t('ch_check') ? RED : '#e0ffe9', { stroke: 1.5 });
  if (CHS.vsPC) text(`${t('ch_lvl')}: ${t(['ch_easy', 'ch_mid', 'ch_hard'][CHS.level])}`, cx, y1 + 300, 14, '#e0d8ff', { stroke: 1.5 });
  // tombol ULANG & MENYERAH
  const B = chBtns();
  const btn = ([bx, by, bw, bh], lab, fill, on) => {
    ctx.globalAlpha = on ? 1 : 0.45;
    rrPath(bx - bw / 2 + 4, by - bh / 2 + 5, bx + bw / 2 + 4, by + bh / 2 + 5, 14); ctx.fillStyle = INK; ctx.fill();
    rrPath(bx - bw / 2, by - bh / 2, bx + bw / 2, by + bh / 2, 14); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke();
    text(lab, bx, by + 1, 17, INK, { stroke: 0 });
    ctx.globalAlpha = 1;
  };
  btn(B.undo, t('ch_undo'), SKY, ST.active && CHS.hist.length > 0 && !ST.busy);
  btn(B.resign, t('ch_resign'), PINK, ST.active);
}
function drawChessGame(dtf) {
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  fitView(CW, CH, gameArea());
  const [vx0, vy0, vx1, vy1] = visibleBase();
  const gr = ctx.createLinearGradient(0, 0, 0, CH);
  [[0, SKY_TOP], [0.45, SKY_MID], [0.66, SKY_LOW], [0.70, FLOOR], [1, '#2a1c3e']].forEach(([a, c]) => gr.addColorStop(a, c));
  ctx.fillStyle = gr; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  fancyPanel(...LUD_LEFT); fancyPanel(...LUD_RIGHT);
  if (CHS.s && ST.players.length === 2) { chDrawBoard(); chDrawLeft(); chDrawRight(); }
  const [px, py] = ST.pointer, B = chBtns();
  let hand = false;
  if (!ST.dialog && !ST.overlay && ST.active) {
    if (chHitBtn(px, py, B.resign) || (chHitBtn(px, py, B.undo) && CHS.hist.length)) hand = true;
    else if (!ST.busy && !chBotTurn()) { const sq = chAt(px, py); if (sq >= 0 && (chColor(CHS.s.b[sq]) === CHS.s.turn || CHS.moves.some(m => m.t === sq))) hand = true; }
  }
  cv.style.cursor = (hand || (ST.dialog && dialogHit(px, py) >= 0)) ? 'pointer' : '';
  drawFx(dtf); drawOverlay(dtf); drawDialog();
}

// untuk pengujian otomatis
window.__CH = { CHS, chNew, chLegal, chApply, chBestMove, chInCheck, chKey };
