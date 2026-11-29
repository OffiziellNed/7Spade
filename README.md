# ♠ Seven Scop

Game kartu bergaya toon: **7 Spade** (Seven/Sevens), **Capsa Banting**, dan **Durak**. Kamu lawan PC, 2 sampai 4 pemain, bisa dimainkan langsung di browser.

Di menu: **Main Baru → pilih game (7 Spade / Capsa / Durak) → pilih jumlah pemain**.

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

## Cara main Durak

- Dek **36 kartu** (6 sampai As). Tiap pemain pegang **6 kartu**. Kartu paling bawah dek dibuka jadi **TRUF** (kartu truf berwarna pink).
- Pemegang truf terkecil **menyerang** pemain di sebelahnya dengan 1 kartu.
- Penahan wajib **menangkis** pakai kartu jenis sama yang lebih tinggi, atau kartu **truf** (truf hanya kalah oleh truf yang lebih tinggi). Kalau tidak bisa/tidak mau: **AMBIL** semua kartu di meja.
- Setelah ditangkis, penyerang boleh menambah kartu yang **angkanya sudah ada di meja** (maks 6), atau tekan **BERES!** - kartu dibuang dan penahan gantian menyerang.
- Habis tiap ronde, semua isi kartu lagi sampai 6 dari dek. Dek habis + kartu habis = **AMAN**.
- Yang terakhir masih pegang kartu = **DURAK** (kalah).
- Kartu **hijau** di tanganmu = boleh dimainkan. Keyboard: Enter/B = beres, A/T = ambil.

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
| `capsa.js` | Mode Capsa Banting untuk versi web |
| `durak.js` | Mode Durak untuk versi web |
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
