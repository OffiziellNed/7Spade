/* Scattergories — mode keenam Seven Scop (butuh game.js, ludo.js, net.js & scatter_words.js dimuat lebih dulu).
 * - Pilih kategori (Negara / Hewan / Buah, boleh lebih dari satu), 2-4 pemain, 3 atau 5 ronde.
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
  sc_negara: '🌍 Countries', sc_hewan: '🐾 Animals', sc_buah: '🍎 Fruits', sc_pick1: 'Pick at least one category',
  sc_round: 'ROUND {r}/{t}', sc_ph: 'type a name, then Enter…', sc_ok: 'OK',
  sc_good: '✓ +1 point', sc_bad: '✗ "{w}" is not on the list', sc_dup: '↺ you already wrote "{w}"', sc_taken: '✋ "{w}" was already said by {name}', sc_all: 'Words already said',
  sc_typing: 'typing', sc_pts: 'pts', sc_total: 'total', sc_yours: 'Your words', sc_none: 'no words yet…',
  sc_timeup: "TIME'S UP!", sc_res: 'ROUND {r} RESULT', sc_next: 'NEXT ROUND ({s})', sc_final: 'SEE RESULT', sc_others: 'Other answers',
  sc_draw: "IT'S A DRAW!", sc_go: 'GO!', sc_log: 'Scattergories {n} players, {r} rounds',
  sc_log_round: 'Round {r}: {name} +{p} ({total} total)', sc_log_end: 'Game over! Winner: {name}',
});
Object.assign(TXT.id, {
  g_scat: '🔤 Scattergories', h_scat: 'Scattergories',
  sc_cat: 'Kategori (boleh pilih lebih dari satu)', sc_players: 'Pemain', sc_rounds: 'Ronde', sc_start: 'MULAI',
  sc_negara: '🌍 Negara', sc_hewan: '🐾 Hewan', sc_buah: '🍎 Buah', sc_pick1: 'Pilih minimal satu kategori',
  sc_round: 'RONDE {r}/{t}', sc_ph: 'ketik nama, lalu Enter…', sc_ok: 'OK',
  sc_good: '✓ +1 poin', sc_bad: '✗ "{w}" tidak ada di daftar', sc_dup: '↺ "{w}" sudah kamu tulis', sc_taken: '✋ "{w}" sudah disebut {name}', sc_all: 'Kata yang sudah disebut',
  sc_typing: 'mengetik', sc_pts: 'poin', sc_total: 'total', sc_yours: 'Kata kamu', sc_none: 'belum ada kata…',
  sc_timeup: 'WAKTU HABIS!', sc_res: 'HASIL RONDE {r}', sc_next: 'RONDE BERIKUTNYA ({s})', sc_final: 'LIHAT HASIL', sc_others: 'Jawaban lain',
  sc_draw: 'SERI!', sc_go: 'MULAI!', sc_log: 'Scattergories {n} pemain, {r} ronde',
  sc_log_round: 'Ronde {r}: {name} +{p} (total {total})', sc_log_end: 'Selesai! Menang: {name}',
});

// ======================= KAMUS =======================
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const scNorm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
const SC_PREFIX = { negara: ['negara', 'republik', 'kerajaan'], hewan: ['hewan', 'binatang', 'burung', 'ikan', 'ular', 'seekor'], buah: ['buah', 'jeruk'] };
const SC_DICT = {};
for (const cat in SCAT_WORDS) {
  const entries = SCAT_WORDS[cat].trim().split('\n').map(l => l.split('|').map(x => x.trim()).filter(Boolean));
  const map = new Map();
  entries.forEach((al, i) => al.forEach(a => { const k = scNorm(a); if (k && !map.has(k)) map.set(k, i); }));
  SC_DICT[cat] = { entries, map };
}
// cari kata di kategori -> nomor entri, atau -1. Coba juga tanpa awalan ("buah apel", "ikan hiu").
function scLookup(cat, word) {
  const d = SC_DICT[cat], k = scNorm(word);
  if (!k) return -1;
  if (d.map.has(k)) return d.map.get(k);
  for (const p of SC_PREFIX[cat] || []) if (k.startsWith(p) && k.length > p.length && d.map.has(k.slice(p.length))) return d.map.get(k.slice(p.length));
  return -1;
}

// ======================= STATE =======================
const SC = {
  cfg: { cats: ['negara'], n: 2, rounds: 3 },
  round: 0, cat: 'negara', order: [], total: [], pts: [], mine: [], used: new Set(), owner: new Map(), said: [], pc: [],
  phase: 'idle', t0: 0, dur: 60000, cdT0: 0, resT0: 0, lastTick: -1,
};
try { const c = JSON.parse(localStorage.getItem('sevenScop.scatCfg') || 'null'); if (c && c.cats && c.cats.length) Object.assign(SC.cfg, c); } catch (e) { }

// ======================= SETUP (papan centang) =======================
function scatSetup() {
  const C = SC.cfg;
  UI.screen = 'scat';
  netEl.classList.remove('hidden');
  const pick = (id, items, on) => `<div class="onpick" id="${id}">${items.map(([v, lab]) => `<button class="tb ${on(v) ? 'yel' : 'off'}" data-v="${v}">${lab}</button>`).join('')}</div>`;
  netBox.innerHTML = `
    <h2>🔤 Scattergories</h2>
    <div class="onrow"><span>${t('sc_cat')}</span>${pick('scCat', [['negara', t('sc_negara')], ['hewan', t('sc_hewan')], ['buah', t('sc_buah')]], v => C.cats.includes(v))}</div>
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
  q('#scCancel').onclick = () => { netHide(); };
  q('#scGo').onclick = () => {
    try { localStorage.setItem('sevenScop.scatCfg', JSON.stringify(C)); } catch (e) { }
    netHide();
    fadeSwap(() => { ST.mode = 'scatter'; if (typeof matchStop === 'function') { matchStop(); MATCH.done = false; } showDeal(C.n); });
  };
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
  SC.total = ST.players.map(() => 0); SC.round = 0; SC.order = [];
  logLine(t('sc_log', { n, r: SC.cfg.rounds }));
  refresh();
  scatRound();
}

function scatRound() {
  SC.round++;
  // kategori bergiliran acak dari yang dicentang
  if (!SC.order.length) SC.order = shuffle([...SC.cfg.cats]);
  SC.cat = SC.order.shift();
  SC.pts = ST.players.map(() => 0); SC.mine = []; SC.used = new Set(); SC.owner = new Map(); SC.said = []; SC.lastTick = -1;
  // rencana PC: berapa kata & kapan masing-masing "ditemukan"
  const size = SC_DICT[SC.cat].entries.length, base = size > 150 ? [8, 17] : [6, 13];
  SC.pc = ST.players.map((p, i) => {
    if (i === 0) return null;
    const k = base[0] + Math.floor(Math.random() * (base[1] - base[0] + 1));
    const times = Array.from({ length: k }, () => 2500 + Math.pow(Math.random(), 1.25) * 56500).sort((a, b) => a - b);
    return { times, got: [], typingT: 0 };
  });
  SC.phase = 'count'; SC.cdT0 = now();
  showBanner(`ROUND ${SC.round}`, YEL, 1500);
  scatRender(true);
}

function scatTick() {
  if (ST.mode !== 'scatter' || !ST.active) return;
  const tn = now();
  if (SC.phase === 'count') {
    const el = tn - SC.cdT0;
    if (el >= 3600) { SC.phase = 'play'; SC.t0 = tn; scatRender(true); scatFocus(); scatBeep('go'); }
    else { const s = 3 - Math.floor(el / 1200); if (s !== SC.lastTick && el > 0) { SC.lastTick = s; scatBeep('cd'); } }
    return;
  }
  if (SC.phase !== 'play') return;
  const el = tn - SC.t0, left = SC.dur - el;
  // PC menemukan kata sesuai jadwal
  SC.pc.forEach((pc, i) => {
    if (!pc) return;
    while (pc.got.length < pc.times.length && pc.times[pc.got.length] <= el) {
      // PC hanya bisa memakai kata yang BELUM disebut siapa pun
      const free = SC_DICT[SC.cat].entries.map((_, j) => j).filter(j => !SC.used.has(j));
      if (!free.length) { pc.times.length = pc.got.length; break; }
      const idx = free[Math.floor(Math.random() * free.length)];
      pc.got.push(idx); SC.pts[i]++; pc.typingT = tn;
      scatSay(idx, i, SC_DICT[SC.cat].entries[idx][0]);
      scatRenderScores();
    }
  });
  // detik-detik terakhir: bunyi tik
  const sLeft = Math.ceil(left / 1000);
  if (sLeft <= 5 && sLeft >= 1 && sLeft !== SC.lastTick) { SC.lastTick = sLeft; scatBeep('tick'); }
  if (left <= 0) scatTimeUp();
}

function scatTimeUp() {
  SC.phase = 'result'; SC.resT0 = now();
  SC.pts.forEach((p, i) => { SC.total[i] += p; logLine(t('sc_log_round', { r: SC.round, name: ST.players[i].name, p, total: SC.total[i] })); });
  showBanner(t('sc_timeup'), RED, 1300);
  scatBeep('end');
  const inp = document.getElementById('scInput'); if (inp) inp.blur();
  scatRender(true);
}

function scatNext() {
  if (SC.phase !== 'result') return;
  if (SC.round >= SC.cfg.rounds) { scatEnd(); return; }
  scatRound();
}

function scatEnd() {
  SC.phase = 'end'; ST.active = false;
  const mx = Math.max(...SC.total), wins = SC.total.map((p, i) => p === mx ? i : -1).filter(i => i >= 0);
  const name = wins.map(i => ST.players[i].name).join(' & '), me = wins.includes(0);
  logLine(t('sc_log_end', { name }));
  const detail = SC.total.map((p, i) => [i, p]).sort((a, b) => b[1] - a[1]).map(([i, p], k) => `${k + 1}. ${ST.players[i].name}: ${p} ${t('sc_pts')}`).join('\n');
  scatRender(true);
  showOverlay(wins.length > 1 && me ? t('sc_draw') : me ? t('win') : t('lose'), '', detail, me, `🏆 ${name} (${mx} ${t('sc_pts')})`);
}

// kamu mengetik satu kata
function scatSubmit() {
  const inp = document.getElementById('scInput'); if (!inp || SC.phase !== 'play') return;
  const w = inp.value.trim(); inp.value = '';
  if (!w) return;
  const idx = scLookup(SC.cat, w), fb = document.getElementById('scFb');
  const say = (msg, cls) => { fb.textContent = msg; fb.className = 'scfb ' + cls; void fb.offsetWidth; fb.classList.add('pop'); };
  if (idx < 0) { say(t('sc_bad', { w }), 'bad'); scatBeep('bad'); scatShake(); return; }
  if (SC.used.has(idx)) {
    const o = SC.owner.get(idx);
    if (o === 0) say(t('sc_dup', { w }), 'dup'); else say(t('sc_taken', { w, name: ST.players[o].name }), 'dup');
    scatBeep('dup'); scatShake(); scatBlink(idx); return;
  }
  SC.mine.push(w); SC.pts[0]++;
  scatSay(idx, 0, w);
  say(t('sc_good'), 'good'); scatBeep('good');
  scatRenderScores();
}
// catat kata yang disebut seseorang + tampilkan di papan bersama (warna sesuai pemain)
function scatSay(idx, who, word) {
  SC.used.add(idx); SC.owner.set(idx, who); SC.said.push({ idx, who, w: scTitle(word) });
  const chips = document.getElementById('scChips');
  if (chips) {
    const em = chips.querySelector('.scempty'); if (em) em.remove();
    const c = document.createElement('span'); c.className = `scchip new p${who}`; c.dataset.i = idx;
    c.innerHTML = `${esc(scTitle(word))}<sub>${who === 0 ? '★' : who}</sub>`;
    chips.appendChild(c); chips.scrollTop = chips.scrollHeight;
  }
}
function scatBlink(idx) { const c = document.querySelector(`#scChips .scchip[data-i="${idx}"]`); if (!c) return; c.classList.remove('blink'); void c.offsetWidth; c.classList.add('blink'); c.scrollIntoView({ block: 'nearest' }); }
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
  else if (kind === 'end') { tone(330, 0, 0.5, 'sawtooth', 0.14, 160); tone(220, 0.05, 0.6, 'square', 0.08, 110); }
}

// ======================= TAMPILAN (HTML) =======================
const scEl = document.createElement('div');
scEl.id = 'scatGame'; scEl.className = 'hidden';
document.body.appendChild(scEl);
const SC_ICON = { negara: '🌍', hewan: '🐾', buah: '🍎' };

function scatRender(full) {
  if (!full) return;
  const P = SC.phase, n = SC.cfg.rounds;
  const catLab = t('sc_' + SC.cat);
  let main = '';
  if (P === 'result' || P === 'end') {
    const rows = ST.players.map((p, i) => [i, SC.pts[i]]).sort((a, b) => b[1] - a[1]);
    const others = shuffle(SC_DICT[SC.cat].entries.map((e, i) => i).filter(i => !SC.used.has(i))).slice(0, 8).map(i => SC_DICT[SC.cat].entries[i][0]);
    main = `
      <div class="schead"><span class="sccat">${catLab}</span><span class="scrnd">${t('sc_res', { r: SC.round })}</span></div>
      <div class="scres">${rows.map(([i, p], k) => `<div class="scrr ${i === 0 ? 'me' : ''}"><b>${k === 0 ? '🥇' : k === 1 ? '🥈' : k === 2 ? '🥉' : '•'}</b><span>${esc(ST.players[i].name)}</span><em>+${p}</em><small>${t('sc_total')} ${SC.total[i]}</small></div>`).join('')}</div>
      <div class="sclab">${t('sc_yours')} (${SC.mine.length})</div>
      <div class="scchips small">${SC.mine.length ? SC.mine.map(w => `<span class="scchip">${esc(scTitle(w))}</span>`).join('') : `<span class="scempty">—</span>`}</div>
      <div class="sclab">${t('sc_others')}</div>
      <div class="scchips small">${others.map(w => `<span class="scchip ghost">${esc(w)}</span>`).join('')}</div>
      ${P === 'result' ? `<div class="scbtns"><button class="tb green" id="scNext">${SC.round >= n ? t('sc_final') : t('sc_next', { s: 8 })}</button></div>` : ''}`;
  } else {
    main = `
      <div class="schead"><span class="sccat">${catLab}</span><span class="scrnd">${t('sc_round', { r: SC.round, t: n })}</span><span class="sctime" id="scTime">${P === 'count' ? '…' : '60'}</span></div>
      <div class="scbar"><i id="scBar"></i></div>
      <div class="scin" id="scInRow"><input id="scInput" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="send" maxlength="40" placeholder="${t('sc_ph')}" ${P === 'play' ? '' : 'disabled'}><button class="tb yel" id="scOk">${t('sc_ok')}</button></div>
      <div class="scfb" id="scFb">${P === 'count' ? '' : '&nbsp;'}</div>
      <div class="sclab">${t('sc_all')}</div>
      <div class="scchips" id="scChips">${SC.said.length ? SC.said.map(o => `<span class="scchip p${o.who}" data-i="${o.idx}">${esc(o.w)}<sub>${o.who === 0 ? '★' : o.who}</sub></span>`).join('') : `<span class="scempty">${t('sc_none')}</span>`}</div>
      ${P === 'count' ? `<div class="sccount" id="scCount">3</div>` : ''}`;
  }
  scEl.innerHTML = `<div class="scmain">${main}</div><div class="scside"><div class="sctitle">${t('lud_players')}</div><div id="scScores"></div></div>`;
  scatRenderScores();
  const inp = scEl.querySelector('#scInput');
  if (inp) {
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); scatSubmit(); } e.stopPropagation(); });
    scEl.querySelector('#scOk').onclick = () => { scatSubmit(); scatFocus(); };
  }
  const nb = scEl.querySelector('#scNext'); if (nb) nb.onclick = scatNext;
}

function scatRenderScores() {
  const box = document.getElementById('scScores'); if (!box) return;
  const live = SC.phase === 'play', tn = now();
  box.innerHTML = ST.players.map((p, i) => {
    const pc = SC.pc[i], typing = live && pc && pc.got.length < pc.times.length;
    const flash = pc && tn - pc.typingT < 400 ? ' flash' : '';
    return `<div class="scrow ${i === 0 ? 'me' : ''}${flash}"><div class="scnm"><i class="scdot p${i}"></i>${esc(p.name)}</div>
      <div class="scpt">${SC.pts[i] || 0}<small>${t('sc_pts')}</small></div>
      <div class="scsub">${typing ? `<span class="dots">${t('sc_typing')}<i>.</i><i>.</i><i>.</i></span>` : `${t('sc_total')} ${SC.total[i] + (SC.phase === 'result' || SC.phase === 'end' ? 0 : SC.pts[i] || 0)}`}</div></div>`;
  }).join('');
}

// dipanggil tiap frame: posisi panel, waktu, hitung mundur
function scatPlace() {
  const show = ST.scene === 'game' && ST.mode === 'scatter' && ST.players.length > 0 && !ST.overlay && !ST.dialog && SC.round > 0;
  scEl.classList.toggle('hidden', !show);
  if (ST.mode !== 'scatter' || ST.scene !== 'game') return;
  scatTick();
  if (!show) return;
  const a = gameArea(), m = COMPACT ? 6 : 14;
  Object.assign(scEl.style, { left: (a.x + m) + 'px', top: (a.y + m) + 'px', width: (a.w - 2 * m) + 'px', height: (a.h - 2 * m) + 'px' });
  scEl.classList.toggle('compact', COMPACT);
  if (SC.phase === 'play') {
    const left = Math.max(0, SC.dur - (now() - SC.t0)), s = Math.ceil(left / 1000);
    const te = document.getElementById('scTime'), bar = document.getElementById('scBar');
    if (te && te.textContent !== String(s)) { te.textContent = s; te.classList.toggle('warn', s <= 10); }
    if (bar) { bar.style.width = (left / SC.dur * 100) + '%'; bar.classList.toggle('warn', s <= 10); }
    if (Math.floor(now() / 400) % 2 === 0) { /* titik "mengetik" dianimasikan lewat CSS */ }
  } else if (SC.phase === 'count') {
    const c = document.getElementById('scCount'), s = Math.max(1, 3 - Math.floor((now() - SC.cdT0) / 1200));
    if (c && c.textContent !== String(s)) { c.textContent = s; c.classList.remove('pulse'); void c.offsetWidth; c.classList.add('pulse'); }
  } else if (SC.phase === 'result') {
    const nb = document.getElementById('scNext'), s = Math.max(0, 8 - Math.floor((now() - SC.resT0) / 1000));
    if (nb && SC.round < SC.cfg.rounds) { const lab = t('sc_next', { s }); if (nb.textContent !== lab) nb.textContent = lab; }
    if (s <= 0) scatNext();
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

window.__SC = { SC, scLookup, scatStart, scatSubmit, scatSetup, SC_DICT };
