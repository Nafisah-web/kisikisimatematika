# Kisi-Kisi dan Panduan Belajar Matematika Kelas 5 Akhwat

Materi pendamping kisi-kisi SDIT ASY SYAFI'I, tahun pelajaran 2026/2027. Kisi-kisi tetap ditampilkan sebagai daftar tujuan pembelajaran asli per bab, lengkap dengan kode TP dan tombol pembahasan terkait. Situs juga menyediakan penjelasan konsep dan penerapan dalam berbagai situasi. Jumlah, jenis, nomor, dan skor ujian tidak ditampilkan. Materi tidak dipetakan ke nomor ujian.

## Menjalankan

Gunakan Node.js 22 atau lebih baru dan npm.

```sh
npm install
npm run dev
```

Untuk produksi:

```sh
npm run build
npm run preview
```

## Kisi-kisi dan tujuan pembelajaran

`src/data/tujuan.js` memuat tujuan pembelajaran sesuai teks sumber, dikelompokkan per bab. Tujuan dengan kode TP yang sama ditampilkan satu kali. `lessonIds` menghubungkan setiap tujuan dengan pembahasan pada daftar materi. Kolom `easy` memberi penjelasan sederhana dengan awalan “Artinya, kamu belajar…”, sedangkan teks tujuan asli pada `tp` tetap dipertahankan. Panel materi menampilkan kembali tujuan yang terkait. Kode TP adalah kode kurikulum, bukan nomor ujian.

## Mengubah materi

Ubah `src/data/materi.js`. Setiap bab memuat `chapter`, `intro`, `sections`, `caution`, dan `explore`. Setiap bagian memiliki `title`, `paragraphs`, `example`, dan `reflect`. Isi mencakup konsep, contoh baru beserta penjelasan, refleksi, kesalahan umum, dan kegiatan penerapan. Perluas contoh dan konteks agar siswa memahami konsep, bukan menghafal pola latihan.

`src/data/kisi.js` membentuk daftar topik dan ID progres dari materi. Jaga urutan bagian saat memperbarui materi agar ID progres stabil. Bila struktur bab diubah besar-besaran, gunakan versi kunci penyimpanan baru pada `src/main.jsx`. Kiat belajar ada di `src/components/Tips.jsx`.

## Isi materi

Bilangan Cacah: representasi bilangan, nilai tempat, perbandingan, pembulatan dan taksiran, operasi, sifat distributif, sisa pembagian, dan pemecahan masalah.

Mata Uang Rupiah: nilai dan penulisan, kesetaraan, transaksi, harga satuan, berbagi biaya, untung/rugi/impas, anggaran, tabungan, dan sedekah.

Kelipatan dan Faktor: pola, pasangan faktor, prima/komposit, keterbagian, faktorisasi, KPK, FPB, serta alasan memilih strategi sesuai situasi.

Pecahan: makna dan model, bentuk biasa/campuran, pecahan senilai, penyederhanaan, perbandingan, operasi, satuan, dan pemeriksaan hasil.

Contoh dalam pembahasan adalah contoh pengajaran baru, bukan jawaban ujian. Lengkapi belajar dengan buku pelajaran, catatan kelas, dan arahan guru.

## Logo

Letakkan logo pada `public/logo-sdit.png`. Jika file belum ada, aplikasi memakai placeholder Phosphor. Pertahankan proporsi dan ruang kosong logo.

## Progres

Progres membaca materi disimpan pada localStorage perangkat dengan kunci `sdit-materi-matematika-2026-v2`, dibungkus try/catch. Progres merupakan catatan belajar mandiri, bukan ukuran penguasaan materi. Reset meminta konfirmasi. Tidak ada backend atau sinkronisasi antargawai.

Progres versi lama berbasis indikator ujian tidak digunakan untuk menandai materi baru yang lebih luas. Data lama tidak dihapus; versi materi memiliki ruang penyimpanan terpisah.

## Cetak

Tombol Cetak Panduan mencetak kisi-kisi beserta tujuan pembelajaran dan seluruh pembahasan dari semua bab, termasuk contoh dan refleksi, meskipun filter atau pencarian aktif. Pilih A4 dan nonaktifkan header/footer browser bila perlu. Versi cetak tidak memuat jumlah, jenis, nomor, indikator, atau skor ujian. Pagination cetak perlu diperiksa pada browser dan printer pengguna.

## Deploy

Vercel: impor repositori, pilih preset Vite, build `npm run build`, output `dist`.

Netlify: impor repositori, build `npm run build`, publish directory `dist`. Tidak memerlukan variabel lingkungan.

## Desain dan aksesibilitas

React/Vite, CSS murni dan CSS Modules, ikon Phosphor, Framer Motion, serta font Fredoka/Nunito lokal. Token warna, spasi, radius, dan motion ada di `src/styles/tokens.css`. Teks isi minimal 16px; kontrol utama minimal 48px. Ponsel memakai navigasi bawah dan panel materi, desktop mendukung kartu/tabel. Dialog native menyediakan fokus modal dan Escape; judul dan tombol tutup tetap terlihat saat panel digulir. Reduced motion dihormati.

Laporan revisi terdapat di `LAPORAN-UJI.md`. Tangkapan layar disediakan melalui chat.

## Bahasa dan perataan teks

Pembahasan ditulis dengan kalimat yang lebih pendek, istilah matematika dijelaskan saat diperkenalkan, dan contoh memakai benda atau kegiatan yang dekat dengan anak. Penilaian bahasa dilakukan melalui penyuntingan; belum ada uji pemahaman langsung dengan siswa.

Paragraf tujuan, penjelasan, contoh, dan kegiatan memakai rata kiri-kanan dengan baris terakhir rata kiri. Judul bagian, nama bab, label, tombol, dan tanda tangan dipusatkan sesuai konteks. Judul panel dan subjudul penjelasan tetap rata kiri agar mudah dipindai. Aturan berlaku pada layar dan cetak.
