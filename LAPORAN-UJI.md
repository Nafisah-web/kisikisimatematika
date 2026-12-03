# Pemeriksaan revisi panduan belajar

Revisi mengubah kisi-kisi yang dipetakan ke ujian menjadi pembahasan materi konseptual. Jumlah, jenis, nomor, skor, dan indikator ujian dihapus dari tampilan siswi serta bahan cetak. Komponen statistik, filter jenis soal, dan peta nomor dihapus.

## Cakupan pembahasan

Bilangan Cacah, Mata Uang Rupiah, Kelipatan dan Faktor, serta Pecahan memuat penjelasan konsep, contoh pengajaran baru, refleksi, kesalahan umum, dan kegiatan penerapan. Pembahasan mencakup perluasan seperti taksiran, makna operasi, harga satuan, anggaran, keterbagian, model pecahan, satuan, dan pemeriksaan kewajaran hasil. Materi tidak dipetakan ke nomor atau bentuk ujian.

Contoh perhitungan baru diperiksa dengan aritmetika eksak, termasuk operasi pecahan dengan Fraction. Konsep dan langkah contoh diperiksa saat penyusunan. Tidak ada kunci jawaban ujian.

## Build dan antarmuka

`npm run build` berhasil setelah revisi akhir. Dependensi tidak berubah, sehingga instalasi ulang tidak diperlukan. `npm run dev` berjalan untuk pemeriksaan browser.

Browser diuji pada lebar 360, 390, 768, 1024, dan 1440px, tinggi 900px. Tidak ada gulir horizontal. Tangkapan layar revisi disimpan melalui paket keluaran chat. Panel ponsel memakai lebar penuh; judul dan tombol tutup diposisikan sticky agar tetap tersedia saat membaca materi panjang. Struktur tetap memakai palet, tipografi, target sentuh, safe area, dan reduced motion dari desain sebelumnya.

## Interaksi

Tab Pecahan menampilkan materi dan pengantar bab. Pencarian anggaran pada seluruh bab menemukan materi pengelolaan uang. Pencarian yang tidak sesuai dengan bab aktif menampilkan keadaan kosong dan tombol pemulihan. Kartu membuka penjelasan konsep, contoh, refleksi, dan pengayaan bab. Escape menutup panel.

Penandaan satu materi mengubah progres menjadi 4% dan tetap tersimpan setelah muat ulang. Reset meminta konfirmasi dan mengembalikan progres ke 0%. Progres kini memakai ID materi dan ruang penyimpanan baru. Progres lama berbasis indikator ujian tidak diperlakukan sebagai bukti bahwa materi baru yang lebih luas sudah dipelajari; data penyimpanan lama tidak dihapus.

Tampilan tabel desktop hanya memuat Bab, Materi dan konsep, serta Progres. Tidak ada galat JavaScript pada konsol pemeriksaan.

## Isi tampilan dan cetak

Pemeriksaan DOM, termasuk konten cetak tersembunyi, tidak menemukan label total soal, pilihan ganda, isian singkat, uraian, nomor soal, skor maksimal, atau indikator soal. Versi cetak memuat seluruh pembahasan dari semua bab, contoh, refleksi, serta kegiatan penerapan, terlepas dari filter. Konten contoh dan teks sumber tidak memuat emoji.

## Batas pemeriksaan

Pengujian ponsel fisik, VoiceOver/TalkBack, reduced motion pada perangkat nyata, dialog cetak, pagination PDF, dan hasil cetak kertas belum dilakukan. Dukungan terkait diperiksa dari kode. Progres membaca merupakan catatan mandiri, bukan pengukuran penguasaan materi.
