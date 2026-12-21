/* Capitalism — papan bisnis ala "beli tanah, tagih sewa" (butuh game.js, ludo.js dimuat lebih dulu).
 * 2 sampai 4 pemain, 2 dadu, tanpa ronde. Papan 40 kotak: 4 pojok + 22 aset usaha (8 grup warna) + 4 infrastruktur
 * + 2 utilitas + 3 Insentif + 3 Bansos + 2 pajak.
 * Aturan (versi cepat):
 * - Modal Rp 1.500 jt. Lewat START = +Rp 200 jt. Dadu kembar = kocok lagi (kembar 3x = masuk bui).
 * - Berhenti di kota/transportasi/utilitas kosong = boleh beli. Punya orang = bayar sewa.
 *   Sewa kota = 10% harga (x2 kalau punya satu warna penuh, naik lagi tiap rumah). Transportasi 25/50/100/200 jt.
 *   Utilitas = jumlah dadu x 4 (x10 kalau punya keduanya).
 * - Punya satu warna penuh & berhenti di kotanya sendiri = boleh bangun rumah (maks 4, harga = setengah harga kota).
 * - Masuk bui = lewat satu giliran. Parkir liar = bayar tukang parkir Rp 20 jt.
 * - Menginjak aset orang lain (grup tanpa rumah) = boleh tawar beli aset itu (nego sampai 3 kali). PC juga bisa menawar aset kamu.
 * - Uang kurang = jual aset ke bank (50%) atau lelang ke pemain lain (nego). Habis semua & tetap minus = bangkrut. Sisa satu pemain = menang.
 *   Setelah 25 putaran, yang kekayaannya (uang + aset) paling besar = menang.
 */
'use strict';

Object.assign(TXT.en, {
  g_capital: '💰 Capitalism', h_capital: 'Capitalism', ka_money: 'MONEY', ka_props: 'assets',
  ka_chance: 'GOV. INCENTIVE', ka_chest: 'SOCIAL AID', ka_start: 'START', ka_jail: 'JAIL', ka_visit: 'just visiting',
  ka_park: 'ILLEGAL PARKING', ka_gojail: 'GO TO JAIL', ka_salary: 'collect Rp 200 jt', ka_tag: 'the rich get richer',
  ka_buy: 'BUY', ka_skip: 'SKIP', ka_buy_q: 'Buy for {p}? (rent {r})', ka_build: 'BUILD', ka_build_q: 'Build a house for {p}? (rent → {r})',
  ka_rent: 'RENT -{v}', ka_paid: '+{v}', ka_pass: '+Rp 200 jt!', ka_bust: 'BANKRUPT!', ka_jailed: 'TO JAIL!', ka_free: 'FREE!',
  ka_double: 'DOUBLE!', ka_round: 'Round {n}/{m}', ka_out: 'bankrupt', ka_worth: 'net worth',
  ka_log_start: 'Capitalism {n} players - {name} rolls first', ka_log_roll: '{name} rolls {a}+{b}', ka_log_buy: '{name} buys {c}',
  ka_short: 'NOT ENOUGH MONEY', ka_short_m: 'Short by {v}. Sell to the bank (50%) or auction it to other players.', ka_sell: 'Sell', ka_sell_h: 'Sell house', ka_giveup: 'GO BANKRUPT',
  ka_offer: 'OFFER', ka_done: 'DONE', ka_auction: 'Auction', ka_nego: 'NEGOTIATE', ka_cancel: 'CANCEL', ka_take: 'ACCEPT {p}', ka_my: 'Your offer', ka_tbuy_q: 'Make an offer to buy {c} from {o}?', ka_tbuy_t: 'Buy {c}', ka_tsell_t: 'Sell {c}', ka_ask: '{name} asks {p}', ka_bid: '{name} offers {p}', ka_counter: '{name}: "How about {p}?"', ka_final: '{name}: "Final price {p}!"', ka_nobid: 'Nobody bids on this asset', ka_bwant: '{name} wants to buy your {c}', ka_walk: '{name} walks away', ka_log_auc: '{name} auctions {c}',
  ka_price: 'Price', ka_pick: 'Pick an asset first', ka_yes: '{name} accepts! ✅', ka_no: '{name} refuses ❌', ka_nomoney: 'Not enough money',
  ka_none: 'No assets to trade', ka_buyer: 'Buyer', ka_wants: '{name} wants to buy {c} for {p}', ka_accept: 'ACCEPT', ka_reject: 'REJECT',
  ka_log_sell: '{name} sells {c} to the bank', ka_log_trade: '{a} sells {c} to {b} for {p}',
  ka_log_rent: '{name} pays {v} rent to {o}', ka_log_bust: '{name} is bankrupt!', ka_log_end: 'Game over! Winner: {name}', ka_log_house: '{name} builds a house in {c}',
});
Object.assign(TXT.id, {
  g_capital: '💰 Capitalism', h_capital: 'Capitalism', ka_money: 'UANG', ka_props: 'aset',
  ka_chance: 'INSENTIF PEMERINTAH', ka_chest: 'DANA BANSOS', ka_start: 'START', ka_jail: 'BUI', ka_visit: 'cuma mampir',
  ka_park: 'PARKIR LIAR', ka_gojail: 'MASUK BUI', ka_salary: 'terima Rp 200 jt', ka_tag: 'yang kaya makin kaya',
  ka_buy: 'BELI', ka_skip: 'LEWATI', ka_buy_q: 'Beli seharga {p}? (sewa {r})', ka_build: 'BANGUN', ka_build_q: 'Bangun rumah {p}? (sewa jadi {r})',
  ka_rent: 'SEWA -{v}', ka_paid: '+{v}', ka_pass: '+Rp 200 jt!', ka_bust: 'BANGKRUT!', ka_jailed: 'MASUK BUI!', ka_free: 'BEBAS!',
  ka_double: 'KEMBAR!', ka_round: 'Putaran {n}/{m}', ka_out: 'bangkrut', ka_worth: 'kekayaan',
  ka_log_start: 'Capitalism {n} pemain - {name} mengocok duluan', ka_log_roll: '{name} dapat {a}+{b}', ka_log_buy: '{name} membeli {c}',
  ka_short: 'UANG KURANG', ka_short_m: 'Kurang {v}. Jual ke bank (50%) atau lelang ke pemain lain.', ka_sell: 'Jual', ka_sell_h: 'Jual rumah', ka_giveup: 'MENYERAH (BANGKRUT)',
  ka_offer: 'TAWARKAN', ka_done: 'SELESAI', ka_auction: 'Lelang', ka_nego: 'NEGO', ka_cancel: 'BATAL', ka_take: 'TERIMA {p}', ka_my: 'Tawaranmu', ka_tbuy_q: 'Mau tawar beli {c} dari {o}?', ka_tbuy_t: 'Beli {c}', ka_tsell_t: 'Jual {c}', ka_ask: '{name} minta {p}', ka_bid: '{name} nawar {p}', ka_counter: '{name}: "Gimana kalau {p}?"', ka_final: '{name}: "Harga mati {p}!"', ka_nobid: 'Tidak ada yang nawar aset ini', ka_bwant: '{name} mau beli {c} kamu', ka_walk: '{name} batal', ka_log_auc: '{name} melelang {c}',
  ka_price: 'Harga', ka_pick: 'Pilih asetnya dulu', ka_yes: '{name} setuju! ✅', ka_no: '{name} menolak ❌', ka_nomoney: 'Uang tidak cukup',
  ka_none: 'Tidak ada aset yang bisa didagangkan', ka_buyer: 'Pembeli', ka_wants: '{name} mau beli {c} seharga {p}', ka_accept: 'TERIMA', ka_reject: 'TOLAK',
  ka_log_sell: '{name} menjual {c} ke bank', ka_log_trade: '{a} menjual {c} ke {b} seharga {p}',
  ka_log_rent: '{name} bayar sewa {v} ke {o}', ka_log_bust: '{name} bangkrut!', ka_log_end: 'Selesai! Menang: {name}', ka_log_house: '{name} membangun rumah di {c}',
});

// ======================= DATA PAPAN =======================
// grup warna kota (murah -> mahal)
const KA_GRP = { br: '#8d5a3b', lb: '#7fd3f7', pk: '#e85aa6', or: '#f7941d', rd: '#e63946', yl: '#ffd93d', gr: '#2ec46b', db: '#2d5bd7' };
// [jenis, nama, harga(jt), grup/ikon]
const KA_TILES = [
  ['start'],
  ['city', 'Warung Kopi', 60, 'br', '☕'], ['chest'], ['city', 'Laundry', 60, 'br', '🧺'], ['tax', 'Pungli', 200, '💸'], ['rail', 'Jalan Tol', 200, '🛣️'],
  ['city', 'Barbershop', 100, 'lb', '💈'], ['chance'], ['city', 'Konter HP', 100, 'lb', '📱'], ['city', 'Warteg', 120, 'lb', '🍜'],
  ['jail'],
  ['city', 'Gym', 140, 'pk', '🏋️'], ['util', 'PLN', 150, '💡'], ['city', 'Salon & Spa', 140, 'pk', '💅'], ['city', 'Kafe', 160, 'pk', '🧋'], ['rail', 'Stasiun', 200, '🚆'],
  ['city', 'Minimarket', 180, 'or', '🏪'], ['chest'], ['city', 'Bengkel', 180, 'or', '🔧'], ['city', 'Karaoke', 200, 'or', '🎤'],
  ['park'],
  ['city', 'Restoran', 220, 'rd', '🍽️'], ['chance'], ['city', 'Bioskop', 220, 'rd', '🎬'], ['city', 'Club Malam', 240, 'rd', '🪩'], ['rail', 'Pelabuhan', 200, '🚢'],
  ['city', 'Hotel', 260, 'yl', '🏨'], ['city', 'Rumah Sakit', 260, 'yl', '🏥'], ['util', 'PDAM', 150, '🚰'], ['city', 'Stadion', 280, 'yl', '🏟️'],
  ['gojail'],
  ['city', 'Mall', 300, 'gr', '🏬'], ['city', 'Pabrik', 300, 'gr', '🏭'], ['chest'], ['city', 'Apartemen', 320, 'gr', '🏢'], ['rail', 'Bandara', 200, '✈️'],
  ['chance'], ['city', 'Bank', 350, 'db', '🏦'], ['tax', 'Uang Pelicin', 100, '🧧'], ['city', 'Tambang Nikel', 400, 'db', '⛏️'],
];
const KA = { pos: [], money: [], own: {} };
const KA_FRAME = 16;                  // tebal bingkai kayu papan
const KA_PANEL = '#124a12';                     // warna panel PEMAIN & GILIRAN (senada gambar tengah)
let KA_BOARD = [320, 25, 1040, 745];
const KA_W = () => (KA_BOARD[2] - KA_BOARD[0]) / 12.2, KA_C = () => KA_W() * 1.6;
const kaRp = jt => jt >= 1000 ? `Rp ${(jt / 1000).toLocaleString('id-ID', { maximumFractionDigits: 2 })} M` : `Rp ${jt} jt`;

// kotak i -> [x1, y1, x2, y2, sisi]. sisi 0 bawah, 1 kiri, 2 atas, 3 kanan (start di pojok kanan bawah)
function kaRect(i) {
  const [X1, Y1, X2, Y2] = KA_BOARD, W = KA_W(), C = KA_C(), sd = Math.floor(i / 10), k = i % 10;
  if (k === 0) { const o = [[X2 - C, Y2 - C], [X1, Y2 - C], [X1, Y1], [X2 - C, Y1]][sd]; return [o[0], o[1], o[0] + C, o[1] + C, -1]; }
  if (sd === 0) { const x2 = X2 - C - (k - 1) * W; return [x2 - W, Y2 - C, x2, Y2, 0]; }
  if (sd === 1) { const y2 = Y2 - C - (k - 1) * W; return [X1, y2 - W, X1 + C, y2, 1]; }
  if (sd === 2) { const x1 = X1 + C + (k - 1) * W; return [x1, Y1, x1 + W, Y1 + C, 2]; }
  const y1 = Y1 + C + (k - 1) * W; return [X2 - C, y1, X2, y1 + W, 3];
}
// titik tengah kotak i (untuk bidak): agak ke sisi luar papan
function kaTileXY(i) {
  const [x1, y1, x2, y2, sd] = kaRect(i), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, d = KA_C() * 0.12;
  return sd === 0 ? [mx, my + d] : sd === 1 ? [mx - d, my] : sd === 2 ? [mx, my - d] : sd === 3 ? [mx + d, my] : [mx, my];
}

// ======================= KARTU =======================
// [teks ID, teks EN, efek]: {m: uang}, {go: kotak}, {back: n}, {jail: 1}, {each: uang dari tiap pemain}, {house: biaya per rumah}
const KA_CHANCE = [
  ['Dapat proyek titipan. Terima Rp 150 jt', 'Got a "favor" project. Collect Rp 150 jt', { m: 150 }],
  ['Kena OTT! Langsung masuk bui', 'Caught red-handed! Go to jail', { jail: 1 }],
  ['Maju ke START, terima Rp 200 jt', 'Advance to START, collect Rp 200 jt', { go: 0 }],
  ['Dipanggil ke Bank. Maju ke Bank', 'Summoned to the Bank. Advance to the Bank', { go: 37 }],
  ['Mundur 3 langkah', 'Go back 3 spaces', { back: 3 }],
  ['Subsidi salah sasaran. Terima Rp 50 jt', 'Misdirected subsidy. Collect Rp 50 jt', { m: 50 }],
  ['Bayar "uang damai" tilang Rp 50 jt', 'Pay a "peace fee" for a ticket Rp 50 jt', { m: -50 }],
  ['Renovasi rumah dinas: bayar Rp 25 jt per rumah', 'Renovate official homes: pay Rp 25 jt per house', { house: 25 }],
];
const KA_CHEST = [
  ['Bansos cair! Terima Rp 100 jt', 'Social aid paid out! Collect Rp 100 jt', { m: 100 }],
  ['Iuran kampung Rp 20 jt', 'Neighbourhood dues Rp 20 jt', { m: -20 }],
  ['Ulang tahun! Tiap pemain kasih Rp 10 jt', 'Birthday! Each player gives you Rp 10 jt', { each: 10 }],
  ['Bayar BPJS Rp 50 jt', 'Pay health insurance Rp 50 jt', { m: -50 }],
  ['Menang giveaway. Terima Rp 25 jt', 'Won a giveaway. Collect Rp 25 jt', { m: 25 }],
  ['Dapat warisan Rp 100 jt', 'Inheritance Rp 100 jt', { m: 100 }],
  ['Tagihan pinjol Rp 75 jt', 'Online loan bill Rp 75 jt', { m: -75 }],
  ['Pajak kendaraan Rp 40 jt', 'Vehicle tax Rp 40 jt', { m: -40 }],
];
const KA_START_MONEY = 1500, KA_MAX_ROUND = 25, KA_HOUSE_X = [1, 5, 15, 40, 60];

// ======================= HITUNGAN =======================
const kaGroupTiles = g => KA_TILES.map((T, i) => T[3] === g && T[0] === 'city' ? i : -1).filter(i => i >= 0);
const kaFullSet = (p, g) => kaGroupTiles(g).every(i => KA.own[i] === p);
function kaRent(i, diceSum) {
  const T = KA_TILES[i], o = KA.own[i];
  if (o == null) return 0;
  if (T[0] === 'city') {
    const base = Math.round(T[2] / 10), h = KA.houses[i] || 0;
    return h ? base * KA_HOUSE_X[h] : base * (kaFullSet(o, T[3]) ? 2 : 1);
  }
  if (T[0] === 'rail') { const n = KA_TILES.filter((X, j) => X[0] === 'rail' && KA.own[j] === o).length; return 25 * Math.pow(2, n - 1); }
  if (T[0] === 'util') { const n = KA_TILES.filter((X, j) => X[0] === 'util' && KA.own[j] === o).length; return (diceSum || 7) * (n === 2 ? 10 : 4); }
  return 0;
}
const kaWorth = p => KA.money[p] + KA_TILES.reduce((a, T, i) => a + (KA.own[i] === p ? T[2] + (KA.houses[i] || 0) * T[2] / 2 : 0), 0);
const kaAlive = () => ST.players.map((_, i) => i).filter(i => !KA.out[i]);
const kaTileName = i => { const T = KA_TILES[i]; return T[1] || t('ka_' + ({ start: 'start', jail: 'jail', park: 'park', gojail: 'gojail', chance: 'chance', chest: 'chest' }[T[0]])); };
// p bayar v (ke pemain "to" kalau ada). Uang kurang = jual aset ke bank dulu, habis semua baru bangkrut.
function kaPay(p, v, to, quiet, done) {
  KA.money[p] -= v; if (to != null) KA.money[to] += v;
  const [x, y] = kaTileXY(KA.pos[p]);
  if (!quiet) comic(x, y - 40, '-' + kaRp(v), RED, 17);
  refresh();
  if (KA.money[p] < 0) kaRaise(p, done || (() => { })); else if (done) done();
}
// ======================= JUAL KE BANK =======================
const kaMine = p => KA_TILES.map((_, i) => i).filter(i => KA.own[i] === p);
const kaGroupHouses = i => { const T = KA_TILES[i]; return T[0] === 'city' ? kaGroupTiles(T[3]).reduce((a, j) => a + (KA.houses[j] || 0), 0) : 0; };
const kaValue = i => KA_TILES[i][2] + (KA.houses[i] || 0) * KA_TILES[i][2] / 2;
function kaSellHouse(p, i) { if (!KA.houses[i]) return; KA.houses[i]--; if (!KA.houses[i]) delete KA.houses[i]; KA.money[p] += KA_TILES[i][2] / 4; }
function kaSellAsset(p, i) {
  if (KA.own[i] !== p || kaGroupHouses(i)) return;
  delete KA.own[i]; KA.money[p] += KA_TILES[i][2] / 2;
  logLine(t('ka_log_sell', { name: ST.players[p].name, c: KA_TILES[i][1] }));
  const [x, y] = kaTileXY(i); burst(x, y, 6, 'smoke');
}
// otomatis (PC): jual rumah dulu, lalu aset termurah, sampai uang tidak minus
function kaAutoRaise(p) {
  let guard = 200;
  while (KA.money[p] < 0 && guard--) {
    const hs = kaMine(p).filter(i => KA.houses[i]).sort((a, b) => KA_TILES[a][2] - KA_TILES[b][2]);
    if (hs.length) { kaSellHouse(p, hs[0]); continue; }
    const as = kaMine(p).sort((a, b) => KA_TILES[a][2] - KA_TILES[b][2]);
    if (!as.length) break;
    kaSellAsset(p, as[0]);
  }
  refresh();
  if (KA.money[p] < 0) kaBust(p);
}
function kaRaise(p, done) {
  if (!kaMine(p).length) { kaBust(p); done(); return; }
  if (kaCtl(p) === 'bot') { kaAutoRaise(p); done(); return; }
  kaSellPanel(p, done);
}
function kaSellPanel(p, done, note = '') {
  UI.screen = 'ka'; ST.busy = true;
  netEl.classList.remove('hidden'); netBox.classList.remove('wide'); netBox.classList.add('setup', 'kabox');
  const render = () => {
    if (KA.money[p] >= 0) { kaPanelClose(); done(); return; }
    const rows = kaMine(p).sort((a, b) => a - b).map(i => {
      const T = KA_TILES[i], h = KA.houses[i] || 0, gh = kaGroupHouses(i);
      const ic = T[0] === 'city' ? T[4] : T[3];
      return `<div class="karow"><span class="kaname"><i class="kadot" style="background:${KA_GRP[T[3]] || '#bbb'}"></i>${ic} ${T[1]}${h ? ' 🏠' + h : ''}</span>
        ${h ? `<button class="tb off" data-h="${i}">${t('ka_sell_h')} +${kaRp(T[2] / 4)}</button>` : ''}
        <button class="tb ${gh ? 'off dis' : 'yel'}" data-a="${i}" ${gh ? 'disabled' : ''}>${t('ka_sell')} +${kaRp(T[2] / 2)}</button>
        <button class="tb ${gh ? 'off dis' : 'green'}" data-l="${i}" ${gh ? 'disabled' : ''}>🔨 ${t('ka_auction')}</button></div>`;
    }).join('');
    netBox.innerHTML = `<h2>💸 ${t('ka_short')}</h2>
      <div class="kamsg">${t('ka_short_m', { v: kaRp(-KA.money[p]) })}${note ? '<br>' + note : ''}</div>
      <div class="kalist">${rows}</div>
      <div class="onbtns"><button class="tb pink" id="kaGive">${t('ka_giveup')}</button></div>`;
    netBox.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { kaSellHouse(p, +b.dataset.h); refresh(); render(); });
    netBox.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { note = ''; kaSellAsset(p, +b.dataset.a); refresh(); render(); });
    netBox.querySelectorAll('[data-l]').forEach(b => b.onclick = () => kaAuction(p, +b.dataset.l, m => { note = m || ''; kaSellPanel(p, done, note); }));
    netBox.querySelector('#kaGive').onclick = () => { kaPanelClose(); kaAutoRaise(p); done(); };
  };
  render();
}
function kaPanelClose() { netBox.classList.remove('kabox'); netHide(); ST.busy = false; }
function kaGain(p, v, msg) { KA.money[p] += v; const [x, y] = kaTileXY(KA.pos[p]); comic(x, y - 40, msg || '+' + kaRp(v), PLAY_C, 17); refresh(); }
function kaBust(p) {
  KA.out[p] = true; KA.money[p] = Math.min(0, KA.money[p]);
  for (const i in KA.own) if (KA.own[i] === p) { delete KA.own[i]; delete KA.houses[i]; }
  const [x, y] = kaTileXY(KA.pos[p]);
  comic(x, y - 60, t('ka_bust'), RED, 26); burst(x, y, 12, 'smoke'); playSound('hiihuu');
  logLine(t('ka_log_bust', { name: ST.players[p].name }));
}


// ======================= NEGO ANTAR PEMAIN =======================
// Dagang hanya untuk aset yang sedang diinjak (punya orang lain), atau saat jual aset karena kurang uang (lelang).
// aset bisa didagangkan kalau satu grup warnanya belum ada rumah
const kaTradable = p => kaMine(p).filter(i => !kaGroupHouses(i));
// apakah aset i melengkapi satu warna untuk pemain p (semua kota lain di grup sudah milik p)
const kaCompletes = (p, i) => { const T = KA_TILES[i]; return T[0] === 'city' && kaGroupTiles(T[3]).every(j => j === i || KA.own[j] === p); };
const kaR10 = v => Math.max(10, Math.round(v / 10) * 10);
// batas harga PC: berapa paling mahal PC mau BELI aset i
function kaBotMaxBuy(bot, i) {
  const v = KA_TILES[i][2] * (kaCompletes(bot, i) ? 1.8 : 1.05) * (0.9 + Math.random() * 0.2);
  return kaR10(Math.min(v, KA.money[bot] - 80));
}
// berapa paling murah PC mau JUAL aset i miliknya
function kaBotMinSell(bot, i) {
  const T = KA_TILES[i], mine = T[0] === 'city' ? kaGroupTiles(T[3]).filter(j => KA.own[j] === bot).length : 1;
  const keep = kaCompletes(0, i) ? 2.6 : mine > 1 ? 1.9 : 1.3;
  return kaR10(T[2] * keep * (0.92 + Math.random() * 0.16));
}
function kaTransfer(from, to, i, price) {
  KA.money[to] -= price; KA.money[from] += price; KA.own[i] = to;
  logLine(t('ka_log_trade', { a: ST.players[from].name, c: KA_TILES[i][1], b: ST.players[to].name, p: kaRp(price) }));
  const [x, y] = kaTileXY(i); burst(x, y, 10, 'star'); playSound('yes');
  refresh();
}
// jendela nego. o: { i, bot, buy (true = kamu membeli dari bot), limit, botPrice, title, done(price|null), cancelLabel }
function kaNego(o) {
  UI.screen = 'ka'; ST.busy = true;
  netEl.classList.remove('hidden'); netBox.classList.remove('wide'); netBox.classList.add('setup', 'kabox');
  const T = KA_TILES[o.i], nm = ST.players[o.bot].name, ic = T[0] === 'city' ? T[4] : T[3];
  let my = kaR10(o.buy ? Math.min(o.botPrice, KA.money[0]) * 0.8 : o.botPrice * 1.25), bp = o.botPrice, round = 0, msg = t(o.buy ? 'ka_ask' : 'ka_bid', { name: nm, p: kaRp(bp) }), final = false;
  const close = v => { kaPanelClose(); o.done(v); };
  const render = () => {
    netBox.innerHTML = `<h2>🤝 ${o.title}</h2>
      <div class="karow kahead"><span class="kaname"><i class="kadot" style="background:${KA_GRP[T[3]] || '#bbb'}"></i>${ic} ${T[1]}</span><span class="kaval">${kaRp(T[2])}</span></div>
      <div class="kamsg">${msg}</div>
      <div class="onrow"><span>${t('ka_my')}</span><div class="onpick kaprice"><button class="tb off" data-d="-50">-50</button><button class="tb off" data-d="-10">-10</button><b>${kaRp(my)}</b><button class="tb off" data-d="10">+10</button><button class="tb off" data-d="50">+50</button></div></div>
      <div class="onbtns kabtns"><button class="tb pink" id="kaNo">${o.cancelLabel || t('ka_cancel')}</button>
        <button class="tb yel" id="kaTake">${t('ka_take', { p: kaRp(bp) })}</button>
        ${final ? '' : `<button class="tb green" id="kaGo">${t('ka_offer')}</button>`}</div>`;
    netBox.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { my = Math.max(10, my + +b.dataset.d); if (o.buy) my = Math.min(my, KA.money[0]); render(); });
    netBox.querySelector('#kaNo').onclick = () => close(null);
    netBox.querySelector('#kaTake').onclick = () => { if (o.buy && KA.money[0] < bp) { msg = t('ka_nomoney'); render(); return; } close(bp); };
    const go = netBox.querySelector('#kaGo');
    if (go) go.onclick = () => {
      if (o.buy && KA.money[0] < my) { msg = t('ka_nomoney'); render(); return; }
      const ok = o.buy ? my >= o.limit : my <= o.limit;
      if (ok) { msg = t('ka_yes', { name: nm }); render(); later(dur(500) + 200, () => close(my)); return; }
      round++;
      // PC menawar balik: bergerak ke arah tawaranmu, tapi tidak melewati batasnya
      bp = o.buy ? kaR10(Math.max(o.limit, (bp + my) / 2)) : kaR10(Math.min(o.limit, (bp + my) / 2));
      if (round >= 3 || bp === o.limit) { final = true; msg = t('ka_final', { name: nm, p: kaRp(bp) }); }
      else msg = t('ka_counter', { name: nm, p: kaRp(bp) });
      render();
    };
  };
  render();
}
// kamu menginjak aset milik PC: boleh tawar beli aset itu
function kaOfferBuyHere(pi, i, done) {
  const o = KA.own[i];
  if (pi !== 0 || o == null || o === 0 || KA.out[o] || kaGroupHouses(i) || KA.money[0] < KA_TILES[i][2] * 0.6) { done(); return; }
  openDialog({ title: '🤝 ' + KA_TILES[i][1], msg: t('ka_tbuy_q', { c: KA_TILES[i][1], o: ST.players[o].name }), labels: [t('ka_nego'), t('ka_skip')], sel: 1, cancel: 1, bw: 160,
    onChoose: c => {
      if (c !== 0) { done(); return; }
      const lim = kaBotMinSell(o, i);
      kaNego({ i, bot: o, buy: true, limit: lim, botPrice: kaR10(lim * 1.2), title: t('ka_tbuy_t', { c: KA_TILES[i][1] }),
        done: v => { if (v != null && KA.own[i] === o) kaTransfer(o, 0, i, v); done(); } });
    } });
}
// PC menginjak aset kamu: kadang PC menawar beli (lebih sering kalau melengkapi warnanya)
function kaBotWantsHere(pi, i, done) {
  if (pi === 0 || KA.own[i] !== 0 || kaGroupHouses(i)) { done(); return; }
  const want = kaCompletes(pi, i) ? 0.9 : 0.3;
  const lim = kaBotMaxBuy(pi, i);
  if (Math.random() > want || lim < KA_TILES[i][2] * 0.6) { done(); return; }
  kaNego({ i, bot: pi, buy: false, limit: lim, botPrice: kaR10(lim * 0.8), title: t('ka_bwant', { name: ST.players[pi].name, c: KA_TILES[i][1] }), cancelLabel: t('ka_reject'),
    done: v => { if (v != null && KA.own[i] === 0) kaTransfer(0, pi, i, v); done(); } });
}
// lelang aset kamu ke pemain lain (saat uang kurang). Penawar tertinggi lalu nego.
function kaAuction(p, i, done) {
  const bids = kaAlive().filter(q => q !== p).map(q => ({ q, max: kaBotMaxBuy(q, i) })).filter(b => b.max >= KA_TILES[i][2] * 0.4).sort((a, b) => b.max - a.max);
  logLine(t('ka_log_auc', { name: ST.players[p].name, c: KA_TILES[i][1] }));
  if (!bids.length) { done(t('ka_nobid')); return; }
  const top = bids[0], second = bids[1] ? bids[1].max : KA_TILES[i][2] * 0.45;
  const open = kaR10(Math.min(top.max, second + 10));
  kaNego({ i, bot: top.q, buy: false, limit: top.max, botPrice: open, title: t('ka_auction') + ' ' + KA_TILES[i][1],
    done: v => { if (v != null && KA.own[i] === p) kaTransfer(p, top.q, i, v); done(v == null ? t('ka_walk', { name: ST.players[top.q].name }) : ''); } });
}

// ======================= ALUR GAME =======================
function capitalStart(n) {
  GEN++; tweens = []; stopSound();
  ST.mode = 'capital';
  ST.dialog = null; ST.overlay = null; ST.fly = null; ST.pop = null; ST.fx = []; ST.comics = []; ST.emos = [];
  ST.players = [];
  for (let i = 0; i < n; i++) ST.players.push({ name: i === 0 ? `P1-${t('you')}` : `PC ${i}`, hand: [], dead: [], human: i === 0 });
  if (typeof netSeatPlayers === 'function') netSeatPlayers();          // pakai username dari Pengaturan
  const size = 696, cx = LUD_C[0], PW = 226, GAP = 16;            // ruang untuk bingkai kayu
  KA_BOARD = [cx - size / 2, (CH - size) / 2, cx + size / 2, (CH + size) / 2];
  LUD_LEFT[2] = KA_BOARD[0] - KA_FRAME - GAP; LUD_LEFT[0] = LUD_LEFT[2] - PW;
  LUD_RIGHT[0] = KA_BOARD[2] + KA_FRAME + GAP + 6; LUD_RIGHT[2] = LUD_RIGHT[0] + PW;
  LUD_DICE[0] = (LUD_RIGHT[0] + LUD_RIGHT[2]) / 2;
  LUD.arms = ST.players.map((_, l) => l); LUD.k = 4; LUD.tok = ST.players.map(() => []);
  Object.assign(LUD, { die: 6, phase: 'roll', roll: null, seq: 0, popT: now(), t0: now(), tEnd: 0 });
  Object.assign(KA, { pos: ST.players.map(() => 0), money: ST.players.map(() => KA_START_MONEY), own: {}, houses: {}, out: ST.players.map(() => false),
    jail: ST.players.map(() => false), dice: [5, 6], rolling: null, hop: null, card: null, dbl: 0, round: 1, last: null, sum: 0 });
  ST.active = true; ST.busy = false; ST.current = 0; ST.hand = [];
  logLine(t('ka_log_start', { n, name: ST.players[0].name }));
  refresh();
  ST.busy = true;
  later(dur(700) + 150, () => { ST.busy = false; kaTurn(); });
}
const kaCtl = pi => pi === 0 ? 'me' : 'bot';
function kaTurn() {
  if (!ST.active) return;
  const pi = ST.current;
  if (KA.jail[pi]) {                                          // di bui: lewat satu giliran
    KA.jail[pi] = false;
    const [x, y] = kaTileXY(KA.pos[pi]); comic(x, y - 50, t('ka_free'), SKY, 20);
    ST.busy = true; later(dur(900) + 100, () => kaNext(pi, false)); return;
  }
  ST.busy = false; LUD.phase = 'roll'; LUD.seq++;
  refresh();
  if (kaCtl(pi) === 'bot') later(dur(650) + 120, () => kaRoll(pi));
  else comic(LUD_DICE[0], 200, t('your_turn'), SKY, 22);
}
function kaRollMe() {
  if (!ST.active || ST.busy || ST.overlay || ST.dialog || ST.current !== 0 || LUD.phase !== 'roll') return;
  kaRoll(0);
}
function kaRoll(pi) {
  if (!ST.active || ST.busy) return;
  const a = 1 + Math.floor(Math.random() * 6), b = 1 + Math.floor(Math.random() * 6), g = GEN;
  ST.busy = true; LUD.phase = 'anim'; LUD.seq++;
  KA.rolling = { t0: now(), ms: dur(900), a, b };
  ludDiceSfx(KA.rolling.ms || 300);
  later((KA.rolling.ms || 0) + 40, () => {
    if (g !== GEN) return;
    KA.rolling = null; KA.dice = [a, b]; KA.sum = a + b; LUD.popT = now();
    logLine(t('ka_log_roll', { name: ST.players[pi].name, a, b }));
    const dbl = a === b;
    if (dbl) {
      KA.dbl++;
      if (KA.dbl >= 3) { KA.dbl = 0; kaGoJail(pi); return; }
      comic(LUD_DICE[0], 200, t('ka_double'), PINK, 24);
    } else KA.dbl = 0;
    kaWalk(pi, a + b, () => kaLand(pi));
  });
}
// jalan kotak demi kotak (maju/mundur). Lewat START (maju) = +200.
function kaWalk(pi, steps, done) {
  const g = GEN, dir = steps < 0 ? -1 : 1;
  let left = Math.abs(steps), n = 0;
  const step = () => {
    if (g !== GEN) return;
    if (left <= 0) { KA.hop = null; done(); return; }
    const s0 = KA.pos[pi], s1 = (s0 + dir + 40) % 40;
    left--; n++;
    KA.hop = { p: pi, a: kaTileXY(s0), b: kaTileXY(s1), t: 0 };
    KA.pos[pi] = s1;
    if (s1 === 0 && dir > 0) kaGain(pi, 200, t('ka_pass'));
    if (!S.anim) { step(); return; }
    tween(130, x => { if (KA.hop) KA.hop.t = x; }, () => { if (g === GEN) { ludTok(n - 1, left === 0); step(); } });
  };
  step();
}
function kaGoJail(pi) {
  KA.pos[pi] = 10; KA.jail[pi] = true; KA.dbl = 0;
  const [x, y] = kaTileXY(10); comic(x, y - 50, t('ka_jailed'), RED, 24); burst(x, y, 8, 'smoke');
  refresh();
  later(dur(800) + 100, () => kaNext(pi, false));
}
function kaLand(pi) {
  const i = KA.pos[pi], T = KA_TILES[i], p = ST.players[pi], g = GEN;
  KA.last = { p: pi, t0: now() };
  const after = () => { if (g !== GEN) return; if (KA.out[pi]) { kaNext(pi, false); return; } later(dur(350) + 60, () => kaNext(pi, KA.dice[0] === KA.dice[1])); };
  if (T[0] === 'gojail') { kaGoJail(pi); return; }
  if (T[0] === 'tax') { kaPay(pi, T[2], null, false, after); return; }
  if (T[0] === 'park') { kaPay(pi, 20, null, false, after); return; }
  if (T[0] === 'chance' || T[0] === 'chest') { kaCard(pi, T[0] === 'chance', after); return; }
  if (T[0] === 'city' || T[0] === 'rail' || T[0] === 'util') {
    const o = KA.own[i];
    if (o == null) {                                           // kosong: beli?
      const price = T[2];
      if (KA.money[pi] < price) { after(); return; }
      const buy = () => { KA.money[pi] -= price; KA.own[i] = pi; logLine(t('ka_log_buy', { name: p.name, c: T[1] })); const [x, y] = kaTileXY(i); burst(x, y, 8, 'star'); if (pi === 0) playSound('yes'); refresh(); after(); };
      if (kaCtl(pi) === 'bot') { if (KA.money[pi] - price >= 120 || Math.random() < 0.15) later(dur(400), buy); else after(); return; }
      openDialog({ title: T[1], msg: t('ka_buy_q', { p: kaRp(price), r: kaRp(Math.max(1, Math.round(price / 10))) }), labels: [t('ka_buy'), t('ka_skip')], sel: 0, cancel: 1,
        onChoose: c => { if (c === 0) buy(); else after(); } });
      return;
    }
    if (o === pi) {                                            // kota sendiri: bangun rumah?
      const h = KA.houses[i] || 0, cost = T[2] / 2;
      if (T[0] === 'city' && kaFullSet(pi, T[3]) && h < 4 && KA.money[pi] >= cost) {
        const build = () => { KA.money[pi] -= cost; KA.houses[i] = h + 1; logLine(t('ka_log_house', { name: p.name, c: T[1] })); const [x, y] = kaTileXY(i); burst(x, y, 8, 'star'); refresh(); after(); };
        if (kaCtl(pi) === 'bot') { if (KA.money[pi] - cost >= 200) later(dur(400), build); else after(); return; }
        const base = Math.round(T[2] / 10);
        openDialog({ title: T[1], msg: t('ka_build_q', { p: kaRp(cost), r: kaRp(base * KA_HOUSE_X[h + 1]) }), labels: [t('ka_build'), t('ka_skip')], sel: 0, cancel: 1,
          onChoose: c => { if (c === 0) build(); else after(); } });
        return;
      }
      after(); return;
    }
    if (KA.out[o]) { after(); return; }
    const r = kaRent(i, KA.sum);
    logLine(t('ka_log_rent', { name: p.name, v: kaRp(r), o: ST.players[o].name }));
    const [x, y] = kaTileXY(i); comic(x, y - 62, t('ka_rent', { v: kaRp(r) }), RED, 20);
    kaPay(pi, r, o, true, () => { if (KA.out[pi]) { after(); return; } (pi === 0 ? kaOfferBuyHere : kaBotWantsHere)(pi, i, after); }); return;
  }
  after();
}
function kaCard(pi, chance, after) {
  const deck = chance ? KA_CHANCE : KA_CHEST, c = deck[Math.floor(Math.random() * deck.length)], e = c[2], g = GEN;
  KA.card = { chance, txt: S.lang === 'id' ? c[0] : c[1], t0: now() };
  later(dur(1700) + 200, () => {
    if (g !== GEN) return;
    KA.card = null;
    if (e.m > 0) { kaGain(pi, e.m); after(); }
    else if (e.m < 0) kaPay(pi, -e.m, null, false, after);
    else if (e.jail) kaGoJail(pi);
    else if (e.go != null) { const steps = (e.go - KA.pos[pi] + 40) % 40; kaWalk(pi, steps, () => kaLand(pi)); }
    else if (e.back) kaWalk(pi, -e.back, () => kaLand(pi));
    else if (e.each) { kaAlive().forEach(q => { if (q !== pi) { KA.money[q] -= e.each; KA.money[pi] += e.each; if (KA.money[q] < 0) kaAutoRaise(q); } }); kaGain(pi, 0, '+' + kaRp(e.each * (kaAlive().length - 1))); after(); }
    else if (e.house) { const n = Object.keys(KA.houses).filter(i => KA.own[i] === pi).reduce((a, i) => a + KA.houses[i], 0); if (n) kaPay(pi, n * e.house, null, false, after); else after(); }
    else after();
  });
}
function kaNext(pi, again) {
  if (!ST.active) return;
  const alive = kaAlive();
  if (alive.length <= 1) { kaEnd(alive[0]); return; }
  if (again && !KA.out[pi] && !KA.jail[pi]) { kaTurn(); return; }
  KA.dbl = 0;
  let n = pi;
  do { n = (n + 1) % ST.players.length; if (n === 0) KA.round++; } while (KA.out[n]);
  if (KA.round > KA_MAX_ROUND) { kaEnd(alive.sort((a, b) => kaWorth(b) - kaWorth(a))[0]); return; }
  ST.current = n;
  kaTurn();
}
function kaEnd(w) {
  ST.active = false; ST.busy = false; LUD.phase = 'end'; LUD.tEnd = now();
  const name = ST.players[w].name;
  logLine(t('ka_log_end', { name }));
  refresh();
  showOverlay(w === 0 ? t('win') : t('lose'), '', '', w === 0, `🏆 ${name}`);
}
function kaPointer(x, y) {
  const cx = LUD_DICE[0];
  if (Math.abs(x - cx) <= 120 && y >= 190 && y <= 490) kaRollMe();
}
function kaKey(e) { if (e.key === 'Enter' || e.key === ' ') { kaRollMe(); return true; } return false; }

// ======================= GAMBAR =======================
function kaWrap(str, maxW, size) {
  const words = str.split(' '), lines = []; let cur = '';
  for (const w of words) { const tr = cur ? cur + ' ' + w : w; if (measure(tr, size) > maxW && cur) { lines.push(cur); cur = w; } else cur = tr; }
  if (cur) lines.push(cur);
  return lines;
}
// satu kotak, tulisan selalu tegak. Pita warna kota di sisi dalam papan.
function kaDrawTile(i) {
  const T = KA_TILES[i], [x1, y1, x2, y2, sd] = kaRect(i), W = x2 - x1, H = y2 - y1;
  ctx.fillStyle = '#fbf6e9'; ctx.fillRect(x1, y1, W, H);
  const kind = T[0], fs = 9.5;
  // area isi (tanpa pita)
  let cx1 = x1, cy1 = y1, cx2 = x2, cy2 = y2;
  if (kind === 'city') {
    const bw = 0.22 * KA_C();
    let b;
    if (sd === 0) { b = [x1, y1, x2, y1 + bw]; cy1 += bw; }
    else if (sd === 2) { b = [x1, y2 - bw, x2, y2]; cy2 -= bw; }
    else if (sd === 1) { b = [x2 - bw, y1, x2, y2]; cx2 -= bw; }
    else { b = [x1, y1, x1 + bw, y2]; cx1 += bw; }
    ctx.fillStyle = KA_GRP[T[3]]; ctx.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
    ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.strokeRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
  } else if (kind === 'chance' || kind === 'chest') {
    ctx.fillStyle = kind === 'chance' ? '#fff0d6' : '#e2f3ff'; ctx.fillRect(x1, y1, W, H);
  }
  // kilau ubin: tepi atas terang, tepi bawah sedikit gelap
  ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(x1, y1, W, 2.5);
  ctx.fillStyle = 'rgba(90,60,20,0.08)'; ctx.fillRect(x1, y2 - 2.5, W, 2.5);
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(42,27,61,0.55)'; ctx.strokeRect(x1, y1, W, H);
  const mx = (cx1 + cx2) / 2, cw = cx2 - cx1 - 6, ch = cy2 - cy1, wide = cw > ch;   // kotak sisi kiri/kanan = melebar
  const lines = [];   // [teks, ukuran, warna]
  if (kind === 'city' || kind === 'rail' || kind === 'util' || kind === 'tax') {
    lines.push([kind === 'city' ? T[4] : T[3], wide ? 16 : 19, INK]);
    kaWrap(T[1], cw, fs - 0.5).forEach(l => lines.push([l, fs - 0.5, INK]));
    lines.push([kaRp(T[2]), 8.5, kind === 'tax' ? RED : '#5a4a70']);
  } else if (kind === 'chance' || kind === 'chest') {
    const c = kind === 'chance';
    lines.push([c ? '❓' : '🎁', wide ? 17 : 20, INK]);
    kaWrap(t(c ? 'ka_chance' : 'ka_chest'), cw, 8).forEach(l => lines.push([l, 8, c ? '#c0742f' : '#1d6f8f']));
  }
  const lh = l => l[1] + (l[1] > 12 ? 4 : 2.5), tot = lines.reduce((a, l) => a + lh(l), 0);
  let y = (cy1 + cy2) / 2 - tot / 2;
  for (const l of lines) { text(l[0], mx, y + lh(l) / 2, l[1], l[2], { stroke: 0 }); y += lh(l); }
  const hs = KA.houses && KA.houses[i];
  if (hs && kind === 'city') {                                       // rumah kecil di pita warna
    const bw = 0.22 * KA_C(), hz = 8;
    for (let k = 0; k < hs; k++) {
      let hx, hy;
      if (sd === 0 || sd === 2) { hx = x1 + W / 2 + (k - (hs - 1) / 2) * (hz + 3); hy = sd === 0 ? y1 + bw / 2 : y2 - bw / 2; }
      else { hy = y1 + H / 2 + (k - (hs - 1) / 2) * (hz + 3); hx = sd === 1 ? x2 - bw / 2 : x1 + bw / 2; }
      ctx.fillStyle = '#2ec46b'; ctx.fillRect(hx - hz / 2, hy - hz / 2, hz, hz); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.strokeRect(hx - hz / 2, hy - hz / 2, hz, hz);
    }
  }
  const o = KA.own[i];
  if (o != null && kind !== 'chance' && kind !== 'chest') {         // pemilik: titik warna pemain di pojok
    ctx.beginPath(); ctx.arc(cx2 - 7, cy2 - 7, 5, 0, Math.PI * 2); ctx.fillStyle = ludColor(o); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = INK; ctx.stroke();
  }
}
function kaDrawCorner(i) {
  const [x1, y1, x2] = kaRect(i), y2 = y1 + (x2 - x1), W = x2 - x1, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, kind = KA_TILES[i][0];
  const bg = { start: '#d8f7dd', jail: '#ffe2c4', park: '#e9e2ff', gojail: '#ffd6d6' }[kind];
  ctx.fillStyle = bg; ctx.fillRect(x1, y1, W, W);
  ctx.lineWidth = 1.5; ctx.strokeStyle = 'rgba(42,27,61,0.55)'; ctx.strokeRect(x1, y1, W, W);
  ctx.save(); ctx.translate(mx, my);
  if (kind === 'start') {
    text(t('ka_start'), 0, -14, 20, '#178a46', { stroke: 0 });
    text('◄◄◄', 0, 10, 18, RED, { stroke: 0 });
    text(t('ka_salary'), 0, 30, 8, INK, { stroke: 0 });
  } else if (kind === 'jail') {
    text('🔒', 0, -12, 26, INK, { stroke: 0 }); text(t('ka_jail'), 0, 16, 16, '#c0742f', { stroke: 0 }); text(t('ka_visit'), 0, 32, 8, INK, { stroke: 0 });
  } else if (kind === 'park') {
    text('🅿️', 0, -10, 26, INK, { stroke: 0 }); text(t('ka_park'), 0, 18, 12, '#6a32b0', { stroke: 0 });
  } else {
    text('👮', 0, -10, 26, INK, { stroke: 0 }); text(t('ka_gojail'), 0, 18, 13, RED, { stroke: 0 });
  }
  ctx.restore();
}
function kaDrawBoard() {
  const [x1, y1, x2, y2] = KA_BOARD, h = (x2 - x1) / 2, cx = x1 + h, cy = y1 + h, W = KA_W(), C = KA_C();
  woodFrame(x1, y1, x2, y2, KA_FRAME, 22);                          // bingkai kayu (sama seperti Ludo & Ular Tangga)
  // tengah papan
  rrPath(x1 + C, y1 + C, x2 - C, y2 - C, 6); ctx.fillStyle = '#cdeccf'; ctx.fill();
  for (let i = 0; i < 40; i++) { if (i % 10) kaDrawTile(i); else kaDrawCorner(i); }
  rrPath(x1, y1, x2, y2, 12); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  rrPath(x1 + C, y1 + C, x2 - C, y2 - C, 4); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  // gambar CAPITALISM di tengah papan
  const im = IMG.capCenter;
  if (imgReady(im)) {
    ctx.save(); rrPath(x1 + C, y1 + C, x2 - C, y2 - C, 4); ctx.clip();
    ctx.drawImage(im, x1 + C, y1 + C, x2 - x1 - 2 * C, y2 - y1 - 2 * C);
    ctx.restore();
    rrPath(x1 + C, y1 + C, x2 - C, y2 - C, 4); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke();
  }
  // dua tumpukan kartu di pojok kiri atas & kanan bawah, supaya tulisan di gambar tidak tertutup
  const card = (x, y, fill, ic, lab, col) => {
    rrPath(x - 62 + 5, y - 38 + 6, x + 62 + 5, y + 38 + 6, 10); ctx.fillStyle = INK; ctx.fill();
    rrPath(x - 62, y - 38, x + 62, y + 38, 10); ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
    text(ic, x, y - 10, 24, INK, { stroke: 0 });
    kaWrap(lab, 110, 10).forEach((ln, k) => text(ln, x, y + 16 + k * 11, 10, col, { stroke: 0 }));
  };
  card(x1 + C + 82, y1 + C + 56, '#fff0d6', '❓', t('ka_chance'), '#c0742f');
  card(x2 - C - 82, y2 - C - 56, '#e2f3ff', '🎁', t('ka_chest'), '#1d6f8f');
}
function kaDrawPawns() {
  const r = KA_W() * 0.3, groups = {};
  ST.players.forEach((_, p) => { if (KA.out[p] || (KA.hop && KA.hop.p === p)) return; (groups[KA.pos[p]] = groups[KA.pos[p]] || []).push(p); });
  for (const s in groups) {
    const g = groups[s], [x, y] = kaTileXY(+s), m = g.length;
    g.forEach((p, i) => {
      let sc = 1;
      if (KA.last && KA.last.p === p && S.anim) { const q = Math.min(1, (now() - KA.last.t0) / 420); sc = 1 + 0.25 * Math.sin(q * Math.PI * 2.5) * (1 - q); }
      ludPawn(x + (m > 1 ? (i - (m - 1) / 2) * r * 0.9 : 0), y + (i % 2 ? -5 : 5) * (m > 1), r * sc, ludColor(p), LUD_DARK[p]);
    });
  }
  const h = KA.hop;
  if (h) { const e = easeInOut(h.t), x = lerp(h.a[0], h.b[0], e), y = lerp(h.a[1], h.b[1], e) - Math.sin(Math.PI * e) * KA_W() * 0.5; ludPawn(x, y, r * 1.08, ludColor(h.p), LUD_DARK[h.p]); }
}
// posisi emoticon: di kanan kartu pemain (urutan = paling kaya di atas)
function kaEmoPos(l) {
  const n = ST.players.length, top = LUD_LEFT[1] + 74, rh = Math.min(104, (LUD_LEFT[3] - 90 - top) / Math.max(1, n));
  const k = ST.players.map((_, i) => i).sort((a, b) => (KA.out[a] - KA.out[b]) || KA.money[b] - KA.money[a] || a - b).indexOf(l);
  return [LUD_LEFT[2] + 52, top + k * rh + (rh - 8) / 2, EMO_SC, 'l'];
}
function kaDrawLeft() {
  const [x1, y1, x2] = LUD_LEFT, n = ST.players.length;
  text(t('lud_players'), (x1 + x2) / 2, y1 + 44, 20, YEL, { stroke: 2 });
  const top = y1 + 74, rh = Math.min(104, (LUD_LEFT[3] - 90 - top) / Math.max(1, n));
  const ord = ST.players.map((_, i) => i).sort((a, b) => (KA.out[a] - KA.out[b]) || KA.money[b] - KA.money[a] || a - b);
  ord.forEach((i, k) => {
    const p = ST.players[i], y = top + k * rh, turn = ST.active && ST.current === i;
    rrPath(x1 + 14 + 3, y + 4, x2 - 14 + 3, y + rh - 8 + 4, 16); ctx.fillStyle = INK; ctx.fill();
    rrPath(x1 + 14, y, x2 - 14, y + rh - 8, 16); ctx.fillStyle = turn ? '#3a2d63' : BAR2; ctx.fill();
    ctx.lineWidth = turn ? 4 : 3; ctx.strokeStyle = turn ? YEL : INK; ctx.stroke();
    const cy = y + (rh - 8) / 2;
    ludPawn(x1 + 44, cy + 2, Math.min(17, rh * 0.2), ludColor(i), LUD_DARK[i]);
    text((turn ? '▶ ' : '') + p.name, x1 + 70, cy - 27, 15, turn ? YEL : (i === 0 ? SKY : '#fff'), { stroke: 2, align: 'left' });
    if (KA.out[i]) text(t('ka_bust'), x1 + 70, cy, 18, RED, { stroke: 2, align: 'left' });
    else text(kaRp(KA.money[i]), x1 + 70, cy, 22, turn ? YEL : '#fff', { stroke: 2.5, align: 'left' });
    // jumlah aset, besar di bawah uang
    const own = Object.values(KA.own).filter(o => o === i).length;
    text(`🏠 ${own} ${t('ka_props')}`, x1 + 70, cy + 27, 18, '#ffe9a8', { stroke: 2, align: 'left' });
  });
}
function kaDrawRight() {
  const [x1, y1, x2, y2] = LUD_RIGHT, cx = (x1 + x2) / 2;
  text(t('lud_turn'), cx, y1 + 50, 20, YEL, { stroke: 2 });
  const p = ST.current;
  ludPawn(cx - measure(ST.players[p].name, 19) / 2 - 22, y1 + 96, 14, ludColor(p), LUD_DARK[p]);
  text(ST.players[p].name, cx + 12, y1 + 92, 19, p === 0 ? SKY : '#fff', { stroke: 2 });
  // dua dadu
  text(t('ka_round', { n: Math.min(KA.round, KA_MAX_ROUND), m: KA_MAX_ROUND }), cx, y1 + 132, 15, '#e0d8ff', { stroke: 1.5 });
  const dy = 300, s = 84, myRoll = ST.active && LUD.phase === 'roll' && ST.current === 0 && !ST.busy;
  if (myRoll) { ctx.beginPath(); ctx.arc(cx, dy + (S.anim ? Math.sin(now() / 180) * 4 : 0), 108, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,217,61,0.22)'; ctx.fill(); }
  let a = KA.dice[0], b = KA.dice[1], ra = -0.12, rb = 0.15, oy = 0, sc = 1;
  const ro = KA.rolling;
  if (ro) {
    const k = clamp((now() - ro.t0) / Math.max(1, ro.ms), 0, 1);
    oy = -90 * 4 * k * (1 - k); ra = k * Math.PI * 6; rb = -k * Math.PI * 7; sc = 1 + 0.3 * Math.sin(k * Math.PI);
    if (k < 0.85) { a = 1 + Math.floor((now() / 45) % 6); b = 1 + Math.floor((now() / 55 + 3) % 6); } else { a = ro.a; b = ro.b; }
  } else if (S.anim) { const q = Math.min(1, (now() - LUD.popT) / 420); sc = 1 + 0.15 * Math.sin(q * Math.PI * 2) * (1 - q); }
  ludDice(cx - 48, dy - 6 + oy, s * sc, a, ra, myRoll ? '#fff3c4' : '#fffaf0');
  ludDice(cx + 48, dy + 8 + oy * 0.8, s * sc, b, rb, myRoll ? '#fff3c4' : '#fffaf0');
  const by = dy + 150, bw = 170, bh = 58;
  if (myRoll) {
  rrPath(cx - bw / 2 + 4, by - bh / 2 + 6, cx + bw / 2 + 4, by + bh / 2 + 6, 16); ctx.fillStyle = INK; ctx.fill();
  rrPath(cx - bw / 2, by - bh / 2, cx + bw / 2, by + bh / 2, 16); ctx.fillStyle = PINK; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  text(t('lud_roll'), cx, by + 2, 24, '#fff', { stroke: 2 });
  } else if (ST.active && ST.current !== 0) text(t('lud_wait'), cx, by, 15, '#e0ffe9', { stroke: 1.5 });
  // kotak tempat kamu berdiri
  const T = KA_TILES[KA.pos[0]], xa = x1 + 26, xb = x2 - 26, ya = y2 - 74, yb = ya + 42;
  rrPath(xa + 4, ya + 5, xb + 4, yb + 5, 14); ctx.fillStyle = INK; ctx.fill();
  rrPath(xa, ya, xb, yb, 14); ctx.fillStyle = BAR2; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke();
  const nm = kaTileName(KA.pos[0]);
  text(`📍 ${nm}`, (xa + xb) / 2, (ya + yb) / 2 + 1, 15, YEL);
}
function kaDrawCard() {
  const c = KA.card; if (!c) return;
  const [x1, y1, x2] = KA_BOARD, cx = (x1 + x2) / 2, cy = y1 + (x2 - x1) / 2, q = Math.min(1, (now() - c.t0) / 350);
  const sc = S.anim ? easeOutBack(q) : 1, W = 360 * sc, H = 220 * sc;
  ctx.save(); ctx.translate(cx, cy); ctx.rotate((1 - q) * -0.4);
  rrPath(-W / 2 + 8, -H / 2 + 10, W / 2 + 8, H / 2 + 10, 20); ctx.fillStyle = INK; ctx.fill();
  rrPath(-W / 2, -H / 2, W / 2, H / 2, 20); ctx.fillStyle = c.chance ? '#fff0d6' : '#e2f3ff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
  if (q > 0.6) {
    text(c.chance ? '❓' : '🎁', 0, -62, 34, INK, { stroke: 0 });
    text(t(c.chance ? 'ka_chance' : 'ka_chest'), 0, -26, 16, c.chance ? '#c0742f' : '#1d6f8f', { stroke: 0 });
    kaWrap(c.txt, W - 50, 19).forEach((ln, k, A) => text(ln, 0, 18 + (k - (A.length - 1) / 2) * 24, 19, INK, { stroke: 0 }));
  }
  ctx.restore();
}
function drawCapitalGame(dtf) {
  screenTransform();
  ctx.fillStyle = BAR; ctx.fillRect(0, 0, VW, VH);
  fitView(CW, CH, gameArea());
  const [vx0, vy0, vx1, vy1] = visibleBase();
  const gr = ctx.createLinearGradient(0, 0, 0, CH);
  [[0, SKY_TOP], [0.45, SKY_MID], [0.66, SKY_LOW], [0.70, FLOOR], [1, '#2a1c3e']].forEach(([a, c]) => gr.addColorStop(a, c));
  ctx.fillStyle = gr; ctx.fillRect(vx0, vy0, vx1 - vx0, vy1 - vy0);
  fancyPanel(...LUD_LEFT); fancyPanel(...LUD_RIGHT);                // panel ungu berpola seperti game lain
  if (ST.players.length && KA.pos.length === ST.players.length) { kaDrawBoard(); kaDrawPawns(); kaDrawLeft(); kaDrawRight(); kaDrawCard(); }
  const [px, py] = ST.pointer;
  const hand = !ST.dialog && !ST.overlay && ST.active && ST.current === 0 && !ST.busy && LUD.phase === 'roll' && Math.abs(px - LUD_DICE[0]) <= 120 && py >= 190 && py <= 490;
  cv.style.cursor = (hand || (ST.dialog && dialogHit(px, py) >= 0)) ? 'pointer' : '';
  drawFx(dtf); drawOverlay(dtf); drawDialog();
}
