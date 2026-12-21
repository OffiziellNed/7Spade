/* Emoticon chat — tombol 😊 di sudut kanan atas saat main. Pilih emoticon, lalu muncul beranimasi
 * di dekat posisi pemain. Saat online, emoticon dikirim ke semua pemain di room.
 * (butuh game.js, capsa.js, domino.js, net.js dimuat lebih dulu)
 */
'use strict';

const EMOS = [
  { k: 'ejek', ch: '😜' },     // ngejek: lidah melet, goyang kiri-kanan
  { k: 'tawa', ch: '😂' },     // ketawa: lompat-lompat + HAHA
  { k: 'senyum', ch: '😊' },   // senyum: naik turun pelan + hati
  { k: 'keren', ch: '😎' },    // kacamata: jatuh dari atas + kilau
  { k: 'marah', ch: '😡' },    // marah: gemetar + asap
  { k: 'datar', ch: '😐' },    // poker face: diam lurus, mata melirik kiri-kanan, titik-titik "..."
  { k: 'fy', ch: '🖕' },       // fuck you: disodok maju-mundur + garis kejut
];
const EMO_MS = 2400, EMO_COOLDOWN = 1200;
const EMO_FONT = px => `${px}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
ST.emos = [];
let emoLast = 0;

// ======================= TOMBOL & PILIHAN =======================
const emoBtn = document.createElement('button');
emoBtn.id = 'emoBtn'; emoBtn.className = 'tb yel hidden'; emoBtn.textContent = '😊'; emoBtn.setAttribute('aria-label', 'Emoticon');
const emoBar = document.createElement('div');
emoBar.id = 'emoBar'; emoBar.className = 'hidden';
emoBar.innerHTML = EMOS.map(e => `<button class="emo" data-k="${e.k}">${e.ch}</button>`).join('');
document.body.appendChild(emoBtn); document.body.appendChild(emoBar);
emoBtn.addEventListener('click', e => { e.stopPropagation(); unlockAudio(); emoBar.classList.toggle('hidden'); });
emoBar.addEventListener('click', e => {
  const b = e.target.closest('.emo'); if (!b) return;
  emoBar.classList.add('hidden');
  emoSend(b.dataset.k);
});
document.addEventListener('pointerdown', e => { if (!emoBar.contains(e.target) && e.target !== emoBtn) emoBar.classList.add('hidden'); }, true);
// tombol hanya tampil saat sedang main
// tombol menempel di pojok kiri bawah panel "Kartu Kamu" (posisi ikut skala layar)
const toCss = (x, y) => [view.ox + x * view.s, view.oy + y * view.s];
function emoPlace() {
  const show = ST.scene === 'game' && ST.players.length > 0 && ST.mode !== 'scatter';
  emoBtn.classList.toggle('hidden', !show);
  if (!show) { emoBar.classList.add('hidden'); return; }
  const bx = (ST.mode === 'ludo' || ST.mode === 'snake' || ST.mode === 'capital') ? LUD_LEFT[0] : HAND_BOX[0];               // Ludo: panel PEMAIN bisa bergeser
  const [x, y] = toCss(bx + 16, HAND_BOX[3] - 14), sz = Math.max(34, 54 * view.s);
  Object.assign(emoBtn.style, { left: x + 'px', top: (y - sz) + 'px', width: sz + 'px', height: sz + 'px', fontSize: (sz * 0.55) + 'px' });
  // pilihan emoticon: kolom tegak di KIRI panel "Kartu Kamu", rata bawah dengan tombolnya
  const [px] = toCss(bx, 0);
  Object.assign(emoBar.style, { left: 'auto', right: (innerWidth - px + 10) + 'px', top: 'auto', bottom: (innerHeight - y) + 'px' });
}

function emoSend(k) {
  if (now() - emoLast < EMO_COOLDOWN) return;
  emoLast = now();
  emoShow(0, k);
  if (NET.on && NET.inGame) netSend('emo', { round: NET.round, seat: netG(0), k });
}
function emoRecv(p) {
  if (!NET.on || !NET.inGame || p.round !== NET.round || !NET.seats.length) return;
  emoShow(netL(p.seat), p.k);
}
function emoShow(l, k) {
  ST.emos = ST.emos.filter(e => e.l !== l);          // 1 emoticon per pemain di layar
  ST.emos.push({ l, k, t0: now() });
}

// ======================= POSISI =======================
// emoticon kecil di KIRI nama pemiliknya, ekor gelembung menunjuk ke nama. [x, y, skala]
const EMO_SC = 1.05;                                                   // ukuran emoticon (besar, boleh menimpa yang lain)
function emoBeside(name, cx, cy, size) { return [cx - measure(name, size) / 2 - 70 * EMO_SC, cy, EMO_SC, 'r']; }
function emoPos(l) {
  const m = ST.mode;
  if (l === 0 && ST.mode !== 'ludo' && ST.mode !== 'snake' && ST.mode !== 'capital') return [YOU_X - 68 * EMO_SC, (ST.youY || 556) - 3, EMO_SC, 'r'];                         // kiri tulisan "KARTU KAMU"
  const nm = ST.players[l].name + (ST.active && ST.current === l ? '▶ ' : '');
  if (m === 'seven') { const [sx, y, h] = sevenSeat(l), c = h < 130; return emoBeside(nm, sx, y - h / 2 + 4 + (c ? 16 : 20), c ? 14 : 16); }
  if (m === 'domino') { const b = domOppBox(l); return emoBeside(nm, (b[0] + b[2]) / 2, b[1] + 42, 17); }
  if (m === 'ludo') return ludEmoPos(l);
  if (m === 'snake') return snEmoPos(l);
  if (m === 'capital') return kaEmoPos(l);
  const s = capSeat(l);                                                  // capsa & war zone
  if (s[1] > 150) return [s[0], s[1] - 50 - 72 * EMO_SC, EMO_SC, 'd'];    // kursi kiri/kanan: di atas nama
  return emoBeside(nm, s[0], s[1] - 50, 16);                             // kursi seberang: di samping nama
}

// ======================= GAMBAR & ANIMASI =======================
function drawEmotes() {
  if (!ST.emos.length) return;
  const tn = now();
  ST.emos = ST.emos.filter(e => tn - e.t0 < EMO_MS && e.l < ST.players.length);
  for (const e of ST.emos) {
    const el = (tn - e.t0) / 1000, k = el * 1000 / EMO_MS, emo = EMOS.find(x => x.k === e.k);
    if (!emo) continue;
    let [x, y, base, dir] = emoPos(e.l);
    let sc = base * easeOutBack(clamp(el / 0.28, 0, 1), 2.2), rot = 0, dx = 0, dy = -8 * k, alpha = k > 0.82 ? (1 - k) / 0.18 : 1;
    if (e.k === 'ejek') { dx = Math.sin(el * 14) * 10 * base; rot = Math.sin(el * 14) * 0.25; }
    else if (e.k === 'tawa') { dy += -Math.abs(Math.sin(el * 13)) * 16 * base; sc *= 1 + 0.08 * Math.sin(el * 26); rot = Math.sin(el * 13) * 0.12; }
    else if (e.k === 'senyum') { dy += Math.sin(el * 4) * 5; sc *= 1 + 0.05 * Math.sin(el * 4); }
    else if (e.k === 'keren') { const d = clamp(el / 0.45, 0, 1); dy += -90 * base * (1 - easeOutBack(d, 1.6)); rot = (1 - d) * -0.8; }
    else if (e.k === 'marah') { dx = (Math.random() - 0.5) * 7 * base * (k < 0.8 ? 1 : 0); sc *= 1 + 0.07 * Math.sin(el * 18); }
    else if (e.k === 'datar') { dy = 0; const st = Math.floor(el * 1.6) % 2; dx = (el > 0.35 ? (st ? 5 : -5) : 0) * base; }        // geser patah-patah, tanpa ekspresi
    else if (e.k === 'fy') { const j = Math.max(0, Math.sin(el * 11)); sc *= 1 + 0.22 * j; dy += -8 * j * base; rot = -0.12 + Math.sin(el * 22) * 0.04; }
    x += dx; y += dy;
    ctx.save(); ctx.globalAlpha = clamp(alpha, 0, 1);
    // gelembung toon
    const R = 40 * sc;
    if (R > 2) {
      ctx.beginPath(); ctx.arc(x + 4, y + 5, R, 0, Math.PI * 2); ctx.fillStyle = INK; ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, R, 0, Math.PI * 2);
      ctx.fillStyle = '#fffaf0';
      ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke();
      // ekor gelembung menunjuk ke nama: ke kanan ('r') atau ke bawah ('d')
      const tail = dir === 'd' ? [x - R * 0.34, y + R * 0.78, x + R * 0.1, y + R * 1.42, x + R * 0.36, y + R * 0.76]
                 : dir === 'l' ? [x - R * 0.78, y - R * 0.32, x - R * 1.42, y + R * 0.12, x - R * 0.74, y + R * 0.42]
                               : [x + R * 0.78, y - R * 0.32, x + R * 1.42, y + R * 0.12, x + R * 0.74, y + R * 0.42];
      polyPath(tail); ctx.fillStyle = '#fffaf0'; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(tail[0], tail[1]); ctx.lineTo(tail[2], tail[3]); ctx.lineTo(tail[4], tail[5]); ctx.stroke();
    }
    // efek tambahan
    if (e.k === 'tawa' && el > 0.2) text(Math.floor(el * 6) % 2 ? 'HA!' : 'HAHA', x, y - R - 12, 14, RED, { stroke: 2 });
    if (e.k === 'senyum') for (let i = 0; i < 3; i++) {
      const p = ((el * 0.9 + i / 3) % 1), hx = x + (i - 1) * 26 * base + Math.sin(el * 3 + i) * 6, hy = y - R - p * 50 * base;
      ctx.save(); ctx.globalAlpha *= 1 - p; drawSuit('♥', hx, hy, 18, PINK); ctx.restore();
    }
    if (e.k === 'keren' && el > 0.45) {
      const p = clamp((el - 0.45) / 0.5, 0, 1), sx = x + R * 0.5, sy = y - R * 0.25;
      if (p < 1) { polyPath(starPts(sx, sy, 14 * Math.sin(p * Math.PI), 5 * Math.sin(p * Math.PI), 4, p * 2)); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke(); }
    }
    if (e.k === 'marah') for (let i = 0; i < 2; i++) {
      const p = ((el * 1.4 + i * 0.5) % 1), px = x + (i ? 1 : -1) * (R * 0.8 + p * 18), py = y - R * 0.7 - p * 26, r = 6 + p * 9;
      ctx.save(); ctx.globalAlpha *= 1 - p; ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fillStyle = '#e8e8e8'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
    }
    if (e.k === 'datar' && el > 0.3) {                                    // titik-titik muncul satu per satu
      const nd = 1 + Math.floor((el - 0.3) * 3) % 3;
      for (let i = 0; i < nd; i++) { ctx.beginPath(); ctx.arc(x - 16 + i * 16, y - R - 14, 5, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke(); }
    }
    if (e.k === 'fy') {                                                   // garis kejut setiap kali disodok
      const j = Math.max(0, Math.sin(el * 11));
      if (j > 0.35) {
        ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
        for (const a of [-2.3, -1.57, -0.85]) { const r1 = R * 1.08, r2 = R * (1.08 + 0.35 * j); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); ctx.stroke(); }
        ctx.restore();
      }
      if (el > 0.25) text(Math.floor(el * 4) % 2 ? 'WEEK!' : 'WEK!', x, y - R - 16, 14, RED, { stroke: 2 });
    }
    // emoticon
    ctx.translate(x, y); ctx.rotate(rot);
    ctx.font = EMO_FONT(Math.max(4, 50 * sc)); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(emo.ch, 0, 3 * sc);
    ctx.restore();
  }
}

window.__EMO = { emoShow, emoSend, emoPos };

// ======================= PAPAN SKOR RONDE (kanan, di luar meja) =======================
const scoreSide = document.createElement('div');
scoreSide.id = 'scoreSide'; scoreSide.className = 'hidden';
document.body.appendChild(scoreSide);
let scoreSig = '';
function scorePlace() {
  const online = typeof NET !== 'undefined' && NET.on && NET.seats.length > 0, offline = MATCH.on || MATCH.done;
  const show = ST.scene === 'game' && ST.mode !== 'ludo' && ST.mode !== 'snake' && ST.mode !== 'capital' && ST.mode !== 'scatter' && (online || (offline && ST.players.length > 0));
  scoreSide.classList.toggle('hidden', !show);
  if (!show) return;
  const [x1, y1] = toCss(RIGHT_BOX[2] + 14, 96), [, y2] = toCss(0, HAND_BOX[3]);
  const left = x1, right = innerWidth - 8 - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sar')) || 0);
  const w = Math.max(64, Math.min(230, right - left));
  Object.assign(scoreSide.style, { left: left + 'px', top: y1 + 'px', width: w + 'px', maxHeight: (y2 - y1) + 'px' });
  scoreSide.classList.toggle('narrow', w < 110);
  const rows = online ? NET.seats.map((s, g) => ({ name: s.name, w: (NET.wins[s.id] || {}).w || 0, me: g === NET.mySeat }))
    : ST.players.map((p, i) => ({ name: p.name, w: MATCH.wins[i] || 0, me: i === 0 }));
  const R = online ? NET.rnd : MATCH.rnd, T = online ? NET.rounds : MATCH.rounds;
  const sig = JSON.stringify([R, T, rows]);
  if (sig === scoreSig) return;
  scoreSig = sig;
  const top = Math.max(...rows.map(r => r.w));
  scoreSide.innerHTML = `<div class="sshead">${t('on_rnd_of', { r: R, t: T })}</div>` + rows.map(r =>
    `<div class="ssrow${r.me ? ' me' : ''}${r.w === top && top > 0 ? ' lead' : ''}"><span>${esc(r.name)}</span><b>${r.w}</b></div>`).join('');
}
