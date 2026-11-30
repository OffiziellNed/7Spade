/* Capsa Banting — mode kedua Seven Scop.
 * Memakai mesin gambar, animasi, suara, menu & layar bagi kartu dari game.js.
 * Aturan: 13 kartu per pemain, 3 terendah & 2 tertinggi, jenis ♦ < ♣ < ♥ < ♠.
 * Pemegang kartu terkecil (3♦ kalau 4 pemain) jalan duluan & wajib memakainya.
 * Kombinasi: satuan, pair, tris, dan 5 kartu (straight < flush < full house < four of a kind < straight flush).
 * Four of a kind / straight flush boleh membanting kartu 2 satuan (BOM).
 */
'use strict';

// ======================= TEKS =======================
Object.assign(TXT.en, {
  g_seven: '♠ 7 Spade', g_capsa: '♦ Capsa', h_seven: '7 Spade', h_capsa: 'Capsa Banting',
  cap_table: 'TABLE', cap_free: 'FREE LEAD', cap_turn: 'TURN', cap_play: 'SLAM!', cap_pass: 'PASS',
  cap_pick: 'tap cards, then press SLAM!', cap_sel_none: 'pick your cards', cap_sel_bad: 'not a combo',
  cap_bad: "CAN'T!", cap_lead: 'You lead - you cannot pass!', cap_must: 'First play must use {card}!',
  cap_weak: 'Too weak!', cap_size: 'Must be {n} cards!', cap_new: 'FREE TURN!', cap_left: 'cards left', cap_bomb: 'BOMB!',
  cap_names: { single: 'SINGLE', pair: 'PAIR', triple: 'TRIPLE', straight: 'STRAIGHT', flush: 'FLUSH', full: 'FULL HOUSE', quad: 'FOUR OF A KIND', sflush: 'STRAIGHT FLUSH' },
  cap_log_start: 'Capsa {n} players - {name} leads, must use {card}',
  cap_log_play: '{name}: {combo} {cards}', cap_log_pass: '{name} passes', cap_log_new: '{name} gets a free lead',
  cap_log_end: 'Game over! {name} is out of cards',
  g_warzone: '♣ War Zone', h_warzone: 'War Zone', wz_pick: 'tap a green card to throw it',
  wz_log_start: 'War Zone {n} players - single cards only, {name} starts',
});
Object.assign(TXT.id, {
  g_seven: '♠ 7 Spade', g_capsa: '♦ Capsa', h_seven: '7 Spade', h_capsa: 'Capsa Banting',
  cap_table: 'MEJA', cap_free: 'BEBAS BUKA', cap_turn: 'GILIRAN', cap_play: 'BANTING!', cap_pass: 'PASS',
  cap_pick: 'sentuh kartu, lalu tekan BANTING!', cap_sel_none: 'pilih kartumu', cap_sel_bad: 'bukan kombinasi',
  cap_bad: 'GAK BISA!', cap_lead: 'Kamu yang buka, gak boleh pass!', cap_must: 'Buka pertama wajib pakai {card}!',
  cap_weak: 'Kurang tinggi!', cap_size: 'Harus {n} kartu!', cap_new: 'BEBAS!', cap_left: 'kartu sisa', cap_bomb: 'BOM!',
  cap_names: { single: 'SATUAN', pair: 'PAIR', triple: 'TRIS', straight: 'STRAIGHT', flush: 'FLUSH', full: 'FULL HOUSE', quad: 'BOM 4', sflush: 'STRAIGHT FLUSH' },
  cap_log_start: 'Capsa {n} pemain - {name} buka duluan, wajib pakai {card}',
  cap_log_play: '{name}: {combo} {cards}', cap_log_pass: '{name} pass', cap_log_new: '{name} dapat giliran bebas',
  cap_log_end: 'Selesai! Kartu {name} habis duluan',
  g_warzone: '♣ War Zone', h_warzone: 'War Zone', wz_pick: 'sentuh kartu hijau untuk dikeluarkan',
  wz_log_start: 'War Zone {n} pemain - cuma kartu satuan, {name} mulai duluan',
});

// ======================= NILAI KARTU =======================
const CAP_RV = { 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, J: 11, Q: 12, K: 13, A: 14, 2: 15 };
const CAP_SV = { '♦': 0, '♣': 1, '♥': 2, '♠': 3 };
const CAP_NAT = { A: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, 10: 10, J: 11, Q: 12, K: 13 };
const CAP_TIER = { straight: 1, flush: 2, full: 3, quad: 4, sflush: 5 };
const capVal = c => CAP_RV[c.r] * 4 + CAP_SV[c.s];
const capName = cb => t('cap_names')[cb.kind];

// kenali kombinasi; null kalau tidak sah
function capClassify(cards) {
  const n = cards.length;
  if (![1, 2, 3, 5].includes(n) || (CAP.war && n !== 1)) return null;
  const vs = cards.map(capVal).sort((a, b) => b - a);
  const ranks = cards.map(c => c.r), same = ranks.every(r => r === ranks[0]);
  if (n === 1) return { kind: 'single', n, tier: 0, pw: [vs[0]], cards };
  if (n === 2) return same ? { kind: 'pair', n, tier: 0, pw: [vs[0]], cards } : null;
  if (n === 3) return same ? { kind: 'triple', n, tier: 0, pw: [CAP_RV[ranks[0]]], cards } : null;
  const cnt = {}; for (const r of ranks) cnt[r] = (cnt[r] || 0) + 1;
  const groups = Object.entries(cnt).sort((a, b) => b[1] - a[1]);
  const flush = cards.every(c => c.s === cards[0].s);
  let top = 0;
  if (groups.length === 5) {
    const nat = cards.map(c => CAP_NAT[c.r]).sort((a, b) => a - b);
    if (nat[4] - nat[0] === 4) top = nat[4];                                    // A2345 ... 9-K
    else if (nat[0] === 1 && nat[1] === 10 && nat[4] === 13) top = 14;           // 10-J-Q-K-A
  }
  if (top) {
    const tc = cards.find(c => top === 14 ? c.r === 'A' : CAP_NAT[c.r] === top);
    const kind = flush ? 'sflush' : 'straight';
    return { kind, n, tier: CAP_TIER[kind], pw: [top, CAP_SV[tc.s]], cards };
  }
  if (groups[0][1] === 4) return { kind: 'quad', n, tier: 4, pw: [CAP_RV[groups[0][0]]], cards };
  if (groups[0][1] === 3 && groups[1][1] === 2) return { kind: 'full', n, tier: 3, pw: [CAP_RV[groups[0][0]]], cards };
  if (flush) return { kind: 'flush', n, tier: 2, pw: vs, cards };
  return null;
}
function capCmp(a, b) {
  if (a.tier !== b.tier) return a.tier - b.tier;
  for (let i = 0; i < a.pw.length; i++) if (a.pw[i] !== b.pw[i]) return a.pw[i] - b.pw[i];
  return 0;
}
const capIsBomb = cb => cb.n === 5 && cb.tier >= 4;
function capBeats(a, b) {
  if (!b) return true;
  if (capIsBomb(a) && b.n === 1 && b.cards[0].r === '2') return true;           // BOM banting kartu 2
  if (a.n !== b.n) return false;
  return capCmp(a, b) > 0;
}
// semua kombinasi sah dari satu tangan
function capCombos(hand) {
  const out = [], h = hand, L = h.length;
  if (CAP.war) return h.map(c => capClassify([c]));
  for (let i = 0; i < L; i++) {
    out.push(capClassify([h[i]]));
    for (let j = i + 1; j < L; j++) {
      if (h[i].r !== h[j].r) continue;
      out.push(capClassify([h[i], h[j]]));
      for (let k = j + 1; k < L; k++) if (h[k].r === h[i].r) out.push(capClassify([h[i], h[j], h[k]]));
    }
  }
  for (let a = 0; a < L; a++) for (let b = a + 1; b < L; b++) for (let c = b + 1; c < L; c++)
    for (let d = c + 1; d < L; d++) for (let e = d + 1; e < L; e++) out.push(capClassify([h[a], h[b], h[c], h[d], h[e]]));
  return out.filter(Boolean);
}

// ======================= STATE =======================
const CAP = { war: false, table: null, under: null, passed: new Set(), first: true, starter: null, sel: new Set(), fly: [], clearK: 0, landK: 1, msg: null };
const CAP_C = [565, 282], PILE_W = 74, PILE_H = 104, PILE_STEP = 60;
const CAP_RX = (RIGHT_BOX[0] + RIGHT_BOX[2]) / 2, CAP_BTN = [[CAP_RX, 352], [CAP_RX, 432]], CAP_BW = 172, CAP_BH = 58;
const CAP_HAND_CX = 545, CAP_HAND_Y = 655;
const capPilePos = (i, n) => [CAP_C[0] + (i - (n - 1) / 2) * PILE_STEP, CAP_C[1]];
function capSeat(i) {
  const n = ST.players.length;
  const where = n === 2 ? { 1: 'top' } : n === 3 ? { 1: 'left', 2: 'right' } : { 1: 'left', 2: 'top', 3: 'right' };
  return { left: [125, 262], top: [565, 82], right: [1005, 262] }[where[i]];
}
const capSeatOrHand = i => i === 0 ? [CAP_HAND_CX, 560] : [capSeat(i)[0], capSeat(i)[1] - 70];

function capStart(n, war = false) {
  GEN++; tweens = []; stopSound();
  ST.mode = war ? 'warzone' : 'capsa'; CAP.war = war;
  ST.dialog = null; ST.overlay = null; ST.fly = null; ST.pop = null; ST.hidden = null; ST.fx = []; ST.comics = []; ST.wiggle = {};
  const deck = []; for (const s of SUITS) for (const r of RANKS) deck.push({ s, r });
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  ST.players = [];
  for (let i = 0; i < n; i++) ST.players.push({ name: `P${i + 1}-` + (i === 0 ? t('you') : 'PC'), hand: deck.slice(i * 13, i * 13 + 13), dead: [], human: i === 0 });
  // kartu terkecil yang dibagikan (3♦ kalau 4 pemain) -> pemegangnya jalan duluan
  let starter = null, who = 0;
  ST.players.forEach((p, i) => p.hand.forEach(c => { if (!starter || capVal(c) < capVal(starter)) { starter = c; who = i; } }));
  if (war) { who = Math.floor(Math.random() * n); starter = null; }      // War Zone: siapa saja bisa mulai
  Object.assign(CAP, { table: null, under: null, passed: new Set(), first: !war, starter, sel: new Set(), fly: [], clearK: 0, landK: 1, msg: null });
  ST.active = true; ST.busy = false; ST.last = null; ST.sort = 'angka';
  ST.current = who;
  logLine(war ? t('wz_log_start', { n, name: ST.players[who].name }) : t('cap_log_start', { n, name: ST.players[who].name, card: cardStr(starter) }));
  dealAnim(CAP_C, i => i === 0 ? [CAP_HAND_CX, CAP_HAND_Y, HAND_W, HAND_H] : [...capSeat(i), 34, 48], 'card', () => { ST.busy = false; refresh(); capTurnStart(); });
}

function capTurnStart() {
  if (!ST.active) return;
  if (ST.current !== 0) later(S.anim ? 800 / mult() : 300, capBot);
  else comic(CAP_HAND_CX, 548, t('your_turn'), SKY, 24);
}

function capOrigin(pi, card) {
  if (pi === 0) { const h = ST.hand.find(h => cardKey(h.c) === cardKey(card)); if (h) return [h.x, h.y + h.off, h.w, h.h]; }
  const [x, y] = capSeat(pi) || CAP_C; return [x, y, 34, 48];
}

function capPlay(pi, combo) {
  const p = ST.players[pi], g = GEN;
  ST.busy = true;
  const sorted = combo.cards.slice().sort((a, b) => capVal(a) - capVal(b));
  const starts = sorted.map(c => capOrigin(pi, c));
  const keys = new Set(sorted.map(cardKey));
  p.hand = p.hand.filter(c => !keys.has(cardKey(c)));
  if (pi === 0) CAP.sel.clear();
  refresh();
  const n = sorted.length, lag = 0.09, total = 1 + lag * (n - 1);
  CAP.fly = sorted.map((c, i) => {
    const [x0, y0, w0, h0] = starts[i], [x1, y1] = capPilePos(i, n);
    return { card: c, x0, y0, w0, h0, x1, y1, w1: PILE_W, h1: PILE_H, faceDown: !p.human, p: 0, prev: [x0, y0], arc: Math.min(120, Math.hypot(x1 - x0, y1 - y0) * 0.3) };
  });
  tween(560 + 60 * (n - 1), k => CAP.fly.forEach((f, i) => f.p = clamp(k * total - i * lag, 0, 1)), () => {
    if (g !== GEN) return;
    CAP.fly = [];
    if (CAP.table) CAP.under = CAP.table;
    const cb = Object.assign({}, combo, { cards: sorted });
    CAP.table = { combo: cb, by: pi };
    CAP.first = false;
    tween(420, k => CAP.landK = k, () => CAP.landK = 1);
    const bomb = capIsBomb(cb) && CAP.under && CAP.under.combo.n === 1;
    burst(CAP_C[0], CAP_C[1], bomb ? 26 : n >= 5 ? 18 : 10, 'star');
    if (bomb) { comic(CAP_C[0], CAP_C[1] - 100, t('cap_bomb'), RED, 34); playSound('boom'); }
    else if (cb.kind !== 'single') comic(CAP_C[0], CAP_C[1] - 100, capName(cb) + '!', cb.n >= 5 ? PINK : RED, n >= 5 ? 24 : 22);
    if (p.human && !bomb) { const i = Math.floor(Math.random() * 4); if (cb.kind === 'single') comic(CAP_C[0], CAP_C[1] - 100, t('cheers')[i], RED, 22); playSound(CHEER_SND[i]); }
    logLine(t('cap_log_play', { name: p.name, combo: capName(cb), cards: sorted.map(cardStr).join(' ') }));
    updateScores();
    if (!p.hand.length) { later(dur(650), () => capEnd(pi)); return; }
    later(dur(280), capAdvance);
  });
}

function capPass(pi) {
  const p = ST.players[pi];
  ST.busy = true;
  CAP.passed.add(pi);
  const [x, y] = capSeatOrHand(pi);
  comic(x, y, t('cap_pass'), DISC_C, 20);
  burst(x, y + 20, 7, 'smoke');
  logLine(t('cap_log_pass', { name: p.name }));
  if (pi === 0) { CAP.sel.clear(); }
  later(dur(420), capAdvance);
}

function capAdvance() {
  ST.busy = false;
  const n = ST.players.length;
  let j = ST.current;
  for (let s = 0; s < n; s++) {
    j = (j + 1) % n;
    if (CAP.table && j === CAP.table.by) { capNewTrick(j); return; }   // semua lawan pass -> dia bebas buka
    if (!CAP.passed.has(j)) break;
  }
  ST.current = j;
  refresh();
  capTurnStart();
}

function capNewTrick(j) {
  const g = GEN;
  ST.busy = true; ST.current = j; refresh();
  tween(460, k => CAP.clearK = k, () => {
    if (g !== GEN) return;
    CAP.clearK = 0; CAP.table = null; CAP.under = null; CAP.passed.clear();
    ST.busy = false;
    logLine(t('cap_log_new', { name: ST.players[j].name }));
    const [x, y] = capSeatOrHand(j);
    comic(x, y - (j === 0 ? 30 : 0), t('cap_new'), PURP, 22);
    refresh();
    if (j === 0) later(dur(500), () => comic(CAP_HAND_CX, 548, t('your_turn'), SKY, 24));
    else later(S.anim ? 900 / mult() : 300, capBot);
  });
}

function capEnd(wi) {
  ST.active = false; ST.busy = false; updateScores(); refresh();
  const w = ST.players[wi];
  logLine(t('cap_log_end', { name: w.name }));
  const rest = ST.players.filter((p, i) => i !== wi).slice().sort((a, b) => b.hand.length - a.hand.length);
  const loser = rest[0];
  showOverlay(wi === 0 ? t('win') : t('lose'),
    `${t('res_win')}: ${w.name}\n${t('res_lose')}: ${loser.name} (${loser.hand.length} ${t('cap_left')})`,
    ST.players.map(p => `${p.name}: ${p.hand.length} ${t('cap_left')}`).join('\n'), wi === 0);
}

// ======================= OTAK PC =======================
function capBot() {
  if ((ST.mode !== 'capsa' && ST.mode !== 'warzone') || !ST.active || ST.busy) return;
  if (ST.dialog) { later(200, capBot); return; }
  const pi = ST.current; if (pi === 0) return;
  const p = ST.players[pi], all = capCombos(p.hand);
  let choice = null;
  if (!CAP.table) {
    const whole = capClassify(p.hand);
    if (whole && !CAP.first) choice = whole;                                   // habiskan sekaligus kalau bisa
    else {
      const low = CAP.first ? CAP.starter : p.hand.reduce((a, c) => capVal(c) < capVal(a) ? c : a);
      const withLow = all.filter(cb => cb.cards.some(c => cardKey(c) === cardKey(low)));
      withLow.sort((a, b) => b.n - a.n || capCmp(a, b));
      choice = withLow.find(cb => !(capIsBomb(cb) && p.hand.length > 6)) || withLow[0];
    }
  } else {
    const tb = CAP.table.combo;
    const ok = all.filter(cb => capBeats(cb, tb));
    const normal = ok.filter(cb => cb.n === tb.n).sort(capCmp), bombs = ok.filter(cb => cb.n !== tb.n).sort(capCmp);
    choice = normal[0] || bombs[0] || null;
    if (choice) {
      // simpan kartu kuat kalau lawan masih jauh dari habis
      const strong = capIsBomb(choice) || choice.cards.some(c => c.r === '2');
      const owner = ST.players[CAP.table.by];
      const finishing = capClassify(p.hand.filter(c => !choice.cards.includes(c))) || p.hand.length === choice.n;
      if (strong && !finishing && owner.hand.length > 3 && p.hand.length > 4 && Math.random() < 0.5) choice = null;
    }
  }
  if (choice) capPlay(pi, choice); else capPass(pi);
}

// ======================= PEMAIN =======================
const capSelCards = () => ST.players.length ? ST.players[0].hand.filter(c => CAP.sel.has(cardKey(c))) : [];
const capMyTurn = () => ST.active && ST.current === 0 && !ST.busy;
function capCheck(cards) {
  if (!cards.length) return t('cap_sel_none');
  const cb = capClassify(cards);
  if (!cb) return t('cap_sel_bad');
  if (CAP.first && !cards.some(c => cardKey(c) === cardKey(CAP.starter))) return t('cap_must', { card: cardStr(CAP.starter) });
  if (CAP.table && !capBeats(cb, CAP.table.combo)) return cb.n !== CAP.table.combo.n ? t('cap_size', { n: CAP.table.combo.n }) : t('cap_weak');
  return null;
}
function capNope(msg) {
  CAP.msg = { text: msg, t0: now() };
  for (const c of capSelCards()) ST.wiggle[cardKey(c)] = now();
  if (S.fx && S.anim) comic(CAP_RX, CAP_BTN[0][1] - 70, t('cap_bad'), RED, 18);
  logLine(msg);
}
function capHumanPlay() {
  if (ST.dialog || ST.overlay || !capMyTurn()) return;
  const cards = capSelCards(), err = capCheck(cards);
  if (err) { capNope(err); return; }
  capPlay(0, capClassify(cards));
}
function capHumanPass() {
  if (ST.dialog || ST.overlay || !capMyTurn()) return;
  if (!CAP.table) { capNope(t('cap_lead')); return; }
  capPass(0);
}
function capToggle(card) {
  if (!ST.active) return;
  const k = cardKey(card);
  if (CAP.war) {
    if (ST.dialog || ST.overlay || !capMyTurn()) return;
    const err = capCheck([card]);
    if (err) { CAP.msg = { text: err, t0: now() }; ST.wiggle[k] = now(); return; }
    capPlay(0, capClassify([card])); return;
  }
  if (CAP.sel.has(k)) CAP.sel.delete(k); else CAP.sel.add(k);
  for (const h of ST.hand) h.sel = CAP.sel.has(cardKey(h.c));
}
function capBtnHit(x, y) {
  for (let i = 0; i < 2; i++) { const [bx, by] = CAP_BTN[i]; if (Math.abs(x - bx) <= CAP_BW / 2 + 4 && Math.abs(y - by) <= CAP_BH / 2 + 4) return i; }
  return -1;
}
function capPointer(x, y, e) {
  const b = capBtnHit(x, y);
  if (b === 0 && !CAP.war) { capHumanPlay(); return; }
  if (b === 1) { capHumanPass(); return; }
  for (let i = ST.hand.length - 1; i >= 0; i--) {
    const h = ST.hand[i];
    if (Math.abs(x - h.x) <= h.w / 2 && Math.abs(y - (h.y + h.off)) <= h.h / 2) { capToggle(h.c); return; }
  }
  if (e && e.pointerType === 'touch') {
    let best = null, bd = 1e9;
    for (const h of ST.hand) {
      const dx = Math.max(0, Math.abs(x - h.x) - h.w / 2), dy = Math.max(0, Math.abs(y - (h.y + h.off)) - h.h / 2), d = Math.hypot(dx, dy);
      if (d < bd) { bd = d; best = h; }
    }
    if (best && bd <= 14) capToggle(best.c);
  }
}

// ======================= TATA LETAK TANGAN =======================
function capLayout() {
  const old = {}; for (const h of ST.hand) old[cardKey(h.c)] = h.off;
  ST.hand = [];
  if (!ST.players.length) return;
  const byRank = (a, b) => capVal(a) - capVal(b);
  const sorted = ST.players[0].hand.slice().sort(ST.sort === 'warna' ? (a, b) => CAP_SV[b.s] - CAP_SV[a.s] || byRank(a, b) : byRank);
  const hs = COMPACT ? 1.1 : 1, w = HAND_W * hs, h = HAND_H * hs, step = HAND_STEP * hs;
  const xs = []; let x = 0, prev = null;
  for (const c of sorted) { if (ST.sort === 'warna' && prev && prev !== c.s) x += SUIT_GAP * hs; xs.push(x); x += step; prev = c.s; }
  const total = xs.length ? xs[xs.length - 1] + w : 0, off = CAP_HAND_CX - total / 2 + w / 2;
  const canPlay = CAP.war && capMyTurn();
  sorted.forEach((c, i) => {
    const k = cardKey(c);
    ST.hand.push({ c, x: off + xs[i], y: CAP_HAND_Y, w, h, sel: CAP.sel.has(k), play: canPlay && !capCheck([c]), off: old[k] || 0 });
  });
}

// ======================= GAMBAR =======================
function capButton(x, y, label, fill, on, hover) {
  const sc = on ? (hover ? 1.07 : 1) : 0.96, w = CAP_BW * sc, h = CAP_BH * sc;
  rrPath(x - w / 2 + 5, y - h / 2 + 6, x + w / 2 + 5, y + h / 2 + 6, 16); ctx.fillStyle = INK; ctx.fill();
  rrPath(x - w / 2, y - h / 2, x + w / 2, y + h / 2, 16); ctx.fillStyle = on ? fill : '#5b5f78'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  ctx.lineCap = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = on ? '#fff' : '#8a8ea8';
  ctx.beginPath(); ctx.moveTo(x - w / 2 + 14, y - h / 2 + 10); ctx.lineTo(x - w / 2 + 46, y - h / 2 + 10); ctx.stroke();
  text(label, x, y + 2, 25 * sc, on ? INK : '#b9bccf');
}

function capDrawSeat(i) {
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
  text((turn ? '▶ ' : '') + p.name, x, y - ch / 2 - 26, 16, turn ? YEL : '#fff', { stroke: 2 });
  text(`🃏 ${k}`, x, y + ch / 2 + 22, 16, '#fff', { stroke: 2 });
  if (CAP.passed.has(i)) capPill(x, y, t('cap_pass'));
}
function capPill(x, y, str) {
  const w = measure(str, 18) + 30, h = 32;
  rrPath(x - w / 2 + 3, y - h / 2 + 4, x + w / 2 + 3, y + h / 2 + 4, 14); ctx.fillStyle = INK; ctx.fill();
  rrPath(x - w / 2, y - h / 2, x + w / 2, y + h / 2, 14); ctx.fillStyle = DISC_C; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  text(str, x, y + 1, 18, INK);
}

function capDrawPile() {
  // meja tengah
  ctx.beginPath(); ctx.ellipse(CAP_C[0], CAP_C[1], 250, 112, 0, 0, Math.PI * 2);
  ctx.fillStyle = PANEL_H; ctx.fill(); ctx.setLineDash([8, 6]); ctx.lineWidth = 3; ctx.strokeStyle = PANEL_LINE; ctx.stroke(); ctx.setLineDash([]);
  const fade = 1 - CAP.clearK;
  ctx.save(); ctx.globalAlpha = Math.max(0, fade);
  if (CAP.under) {
    const cs = CAP.under.combo.cards, n = cs.length;
    cs.forEach((c, i) => { const [x, y] = capPilePos(i, n); drawCard(x - 16, y - 20, PILE_W * 0.86, PILE_H * 0.86, c, { mode: 'big', dim: true }); });
  }
  if (CAP.table) {
    const cs = CAP.table.combo.cards, n = cs.length, q = Math.sin(CAP.landK * Math.PI * 3) * (1 - CAP.landK);
    const sweep = CAP.clearK * 60;
    cs.forEach((c, i) => {
      const [x, y] = capPilePos(i, n);
      drawCard(x, y - sweep, PILE_W * (1 + 0.2 * q), PILE_H * (1 - 0.15 * q), c, { mode: 'big' });
    });
    const by = ST.players[CAP.table.by];
    text(`${by.name} → ${capName(CAP.table.combo)}`, CAP_C[0], CAP_C[1] + PILE_H / 2 + 26, 17, '#fff', { stroke: 2 });
  }
  ctx.restore();
  if (!CAP.table && !CAP.fly.length && !DEALFX.on) {
    text(CAP.first ? `${t('cap_free')}\n${cardStr(CAP.starter)}` : t('cap_free'), CAP_C[0], CAP_C[1], 30, PANEL_LINE, { stroke: 2 });
  }
}

function capDrawSide() {
  const cx = CAP_RX;
  text(t('cap_table'), cx, 50, 20, YEL, { stroke: 2 });
  const tb = CAP.table;
  text(tb ? capName(tb.combo) : t('cap_free'), cx, 92, tb && tb.combo.n >= 5 ? 16 : 19, tb ? '#fff' : SKY, { stroke: 2 });
  if (tb) text(tb.combo.cards.map(cardStr).join(' '), cx, 120, 15, '#e8ffe0', { stroke: 2 });
  ctx.strokeStyle = PANEL_LINE; ctx.lineWidth = 3; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(RIGHT_BOX[0] + 24, 148); ctx.lineTo(RIGHT_BOX[2] - 24, 148); ctx.stroke();
  text(t('cap_turn'), cx, 176, 18, YEL, { stroke: 2 });
  if (ST.players.length) text(ST.players[ST.current].name, cx, 204, 18, ST.current === 0 ? SKY : '#fff', { stroke: 2 });
  // status pilihan kamu
  const sel = capSelCards();
  let msg = t('cap_sel_none'), col = '#cfe9d8';
  if (CAP.msg && now() - CAP.msg.t0 < 2600) { msg = CAP.msg.text; col = DISC_C; }
  else if (sel.length) {
    const cb = capClassify(sel);
    if (cb) { msg = capName(cb); col = capCheck(sel) ? DISC_C : PLAY_C; }
    else { msg = t('cap_sel_bad'); col = DISC_C; }
  }
  const lines = msg.length > 16 ? msg.replace(/^(.{8,18}?)\s/, '$1\n') : msg;
  text(lines, cx, 262, 16, col, { stroke: 2 });
  const my = capMyTurn(), [px, py] = ST.pointer, hv = (!ST.dialog && !ST.overlay) ? capBtnHit(px, py) : -1;
  const canPlay = my && !capCheck(sel), canPass = my && !!CAP.table;
  const pulse = canPlay && S.anim ? Math.sin(now() / 140) * 0.5 + 0.5 : 0;
  if (!CAP.war) capButton(CAP_BTN[0][0], CAP_BTN[0][1] - pulse * 3, t('cap_play'), YEL, canPlay, hv === 0);
  capButton(CAP_BTN[1][0], CAP_BTN[1][1], t('cap_pass'), PINK, canPass, hv === 1);
  return hv;
}

function drawCapsa(dtf) {
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  fitView(CW, CH, gameArea());
  const [vx0, vy0, vx1, vy1] = visibleBase();
  const gr = ctx.createLinearGradient(0, 0, 0, CH);
  [[0, SKY_TOP], [0.45, SKY_MID], [0.66, SKY_LOW], [0.70, FLOOR], [1, '#2a1c3e']].forEach(([a, c]) => gr.addColorStop(a, c));
  ctx.fillStyle = gr; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  toonPanel(...BOARD_BOX, PANEL); toonPanel(...RIGHT_BOX, PANEL); toonPanel(...HAND_BOX, PANEL_H);
  text(t('your_cards'), 40, 556, 18, YEL, { stroke: 2, align: 'left' });
  text(CAP.war ? t('wz_pick') : t('cap_pick'), 60 + measure(t('your_cards'), 18), 557, 14, '#e0ffe9', { stroke: 1.5, align: 'left' });

  capDrawPile();
  for (let i = 1; i < ST.players.length; i++) capDrawSeat(i);
  const hv = capDrawSide();

  // tangan kamu: kartu terpilih naik
  const kSm = 1 - Math.pow(0.55, dtf * 15 / 40);
  let hoverIdx = -1;
  if (!ST.dialog && !ST.overlay && ST.active) {
    const [px, py] = ST.pointer;
    for (let i = ST.hand.length - 1; i >= 0; i--) { const h = ST.hand[i]; if (Math.abs(px - h.x) <= h.w / 2 && Math.abs(py - (h.y + h.off)) <= h.h / 2) { hoverIdx = i; break; } }
  }
  const my = capMyTurn();
  const ph = now() / 1000 * 4.5;
  ST.hand.forEach((h, i) => {
    let target = (h.sel ? -28 : 0) + (i === hoverIdx && !h.sel ? -8 : 0);
    if (h.play) { if (S.bob && S.anim) target -= 3.5 * Math.sin(ph + i * 0.6); if (i === hoverIdx) target -= 6; }
    h.off += (target - h.off) * kSm;
  });
  ST.hand.forEach(h => {
    const w0 = ST.wiggle[cardKey(h.c)]; let wx = 0;
    if (w0) { const k = (now() - w0) / Math.max(1, dur(360)); if (k >= 1) delete ST.wiggle[cardKey(h.c)]; else wx = Math.sin(k * Math.PI * 6) * 7 * (1 - k); }
    const starter = CAP.first && CAP.starter && cardKey(h.c) === cardKey(CAP.starter);
    drawCard(h.x + wx, h.y + h.off, h.w, h.h, h.c, { face: h.sel || h.play ? (my ? PLAY_C : YEL) : starter ? ACE_C : FACE, dim: !ST.active });
  });
  cv.style.cursor = (hoverIdx >= 0 || hv >= 0 || (ST.dialog && dialogHit(...ST.pointer) >= 0)) ? 'pointer' : '';

  // kotak info kanan bawah
  if (ST.players.length) {
    const p = ST.players[0], x2 = HAND_BOX[2] - 18, x1 = x2 - 230, y1 = HAND_BOX[3] - 50, y2 = HAND_BOX[3] - 14, cy = (y1 + y2) / 2;
    rrPath(x1 + 4, y1 + 5, x2 + 4, y2 + 5, 14); ctx.fillStyle = INK; ctx.fill();
    rrPath(x1, y1, x2, y2, 14); ctx.fillStyle = BAR2; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    text(`🃏 ${p.hand.length}`, x1 + 50, cy, 17, '#fff');
    text(CAP.passed.has(0) ? t('cap_pass') : my ? t('your_turn') : '…', x2 - 72, cy, 16, CAP.passed.has(0) ? DISC_C : YEL);
  }

  // kartu terbang
  for (const f of CAP.fly) {
    const e = easeInOut(f.p), grow = 1 + 0.25 * Math.sin(Math.PI * e);
    const x = lerp(f.x0, f.x1, e), y = lerp(f.y0, f.y1, e) - Math.sin(Math.PI * e) * f.arc;
    let w = lerp(f.w0, f.w1, e) * grow, h = lerp(f.h0, f.h1, e) * grow, back = false;
    if (f.faceDown) { w *= Math.max(0.06, Math.abs(Math.cos(Math.PI * e))); back = e < 0.5; }
    const vx = x - f.prev[0], vy = y - f.prev[1], d = Math.hypot(vx, vy), sp = d / Math.max(dtf, 0.05);
    if (sp > 3 && d > 0 && f.p > 0 && f.p < 0.95) {
      const ux = -vx / d, uy = -vy / d, L = Math.min(36, sp * 3);
      ctx.lineCap = 'round'; ctx.lineWidth = 3; ctx.strokeStyle = '#fff';
      for (const kk of [-1, 1]) {
        const bx = x + ux * (w * 0.5 + 6) - uy * kk * h * 0.22, by = y + uy * (h * 0.3 + 6) + ux * kk * h * 0.22;
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + ux * L, by + uy * L); ctx.stroke();
      }
    }
    f.prev = [x, y];
    if (back) drawBack(x, y, w, h); else drawCard(x, y, w, h, f.card, { mode: e > 0.75 ? 'big' : 'full' });
  }

  drawFx(dtf);
  drawOverlay(dtf);
  drawDialog();
}

// untuk pengujian otomatis
window.__CAP = { CAP, capClassify, capBeats, capCombos, capStart, capHumanPlay, capHumanPass, capToggle, capCheck };
