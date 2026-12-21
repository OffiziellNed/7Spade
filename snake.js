/* Snakes & Ladders (Ular Tangga) — mode Seven Scop (butuh game.js & ludo.js dimuat lebih dulu). 2 sampai 4 pemain, TANPA ronde.
 * Aturan:
 * - Semua bidak mulai di luar papan (posisi 0). Kocok dadu, jalan sebanyak angka dadu.
 * - Berhenti di kaki tangga = naik ke ujung tangga. Berhenti di kepala ular = turun ke ekor ular.
 * - Dadu 6 = kocok lagi.
 * - Kotak 100 harus pas. Kelebihan = mundur sisa langkahnya.
 * - Siapa yang duluan sampai kotak 100 = MENANG.
 * Tampilan memakai panel, dadu & bidak yang sama dengan Ludo (LUD_LEFT / LUD_RIGHT / LUD_DICE / ludPawn / ludDice).
 */
'use strict';

Object.assign(TXT.en, {
  g_snake: '🐍 Snakes & Ladders', h_snake: 'Snakes & Ladders',
  sn_up: 'LADDER!', sn_down: 'SSSNAKE!', sn_bounce: 'BOUNCE!', sn_six: 'SIX!', sn_again: 'ROLL AGAIN!',
  sn_log_start: 'Snakes & Ladders {n} players - {name} rolls first', sn_log_roll: '{name} rolls {v}',
  sn_log_up: '{name} climbs a ladder {a} → {b}', sn_log_down: '{name} is bitten by a snake {a} → {b}', sn_log_end: 'Game over! Winner: {name}',
  sn_square: 'Square',
});
Object.assign(TXT.id, {
  g_snake: '🐍 Snakes & Ladders', h_snake: 'Snakes & Ladders',
  sn_up: 'NAIK TANGGA!', sn_down: 'DIGIGIT ULAR!', sn_bounce: 'MUNDUR!', sn_six: 'ENAM!', sn_again: 'KOCOK LAGI!',
  sn_log_start: 'Snakes & Ladders {n} pemain - {name} mengocok duluan', sn_log_roll: '{name} dapat {v}',
  sn_log_up: '{name} naik tangga {a} → {b}', sn_log_down: '{name} digigit ular {a} → {b}', sn_log_end: 'Selesai! Menang: {name}',
  sn_square: 'Kotak',
});

// ======================= PAPAN =======================
const SN_LADDERS = { 4: 14, 9: 31, 20: 38, 28: 84, 40: 59, 51: 67, 63: 81, 71: 91 };
// ular: kepala -> [ekor, warna]
const SN_SNAKE = { 17: [7, 0], 47: [26, 1], 49: [34, 2], 62: [19, 3], 87: [24, 4], 95: [76, 6], 99: [78, 7] };
const SN_SNAKES = Object.fromEntries(Object.entries(SN_SNAKE).map(([a, [b]]) => [a, b]));
const SN_SNAKE_COL = [['#43aa5b', '#2b7a3d'], ['#e76f51', '#a8432c'], ['#9b5de5', '#6a32b0'], ['#f4a261', '#c0742f'],
  ['#2a9df4', '#1a6aa8'], ['#e63946', '#a3202c'], ['#80b918', '#557a10'], ['#ff6fb5', '#c2407f']];
const SN_FRAME = 16;                  // tebal bingkai kayu
const SN = { pos: [], hop: null, slide: null, last: null, winner: -1 };
let SN_BOARD = [320, 25, 1040, 745];
const snCs = () => (SN_BOARD[2] - SN_BOARD[0]) / 10;
function snCell(n) {                                     // kotak 1..100 -> titik tengah. 0 = di bawah kotak 1 (start)
  const cs = snCs();
  if (n <= 0) return [SN_BOARD[0] + cs * 0.5, SN_BOARD[3] - cs * 0.5];
  const r = Math.floor((n - 1) / 10); let c = (n - 1) % 10; if (r % 2) c = 9 - c;
  return [SN_BOARD[0] + (c + 0.5) * cs, SN_BOARD[3] - (r + 0.5) * cs];
}
// titik pada badan ular (kepala a -> ekor b), u 0..1
function snSnakePt(a, b, u) {
  const [x1, y1] = snCell(a), [x2, y2] = snCell(b), dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L, ny = dx / L, amp = Math.min(snCs() * 0.55, L * 0.16), waves = Math.max(1.5, Math.round(L / (snCs() * 2.2)) + 0.5);
  const w = Math.sin(u * Math.PI * waves) * amp * Math.sin(u * Math.PI);
  return [x1 + dx * u + nx * w, y1 + dy * u + ny * w];
}

// ======================= ALUR GAME =======================
function snakeStart(n) {
  GEN++; tweens = []; stopSound();
  ST.mode = 'snake';
  ST.dialog = null; ST.overlay = null; ST.fly = null; ST.pop = null; ST.hidden = null; ST.fx = []; ST.comics = []; ST.wiggle = {}; ST.emos = [];
  ST.players = [];
  for (let i = 0; i < n; i++) ST.players.push({ name: i === 0 ? `P1-${t('you')}` : `PC ${i}`, hand: [], dead: [], human: i === 0 });
  if (typeof netSeatPlayers === 'function') netSeatPlayers();
  // papan persegi setinggi area, panel PEMAIN & GILIRAN menempel di kiri-kanannya (seperti Ludo 4 pemain)
  const size = 696, cx = LUD_C[0], PW = 226, GAP = 16;            // papan sedikit lebih kecil: ruang untuk bingkai kayu
  SN_BOARD = [cx - size / 2, (CH - size) / 2, cx + size / 2, (CH + size) / 2];
  LUD_LEFT[2] = SN_BOARD[0] - SN_FRAME - GAP; LUD_LEFT[0] = LUD_LEFT[2] - PW;
  LUD_RIGHT[0] = SN_BOARD[2] + SN_FRAME + GAP + 6; LUD_RIGHT[2] = LUD_RIGHT[0] + PW;
  LUD_DICE[0] = (LUD_RIGHT[0] + LUD_RIGHT[2]) / 2;
  LUD.arms = ST.players.map((_, l) => [0, 1, 2, 3][typeof ludGlobal === 'function' ? ludGlobal(l) : l]);
  LUD.k = 4; LUD.tok = ST.players.map(() => []);
  Object.assign(LUD, { die: 6, phase: 'roll', sixes: 0, roll: null, hop: null, opts: [], seq: 0, last: null, winner: -1, popT: now() });
  Object.assign(SN, { pos: ST.players.map(() => 0), rk: null, ry: null, hop: null, slide: null, last: null, winner: -1 });
  ST.active = true; ST.busy = false; ST.last = null; ST.hand = [];
  LUD.t0 = now(); LUD.tEnd = 0;
  ST.current = typeof netStarter === 'function' ? netStarter(n) : 0;
  logLine(t('sn_log_start', { n, name: ST.players[ST.current].name }));
  refresh();
  ST.busy = true;
  later(dur(700) + 150, () => { ST.busy = false; snTurn(); });
}

function snTurn() {
  if (!ST.active) return;
  ST.busy = false; LUD.phase = 'roll'; LUD.seq++;
  refresh();
  const c = ludCtl(ST.current);
  if (c === 'bot') later(dur(650) + 120, snBot);
  else if (c === 'me') comic(LUD_DICE[0], LUD_DICE[1] - 112, t('your_turn'), SKY, 22);
}
function snBot() {
  if (ST.mode !== 'snake' || !ST.active || ST.busy) return;
  if (ST.dialog) { later(200, snBot); return; }
  if (ludCtl(ST.current) !== 'bot' || LUD.phase !== 'roll') return;
  snRoll(ST.current, 1 + Math.floor(Math.random() * 6));
}
function snRollMe() {
  if (!ST.active || ST.busy || ST.overlay || ST.dialog || ST.current !== 0 || LUD.phase !== 'roll' || ludCtl(0) !== 'me') return;
  snRoll(0, 1 + Math.floor(Math.random() * 6));
}
function snRoll(pi, v) {
  if (typeof netOut === 'function') netOut(pi, 'roll', { v });
  ST.busy = true; LUD.phase = 'anim'; LUD.seq++;
  const g = GEN, p = ST.players[pi];
  LUD.roll = { t0: now(), v, ms: dur(1250), dir: Math.random() < 0.5 ? -1 : 1, hit: 0 };
  ludDiceSfx(LUD.roll.ms);
  later(LUD.roll.ms + 40, () => {
    if (g !== GEN) return;
    LUD.roll = null; LUD.die = v; LUD.popT = now();
    logLine(t('sn_log_roll', { name: p.name, v }));
    if (v === 6) { comic(LUD_DICE[0], LUD_DICE[1] - 100, t('sn_six'), PINK, 24); burst(LUD_DICE[0], LUD_DICE[1], 10, 'star'); if (pi === 0) playSound('yes'); }
    snMove(pi, v);
  });
}
// jalan kotak demi kotak (kelebihan dari 100 = mundur), lalu cek tangga / ular
function snMove(pi, v) {
  const g = GEN, from = SN.pos[pi];
  // kelebihan: langkah setelah 100 berbalik arah
  const fixed = []; let cur = from, dir = 1;
  for (let i = 0; i < v; i++) { if (cur === 100) dir = -1; cur += dir; fixed.push(cur); }
  const bounced = fixed.includes(100) && fixed[fixed.length - 1] !== 100;
  let i = 0;
  const step = () => {
    if (g !== GEN) return;
    if (i >= fixed.length) { SN.hop = null; snLand(pi, bounced); return; }
    const s0 = SN.pos[pi], s1 = fixed[i++];
    SN.hop = { p: pi, a: snCell(s0), b: snCell(s1), t: 0 };
    SN.pos[pi] = s1;
    const n = i;
    if (!S.anim) { step(); return; }
    tween(150, x => { if (SN.hop) SN.hop.t = x; }, () => { if (g === GEN) { ludTok(n - 1, n === fixed.length); step(); } });
  };
  step();
}
function snLand(pi, bounced) {
  const g = GEN, p = ST.players[pi], s = SN.pos[pi], [x, y] = snCell(s);
  SN.last = { p: pi, t0: now() };
  if (bounced) comic(x, y - 50, t('sn_bounce'), DISC_C, 20);
  if (s === 100) { burst(x, y, 16, 'star'); later(dur(500) + 80, () => snEnd(pi)); refresh(); return; }
  const up = SN_LADDERS[s], down = SN_SNAKES[s];
  if (up || down) {
    const to = up || down, ms = dur(up ? 900 : 1100);
    if (up) { comic(x, y - 54, t('sn_up'), PLAY_C, 24); burst(x, y, 10, 'star'); if (p.human) playSound('yes'); logLine(t('sn_log_up', { name: p.name, a: s, b: to })); }
    else { comic(x, y - 54, t('sn_down'), RED, 24); burst(x, y, 12, 'smoke'); playSound('hiihuu'); logLine(t('sn_log_down', { name: p.name, a: s, b: to })); }
    SN.slide = { p: pi, from: s, to, up: !!up, t: 0 };
    const fin = () => { if (g !== GEN) return; SN.slide = null; SN.pos[pi] = to; SN.last = { p: pi, t0: now() }; refresh(); later(dur(260) + 40, () => snNext(pi)); };
    if (!ms) { fin(); return; }
    later(dur(380), () => tween(ms, k => { if (SN.slide) SN.slide.t = k; }, fin));
    refresh();
    return;
  }
  refresh();
  later(dur(260) + 40, () => snNext(pi));
}
function snNext(pi) {
  if (!ST.active) return;
  if (LUD.die === 6) {
    if (ludCtl(pi) === 'me') comic(LUD_DICE[0], LUD_DICE[1] + 100, t('sn_again'), YEL, 18);
    snTurn(); return;
  }
  ST.current = (pi + 1) % ST.players.length;
  snTurn();
}
function snBestGet(n) { try { return (JSON.parse(localStorage.getItem('sevenScop.snakeBest') || '{}'))[n] || 0; } catch (e) { return 0; } }
function snBestSet(n, ms) { try { const o = JSON.parse(localStorage.getItem('sevenScop.snakeBest') || '{}'); o[n] = Math.round(ms); localStorage.setItem('sevenScop.snakeBest', JSON.stringify(o)); } catch (e) { } }
function snEnd(w) {
  ST.active = false; ST.busy = false; LUD.phase = 'end'; SN.winner = w; LUD.seq++;
  const name = ST.players[w].name;
  logLine(t('sn_log_end', { name }));
  refresh();
  const on = typeof NET !== 'undefined' && NET.on;
  if (on) NET.final = true;
  LUD.tEnd = now();
  const ms = LUD.tEnd - LUD.t0, n = ST.players.length;
  let best = snBestGet(n), record = false;
  if (w === 0 && (!best || ms < best)) { record = true; best = ms; snBestSet(n, ms); }
  showOverlay(w === 0 ? t('win') : t('lose'), '', '', w === 0, `🏆 ${name}`);
  if (ST.overlay) ST.overlay.ludo = { name, ms, best, record };
  if (on) NET.final = false;
}

function snPointer(x, y) {
  const [dx, dy] = LUD_DICE, hs = LUD_DICE_S / 2 + 20;
  if (Math.abs(x - dx) <= hs && Math.abs(y - dy) <= hs + 60) snRollMe();
}
function snKey(e) { if (e.key === 'Enter' || e.key === ' ') { snRollMe(); return true; } return false; }

// ======================= GAMBAR =======================
const SN_CELL_A = ['#fff4d6', '#ffe3ad'], SN_CELL_B = ['#e8f6ff', '#c9e8ff'];
function snDrawBoard() {
  const [x1, y1, x2, y2] = SN_BOARD, cs = snCs();
  // bayangan + bingkai kayu walnut (sama seperti Ludo)
  const F = SN_FRAME;
  rrPath(x1 - F + 7, y1 - F + 8, x2 + F + 7, y2 + F + 8, 26); ctx.fillStyle = INK; ctx.fill();
  const wood = ctx.createLinearGradient(x1 - F, y1 - F, x2 + F, y2 + F);
  wood.addColorStop(0, '#8a5530'); wood.addColorStop(0.5, '#6b3d20'); wood.addColorStop(1, '#4e2a14');
  rrPath(x1 - F, y1 - F, x2 + F, y2 + F, 26); ctx.fillStyle = wood; ctx.fill(); ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.stroke();
  ctx.save(); rrPath(x1 - F, y1 - F, x2 + F, y2 + F, 26); ctx.clip();
  ctx.strokeStyle = 'rgba(30,12,4,0.18)'; ctx.lineWidth = 1;
  for (let k = 0; k < 26; k++) { const yy = y1 - F + (k + 0.5) * ((y2 - y1 + 2 * F) / 26); ctx.beginPath(); ctx.moveTo(x1 - F, yy); ctx.bezierCurveTo(x1 + (x2 - x1) / 3, yy + 4 * Math.sin(k), x1 + 2 * (x2 - x1) / 3, yy - 4 * Math.cos(k), x2 + F, yy); ctx.stroke(); }
  ctx.restore();
  rrPath(x1 - F + 3, y1 - F + 3, x2 + F - 3, y2 + F - 3, 23); ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(255,220,170,0.25)'; ctx.stroke();
  ctx.save(); rrPath(x1, y1, x2, y2, 18); ctx.clip();
  for (let n = 1; n <= 100; n++) {
    const r = Math.floor((n - 1) / 10), [cx, cy] = snCell(n), alt = (r + Math.floor((n - 1) % 10)) % 2;
    const pal = r % 2 ? SN_CELL_B : SN_CELL_A;
    ctx.fillStyle = pal[alt]; ctx.fillRect(cx - cs / 2, cy - cs / 2, cs + 0.5, cs + 0.5);
    // kilau ubin: tepi atas terang, tepi bawah sedikit gelap
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(cx - cs / 2, cy - cs / 2, cs, 3);
    ctx.fillStyle = 'rgba(90,60,20,0.08)'; ctx.fillRect(cx - cs / 2, cy + cs / 2 - 3, cs, 3);
  }
  // bayangan lembut di tepi papan
  const vg = ctx.createRadialGradient((x1 + x2) / 2, (y1 + y2) / 2, (x2 - x1) * 0.3, (x1 + x2) / 2, (y1 + y2) / 2, (x2 - x1) * 0.75);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(90,60,20,0.14)');
  ctx.fillStyle = vg; ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
  ctx.restore();
  // garis kotak tipis
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(42,27,61,0.12)'; ctx.beginPath();
  for (let i = 1; i < 10; i++) { ctx.moveTo(x1 + i * cs, y1); ctx.lineTo(x1 + i * cs, y2); ctx.moveTo(x1, y1 + i * cs); ctx.lineTo(x2, y1 + i * cs); }
  ctx.stroke();
  rrPath(x1, y1, x2, y2, 18); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  // nomor kotak
  for (let n = 1; n <= 100; n++) {
    const [cx, cy] = snCell(n);
    text(String(n), cx - cs / 2 + 7, cy - cs / 2 + 12, 13, 'rgba(42,27,61,0.55)', { align: 'left' });
  }
  // START & FINISH
  { const [cx, cy] = snCell(1); text('START', cx, cy + cs * 0.3, 11, '#2b7a3d', { stroke: 0 }); }
  { const [cx, cy] = snCell(100); ludStar(cx, cy, cs * 0.3, YEL); }
  for (const a in SN_LADDERS) snDrawLadder(+a, SN_LADDERS[a]);
  for (const a in SN_SNAKE) snDrawSnake(+a, SN_SNAKE[a][0], SN_SNAKE_COL[SN_SNAKE[a][1]]);
}
function snDrawLadder(a, b) {
  const [xa, ya] = snCell(a), [xb, yb] = snCell(b), cs = snCs();
  const dx = xb - xa, dy = yb - ya, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux, w = cs * 0.18;
  const ext = cs * 0.18, sx = xa - ux * ext, sy = ya - uy * ext, ex = xb + ux * ext, ey = yb + uy * ext;
  // bayangan
  ctx.lineCap = 'round';
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx + nx * w * s + 4, sy + ny * w * s + 5); ctx.lineTo(ex + nx * w * s + 4, ey + ny * w * s + 5); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(20,10,40,0.28)'; ctx.stroke(); }
  // anak tangga
  const nR = Math.max(3, Math.round(L / (cs * 0.34)));
  for (let k = 1; k < nR; k++) {
    const q = k / nR, px = sx + (ex - sx) * q, py = sy + (ey - sy) * q;
    ctx.beginPath(); ctx.moveTo(px - nx * w, py - ny * w); ctx.lineTo(px + nx * w, py + ny * w);
    ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#e0a463'; ctx.stroke();
  }
  // tiang
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sx + nx * w * s, sy + ny * w * s); ctx.lineTo(ex + nx * w * s, ey + ny * w * s);
    ctx.lineWidth = 11; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 6.5; ctx.strokeStyle = '#c47a35'; ctx.stroke();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.stroke();
  }
}
function snDrawSnake(a, b, [col, dark]) {
  const cs = snCs(), N = 40, pts = [];
  for (let k = 0; k <= N; k++) pts.push(snSnakePt(a, b, k / N));
  const W = cs * 0.3;
  // badan meruncing ke ekor: digambar per ruas
  const seg = (lw, colr, off = 0) => {
    for (let k = 0; k < N; k++) {
      const w = lw * (1 - 0.72 * (k / N));
      ctx.beginPath(); ctx.moveTo(pts[k][0] + off, pts[k][1] + off * 1.2); ctx.lineTo(pts[k + 1][0] + off, pts[k + 1][1] + off * 1.2);
      ctx.lineWidth = w; ctx.strokeStyle = colr; ctx.lineCap = 'round'; ctx.stroke();
    }
  };
  seg(W + 6, 'rgba(20,10,40,0.3)', 4);
  seg(W + 6, INK);
  seg(W, col);
  // belang
  for (let k = 3; k < N - 1; k += 3) {
    const w = W * (1 - 0.72 * (k / N)) * 0.42;
    ctx.beginPath(); ctx.arc(pts[k][0], pts[k][1], w, 0, Math.PI * 2); ctx.fillStyle = dark; ctx.fill();
  }
  // kepala
  const [hx, hy] = pts[0], [nx2, ny2] = pts[2], ang = Math.atan2(hy - ny2, hx - nx2), hr = W * 0.78;
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang);
  // lidah
  ctx.beginPath(); ctx.moveTo(hr * 0.8, 0); ctx.lineTo(hr * 1.6, 0); ctx.lineTo(hr * 1.9, -hr * 0.25); ctx.moveTo(hr * 1.6, 0); ctx.lineTo(hr * 1.9, hr * 0.25);
  ctx.lineWidth = 2.5; ctx.strokeStyle = RED; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, 0, hr * 1.15, hr * 0.92, 0, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.arc(hr * 0.3, s * hr * 0.42, hr * 0.3, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2; ctx.stroke();
    ctx.beginPath(); ctx.arc(hr * 0.38, s * hr * 0.42, hr * 0.14, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
  }
  ctx.restore();
}
function snDrawPawns() {
  const cs = snCs(), r = cs * 0.27, groups = {};
  ST.players.forEach((_, p) => {
    if ((SN.hop && SN.hop.p === p) || (SN.slide && SN.slide.p === p)) return;
    const s = SN.pos[p]; (groups[s] = groups[s] || []).push(p);
  });
  const list = [];
  for (const s in groups) {
    const g = groups[s], [x, y] = snCell(+s), m = g.length;
    g.forEach((p, i) => list.push({ p, x: x + (m > 1 ? (i - (m - 1) / 2) * r * 0.85 : 0), y: y + (m > 1 ? (i % 2 ? -4 : 4) : 0) }));
  }
  list.sort((a, b) => a.y - b.y);
  for (const o of list) {
    let sc = 1;
    if (SN.last && SN.last.p === o.p && S.anim) { const q = Math.min(1, (now() - SN.last.t0) / 420); sc = 1 + 0.25 * Math.sin(q * Math.PI * 2.5) * (1 - q); }
    ludPawn(o.x, o.y, r * sc, ludColor(o.p), LUD_DARK[ludArm(o.p)]);
  }
  const h = SN.hop;
  if (h) {
    const e = easeInOut(h.t), x = lerp(h.a[0], h.b[0], e), y = lerp(h.a[1], h.b[1], e) - Math.sin(Math.PI * e) * cs * 0.55;
    ludPawn(x, y, r * 1.08, ludColor(h.p), LUD_DARK[ludArm(h.p)]);
  }
  const sl = SN.slide;
  if (sl) {
    let x, y;
    if (sl.up) { const e = easeInOut(sl.t), [xa, ya] = snCell(sl.from), [xb, yb] = snCell(sl.to); x = lerp(xa, xb, e); y = lerp(ya, yb, e); }
    else [x, y] = snSnakePt(sl.from, sl.to, easeInOut(sl.t));
    ludPawn(x, y, r * 1.1, ludColor(sl.p), LUD_DARK[ludArm(sl.p)]);
  }
}
// urutan di panel PEMAIN: kotak tertinggi di atas. Pindah posisinya meluncur halus.
function snRank() {
  const ord = ST.players.map((_, i) => i).sort((a, b) => SN.pos[b] - SN.pos[a] || (SN.rk ? SN.rk[a] - SN.rk[b] : a - b));
  const rk = []; ord.forEach((p, k) => rk[p] = k); SN.rk = rk;
  if (!SN.ry || SN.ry.length !== rk.length) SN.ry = rk.slice();
  const f = S.anim ? 0.14 : 1;
  SN.ry = SN.ry.map((y, i) => Math.abs(rk[i] - y) < 0.01 ? rk[i] : y + (rk[i] - y) * f);
  return SN.ry;
}
const snRowH = () => { const top = LUD_LEFT[1] + 74; return [top, Math.min(104, (LUD_LEFT[3] - 90 - top) / Math.max(1, ST.players.length))]; };
function snEmoPos(l) {
  const [top, rh] = snRowH(), ry = SN.ry ? SN.ry[l] : l;
  return [LUD_LEFT[2] + 52, top + ry * rh + (rh - 8) / 2, EMO_SC, 'l'];
}
function snDrawLeft() {
  const [x1, y1, x2] = LUD_LEFT;
  text(t('lud_players'), (x1 + x2) / 2, y1 + 44, 20, YEL, { stroke: 2 });
  const [top, rh] = snRowH(), ry = snRank();
  // yang sedang pindah digambar terakhir (di atas)
  const order = ST.players.map((_, i) => i).sort((a, b) => Math.abs(ry[a] - SN.rk[a]) - Math.abs(ry[b] - SN.rk[b]));
  for (const i of order) {
    const p = ST.players[i], y = top + ry[i] * rh, turn = ST.active && ST.current === i, col = ludColor(i);
    rrPath(x1 + 14 + 3, y + 4, x2 - 14 + 3, y + rh - 8 + 4, 16); ctx.fillStyle = INK; ctx.fill();
    rrPath(x1 + 14, y, x2 - 14, y + rh - 8, 16); ctx.fillStyle = turn ? '#3a2d63' : BAR2; ctx.fill();
    ctx.lineWidth = turn ? 4 : 3; ctx.strokeStyle = turn ? YEL : INK; ctx.stroke();
    const cy = y + (rh - 8) / 2;
    ludPawn(x1 + 44, cy + 2, Math.min(17, rh * 0.2), col, LUD_DARK[ludArm(i)]);
    text((turn ? '▶ ' : '') + p.name, x1 + 70, cy - 13, 16, turn ? YEL : (i === 0 ? SKY : '#fff'), { stroke: 2, align: 'left' });
    // bar kemajuan pendek + angka kotak besar di kanan
    const bx1 = x1 + 72, bx2 = x2 - 82, by = cy + 16, pr = SN.pos[i] / 100;
    rrPath(bx1, by - 5, bx2, by + 5, 5); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fill();
    if (pr > 0) { rrPath(bx1, by - 5, bx1 + Math.max(10, (bx2 - bx1) * pr), by + 5, 5); ctx.fillStyle = col; ctx.fill(); }
    rrPath(bx1, by - 5, bx2, by + 5, 5); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
    text(String(SN.pos[i]), x2 - 46, cy + 3, 34, turn ? YEL : '#fff', { stroke: 3 });
  }
}
function drawSnakeGame(dtf) {
  // ludDrawRight dipakai ulang (giliran + dadu + tombol KOCOK). Kotak bawahnya menunjukkan kotak kamu.
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  fitView(CW, CH, gameArea());
  const [vx0, vy0, vx1, vy1] = visibleBase();
  const gr = ctx.createLinearGradient(0, 0, 0, CH);
  [[0, SKY_TOP], [0.45, SKY_MID], [0.66, SKY_LOW], [0.70, FLOOR], [1, '#2a1c3e']].forEach(([a, c]) => gr.addColorStop(a, c));
  ctx.fillStyle = gr; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  fancyPanel(...LUD_LEFT); fancyPanel(...LUD_RIGHT);                // panel ungu berpola seperti game lain
  if (ST.players.length && SN.pos.length === ST.players.length) {
    snDrawBoard();
    snDrawPawns();
    snDrawLeft();
    ludDrawRight();
  }
  const [px, py] = ST.pointer;
  const hand = !ST.dialog && !ST.overlay && ST.active && ST.current === 0 && !ST.busy && LUD.phase === 'roll'
    && Math.abs(px - LUD_DICE[0]) < LUD_DICE_S / 2 + 20 && Math.abs(py - LUD_DICE[1]) < LUD_DICE_S / 2 + 80;
  cv.style.cursor = (hand || (ST.dialog && dialogHit(px, py) >= 0)) ? 'pointer' : '';
  drawFx(dtf);
  drawOverlay(dtf);
  drawDialog();
}
