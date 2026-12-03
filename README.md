# Kisi-Kisi Matematika Kelas 5 Akhwat

Web interaktif berbahasa Indonesia untuk SDIT ASY SYAFI'I, tahun pelajaran 2026/2027. React dan Vite, CSS murni dengan CSS Modules, ikon Phosphor, animasi Framer Motion. Font Fredoka dan Nunito dibundel lokal.

## Menjalankan

Gunakan Node.js 22 atau lebih baru dan npm.

```sh
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite. Untuk hasil produksi:

```sh
npm run build
npm run preview
```

## Mengubah data

Ubah `src/data/kisi.js`. Setiap baris memiliki `chapter`, `code`, `tp`, `indikator`, `level`, `bentuk`, dan `nomor`. Nomor harus unik dari 1 sampai 25. Data awal disalin persis dari permintaan tertulis. Identitas kelas mengikuti 5 Akhwat; PDF sumber memakai 5B. Saat mengubah komposisi, sesuaikan ringkasan dan komponen cetak. Tips latihan ada di `src/components/Tips.jsx`.

Tidak ada kunci jawaban, pembahasan soal ujian, atau pedoman penskoran. Skor maksimal 45 hanya ditampilkan sebagai ringkasan sesuai permintaan.

## Mengganti logo

Letakkan logo sekolah pada `public/logo-sdit.png`. Selama file belum tersedia, aplikasi otomatis menampilkan placeholder ikon Phosphor. Pertahankan ruang kosong dan proporsi logo.

## Progres

Progres disimpan di localStorage perangkat, tanpa akun dan tanpa backend. Penyimpanan dibungkus try/catch; bila tidak tersedia, aplikasi memberi pemberitahuan dan progres berlaku selama halaman terbuka. Reset meminta konfirmasi. Data progres tidak disinkronkan antargawai.

## Cetak

Tombol Cetak Kisi-Kisi menggunakan dialog cetak browser. Pilih A4, skala 100%, dan nonaktifkan header/footer browser bila diperlukan. Semua 25 indikator dicetak meskipun pencarian atau filter aktif. Tabel memiliki header berulang; dekorasi dan kontrol disembunyikan.

## Deploy

Vercel: impor folder proyek atau repositorinya, pilih preset Vite, perintah build `npm run build`, direktori hasil `dist`.

Netlify: impor repositori, perintah build `npm run build`, publish directory `dist`. Alternatifnya, unggah folder `dist` setelah build. Tidak memerlukan variabel lingkungan atau backend.

## Sistem desain

Mint #A8E6CF, mint lembut #EFFAF5, plum #3D1A4F, magenta #B5156B, magenta lembut #F8D7EA, charcoal #35343D, putih #FFFFFF. Token pada `src/styles/tokens.css`; spasi 8/16/24/32/48px, radius 20–32px, shadow luar plum dan dua inset. Gerak 150–400ms memakai transform/opacity, menghormati reduced motion. Kartu satu kolom pada ponsel, dua kolom pada tablet, sidebar filter pada desktop. Panel memakai elemen dialog native untuk fokus modal dan Escape.

## Pemeriksaan

Lihat `LAPORAN-UJI.md`. Tangkapan layar tersedia dalam paket hasil pada chat. Pemeriksaan browser dilakukan pada 360, 390, 768, 1024, dan 1440px. Pengujian ponsel fisik dan hasil cetak kertas tetap perlu dilakukan pada perangkat pengguna.
