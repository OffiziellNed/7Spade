/* Durak — mode ketiga Seven Scop (butuh game.js & capsa.js dimuat lebih dulu).
 * Aturan (Durak klasik, disederhanakan):
 * - Dek 36 kartu (6 sampai As). Tiap pemain 6 kartu. Kartu paling bawah dek dibuka = TRUF.
 * - Pemegang truf terkecil menyerang duluan, ke pemain di sebelahnya.
 * - Penyerang main 1 kartu; penahan wajib menangkis dengan kartu jenis sama yang lebih tinggi,
 *   atau kartu truf (truf hanya bisa ditangkis truf yang lebih tinggi).
 * - Setelah ditangkis, penyerang boleh menambah kartu yang angkanya sudah ada di meja
 *   (maks 6 kartu & tidak lebih dari jumlah kartu penahan).
 * - Penahan boleh AMBIL semua kartu di meja (lalu dia dilewati). Kalau semua tertangkis
 *   dan penyerang BERES, kartu dibuang dan penahan jadi penyerang berikutnya.
 * - Setiap selesai satu ronde, kartu diisi lagi sampai 6 dari dek. Dek habis + kartu habis = AMAN.
 * - Yang terakhir masih pegang kartu = DURAK (kalah).
 */
'use strict';

// ======================= TEKS =======================
Object.assign(TXT.en, {
  g_durak: '♣ Durak', h_durak: 'Durak',
  dur_trump: 'TRUMP', dur_deck: 'deck', dur_done: 'DONE!', dur_take: 'TAKE',
  dur_attack: 'ATTACK!', dur_defend: 'BLOCK!', dur_took: 'TAKES IT!', dur_bito: 'BEATEN!', dur_safe: 'SAFE!',
  dur_you_att: 'You attack', dur_you_def: 'You defend', dur_wait: 'wait…',
  dur_hint: 'green cards can be played', dur_cant: 'Pick a green card',
  dur_log_start: 'Durak {n} players - trump {suit}, {name} attacks first',
  dur_log_att: '{name} attacks {card}', dur_log_def: '{name} blocks with {card}', dur_log_take: '{name} takes {n} cards',
  dur_log_bito: '{name} survived the attack!', dur_log_out: '{name} is safe (no cards left)',
  dur_loser: 'DURAK', dur_draw: 'Draw - no Durak!', dur_order: 'Finished',
});
Object.assign(TXT.id, {
  g_durak: '♣ Durak', h_durak: 'Durak',
  dur_trump: 'TRUF', dur_deck: 'sisa dek', dur_done: 'BERES!', dur_take: 'AMBIL',
  dur_attack: 'SERANG!', dur_defend: 'TANGKIS!', dur_took: 'AMBIL!', dur_bito: 'LOLOS!', dur_safe: 'AMAN!',
  dur_you_att: 'Kamu menyerang', dur_you_def: 'Kamu bertahan', dur_wait: 'tunggu…',
  dur_hint: 'kartu hijau bisa dimainkan', dur_cant: 'Pilih kartu hijau',
  dur_log_start: 'Durak {n} pemain - truf {suit}, {name} menyerang duluan',
  dur_log_att: '{name} serang {card}', dur_log_def: '{name} tangkis pakai {card}', dur_log_take: '{name} ambil {n} kartu',
  dur_log_bito: '{name} berhasil bertahan!', dur_log_out: '{name} aman (kartu habis)',
  dur_loser: 'DURAK', dur_draw: 'Seri - tidak ada Durak!', dur_order: 'Urutan aman',
});

// ======================= NILAI KARTU =======================
const DUR_RANKS = ['6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const DUR_V = { 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, J: 11, Q: 12, K: 13, A: 14 };
const DUR = { talon: [], trump: null, ts: '♠', table: [], att: 0, def: 1, defStart: 6, fly: [], clearK: 0, out: [], discard: 0, msg: null };
const durIsT = c => c.s === DUR.ts;
const durScore = c => DUR_V[c.r] + (durIsT(c) ? 20 : 0);            // untuk mengurutkan: truf paling mahal
function durBeats(d, a) {
  if (d.s === a.s) return DUR_V[d.r] > DUR_V[a.r];
  return durIsT(d) && !durIsT(a);
}
const durUnbeaten = () => DUR.table.find(p => !p.d) || null;
const durRanksOnTable = () => new Set(DUR.table.flatMap(p => p.d ? [p.a.r, p.d.r] : [p.a.r]));
const durActive = i => ST.players[i].hand.length > 0 || DUR.talon.length > 0;
function durNext(i) {
  const n = ST.players.length;
  for (let s = 1; s <= n; s++) { const j = (i + s) % n; if (durActive(j)) return j; }
  return i;
}
// kartu yang boleh dipakai menyerang
function durAttackOptions(pi) {
  if (pi !== DUR.att) return [];
  const hand = ST.players[pi].hand, def = ST.players[DUR.def];
  if (!DUR.table.length) return hand.slice();
  if (durUnbeaten()) return [];
  if (DUR.table.length >= Math.min(6, DUR.defStart) || def.hand.length === 0) return [];
  const rk = durRanksOnTable();
  return hand.filter(c => rk.has(c.r));
}
function durDefendOptions(pi) {
  const u = durUnbeaten();
  if (pi !== DUR.def || !u) return [];
  return ST.players[pi].hand.filter(c => durBeats(c, u.a));
}

// ======================= POSISI =======================
const DUR_TALON = [1214, 150], DUR_TRUMP = [1262, 150], DUR_C = [565, 268], DUR_STEP = 98;
const DUR_W = 70, DUR_H = 98;
const durPairPos = (i, n) => [DUR_C[0] + (i - (n - 1) / 2) * DUR_STEP - 8, DUR_C[1]];
function durOrigin(pi, card) {
  if (pi === 0) { const h = ST.hand.find(h => cardKey(h.c) === cardKey(card)); if (h) return [h.x, h.y + h.off, h.w, h.h]; return [CAP_HAND_CX, CAP_HAND_Y, HAND_W, HAND_H]; }
  const [x, y] = capSeat(pi); return [x, y, 34, 48];
}
const durDest = pi => pi === 0 ? [CAP_HAND_CX, CAP_HAND_Y, HAND_W, HAND_H] : [...capSeat(pi), 34, 48];
const durSay = pi => pi === 0 ? [CAP_HAND_CX, 548] : [capSeat(pi)[0], capSeat(pi)[1] - 70];

// ======================= ANIMASI KARTU TERBANG =======================
// items: {card, from:[x,y,w,h], to:[x,y,w,h], faceDown, flipUp}
function durFlyMany(items, ms, onDone) {
  const n = items.length, lag = n > 1 ? Math.min(0.12, 0.6 / n) : 0, total = 1 + lag * (n - 1);
  DUR.fly = items.map(it => ({ ...it, p: 0, prev: [it.from[0], it.from[1]], arc: Math.min(110, Math.hypot(it.to[0] - it.from[0], it.to[1] - it.from[1]) * 0.28) }));
  const g = GEN;
  tween(ms + 50 * (n - 1), k => DUR.fly.forEach((f, i) => f.p = clamp(k * total - i * lag, 0, 1)), () => { if (g !== GEN) return; DUR.fly = []; onDone(); });
}
function durDrawFly(dtf) {
  for (const f of DUR.fly) {
    const e = easeInOut(f.p), grow = 1 + 0.22 * Math.sin(Math.PI * e);
    const x = lerp(f.from[0], f.to[0], e), y = lerp(f.from[1], f.to[1], e) - Math.sin(Math.PI * e) * f.arc;
    let w = lerp(f.from[2], f.to[2], e) * grow, h = lerp(f.from[3], f.to[3], e) * grow, back = f.faceDown;
    if (f.flipUp) { w *= Math.max(0.06, Math.abs(Math.cos(Math.PI * e))); back = e < 0.5; }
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
    if (f.p <= 0 && f.hideAtStart) continue;
    if (back) drawBack(x, y, w, h); else drawCard(x, y, w, h, f.card, { mode: e > 0.75 ? 'big' : 'full', face: durIsT(f.card) ? ACE_C : FACE });
  }
}

// ======================= ALUR GAME =======================
function durStart(n) {
  GEN++; tweens = []; stopSound();
  ST.mode = 'durak';
  ST.dialog = null; ST.overlay = null; ST.fly = null; ST.pop = null; ST.hidden = null; ST.fx = []; ST.comics = []; ST.wiggle = {};
  const deck = []; for (const s of SUITS) for (const r of DUR_RANKS) deck.push({ s, r });
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  ST.players = [];
  for (let i = 0; i < n; i++) ST.players.push({ name: `P${i + 1}-` + (i === 0 ? t('you') : 'PC'), hand: deck.splice(0, 6), dead: [], human: i === 0 });
  // sisa dek: kartu paling bawah (terakhir diambil) = truf
  Object.assign(DUR, { talon: deck, trump: deck[0], ts: deck[0].s, table: [], fly: [], clearK: 0, out: [], discard: 0, msg: null });
  // truf terkecil menyerang duluan
  let att = -1, best = 99;
  ST.players.forEach((p, i) => p.hand.forEach(c => { if (durIsT(c) && DUR_V[c.r] < best) { best = DUR_V[c.r]; att = i; } }));
  if (att < 0) att = Math.floor(Math.random() * n);
  DUR.att = att; DUR.def = durNext(att); DUR.defStart = ST.players[DUR.def].hand.length;
  ST.active = true; ST.busy = false; ST.last = null; ST.sort = 'angka';
  ST.current = att;
  logLine(t('dur_log_start', { n, suit: DUR.ts + ' ' + t('suits')[SUIT_ORDER[DUR.ts]], name: ST.players[att].name }));
  refresh();
  later(dur(300), () => { const [x, y] = durSay(att); comic(x, y, t('dur_attack'), RED, 22); });
  durStep();
}

// tentukan siapa yang harus bergerak sekarang
function durStep() {
  if (!ST.active) return;
  ST.busy = false;
  const u = durUnbeaten();
  if (u) ST.current = DUR.def;
  else {
    ST.current = DUR.att;
    if (DUR.table.length && !durAttackOptions(DUR.att).length) { ST.busy = true; refresh(); later(dur(ST.current === 0 ? 650 : 450), durBito); return; }
  }
  refresh();
  if (ST.current !== 0) later(S.anim ? 750 / mult() : 250, durBot);
  else comic(CAP_HAND_CX, 548, u ? t('dur_you_def').toUpperCase() + '!' : t('your_turn'), u ? PINK : SKY, 22);
}

function durAttack(pi, card) {
  const p = ST.players[pi], g = GEN;
  ST.busy = true;
  const from = durOrigin(pi, card);
  p.hand = p.hand.filter(c => c !== card);
  refresh();
  const n = DUR.table.length + 1, to = [...durPairPos(n - 1, n), DUR_W, DUR_H];
  durFlyMany([{ card, from, to, flipUp: !p.human }], 520, () => {
    if (g !== GEN) return;
    DUR.table.push({ a: card, d: null });
    burst(to[0], to[1], 8, 'star');
    if (DUR.table.length === 1) comic(to[0], to[1] - 80, t('dur_attack'), RED, 22);
    if (p.human) playSound(pick(CHEER_SND));
    logLine(t('dur_log_att', { name: p.name, card: cardStr(card) }));
    later(dur(200), durStep);
  });
}

function durDefend(pi, card) {
  const p = ST.players[pi], g = GEN, u = durUnbeaten();
  ST.busy = true;
  const idx = DUR.table.indexOf(u), n = DUR.table.length, [px, py] = durPairPos(idx, n);
  const from = durOrigin(pi, card);
  p.hand = p.hand.filter(c => c !== card);
  refresh();
  durFlyMany([{ card, from, to: [px + 18, py + 26, DUR_W, DUR_H], flipUp: !p.human }], 520, () => {
    if (g !== GEN) return;
    u.d = card;
    burst(px + 18, py + 26, durIsT(card) && !durIsT(u.a) ? 16 : 8, 'star');
    comic(px + 18, py - 70, durIsT(card) && !durIsT(u.a) ? t('dur_trump') + '!' : t('dur_defend'), PINK, 20);
    if (p.human) playSound(pick(CHEER_SND));
    logLine(t('dur_log_def', { name: p.name, card: cardStr(card) }));
    later(dur(200), durStep);
  });
}

function durTake() {
  const pi = DUR.def, p = ST.players[pi], g = GEN;
  ST.busy = true;
  const cards = DUR.table.flatMap(q => q.d ? [q.a, q.d] : [q.a]);
  const n = DUR.table.length, items = [];
  DUR.table.forEach((q, i) => {
    const [x, y] = durPairPos(i, n);
    items.push({ card: q.a, from: [x, y, DUR_W, DUR_H], to: durDest(pi), faceDown: false });
    if (q.d) items.push({ card: q.d, from: [x + 18, y + 26, DUR_W, DUR_H], to: durDest(pi), faceDown: false });
  });
  const [sx, sy] = durSay(pi);
  comic(sx, sy, t('dur_took'), DISC_C, 22);
  burst(sx, sy + 20, 9, 'smoke');
  playSound(p.human ? 'lose' : 'boom');
  DUR.table = [];
  durFlyMany(items, 560, () => {
    if (g !== GEN) return;
    p.hand.push(...cards);
    logLine(t('dur_log_take', { name: p.name, n: cards.length }));
    durEndBout(true);
  });
}

function durBito() {
  const g = GEN, def = ST.players[DUR.def];
  ST.busy = true;
  comic(DUR_C[0], DUR_C[1] - 100, t('dur_bito'), PURP, 24);
  if (def.human) playSound('perfect');
  tween(460, k => DUR.clearK = k, () => {
    if (g !== GEN) return;
    DUR.discard += DUR.table.length * 2; DUR.table = []; DUR.clearK = 0;
    logLine(t('dur_log_bito', { name: def.name }));
    durEndBout(false);
  });
}

// isi ulang kartu sampai 6: penyerang dulu, penahan paling akhir
function durEndBout(took) {
  const n = ST.players.length, order = [];
  for (let s = 0; s < n; s++) { const j = (DUR.att + s) % n; if (j !== DUR.def) order.push(j); }
  order.push(DUR.def);
  const items = [], gets = [];
  for (const i of order) {
    const p = ST.players[i];
    while (p.hand.length + gets.filter(x => x.i === i).length < 6 && DUR.talon.length) {
      const c = DUR.talon.pop();
      gets.push({ i, c });
      items.push({ card: c, from: [DUR_TALON[0], DUR_TALON[1], 54, 76], to: durDest(i), faceDown: !p.human, flipUp: p.human, hideAtStart: false });
    }
  }
  const finish = () => {
    for (const { i, c } of gets) ST.players[i].hand.push(c);
    // yang kartunya habis & dek kosong = aman
    ST.players.forEach((p, i) => {
      if (!p.hand.length && !DUR.talon.length && !DUR.out.includes(i)) {
        DUR.out.push(i); const [x, y] = durSay(i); comic(x, y - 20, t('dur_safe'), PLAY_C, 24); burst(x, y, 14, 'star');
        logLine(t('dur_log_out', { name: p.name }));
      }
    });
    const left = ST.players.map((p, i) => i).filter(i => durActive(i));
    if (left.length <= 1) { later(dur(700), () => durEnd(left.length ? left[0] : -1)); refresh(); return; }
    let att = took ? durNext(DUR.def) : (durActive(DUR.def) ? DUR.def : durNext(DUR.def));
    DUR.att = att; DUR.def = durNext(att); DUR.defStart = ST.players[DUR.def].hand.length;
    refresh();
    const [x, y] = durSay(att);
    comic(x, y, t('dur_attack'), RED, 20);
    durStep();
  };
  if (!items.length) { finish(); return; }
  if (S.anim) playSound('deal');
  durFlyMany(items, 420, () => { stopSound(); finish(); });
  // kartu yang sedang dibagikan belum masuk tangan -> tampilan dek berkurang langsung
  refresh();
}

function durEnd(loser) {
  ST.active = false; ST.busy = false; updateScores(); refresh();
  const humanWin = loser !== 0;
  const order = DUR.out.map((i, k) => `${k + 1}. ${ST.players[i].name}`).join('\n');
  const sum = loser >= 0 ? `${t('dur_loser')}: ${ST.players[loser].name} (${ST.players[loser].hand.length} ${t('cap_left')})` : t('dur_draw');
  logLine(sum);
  showOverlay(humanWin ? t('win') : t('lose'), sum, `${t('dur_order')}:\n${order || '-'}`, humanWin);
}

// ======================= OTAK PC =======================
function durBot() {
  if (ST.mode !== 'durak' || !ST.active || ST.busy) return;
  if (ST.dialog) { later(200, durBot); return; }
  const pi = ST.current; if (pi === 0) return;
  const p = ST.players[pi];
  if (pi === DUR.def && durUnbeaten()) {
    const u = durUnbeaten(), opts = durDefendOptions(pi).sort((a, b) => durScore(a) - durScore(b));
    let c = opts[0] || null;
    // jangan buang truf besar untuk menangkis kartu kecil selama dek masih banyak
    if (c && durIsT(c) && !durIsT(u.a) && DUR_V[c.r] >= 12 && DUR.talon.length > 6 && DUR.table.length <= 2) c = null;
    if (c) durDefend(pi, c); else durTake();
    return;
  }
  if (pi === DUR.att) {
    const opts = durAttackOptions(pi).sort((a, b) => durScore(a) - durScore(b));
    if (!opts.length) { durBito(); return; }
    let c = opts[0];
    // tambahan serangan: jangan pakai truf / kartu besar kalau dek masih banyak
    if (DUR.table.length && DUR.talon.length > 4 && (durIsT(c) || DUR_V[c.r] >= 12)) { durBito(); return; }
    durAttack(pi, c);
  }
}

// ======================= PEMAIN =======================
const durMyTurn = () => ST.active && !ST.busy && ST.current === 0;
function durPlayable() {
  if (!durMyTurn()) return new Set();
  const opts = DUR.def === 0 && durUnbeaten() ? durDefendOptions(0) : durAttackOptions(0);
  return new Set(opts.map(cardKey));
}
function durHumanCard(card) {
  if (ST.dialog || ST.overlay || !durMyTurn()) return;
  if (!durPlayable().has(cardKey(card))) {
    ST.wiggle[cardKey(card)] = now();
    DUR.msg = { text: t('dur_cant'), t0: now() };
    return;
  }
  if (DUR.def === 0 && durUnbeaten()) durDefend(0, card); else durAttack(0, card);
}
function durHumanDone() {
  if (ST.dialog || ST.overlay || !durMyTurn() || DUR.att !== 0 || !DUR.table.length || durUnbeaten()) return;
  durBito();
}
function durHumanTake() {
  if (ST.dialog || ST.overlay || !durMyTurn() || DUR.def !== 0 || !durUnbeaten()) return;
  durTake();
}
function durPointer(x, y, e) {
  const b = capBtnHit(x, y);
  if (b === 0) { durHumanDone(); return; }
  if (b === 1) { durHumanTake(); return; }
  for (let i = ST.hand.length - 1; i >= 0; i--) {
    const h = ST.hand[i];
    if (Math.abs(x - h.x) <= h.w / 2 && Math.abs(y - (h.y + h.off)) <= h.h / 2) { durHumanCard(h.c); return; }
  }
  if (e && e.pointerType === 'touch') {
    let best = null, bd = 1e9;
    for (const h of ST.hand) {
      const dx = Math.max(0, Math.abs(x - h.x) - h.w / 2), dy = Math.max(0, Math.abs(y - (h.y + h.off)) - h.h / 2), d = Math.hypot(dx, dy);
      if (d < bd) { bd = d; best = h; }
    }
    if (best && bd <= 14) durHumanCard(best.c);
  }
}

// ======================= TATA LETAK TANGAN =======================
function durLayout() {
  const old = {}; for (const h of ST.hand) old[cardKey(h.c)] = h.off;
  ST.hand = [];
  if (!ST.players.length) return;
  const sorted = ST.players[0].hand.slice().sort(ST.sort === 'warna'
    ? (a, b) => (durIsT(a) - durIsT(b)) || SUIT_ORDER[a.s] - SUIT_ORDER[b.s] || DUR_V[a.r] - DUR_V[b.r]
    : (a, b) => durScore(a) - durScore(b) || SUIT_ORDER[a.s] - SUIT_ORDER[b.s]);
  const hs = COMPACT ? 1.1 : 1, w = HAND_W * hs, h = HAND_H * hs, n = sorted.length;
  const maxW = 1000 - w, step = n > 1 ? Math.min(HAND_STEP * hs, maxW / (n - 1)) : 0;
  const total = (n - 1) * step + w, off = CAP_HAND_CX - total / 2 + w / 2;
  const play = durPlayable();
  sorted.forEach((c, i) => {
    const k = cardKey(c);
    ST.hand.push({ c, x: off + i * step, y: CAP_HAND_Y, w, h, play: play.has(k), off: old[k] || 0 });
  });
}

// ======================= GAMBAR =======================
function durDrawSeat(i) {
  const p = ST.players[i], pos = capSeat(i); if (!pos) return;
  const [x, y] = pos, k = p.hand.length, turn = ST.active && ST.current === i;
  const cw = 34, ch = 48, step = k > 1 ? Math.min(9, 120 / (k - 1)) : 0, tw = (k ? (k - 1) * step : 0) + cw;
  if (turn) {
    const pl = S.anim ? Math.sin(now() / 160) * 2 : 0;
    rrPath(x - tw / 2 - 14 - pl, y - ch / 2 - 12 - pl, x + tw / 2 + 14 + pl, y + ch / 2 + 12 + pl, 16);
    ctx.lineWidth = 5; ctx.strokeStyle = YEL; ctx.stroke();
  }
  if (k) for (let j = 0; j < k; j++) drawBack(x - tw / 2 + cw / 2 + j * step, y, cw, ch);
  else { ctx.setLineDash([4, 4]); rrPath(x - cw / 2, y - ch / 2, x + cw / 2, y + ch / 2, 8); ctx.lineWidth = 2; ctx.strokeStyle = SLOT; ctx.stroke(); ctx.setLineDash([]); }
  const role = ST.active && i === DUR.att ? '⚔ ' : ST.active && i === DUR.def ? '🛡 ' : '';
  text(role + p.name, x, y - ch / 2 - 26, 16, turn ? YEL : '#fff', { stroke: 2 });
  text(DUR.out.includes(i) ? t('dur_safe') : `🃏 ${k}`, x, y + ch / 2 + 22, 16, DUR.out.includes(i) ? PLAY_C : '#fff', { stroke: 2 });
}

function durDrawTable() {
  ctx.beginPath(); ctx.ellipse(DUR_C[0], DUR_C[1] + 12, 330, 118, 0, 0, Math.PI * 2);
  ctx.fillStyle = PANEL_H; ctx.fill(); ctx.setLineDash([8, 6]); ctx.lineWidth = 3; ctx.strokeStyle = PANEL_LINE; ctx.stroke(); ctx.setLineDash([]);
  const n = DUR.table.length;
  ctx.save(); ctx.globalAlpha = Math.max(0, 1 - DUR.clearK);
  DUR.table.forEach((q, i) => {
    const [x, y] = durPairPos(i, n), sw = DUR.clearK * 80;
    drawCard(x - sw, y, DUR_W, DUR_H, q.a, { mode: 'big', face: durIsT(q.a) ? ACE_C : FACE });
    if (q.d) {
      ctx.save(); ctx.translate(x + 18 - sw, y + 26); ctx.rotate(0.12);
      drawCard(0, 0, DUR_W, DUR_H, q.d, { mode: 'big', face: durIsT(q.d) ? ACE_C : FACE });
      ctx.restore();
    }
  });
  ctx.restore();
  if (ST.players.length > 1 && ST.active) {
    const a = ST.players[DUR.att], d = ST.players[DUR.def];
    text(`${a.name}  ⚔  ${d.name}`, DUR_C[0], DUR_C[1] + 112, 17, '#fff', { stroke: 2 });
  }
}

function durDrawSide() {
  const cx = CAP_RX;
  text(`${t('dur_trump')}: ${DUR.ts}`, cx, 50, 22, isRed(DUR.ts) ? '#ff8a95' : YEL, { stroke: 2 });
  // kartu truf (miring) di bawah dek
  if (DUR.trump && DUR.talon.length) {
    ctx.save(); ctx.translate(DUR_TRUMP[0], DUR_TRUMP[1]); ctx.rotate(Math.PI / 2);
    drawCard(0, 0, 58, 82, DUR.trump, { mode: 'big', face: ACE_C });
    ctx.restore();
  } else if (DUR.trump) {
    text(DUR.ts, DUR_TRUMP[0] - 24, DUR_TRUMP[1], 52, isRed(DUR.ts) ? RED : INK, { stroke: 0 });
  }
  const tc = DUR.talon.length - (DUR.trump && DUR.talon.length ? 1 : 0);
  for (let i = 0; i < Math.min(5, Math.ceil(tc / 4)); i++) drawBack(DUR_TALON[0] - i * 2, DUR_TALON[1] - i * 2, 54, 76);
  text(`${t('dur_deck')}: ${DUR.talon.length}`, cx, 214, 16, '#fff', { stroke: 2 });
  ctx.strokeStyle = PANEL_LINE; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(RIGHT_BOX[0] + 24, 236); ctx.lineTo(RIGHT_BOX[2] - 24, 236); ctx.stroke();
  // status
  let msg = t('dur_wait'), col = '#cfe9d8';
  if (DUR.msg && now() - DUR.msg.t0 < 2200) { msg = DUR.msg.text; col = DISC_C; }
  else if (ST.active && DUR.att === 0) { msg = t('dur_you_att'); col = SKY; }
  else if (ST.active && DUR.def === 0) { msg = t('dur_you_def'); col = PINK; }
  text(msg, cx, 272, 17, col, { stroke: 2 });
  const my = durMyTurn(), [px, py] = ST.pointer, hv = (!ST.dialog && !ST.overlay) ? capBtnHit(px, py) : -1;
  const canDone = my && DUR.att === 0 && DUR.table.length > 0 && !durUnbeaten();
  const canTake = my && DUR.def === 0 && !!durUnbeaten();
  const pulse = (canDone || canTake) && S.anim ? Math.sin(now() / 140) * 0.5 + 0.5 : 0;
  capButton(CAP_BTN[0][0], CAP_BTN[0][1] - (canDone ? pulse * 3 : 0), t('dur_done'), PLAY_C, canDone, hv === 0);
  capButton(CAP_BTN[1][0], CAP_BTN[1][1] - (canTake ? pulse * 3 : 0), t('dur_take'), DISC_C, canTake, hv === 1);
  return hv;
}

function drawDurak(dtf) {
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  fitView(CW, CH, gameArea());
  const [vx0, vy0, vx1, vy1] = visibleBase();
  const gr = ctx.createLinearGradient(0, 0, 0, CH);
  [[0, SKY_TOP], [0.45, SKY_MID], [0.66, SKY_LOW], [0.70, FLOOR], [1, '#2a1c3e']].forEach(([a, c]) => gr.addColorStop(a, c));
  ctx.fillStyle = gr; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  toonPanel(...BOARD_BOX, PANEL); toonPanel(...RIGHT_BOX, PANEL); toonPanel(...HAND_BOX, PANEL_H);
  text(t('your_cards'), 40, 556, 18, YEL, { stroke: 2, align: 'left' });
  text(t('dur_hint'), 60 + measure(t('your_cards'), 18), 557, 14, '#e0ffe9', { stroke: 1.5, align: 'left' });

  durDrawTable();
  for (let i = 1; i < ST.players.length; i++) durDrawSeat(i);
  const hv = durDrawSide();

  // tangan kamu (kartu hijau goyang & naik saat disorot)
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
  const order = ST.hand.map((h, i) => i).filter(i => i !== hoverIdx); if (hoverIdx >= 0) order.push(hoverIdx);
  for (const i of order) {
    const h = ST.hand[i], w0 = ST.wiggle[cardKey(h.c)]; let wx = 0;
    if (w0) { const k = (now() - w0) / Math.max(1, dur(360)); if (k >= 1) delete ST.wiggle[cardKey(h.c)]; else wx = Math.sin(k * Math.PI * 6) * 7 * (1 - k); }
    drawCard(h.x + wx, h.y + h.off, h.w, h.h, h.c, { face: h.play ? PLAY_C : durIsT(h.c) ? ACE_C : FACE, dim: !ST.active });
  }
  cv.style.cursor = (hoverIdx >= 0 || hv >= 0 || (ST.dialog && dialogHit(...ST.pointer) >= 0)) ? 'pointer' : '';

  // kotak info kanan bawah
  if (ST.players.length) {
    const p = ST.players[0], x2 = HAND_BOX[2] - 18, x1 = x2 - 230, y1 = HAND_BOX[3] - 50, y2 = HAND_BOX[3] - 14, cy = (y1 + y2) / 2;
    rrPath(x1 + 4, y1 + 5, x2 + 4, y2 + 5, 14); ctx.fillStyle = INK; ctx.fill();
    rrPath(x1, y1, x2, y2, 14); ctx.fillStyle = BAR2; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    text(`🃏 ${p.hand.length}`, x1 + 50, cy, 17, '#fff');
    const role = DUR.out.includes(0) ? t('dur_safe') : !ST.active ? '' : DUR.att === 0 ? '⚔' : DUR.def === 0 ? '🛡' : '…';
    text(role, x2 - 72, cy, 17, DUR.out.includes(0) ? PLAY_C : YEL);
  }

  durDrawFly(dtf);
  drawFx(dtf);
  drawOverlay(dtf);
  drawDialog();
}

// untuk pengujian otomatis
window.__DUR = { DUR, durStart, durBeats, durAttackOptions, durDefendOptions, durHumanCard, durHumanDone, durHumanTake, durPlayable };
