# Laporan pemeriksaan

Tanggal: 3 Desember 2026.

## Data

25 nomor berurutan dan unik, 1–25. Komposisi 15 Pilihan Ganda, 5 Isian Singkat, 5 Uraian; 5 Pemahaman dan 20 Aplikasi. Setiap kode TP, tujuan, indikator, level, bentuk, dan nomor dibandingkan secara programatis dengan teks permintaan dan cocok persis. Tidak ditemukan emoji pada sumber, README, maupun teks halaman. Tidak ada data jawaban ujian atau penskoran dalam aplikasi.

PDF sumber memakai kelas 5B dan pengelompokan indikator. Sesuai arahan pengguna, identitas web memakai 5 Akhwat dan data 25 baris dari teks permintaan.

## Instalasi dan build

`npm install`, `npm run dev`, dan `npm run build` berhasil dijalankan menggunakan Node runtime yang tersedia. npm tidak tersedia pada PATH awal, sehingga npm dipasang sebagai alat lokal di folder kerja. Instalasi awal pnpm diganti instalasi npm bersih; proyek disertai package-lock.json. Build akhir memakai Vite dan menghasilkan folder dist. Server pengembangan aktif pada port 5173 selama pengujian.

## Responsif

Browser diperiksa pada lebar 360, 390, 768, 1024, dan 1440px, tinggi 900px. Lebar dokumen tidak melebihi viewport pada kelima ukuran. Ponsel memakai satu kolom, navigasi bawah, filter dan detail bottom sheet. Tablet memakai dua kolom dan navigasi atas. Desktop memakai sidebar filter serta pilihan kartu/tabel. Tangkapan layar disimpan di folder screenshots.

## Interaksi

Filter Pecahan menghasilkan 6 indikator. Filter Pemahaman menghasilkan 5 indikator. Pencarian tanpa hasil menampilkan pesan dan tombol hapus filter; tombol tersebut memulihkan 25 indikator. Detail nomor 18 menampilkan tujuan, indikator, level, dan bentuk yang sesuai. Progres satu tanda menjadi 4%, tetap 4% setelah muat ulang, dan kembali 0% setelah reset terkonfirmasi. Escape menutup dialog. Peta nomor 25 menggulir dan menyorot kartu yang sesuai. Tabel desktop memuat 25 baris. Tidak ada galat JavaScript pada konsol sesi pemeriksaan akhir.

## Audit UI/UX

Skill ui-ux-pro-max dipakai untuk pemilihan pola Claymorphism dan audit akhir aksesibilitas, navigasi, sentuhan, dan susunan layar. Palet serta tipografi eksplisit dari pengguna dipertahankan. Teks isi minimal 16px; metadata lebih kecil. Tombol ikon diberi nama aksesibel, fokus terlihat, tab mendukung panah/Home/End, dialog native mengunci fokus dan memiliki tombol tutup serta Escape. Reduced motion mematikan animasi CSS; Framer Motion mengikuti preferensi pengguna.

Galat impor React pada komponen ditemukan saat pratinjau awal dan diperbaiki sebelum pengujian akhir. Kode dipisah menjadi komponen sesuai struktur yang diminta.

## Audit mobile

Skill mobile-native dipakai untuk review. Input pencarian 16px menjaga akses zoom tanpa memicu pembesaran input pada iOS. Kontrol utama minimal 48px. Hover dibatasi ke mouse, tombol memakai touch-action manipulation, teks tombol tidak terseleksi saat ditekan, dan area teks tetap dapat diseleksi. Bottom navigation menyediakan ruang safe area; halaman dan panel memakai unit dvh. Handle panel mendukung geser turun, dengan tombol tutup sebagai alternatif. Pengguliran panel dibatasi dengan overscroll-behavior contain.

Temuan filter radio ganda: sidebar desktop tersembunyi dan panel ponsel awalnya berbagi nama grup, sehingga state hasil berubah tetapi tanda radio pada panel tidak terlihat. Diperbaiki dengan useId per instance dan diuji ulang menggunakan kontrol radio browser; pilihan dan hasil kini selaras.

## Cetak dan batas pemeriksaan

Bagian cetak memiliki 25 baris terpisah dari hasil filter, ukuran A4, header tabel berulang, serta dekorasi/kontrol tersembunyi. Jumlah baris diverifikasi melalui DOM dan aturan cetak diperiksa dari sumber. Tampilan dialog cetak, pagination PDF, dan hasil cetak kertas belum diverifikasi secara visual.

Pengujian ponsel fisik, VoiceOver/TalkBack, pembesaran teks sistem, gesture pada perangkat nyata, dan reduced motion pada browser belum dijalankan. Dukungan diperiksa dari implementasi. Uji pada iPhone/Android diperlukan untuk memastikan keyboard, safe area, swipe, dan respons sentuh di perangkat nyata. Pengujian viewport desktop bukan pengganti pengujian perangkat fisik.

## Publikasi

Situs berhasil diterbitkan secara privat melalui Sites: https://kisi-matematika-5-akhwat-2026.optimisticden4.chatgpt.site
