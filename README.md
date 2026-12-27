# THE TYCOON — V0.1

Simulasi pengusaha di Jakarta fiktif. Mulai dengan Rp10 juta, buka usaha, atur harga, stok, pegawai dan kualitas, lalu ekspansi. Semua angka adalah balancing game, bukan data pasar nyata.

## Jalankan dan deploy

Node.js 20+ (disarankan 22).

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

Untuk Vercel, ekstrak ZIP, unggah isi folder proyek ke repository GitHub, lalu import repo di Vercel. Framework Vite, build `npm run build`, output `dist`. Tidak ada API key, login, backend, atau variabel lingkungan. Vite memerlukan akses npm registry saat instalasi. Tidak perlu mengunggah `node_modules`.

Alternatif tanpa instalasi dependensi: `npm run build:offline` menyalin seluruh aplikasi modul ES ke `dist/`. Jalankan server HTTP lokal, misalnya `python -m http.server 8000 --directory dist`. Jangan membuka index.html langsung melalui file://. Untuk deploy statis tanpa Vite, arahkan build ke `npm run build:offline` dan output ke `dist`.

## Bermain

New Game → nama perusahaan → sandbox atau target laba Rp20 juta. Pilih bangunan S (sewa) pada peta. Pilih jenis usaha dan nama toko; investasi termasuk stok awal serta perlengkapan, di luar biaya tempat. B adalah lokasi dijual; pembelian terjadi sekaligus dengan pembukaan usaha. Gunakan 1×, 2×, 5× atau pause. Pasar untuk restock, Usaha untuk cabang, Keuangan untuk laba dan arus kas. Drag/pinch atau tombol zoom untuk navigasi. Setiap distrik memiliki 12 lokasi komersial; seluruh 60 lokasi tetap disimulasikan. Ekonomi NPC menggunakan batas stok, permintaan, kapasitas dan kas yang sama.

Laba harian menggunakan HPP persediaan berbobot, susut dan beban akrual; arus kas menggunakan pembayaran aktual. Harga pemasok berubah setiap tujuh hari. Gaji dan sewa dibayar per 30 hari; sewa pertama dibayar di muka. Pegawai menaikkan kapasitas; pelatihan menaikkan kualitas. Kas negatif dimungkinkan ketika kewajiban jatuh tempo. Semua aset grafis dirender dengan Canvas 2D dan ikon SVG/PNG original. Musik dan ambience dibuat secara prosedural dengan Web Audio.

Autosave lokal; gunakan Export Save (JSON) sebelum mengganti browser/perangkat atau versi game. Load Game mengimpor file JSON versi 1. PWA menggunakan manifest dan service worker, pemasangan bergantung pada browser dan HTTPS/localhost.

## Struktur

- `src/data`: katalog distrik, usaha, properti
- `src/engine`: waktu dan ekonomi termasuk NPC
- `src/map`: Canvas, kamera dan interaksi
- `src/ui`: stylesheet responsif; panel dan menu dirangkai oleh `src/main.js`
- `src/audio`: audio prosedural
- `src/save`: validasi dan penyimpanan
- `public/assets`: ikon original
- `tests`: unit test ekonomi dan save
- `scripts`: build statis tanpa dependensi

## Pengujian dan keterbatasan

8 unit test Node lulus, termasuk transaksi kas, stok, kapasitas, NPC lintas distrik, seed, properti dan validasi save. Build statis tanpa dependensi berhasil. Build Vite belum diverifikasi karena akses registry npm tidak tersedia. Chromium di lingkungan pembuatan memblokir navigasi lokal dan origin uji; smoke test desktop/mobile dan pemasangan PWA belum bisa diselesaikan. Performa pada perangkat Android fisik belum diukur. Properti dijual bersama pembukaan toko (belum ada pembelian lahan kosong terpisah). Visual kota bersifat skematis dan bukan peta geografis Jakarta. Tidak ada aset eksternal yang dibutuhkan.
