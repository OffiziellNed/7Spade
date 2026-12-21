/* Domino (Gaple) — mode keempat Seven Scop (butuh game.js & capsa.js dimuat lebih dulu).
 * Aturan:
 * - 28 batu (0|0 sampai 6|6). Tiap pemain 7 batu, sisanya "tidur" (tidak dipakai).
 * - Pemegang balak 6 (6|6) jalan duluan pakai batu itu. Kalau balak 6 tidur,
 *   pemegang balak tertinggi yang mulai (kalau tidak ada balak: batu terbesar).
 * - Batu harus nyambung dengan angka di ujung kiri atau kanan. Tidak bisa = LEWAT.
 * - Batu habis duluan = menang. Kalau macet (semua lewat), total titik terkecil menang.
 */
'use strict';

// ======================= TEKS =======================
Object.assign(TXT.en, {
  g_domino: '⚃ Domino', h_domino: 'Domino',
  dom_ends: 'ENDS', dom_left: 'LEFT', dom_right: 'RIGHT', dom_sleep: 'sleeping: {n}', dom_hint: 'tap a green tile to play it',
  dom_pass: 'PASS!', dom_double: 'DOUBLE!', dom_win: 'DOMINO!', dom_stuck: 'STUCK!',
  dom_side_t: 'DOMINO', dom_side: 'Where does this tile go?', dom_side_l: '◄ LEFT', dom_side_r: 'RIGHT ►',
  dom_start_free: 'any tile', dom_must: 'start with {tile}', dom_pips: 'pips', dom_tiles: 'tiles',
  dom_log_start: 'Domino {n} players - {name} starts with {tile}',
  dom_log_play: '{name} plays {tile}', dom_log_pass: '{name} passes', dom_log_stuck: 'Stuck! Lowest pips wins',
  dom_log_end: 'Game over! Winner: {name}',
});
Object.assign(TXT.id, {
  g_domino: '⚃ Domino', h_domino: 'Domino',
  dom_ends: 'UJUNG', dom_left: 'KIRI', dom_right: 'KANAN', dom_sleep: 'batu tidur: {n}', dom_hint: 'sentuh batu hijau untuk dimainkan',
  dom_pass: 'LEWAT!', dom_double: 'BALAK!', dom_win: 'DOMINO!', dom_stuck: 'MACET!',
  dom_side_t: 'DOMINO', dom_side: 'Batu ini mau ditaruh di mana?', dom_side_l: '◄ KIRI', dom_side_r: 'KANAN ►',
  dom_start_free: 'batu apa saja', dom_must: 'mulai pakai {tile}', dom_pips: 'titik', dom_tiles: 'batu',
  dom_log_start: 'Domino {n} pemain - {name} mulai pakai {tile}',
  dom_log_play: '{name} main {tile}', dom_log_pass: '{name} lewat', dom_log_stuck: 'Macet! Titik paling sedikit menang',
  dom_log_end: 'Selesai! Menang: {name}',
});

// ======================= DATA =======================
const DOM = { left: [], right: [], first: null, startTile: null, passes: 0, sleep: 0, fly: null, popT: 0, last: null };
const domKey = d => d.a + '|' + d.b;
const domStr = d => `[${d.a}|${d.b}]`;
const domPips = d => d.a + d.b;
const domDbl = d => d.a === d.b;
const domEndL = () => DOM.left.length ? DOM.left[DOM.left.length - 1].out : DOM.first ? DOM.first.a : null;
const domEndR = () => DOM.right.length ? DOM.right[DOM.right.length - 1].out : DOM.first ? DOM.first.b : null;
function domOptions(pi) {
  const hand = ST.players[pi].hand;
  if (!DOM.first) return hand.filter(d => !DOM.startTile || domKey(d) === domKey(DOM.startTile)).map(d => ({ d, side: 'F' }));
  const L = domEndL(), R = domEndR(), res = [];
  for (const d of hand) {
    if (d.a === L || d.b === L) res.push({ d, side: 'L' });
    if ((d.a === R || d.b === R) && !(L === R && res.some(o => o.d === d))) res.push({ d, side: 'R' });
  }
  return res;
}

// ======================= GAMBAR BATU =======================
// batu digambar tegak (lebar = len/2), lalu diputar. angle -PI/2 = mendatar dengan "a" di kiri
const PIP_POS = {
  0: [], 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};
function domPipsDraw(v, cx, cy, s, dim) {
  const d = s * 0.27, r = Math.max(1.6, s * 0.095);
  ctx.fillStyle = dim ? DIM_INK : (v === 1 || v === 4 ? RED : INK);
  for (const [px, py] of PIP_POS[v]) { ctx.beginPath(); ctx.arc(cx + px * d, cy + py * d, r, 0, Math.PI * 2); ctx.fill(); }
}
function drawDomino(cx, cy, len, a, b, angle = 0, { face = FACE, dim = false, shadow = true, back = false, wScale = 1 } = {}) {
  const W = len / 2 * wScale, H = len, r = Math.min(W, H) * 0.22;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(angle);
  if (shadow) {
    ctx.save(); ctx.rotate(-angle); ctx.translate(3.5, 4.5); ctx.rotate(angle);
    rrPath(-W / 2, -H / 2, W / 2, H / 2, r); ctx.fillStyle = INK; ctx.fill(); ctx.restore();
  }
  if (back) {
    rrPath(-W / 2, -H / 2, W / 2, H / 2, r); ctx.fillStyle = PURP; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    if (W > 14) {
      ctx.setLineDash([4, 3]); rrPath(-W / 2 + 5, -H / 2 + 5, W / 2 - 5, H / 2 - 5, r * 0.6); ctx.lineWidth = 2; ctx.strokeStyle = YEL; ctx.stroke(); ctx.setLineDash([]);
      const rr = W * 0.3; polyPath(starPts(0, 0, rr, rr * 0.45)); ctx.fillStyle = YEL; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
    }
    ctx.restore(); return;
  }
  rrPath(-W / 2, -H / 2, W / 2, H / 2, r); ctx.fillStyle = dim ? DIM_FACE : face; ctx.fill();
  ctx.lineWidth = 3; ctx.strokeStyle = dim ? '#4a4a55' : INK; ctx.stroke();
  if (W > 10) {
    ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1.5, W * 0.06); ctx.strokeStyle = dim ? '#8a8a95' : INK;
    ctx.beginPath(); ctx.moveTo(-W / 2 + W * 0.18, 0); ctx.lineTo(W / 2 - W * 0.18, 0); ctx.stroke();
    domPipsDraw(a, 0, -H / 4, W, dim); domPipsDraw(b, 0, H / 4, W, dim);
  }
  ctx.restore();
}

// ======================= POSISI RANTAI DI MEJA =======================
// Batu disambung ujung ke ujung (balak juga sejajar). Kalau mentok di pinggir meja,
// rantai belok lewat 2 batu tegak lalu lanjut ke arah sebaliknya (bentuk ular).
// meja hijau sekarang khusus rantai domino (lawan pindah ke panel bawah), jadi batu bisa tetap besar
const DOM_C = [565, 262], DOM_XMIN = 46, DOM_XMAX = 1084, DOM_YMIN = 30, DOM_YMAX = 492;
// panel bawah: "KARTU KAMU" di kiri + satu kotak per lawan di kanan
const DOM_YOU = [20, 514, 790, 760], DOM_HAND_CX = (DOM_YOU[0] + DOM_YOU[2]) / 2;
function domOppBox(i) {
  const opps = ST.players.length - 1, gap = 12, x0 = DOM_YOU[2] + gap, w = (HAND_BOX[2] - x0 - gap * (opps - 1)) / opps;
  const x1 = x0 + (i - 1) * (w + gap); return [x1, HAND_BOX[1], x1 + w, HAND_BOX[3]];
}
let DOM_LEN = 100;   // ukuran batu di meja (mengecil otomatis kalau rantai sudah terlalu panjang)
const DOM_HAND_LEN = 104;
// semua batu di meja: {d, x, y, a, b, angle}
function domLayoutChain() {
  // pakai batu sebesar mungkin yang masih muat di meja
  for (let L = 100; L >= 50; L -= 4) {
    const out = domLayoutAt(L);
    const fits = c => {
      const hh = c.angle ? L / 4 : L / 2, hw = c.angle ? L / 2 : L / 4;
      return c.y - hh >= DOM_YMIN && c.y + hh <= DOM_YMAX && c.x - hw >= BOARD_BOX[0] + 14 && c.x + hw <= BOARD_BOX[2] - 14;
    };
    if (L === 50 || out.every(fits)) { DOM_LEN = L; return out; }
  }
}
function domLayoutAt(L) {
  const out = [], f = DOM.first; if (!f) return out;
  out.push({ d: f, x: DOM_C[0], y: DOM_C[1], a: f.a, b: f.b, angle: -Math.PI / 2 });
  // lengan kanan belok ke bawah, lengan kiri belok ke atas
  for (const [arm, sgn] of [[DOM.right, 1], [DOM.left, -1]]) {
    let dir = sgn, vs = sgn, y = DOM_C[1], xEnd = DOM_C[0] + sgn * L / 2, mode = 'h', vx = 0, vEdge = 0, vn = 0;
    for (const t of arm) {
      if (mode === 'h' && (dir > 0 ? xEnd + L > DOM_XMAX : xEnd - L < DOM_XMIN)) {
        mode = 'v'; vn = 0; vx = xEnd + dir * L / 4; vEdge = y - vs * L / 4;
      }
      if (mode === 'h') {
        const [a, b] = dir > 0 ? [t.in, t.out] : [t.out, t.in];
        out.push({ d: t.d, x: xEnd + dir * L / 2, y, a, b, angle: -Math.PI / 2 });
        xEnd += dir * L;
      } else {
        const [a, b] = vs > 0 ? [t.in, t.out] : [t.out, t.in];
        out.push({ d: t.d, x: vx, y: vEdge + vs * L / 2, a, b, angle: 0 });
        vEdge += vs * L; vn++;
        if (vn === 2) { mode = 'h'; dir = -dir; y = vEdge - vs * L / 4; xEnd = vx + dir * L / 4; }
      }
    }
  }
  return out;
}
const domSeatPos = i => { const b = domOppBox(i); return [(b[0] + b[2]) / 2, 646]; };
const domSay = i => i === 0 ? [DOM_HAND_CX, 548] : [domSeatPos(i)[0], 560];

// ======================= ALUR GAME =======================
function domStart(n) {
  ST.youY = 556;
  GEN++; tweens = []; stopSound();
  ST.mode = 'domino';
  ST.dialog = null; ST.overlay = null; ST.fly = null; ST.pop = null; ST.hidden = null; ST.fx = []; ST.comics = []; ST.wiggle = {};
  let set = []; for (let a = 0; a <= 6; a++) for (let b = a; b <= 6; b++) set.push({ a: b, b: a });   // a >= b
  set = netShuffled(set);
  ST.players = [];
  for (let i = 0; i < n; i++) ST.players.push({ name: i === 0 ? `P1-${t('you')}` : `PC ${i}`, hand: set.slice(i * 7, i * 7 + 7), dead: [], human: i === 0 });
  netSeatPlayers();
  // siapa mulai: balak 6, atau balak tertinggi, atau batu terbesar
  let who = 0, start = null, best = -1;
  ST.players.forEach((p, i) => p.hand.forEach(d => { const sc = (domDbl(d) ? 100 : 0) + domPips(d) * 2 + d.a * 0.1; if (sc > best) { best = sc; who = i; start = d; } }));
  Object.assign(DOM, { left: [], right: [], first: null, startTile: start, passes: 0, sleep: 28 - n * 7, fly: null, popT: 0, last: null });
  ST.active = true; ST.busy = false; ST.last = null; ST.sort = 'angka'; ST.current = who;
  logLine(t('dom_log_start', { n, name: ST.players[who].name, tile: domStr(start) }));
  dealAnim(DOM_C, i => i === 0 ? [DOM_HAND_CX, CAP_HAND_Y, 52, 104] : [...domSeatPos(i), 26, 52], 'domino', () => { ST.busy = false; domTurn(); });
}

function domTurn() {
  if (!ST.active) return;
  ST.busy = false;
  const pi = ST.current, opts = domOptions(pi);
  refresh();
  if (!opts.length) {                                    // tidak bisa nyambung -> lewat
    ST.busy = true;
    later(dur(pi === 0 ? 700 : 500), () => {
      const [x, y] = domSay(pi);
      comic(x, y, t('dom_pass'), DISC_C, 20); burst(x, y + 20, 7, 'smoke');
      logLine(t('dom_log_pass', { name: ST.players[pi].name }));
      DOM.passes++;
      if (DOM.passes >= ST.players.length) { later(dur(600), () => domEnd(-1)); return; }
      later(dur(450), () => { ST.current = (pi + 1) % ST.players.length; domTurn(); });
    });
    return;
  }
  netTurn(() => later(S.anim ? 750 / mult() : 250, domBot), () => comic(DOM_HAND_CX, 548, t('your_turn'), SKY, 24));
}

function domOrigin(pi, d) {
  if (pi === 0) { const h = ST.hand.find(h => h.d === d); if (h) return [h.x, h.y + h.off, DOM_HAND_LEN, 0]; return [DOM_HAND_CX, CAP_HAND_Y, DOM_HAND_LEN, 0]; }
  const [x, y] = domSeatPos(pi); return [x, y, 48, 0];
}

function domPlay(pi, d, side) {
  netOut(pi, 'play', { d: domKey(d), side });
  const p = ST.players[pi], g = GEN;
  ST.busy = true;
  const from = domOrigin(pi, d);
  p.hand = p.hand.filter(x => x !== d);
  // susun ke rantai (belum terlihat sampai mendarat)
  let entry;
  if (side === 'F') DOM.first = d;
  else {
    const end = side === 'L' ? domEndL() : domEndR();
    entry = { d, in: end, out: d.a === end ? d.b : d.a };
    (side === 'L' ? DOM.left : DOM.right).push(entry);
  }
  const chain = domLayoutChain(), spot = chain.find(c => c.d === d);
  DOM.fly = { d, from, to: [spot.x, spot.y, DOM_LEN, spot.angle], a: spot.a, b: spot.b, back: !p.human, p: 0 };
  DOM.hide = d;
  refresh();
  tween(560, k => { if (DOM.fly) DOM.fly.p = k; }, () => {
    if (g !== GEN) return;
    DOM.fly = null; DOM.hide = null; DOM.last = d; DOM.popT = now();
    DOM.passes = 0;
    burst(spot.x, spot.y, domDbl(d) ? 16 : 9, 'star');
    if (domDbl(d)) comic(spot.x, spot.y - 60, t('dom_double'), PINK, 20);
    if (p.human) playSound(pick(CHEER_SND));
    logLine(t('dom_log_play', { name: p.name, tile: domStr(d) }));
    if (!p.hand.length) { comic(DOM_C[0], DOM_C[1] - 110, t('dom_win'), RED, 32); playSound('boom'); later(dur(900), () => domEnd(pi)); refresh(); return; }
    later(dur(240), () => { ST.current = (pi + 1) % ST.players.length; domTurn(); });
  });
}

function domEnd(winner) {
  ST.active = false; ST.busy = false;
  const pts = ST.players.map(p => p.hand.reduce((a, d) => a + domPips(d), 0));
  let tops;
  if (winner < 0) {                                       // macet: titik paling sedikit menang
    comic(DOM_C[0], DOM_C[1] - 110, t('dom_stuck'), RED, 30);
    logLine(t('dom_log_stuck'));
    const lo = Math.min(...pts); tops = ST.players.map((p, i) => i).filter(i => pts[i] === lo);
  } else tops = [winner];
  updateScores(); refresh();
  const names = tops.map(i => ST.players[i].name).join(', ');
  logLine(t('dom_log_end', { name: names }));
  const humanWin = tops.includes(0);
  const rnd = netRoundWin(tops);
  showOverlay(humanWin ? (tops.length > 1 ? t('wz_tie') + '!' : t('win')) : t('lose'),
    `${t('res_win')}: ${names}${rnd}`,
    ST.players.map((p, i) => `${p.name}: ${p.hand.length} ${t('dom_tiles')}, ${pts[i]} ${t('dom_pips')}`).join('\n'), humanWin);
}

// ======================= OTAK PC =======================
function domBot() {
  if (ST.mode !== 'domino' || !ST.active || ST.busy) return;
  if (ST.dialog) { later(200, domBot); return; }
  const pi = ST.current; if (pi === 0) return;
  const hand = ST.players[pi].hand, opts = domOptions(pi);
  if (!opts.length) { domTurn(); return; }
  // buang batu berat dulu, balak diutamakan; pilih ujung yang angkanya masih kita punya
  const cnt = v => hand.filter(x => x.a === v || x.b === v).length;
  let best = null, bs = -1e9;
  for (const o of opts) {
    let out = null;
    if (o.side !== 'F') { const end = o.side === 'L' ? domEndL() : domEndR(); out = o.d.a === end ? o.d.b : o.d.a; }
    const sc = domPips(o.d) + (domDbl(o.d) ? 4 : 0) + (out !== null ? cnt(out) * 1.5 : 0) + Math.random();
    if (sc > bs) { bs = sc; best = o; }
  }
  domPlay(pi, best.d, best.side);
}

// ======================= PEMAIN =======================
function domHumanTile(d) {
  if (ST.dialog || ST.overlay || !ST.active || ST.busy || ST.current !== 0) return;
  const m = domOptions(0).filter(o => o.d === d);
  if (!m.length) { ST.wiggle[domKey(d)] = now(); return; }
  if (m.length > 1) {
    openDialog({
      title: t('dom_side_t'), msg: t('dom_side'), labels: [t('dom_side_l'), t('dom_side_r')], bw: 190, sel: 0, cancel: -1,
      onChoose: i => { if (i >= 0) domPlay(0, d, i === 0 ? 'L' : 'R'); },
    });
    return;
  }
  domPlay(0, d, m[0].side);
}
function domPointer(x, y, e) {
  for (let i = ST.hand.length - 1; i >= 0; i--) {
    const h = ST.hand[i];
    if (Math.abs(x - h.x) <= h.w / 2 && Math.abs(y - (h.y + h.off)) <= h.h / 2) { domHumanTile(h.d); return; }
  }
  if (e && e.pointerType === 'touch') {
    let best = null, bd = 1e9;
    for (const h of ST.hand) {
      const dx = Math.max(0, Math.abs(x - h.x) - h.w / 2), dy = Math.max(0, Math.abs(y - (h.y + h.off)) - h.h / 2), d = Math.hypot(dx, dy);
      if (d < bd) { bd = d; best = h; }
    }
    if (best && bd <= 14) domHumanTile(best.d);
  }
}

function domLayout() {
  const old = {}; for (const h of ST.hand) if (h.d) old[domKey(h.d)] = h.off;
  ST.hand = [];
  if (!ST.players.length) return;
  const sorted = ST.players[0].hand.slice().sort(ST.sort === 'warna'
    ? (a, b) => b.a - a.a || b.b - a.b
    : (a, b) => domPips(b) - domPips(a) || b.a - a.a);
  const my = ST.active && !ST.busy && ST.current === 0;
  const ok = my ? new Set(domOptions(0).map(o => o.d)) : new Set();
  const hs = COMPACT ? 1.08 : 1, len = DOM_HAND_LEN * hs, w = len / 2, step = w + 22 * hs, n = sorted.length;
  const total = (n - 1) * step + w, off = DOM_HAND_CX - total / 2 + w / 2;
  sorted.forEach((d, i) => ST.hand.push({ d, c: { s: '', r: '' }, x: off + i * step, y: CAP_HAND_Y - 2, w, h: len, len, play: ok.has(d), off: old[domKey(d)] || 0 }));
}

// ======================= GAMBAR LAYAR =======================
function domDrawSeat(i) {
  const p = ST.players[i], [x1, y1, x2, y2] = domOppBox(i), x = (x1 + x2) / 2, y = 646;
  const k = p.hand.length, turn = ST.active && ST.current === i;
  fancyPanel(x1, y1, x2, y2);
  if (turn) {
    const pl = S.anim ? Math.sin(now() / 160) * 1.5 : 0;
    rrPath(x1 + 5 - pl, y1 + 5 - pl, x2 - 5 + pl, y2 - 5 + pl, 18); ctx.lineWidth = 5; ctx.strokeStyle = YEL; ctx.stroke();
  }
  text((turn ? '▶ ' : '') + p.name, x, y1 + 42, 17, turn ? YEL : '#fff', { stroke: 2 });
  const w = 26, h = 52, step = k > 1 ? Math.min(16, (x2 - x1 - 40 - w) / (k - 1)) : 0, tw = (k ? (k - 1) * step : 0) + w, fx = x;
  for (let j = 0; j < k; j++) drawDomino(fx - tw / 2 + w / 2 + j * step, y, h, 0, 0, 0, { back: true });
  text(`🁢 ${k}`, x, y2 - 30, 17, '#fff', { stroke: 2 });
}

function domHalf(cx, cy, s, v, label) {
  rrPath(cx - s / 2 + 3, cy - s / 2 + 4, cx + s / 2 + 3, cy + s / 2 + 4, 10); ctx.fillStyle = INK; ctx.fill();
  rrPath(cx - s / 2, cy - s / 2, cx + s / 2, cy + s / 2, 10); ctx.fillStyle = FACE; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  if (v !== null) domPipsDraw(v, cx, cy, s, false); else text('?', cx, cy, s * 0.5, SLOT);
  text(label, cx, cy + s / 2 + 18, 14, '#fff', { stroke: 2 });
}

function domDrawSide() {
  const cx = CAP_RX;
  text(t('dom_ends'), cx, 50, 20, YEL, { stroke: 2 });
  domHalf(cx - 46, 108, 62, domEndL(), t('dom_left'));
  domHalf(cx + 46, 108, 62, domEndR(), t('dom_right'));
  ctx.strokeStyle = PANEL_LINE; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(RIGHT_BOX[0] + 24, 182); ctx.lineTo(RIGHT_BOX[2] - 24, 182); ctx.stroke();
  text(t('cap_turn'), cx, 210, 18, YEL, { stroke: 2 });
  if (ST.players.length) text(ST.players[ST.current].name, cx, 238, 18, ST.current === 0 ? SKY : '#fff', { stroke: 2 });
  if (!DOM.first && DOM.startTile) text(t('dom_must', { tile: domStr(DOM.startTile) }), cx, 290, 15, PLAY_C, { stroke: 2 });
  text(t('dom_sleep', { n: DOM.sleep }), cx, 460, 14, '#cfe9d8', { stroke: 1.5 });
}

function drawDominoGame(dtf) {
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  fitView(CW, CH, gameArea());
  const [vx0, vy0, vx1, vy1] = visibleBase();
  const gr = ctx.createLinearGradient(0, 0, 0, CH);
  [[0, SKY_TOP], [0.45, SKY_MID], [0.66, SKY_LOW], [0.70, FLOOR], [1, '#2a1c3e']].forEach(([a, c]) => gr.addColorStop(a, c));
  ctx.fillStyle = gr; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  fancyPanel(...BOARD_BOX, PANEL); fancyPanel(...RIGHT_BOX); fancyPanel(...DOM_YOU);   // meja hijau & panel ungu berpola (sama seperti 7 Spade)
  text(youCardsLabel(), YOU_X, 556, 18, YEL, { stroke: 2, align: 'left' });
  text(t('dom_hint'), DOM_YOU[0] + 84, DOM_YOU[3] - 24, 14, '#e0ffe9', { stroke: 1.5, align: 'left' });   // petunjuk di sudut kiri bawah

  // rantai domino
  const chain = domLayoutChain();
  if (!chain.length) text('?', DOM_C[0], DOM_C[1], 60, PANEL_LINE, { stroke: 2 });
  for (const c of chain) {
    if (c.d === DOM.hide) continue;
    let len = DOM_LEN;
    if (c.d === DOM.last && S.anim) { const k = Math.min(1, (now() - DOM.popT) / Math.max(1, dur(420))); len *= 1 + 0.18 * Math.sin(k * Math.PI * 3) * (1 - k); }
    drawDomino(c.x, c.y, len, c.a, c.b, c.angle, { face: c.d === DOM.last ? '#fff3c4' : FACE });
  }
  for (let i = 1; i < ST.players.length; i++) domDrawSeat(i);
  domDrawSide();

  // batu kamu
  const ph = now() / 1000 * 4.5, kSm = 1 - Math.pow(0.55, dtf * 15 / 40);
  let hoverIdx = -1;
  if (!ST.dialog && !ST.overlay && ST.active) {
    const [px, py] = ST.pointer;
    for (let i = ST.hand.length - 1; i >= 0; i--) { const h = ST.hand[i]; if (h.play && Math.abs(px - h.x) <= h.w / 2 && Math.abs(py - (h.y + h.off)) <= h.h / 2) { hoverIdx = i; break; } }
  }
  ST.hand.forEach((h, i) => {
    let target = 0;
    if (h.play) { if (S.bob && S.anim) target -= 3.5 * Math.sin(ph + i * 0.6); if (i === hoverIdx) target -= 14; }
    h.off += (target - h.off) * kSm;
  });
  ST.hand.forEach(h => {
    if (h.d === DOM.hide) return;
    const w0 = ST.wiggle[domKey(h.d)]; let wx = 0;
    if (w0) { const k = (now() - w0) / Math.max(1, dur(360)); if (k >= 1) delete ST.wiggle[domKey(h.d)]; else wx = Math.sin(k * Math.PI * 6) * 7 * (1 - k); }
    drawDomino(h.x + wx, h.y + h.off, h.len, h.d.a, h.d.b, 0, { face: h.play ? PLAY_C : FACE, dim: !ST.active });
  });
  cv.style.cursor = (hoverIdx >= 0 || (ST.dialog && dialogHit(...ST.pointer) >= 0)) ? 'pointer' : '';

  // kotak info kanan bawah
  if (ST.players.length) {
    const p = ST.players[0], x2 = DOM_YOU[2] - 18, x1 = x2 - 210, y1 = DOM_YOU[1] + 22, y2 = y1 + 36, cy = (y1 + y2) / 2;   // skor di sudut kanan atas
    rrPath(x1 + 4, y1 + 5, x2 + 4, y2 + 5, 14); ctx.fillStyle = INK; ctx.fill();
    rrPath(x1, y1, x2, y2, 14); ctx.fillStyle = BAR2; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    text(`🁢 ${p.hand.length}`, x1 + 50, cy, 17, '#fff');
    text(`${p.hand.reduce((a, d) => a + domPips(d), 0)} ${t('dom_pips')}`, x2 - 66, cy, 16, YEL);
  }

  // batu terbang (berputar dari tegak ke posisi di meja)
  const f = DOM.fly;
  if (f) {
    const e = easeInOut(f.p), grow = 1 + 0.2 * Math.sin(Math.PI * e);
    const x = lerp(f.from[0], f.to[0], e), y = lerp(f.from[1], f.to[1], e) - Math.sin(Math.PI * e) * 90;
    const len = lerp(f.from[2], f.to[2], e) * grow, ang = lerp(f.from[3], f.to[3], e);
    if (f.back) {
      const ws = Math.max(0.06, Math.abs(Math.cos(Math.PI * e)));
      drawDomino(x, y, len, f.a, f.b, ang, { back: e < 0.5, wScale: ws });
    } else drawDomino(x, y, len, f.a, f.b, ang);
  }

  drawFx(dtf);
  drawOverlay(dtf);
  drawDialog();
}

// untuk pengujian otomatis
window.__DOM = { DOM, domStart, domOptions, domPlay, domHumanTile, domLayoutChain };
