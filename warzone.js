/* War Zone — mode ketiga Seven Scop (butuh game.js & capsa.js dimuat lebih dulu).
 * Aturan:
 * - Tiap pemain pegang 13 kartu, main 13 ronde.
 * - Tiap ronde semua pemain mengeluarkan 1 kartu tertutup, lalu dibuka bersamaan.
 * - Kartu terbesar menang ronde (+1 bintang). Urutan seperti Capsa:
 *   3 < 4 < … < K < A < 2, dan kalau angkanya sama: ♠ > ♥ > ♣ > ♦ (tidak mungkin seri).
 * - Setelah 13 ronde, bintang terbanyak menang.
 */
'use strict';

// ======================= TEKS =======================
Object.assign(TXT.en, {
  g_warzone: '♣ War Zone', h_warzone: 'War Zone',
  wz_round: 'ROUND {r}/{t}', wz_score: 'STARS', wz_pick: 'PICK 1 CARD!', wz_hint: 'tap 1 card to throw it in',
  wz_war: 'WAR!', wz_wins: '{name} WINS!', wz_wait: 'wait…', wz_your: 'your move!', wz_tie: 'TIE',
  wz_log_start: 'War Zone {n} players - 13 rounds, highest card wins',
  wz_log_round: 'Round {r}: {name} wins with {card}', wz_log_end: 'Game over! Winner: {name} ({s}⭐)',
});
Object.assign(TXT.id, {
  g_warzone: '♣ War Zone', h_warzone: 'War Zone',
  wz_round: 'RONDE {r}/{t}', wz_score: 'BINTANG', wz_pick: 'PILIH 1 KARTU!', wz_hint: 'sentuh 1 kartu untuk dikeluarkan',
  wz_war: 'WAR!', wz_wins: '{name} MENANG!', wz_wait: 'tunggu…', wz_your: 'giliranmu!', wz_tie: 'SERI',
  wz_log_start: 'War Zone {n} pemain - 13 ronde, kartu terbesar menang',
  wz_log_round: 'Ronde {r}: {name} menang pakai {card}', wz_log_end: 'Selesai! Menang: {name} ({s}⭐)',
});

// ======================= STATE =======================
const WZ_ROUNDS = 13, WZ_W = 74, WZ_H = 104;
const WZ = { round: 1, scores: [], slots: [], phase: 'idle', winner: -1, flipK: 0, fly: [], hist: [] };
// letak kartu tiap pemain di meja (dekat kursinya)
function wzSlot(i) {
  if (i === 0) return [565, 372];
  const s = capSeat(i);
  if (s[1] < 150) return [565, 192];                 // atas
  return s[0] < 565 ? [395, 275] : [735, 275];       // kiri / kanan
}
const wzSay = i => i === 0 ? [CAP_HAND_CX, 548] : [capSeat(i)[0], capSeat(i)[1] - 70];
function wzOrigin(pi, card) {
  if (pi === 0) { const h = ST.hand.find(h => cardKey(h.c) === cardKey(card)); if (h) return [h.x, h.y + h.off, h.w, h.h]; return [CAP_HAND_CX, CAP_HAND_Y, HAND_W, HAND_H]; }
  return [...capSeat(pi), 34, 48];
}
const wzDest = pi => pi === 0 ? [HAND_BOX[2] - 133, HAND_BOX[3] - 32, 40, 56] : [...capSeat(pi), 34, 48];

// ======================= KARTU TERBANG =======================
function wzFlyMany(items, ms, onDone) {
  const n = items.length, lag = n > 1 ? Math.min(0.14, 0.6 / n) : 0, total = 1 + lag * (n - 1), g = GEN;
  WZ.fly = items.map(it => ({ ...it, p: 0, prev: [it.from[0], it.from[1]], arc: Math.min(110, Math.hypot(it.to[0] - it.from[0], it.to[1] - it.from[1]) * 0.28) }));
  tween(ms + 50 * (n - 1), k => WZ.fly.forEach((f, i) => f.p = clamp(k * total - i * lag, 0, 1)), () => { if (g !== GEN) return; WZ.fly = []; onDone(); });
}
function wzDrawFly(dtf) {
  for (const f of WZ.fly) {
    const e = easeInOut(f.p), grow = 1 + 0.22 * Math.sin(Math.PI * e);
    const x = lerp(f.from[0], f.to[0], e), y = lerp(f.from[1], f.to[1], e) - Math.sin(Math.PI * e) * f.arc;
    const w = lerp(f.from[2], f.to[2], e) * grow, h = lerp(f.from[3], f.to[3], e) * grow;
    const vx = x - f.prev[0], vy = y - f.prev[1], d = Math.hypot(vx, vy), sp = d / Math.max(dtf, 0.05);
    if (sp > 3 && d > 0 && f.p > 0 && f.p < 0.95) {
      const ux = -vx / d, uy = -vy / d, L = Math.min(32, sp * 3);
      ctx.lineCap = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff';
      for (const kk of [-1, 1]) {
        const bx = x + ux * (w * 0.5 + 6) - uy * kk * h * 0.22, by = y + uy * (h * 0.3 + 6) + ux * kk * h * 0.22;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + ux * L, by + uy * L); ctx.stroke();
      }
    }
    f.prev = [x, y];
    if (f.faceDown) drawBack(x, y, w, h); else drawCard(x, y, w, h, f.card, { mode: e > 0.75 ? 'big' : 'full' });
  }
}

// ======================= ALUR GAME =======================
function wzStart(n) {
  GEN++; tweens = []; stopSound();
  ST.mode = 'warzone';
  ST.dialog = null; ST.overlay = null; ST.fly = null; ST.pop = null; ST.hidden = null; ST.fx = []; ST.comics = []; ST.wiggle = {};
  const deck = []; for (const s of SUITS) for (const r of RANKS) deck.push({ s, r });
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  ST.players = [];
  for (let i = 0; i < n; i++) ST.players.push({ name: `P${i + 1}-` + (i === 0 ? t('you') : 'PC'), hand: deck.slice(i * 13, i * 13 + 13), dead: [], human: i === 0 });
  Object.assign(WZ, { round: 1, scores: Array(n).fill(0), slots: Array(n).fill(null), phase: 'idle', winner: -1, flipK: 0, fly: [], hist: [] });
  ST.active = true; ST.busy = false; ST.last = null; ST.sort = 'angka'; ST.current = 0;
  logLine(t('wz_log_start', { n }));
  refresh();
  later(dur(300), wzRound);
}

// awal ronde: PC menaruh kartu tertutup dulu, lalu giliranmu
function wzRound() {
  if (!ST.active) return;
  const g = GEN, n = ST.players.length;
  WZ.slots = Array(n).fill(null); WZ.winner = -1; WZ.flipK = 0; WZ.phase = 'bots';
  ST.busy = true; ST.current = 0; refresh();
  comic(CAP_C[0], 120, t('wz_round', { r: WZ.round, t: WZ_ROUNDS }), SKY, 22);
  const items = [], picks = [];
  for (let i = 1; i < n; i++) {
    const c = wzBotPick(i);
    picks.push([i, c]);
    ST.players[i].hand = ST.players[i].hand.filter(x => x !== c);
    const [sx, sy] = wzSlot(i);
    items.push({ card: c, from: wzOrigin(i, c), to: [sx, sy, WZ_W, WZ_H], faceDown: true });
  }
  refresh();
  wzFlyMany(items, 480, () => {
    if (g !== GEN) return;
    for (const [i, c] of picks) WZ.slots[i] = { card: c, open: false };
    WZ.phase = 'pick'; ST.busy = false; refresh();
    comic(CAP_HAND_CX, 548, t('wz_pick'), SKY, 22);
  });
}

function wzPlay(card) {
  if (ST.dialog || ST.overlay || !ST.active || ST.busy || WZ.phase !== 'pick') return;
  const g = GEN, p = ST.players[0];
  ST.busy = true; WZ.phase = 'reveal';
  const from = wzOrigin(0, card), [sx, sy] = wzSlot(0);
  p.hand = p.hand.filter(c => c !== card);
  refresh();
  wzFlyMany([{ card, from, to: [sx, sy, WZ_W, WZ_H], faceDown: false }], 460, () => {
    if (g !== GEN) return;
    WZ.slots[0] = { card, open: true };
    later(dur(250), wzReveal);
  });
}

function wzReveal() {
  const g = GEN;
  comic(CAP_C[0], CAP_C[1] - 6, t('wz_war'), RED, 34);
  playSound('boom');
  tween(520, k => WZ.flipK = k, () => {
    if (g !== GEN) return;
    WZ.slots.forEach(s => { if (s) s.open = true; });
    WZ.flipK = 1;
    // pemenang = kartu terbesar
    let w = 0;
    WZ.slots.forEach((s, i) => { if (capVal(s.card) > capVal(WZ.slots[w].card)) w = i; });
    WZ.winner = w; WZ.scores[w]++;
    const [x, y] = wzSlot(w);
    burst(x, y, 18, 'star');
    later(dur(380), () => {
      if (g !== GEN) return;
      comic(CAP_C[0], CAP_C[1] - 4, w === 0 ? t('win') : t('wz_wins', { name: ST.players[w].name }), w === 0 ? PLAY_C : RED, 20);
      if (w === 0) playSound(pick(CHEER_SND));
    });
    WZ.hist.push({ r: WZ.round, w, cards: WZ.slots.map(s => s.card) });
    logLine(t('wz_log_round', { r: WZ.round, name: ST.players[w].name, card: cardStr(WZ.slots[w].card) }));
    updateScores();
    later(dur(1500), wzCollect);
  });
}

function wzCollect() {
  const g = GEN, w = WZ.winner;
  const items = WZ.slots.map((s, i) => { const [x, y] = wzSlot(i); return { card: s.card, from: [x, y, WZ_W, WZ_H], to: wzDest(w), faceDown: false }; });
  WZ.slots = WZ.slots.map(() => null);
  wzFlyMany(items, 520, () => {
    if (g !== GEN) return;
    ST.players[w].dead.push(...items.map(it => it.card));
    if (WZ.round >= WZ_ROUNDS) { wzEnd(); return; }
    WZ.round++;
    wzRound();
  });
}

function wzEnd() {
  ST.active = false; ST.busy = false; WZ.phase = 'idle';
  updateScores(); refresh();
  const best = Math.max(...WZ.scores), tops = ST.players.filter((p, i) => WZ.scores[i] === best);
  const humanWin = WZ.scores[0] === best && tops.length === 1;
  const humanTie = WZ.scores[0] === best && tops.length > 1;
  const names = tops.map(p => p.name).join(', ');
  logLine(t('wz_log_end', { name: names, s: best }));
  const ranking = ST.players.map((p, i) => ({ p, s: WZ.scores[i] })).sort((a, b) => b.s - a.s);
  showOverlay(humanWin ? t('win') : humanTie ? t('wz_tie') + '!' : t('lose'),
    `${t('res_win')}: ${names} (${best}⭐)`,
    ranking.map(r => `${r.p.name}: ${r.s}⭐`).join('\n'), humanWin || humanTie);
}

// ======================= OTAK PC =======================
// PC tidak tahu kartu lawan: kadang hemat (buang kartu kecil), kadang gas (kartu besar)
function wzBotPick(i) {
  const hand = ST.players[i].hand.slice().sort((a, b) => capVal(a) - capVal(b));
  const left = WZ_ROUNDS - WZ.round + 1, n = hand.length;
  if (n === 1) return hand[0];
  const r = Math.random();
  // makin banyak lawan, makin perlu kartu besar untuk menang
  const go = 0.28 + 0.06 * (ST.players.length - 2) + (left <= 3 ? 0.2 : 0);
  if (r < go) return hand[n - 1 - Math.floor(Math.random() * Math.min(2, n))];          // gas: kartu terbesar
  if (r < go + 0.45) return hand[Math.floor(Math.random() * Math.min(3, n))];           // hemat: kartu kecil
  return hand[Math.floor(n / 2 + (Math.random() - 0.5) * n * 0.5)];                    // tengah
}

// ======================= PEMAIN =======================
function wzPointer(x, y, e) {
  for (let i = ST.hand.length - 1; i >= 0; i--) {
    const h = ST.hand[i];
    if (Math.abs(x - h.x) <= h.w / 2 && Math.abs(y - (h.y + h.off)) <= h.h / 2) { wzPlay(h.c); return; }
  }
  if (e && e.pointerType === 'touch') {
    let best = null, bd = 1e9;
    for (const h of ST.hand) {
      const dx = Math.max(0, Math.abs(x - h.x) - h.w / 2), dy = Math.max(0, Math.abs(y - (h.y + h.off)) - h.h / 2), d = Math.hypot(dx, dy);
      if (d < bd) { bd = d; best = h; }
    }
    if (best && bd <= 14) wzPlay(best.c);
  }
}

function wzLayout() {
  const old = {}; for (const h of ST.hand) old[cardKey(h.c)] = h.off;
  ST.hand = [];
  if (!ST.players.length) return;
  const byVal = (a, b) => capVal(a) - capVal(b);
  const sorted = ST.players[0].hand.slice().sort(ST.sort === 'warna' ? (a, b) => CAP_SV[b.s] - CAP_SV[a.s] || byVal(a, b) : byVal);
  const hs = COMPACT ? 1.1 : 1, w = HAND_W * hs, h = HAND_H * hs, step = HAND_STEP * hs;
  const xs = []; let x = 0, prev = null;
  for (const c of sorted) { if (ST.sort === 'warna' && prev && prev !== c.s) x += SUIT_GAP * hs; xs.push(x); x += step; prev = c.s; }
  const total = xs.length ? xs[xs.length - 1] + w : 0, off = CAP_HAND_CX - total / 2 + w / 2;
  const can = ST.active && !ST.busy && WZ.phase === 'pick';
  sorted.forEach((c, i) => { const k = cardKey(c); ST.hand.push({ c, x: off + xs[i], y: CAP_HAND_Y, w, h, play: can, off: old[k] || 0 }); });
}

// ======================= GAMBAR =======================
function wzDrawSeat(i) {
  const p = ST.players[i], pos = capSeat(i); if (!pos) return;
  const [x, y] = pos, k = p.hand.length, lead = Math.max(...WZ.scores) > 0 && WZ.scores[i] === Math.max(...WZ.scores);
  const cw = 34, ch = 48, step = k > 1 ? Math.min(9, 120 / (k - 1)) : 0, tw = (k ? (k - 1) * step : 0) + cw;
  if (WZ.winner === i) {
    rrPath(x - tw / 2 - 14, y - ch / 2 - 12, x + tw / 2 + 14, y + ch / 2 + 12, 16); ctx.lineWidth = 5; ctx.strokeStyle = YEL; ctx.stroke();
  }
  if (k) for (let j = 0; j < k; j++) drawBack(x - tw / 2 + cw / 2 + j * step, y, cw, ch);
  text((lead ? '👑 ' : '') + p.name, x, y - ch / 2 - 26, 16, WZ.winner === i ? YEL : '#fff', { stroke: 2 });
  text(`⭐ ${WZ.scores[i] || 0}`, x, y + ch / 2 + 22, 17, YEL, { stroke: 2 });
}

function wzDrawTable() {
  ctx.beginPath(); ctx.ellipse(CAP_C[0], CAP_C[1], 300, 175, 0, 0, Math.PI * 2);
  ctx.fillStyle = PANEL_H; ctx.fill(); ctx.setLineDash([8, 6]); ctx.lineWidth = 3; ctx.strokeStyle = PANEL_LINE; ctx.stroke(); ctx.setLineDash([]);
  // slot kosong
  for (let i = 0; i < ST.players.length; i++) {
    const [x, y] = wzSlot(i);
    if (!WZ.slots[i]) {
      ctx.setLineDash([5, 5]); rrPath(x - WZ_W / 2, y - WZ_H / 2, x + WZ_W / 2, y + WZ_H / 2, 14);
      ctx.lineWidth = 2; ctx.strokeStyle = SLOT; ctx.stroke(); ctx.setLineDash([]);
      continue;
    }
    const s = WZ.slots[i], lose = WZ.winner >= 0 && WZ.winner !== i;
    if (WZ.winner === i) {
      const pl = S.anim ? Math.sin(now() / 120) * 3 : 0;
      polyPath(starPts(x, y, 78 + pl, 56 + pl, 12, now() / 2000)); ctx.fillStyle = YEL; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    }
    if (s.open) drawCard(x, y, WZ_W, WZ_H, s.card, { mode: 'big', dim: lose });
    else {
      // buka bareng (efek balik kartu)
      const k = WZ.flipK, w = WZ_W * Math.max(0.06, Math.abs(Math.cos(Math.PI * k)));
      if (k < 0.5) drawBack(x, y, w, WZ_H); else drawCard(x, y, w, WZ_H, s.card, { mode: 'big' });
    }
  }
}

function wzDrawSide() {
  const cx = CAP_RX;
  text(t('wz_round', { r: Math.min(WZ.round, WZ_ROUNDS), t: WZ_ROUNDS }), cx, 50, 20, YEL, { stroke: 2 });
  // bulatan progres ronde
  for (let r = 0; r < WZ_ROUNDS; r++) {
    const x = RIGHT_BOX[0] + 34 + (r % 7) * 24, y = 86 + Math.floor(r / 7) * 24, h = WZ.hist[r];
    ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.fillStyle = h ? (h.w === 0 ? PLAY_C : DISC_C) : r === WZ.round - 1 && ST.active ? YEL : SLOT;
    ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
  }
  ctx.strokeStyle = PANEL_LINE; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(RIGHT_BOX[0] + 24, 138); ctx.lineTo(RIGHT_BOX[2] - 24, 138); ctx.stroke();
  text(t('wz_score'), cx, 164, 18, YEL, { stroke: 2 });
  const rank = ST.players.map((p, i) => ({ p, i, s: WZ.scores[i] || 0 })).sort((a, b) => b.s - a.s || a.i - b.i);
  rank.forEach((r, k) => {
    const y = 200 + k * 36;
    rrPath(RIGHT_BOX[0] + 20, y - 15, RIGHT_BOX[2] - 20, y + 15, 10); ctx.fillStyle = r.i === 0 ? '#2f6f9e' : BAR2; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
    text(r.p.name, RIGHT_BOX[0] + 32, y + 1, 15, '#fff', { align: 'left' });
    text(`${r.s}⭐`, RIGHT_BOX[2] - 32, y + 1, 16, YEL, { align: 'right' });
  });
  const msg = !ST.active ? '' : WZ.phase === 'pick' ? t('wz_your') : t('wz_wait');
  text(msg, cx, 458, 18, WZ.phase === 'pick' ? SKY : '#cfe9d8', { stroke: 2 });
}

function drawWarZone(dtf) {
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  fitView(CW, CH, gameArea());
  const [vx0, vy0, vx1, vy1] = visibleBase();
  const gr = ctx.createLinearGradient(0, 0, 0, CH);
  [[0, SKY_TOP], [0.45, SKY_MID], [0.66, SKY_LOW], [0.70, FLOOR], [1, '#2a1c3e']].forEach(([a, c]) => gr.addColorStop(a, c));
  ctx.fillStyle = gr; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  toonPanel(...BOARD_BOX, PANEL); toonPanel(...RIGHT_BOX, PANEL); toonPanel(...HAND_BOX, PANEL_H);
  text(t('your_cards'), 40, 556, 18, YEL, { stroke: 2, align: 'left' });
  text(t('wz_hint'), 60 + measure(t('your_cards'), 18), 557, 14, '#e0ffe9', { stroke: 1.5, align: 'left' });

  wzDrawTable();
  for (let i = 1; i < ST.players.length; i++) wzDrawSeat(i);
  wzDrawSide();

  // tangan kamu
  const ph = now() / 1000 * 4.5, kSm = 1 - Math.pow(0.55, dtf * 15 / 40);
  let hoverIdx = -1;
  if (!ST.dialog && !ST.overlay && ST.active) {
    const [px, py] = ST.pointer;
    for (let i = ST.hand.length - 1; i >= 0; i--) { const h = ST.hand[i]; if (h.play && Math.abs(px - h.x) <= h.w / 2 && Math.abs(py - (h.y + h.off)) <= h.h / 2) { hoverIdx = i; break; } }
  }
  ST.hand.forEach((h, i) => {
    let target = 0;
    if (h.play) { if (S.bob && S.anim) target -= 3.5 * Math.sin(ph + i * 0.6); if (i === hoverIdx) target -= 16; }
    h.off += (target - h.off) * kSm;
  });
  const order = ST.hand.map((h, i) => i).filter(i => i !== hoverIdx); if (hoverIdx >= 0) order.push(hoverIdx);
  for (const i of order) {
    const h = ST.hand[i];
    drawCard(h.x, h.y + h.off, h.w, h.h, h.c, { face: h.play ? PLAY_C : FACE, dim: !ST.active });
  }
  cv.style.cursor = (hoverIdx >= 0 || (ST.dialog && dialogHit(...ST.pointer) >= 0)) ? 'pointer' : '';

  // kotak info kanan bawah: kartu tersisa & bintang kamu
  if (ST.players.length) {
    const p = ST.players[0], x2 = HAND_BOX[2] - 18, x1 = x2 - 230, y1 = HAND_BOX[3] - 50, y2 = HAND_BOX[3] - 14, cy = (y1 + y2) / 2;
    rrPath(x1 + 4, y1 + 5, x2 + 4, y2 + 5, 14); ctx.fillStyle = INK; ctx.fill();
    rrPath(x1, y1, x2, y2, 14); ctx.fillStyle = BAR2; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    text(`🃏 ${p.hand.length}`, x1 + 50, cy, 17, '#fff');
    text(`⭐ ${WZ.scores[0] || 0}`, x2 - 60, cy, 18, YEL);
  }

  wzDrawFly(dtf);
  drawFx(dtf);
  drawOverlay(dtf);
  drawDialog();
}

// untuk pengujian otomatis
window.__WZ = { WZ, wzStart, wzPlay };
