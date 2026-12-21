# ♠ Seven Scop

Game kartu bergaya toon: **7 Spade** (Seven/Sevens), **Capsa Banting**, **War Zone**, **Domino (Gaple)**, dan **Ludo**. Kamu lawan PC, 2 sampai 4 pemain (Ludo sampai 6), bisa dimainkan langsung di browser.

Di menu: **Main Baru → pilih game (7 Spade / Capsa / War Zone / Domino) → pilih jumlah pemain → pilih 3 atau 5 ronde**. Tiap ronde dibuka **ROUND n**, diakhiri **YOU WIN!/YOU LOST!**, lalu lanjut otomatis; papan skor di kanan, hasil akhir setelah ronde terakhir. ↻ = pertandingan baru.

## Cara main 7 Spade

- Kartu **♠7** membuka permainan. Setelah itu, tiap jenis kartu (Sekop, Hati, Wajik, Keriting) dimulai dari 7 lalu disambung ke atas (8 → K → As) atau ke bawah (6 → 2 → As).
- Kartu **hijau** di tanganmu bisa dimainkan. Kalau tidak ada yang hijau, kamu wajib **membuang** satu kartu (oranye). Kartu 6 dan 8 tidak boleh dibuang selama masih ada kartu lain.
- Kartu yang dibuang jadi minus: A = 15, K = 13, Q = 12, J = 11, angka sesuai nilainya.
- Setelah semua kartu habis, **minus paling sedikit menang**.

## Cara main Capsa Banting

- Tiap pemain dapat **13 kartu**. Urutan angka: 3 (terendah) → 4 … K → A → **2 (tertinggi)**. Urutan jenis: ♦ < ♣ < ♥ < ♠.
- Pemegang kartu terkecil (**3♦** kalau 4 pemain) buka duluan dan wajib memakai kartu itu.
- Kombinasi: **satuan, pair, tris**, dan **5 kartu**: straight < flush < full house < four of a kind < straight flush.
- Lawan harus membalas dengan jumlah kartu yang sama dan lebih tinggi, atau **PASS**. Kalau semua pass, yang terakhir main dapat giliran bebas.
- **BOM:** four of a kind atau straight flush boleh membanting kartu 2 satuan.
- Yang kartunya **habis duluan menang**.
- Cara main: sentuh kartu untuk memilih (kartu naik), lalu tekan **BANTING!**. Keyboard: Enter = banting, P = pass.

## Cara main War Zone

- Seperti Capsa, tapi **cuma boleh 1 kartu** setiap giliran. Semua kartu terbuka, tiap pemain 13 kartu.
- Siapa saja bisa mulai (diacak). Pemain berikutnya harus mengeluarkan kartu yang **lebih besar**, atau **PASS**.
- Urutan sama seperti Capsa: 3 < 4 < … < K < A < **2**, dan kalau angkanya sama: ♠ > ♥ > ♣ > ♦.
- Kalau semua pass, yang terakhir mengeluarkan kartu dapat giliran **bebas**.
- Yang kartunya **habis duluan menang**. Kartu hijau = bisa dikeluarkan, sentuh langsung untuk main.

## Cara main Scattergories
- Pilih kategori (Negara / Hewan / Buah / Benda, boleh lebih dari satu), bahasa jawaban (Indonesia / English), 2–4 pemain, 3 atau 5 ronde.
- Jawaban hanya diterima dalam bahasa yang dipilih. Kalau poin teratas seri, ada ronde final sampai ada pemenang.
- Tiap ronde sistem mengacak satu huruf. Selama 60 detik, ketik nama berawalan huruf itu lalu Enter. Ada di daftar = +1 poin.
- Semua pemain menulis bersamaan: kata yang sudah disebut siapa pun tidak bisa dipakai pemain lain.
- Poin dijumlah semua ronde, poin terbanyak menang. Daftar kata ada di `scatter_words.js`.

## Cara main Ludo
- 2–6 pemain, **tanpa ronde** (sekali main langsung hasil). 2–4 pemain pakai papan salib klasik, 5–6 pemain pakai papan bintang 6 lengan.
- Sentuh dadu untuk mengocok. Dapat **6** = bidak boleh keluar kandang + kocok lagi (6 tiga kali berturut-turut = giliran hangus).
- Mendarat di bidak lawan (bukan kotak ★ / start) = bidak lawan pulang ke kandang + kocok lagi. Masuk rumah harus pas angkanya.
- Pertama yang memasukkan ke-4 bidak ke rumah menang. Bisa juga dimainkan online.

## Cara main Domino (Gaple)

- 28 batu domino (0|0 sampai 6|6), tiap pemain **7 batu**. Main 2-3 orang: sisa batu "tidur" (tidak dipakai).
- Pemegang **balak 6 (6|6)** jalan duluan pakai batu itu (kalau balak 6 tidur: balak tertinggi).
- Batu harus **nyambung** dengan angka di ujung kiri atau kanan rantai. Tidak ada yang nyambung = otomatis **LEWAT**.
- Batu bisa ditaruh di dua ujung? Game akan tanya: kiri atau kanan.
- Batu di meja disambung ujung ke ujung; kalau mentok di pinggir, rantai belok (bentuk ular).
- Batu **habis duluan menang**. Kalau **macet** (semua lewat), total titik paling sedikit yang menang.

## Main Online (bareng teman)

- Di halaman utama, tombol **🌐 Online** (di bawah Main Baru): pilih **Create Room** atau **Join Room**, lalu isi **username** (tampil di meja).
- **Create Room**: pilih game, jumlah pemain (2-4), **jumlah ronde** (3 atau 5) dan **jenis room**:
  - **Global**: tanpa kode, room tampil di daftar Global sehingga siapa pun bisa gabung.
  - **Private Room**: buat **kode 5 karakter** (huruf + angka, atau tekan Acak) dan bagikan ke teman.
- **Global**: daftar room global yang terbuka (game, pembuat room, jumlah orang). Isi username lalu tekan GABUNG.
- **Join Room**: isi username dan kode dari temanmu.
- Di lobby, pembuat room (host) menekan **MULAI**. Kursi kosong dimainkan PC.
- Tiap game = 1 ronde; pemenangnya dapat 1 poin. Tiap ronde dibuka animasi **ROUND n**, diakhiri **YOU WIN! / YOU LOST!**, lalu ronde berikutnya langsung jalan. Papan skor (username + poin) tampil di kanan layar. Setelah ronde terakhir kembali ke lobby dengan **🏆 JUARA**, lalu bisa **MAIN LAGI**.
- Pemain yang keluar di tengah game otomatis digantikan PC. Kalau host keluar, room ditutup.
- Teknis: Supabase Realtime (channel + presence), tanpa tabel database. Host mengocok dek dan menjalankan PC; langkah tiap pemain dikirim ke semua HP (`net.js`).

## Emoticon

- Saat main, tekan tombol **😊** di pojok kiri bawah panel Kartu Kamu, lalu pilih: 😜 ngejek, 😂 ketawa, 😊 senyum, 😎 kacamata, 😡 marah.
- Emoticon muncul beranimasi di dekat posisimu di meja; saat online, semua pemain di room ikut melihatnya.

Kontrol: mouse/sentuh, atau keyboard (↑ ↓ Enter Esc di menu; Esc saat main = kembali ke menu).

## Main di HP

- Pegang HP **miring (landscape)**. Kalau dipegang tegak, game minta HP diputar.
- Di HP, tombol pindah ke **sisi kiri** dan jadi ikon: ◄ kembali, ↻ main lagi, ♠♥ urut warna, 1-9 urut angka, ⚙ setelan.
- Di Android, game otomatis **layar penuh** saat pertama disentuh.
- Supaya terasa seperti aplikasi: buka di browser → menu **Tambahkan ke Layar Utama** (Android: ⋮ di Chrome; iPhone: tombol Bagikan di Safari).

## Isi repo

| Folder / file | Isi |
|---|---|
| `index.html`, `style.css`, `game.js` | Versi web (yang dipasang di Vercel) |
| `capsa.js` | Mode Capsa Banting & War Zone untuk versi web |
| `domino.js` | Mode Domino (Gaple) untuk versi web |
| `ludo.js` | Mode Ludo (2–6 pemain) untuk versi web |
| `emote.js` | Tombol & animasi emoticon (ikut terkirim saat online) |
| `net.js` | Mode Online: room, lobby, sinkron langkah lewat Supabase Realtime |

| `assets/img`, `assets/snd` | Gambar dan suara versi web |
| `desktop/` | Versi desktop Python/tkinter + gambar & suaranya |
| `vercel.json` | Pengaturan Vercel (situs statis, tanpa build) |

## Pasang di Vercel

1. Buka [vercel.com](https://vercel.com) → **Add New… → Project**.
2. Pilih repo **seven-scop** dari GitHub → **Import**.
3. Framework Preset: **Other**. Build Command dan Output Directory **dikosongkan**.
4. Klik **Deploy**. Setiap kali ada push ke GitHub, Vercel otomatis memperbarui situsnya.

## Jalankan di komputer

- **Versi web:** buka folder ini lewat server lokal, misalnya `python -m http.server`, lalu buka `http://localhost:8000`.
- **Versi desktop:** masuk ke folder `desktop/` lalu jalankan `python seven_scop.py` (disarankan `pip install pillow` supaya gambar tajam saat maximize). Suara berjalan di Windows.

## Kredit

Gambar karakter dan latar: milik Ned.

Font: **Hey Comic** oleh Khurasan — gratis untuk **pemakaian pribadi**; untuk pemakaian komersial, beli lisensinya di [Font Bundles](https://fontbundles.net/khurasan/363482-hey-comic) atau [The Hungry JPEG](https://thehungryjpeg.com/product/3638290-hey-comic). Di file font repo ini ditambahkan angka 0 dan tanda : ; (diambil dari bentuk huruf O, titik, dan koma) karena versi gratisnya tidak menyediakan karakter itu.
