# Tugas 4 Frontend - Daftar Artikel dari API

Halaman daftar artikel yang diambil dari API publik JSONPlaceholder, lengkap dengan tombol muat lebih banyak, pencarian judul, dan tampilan komentar.

## Cara Menjalankan
Buka file `index.html` di browser dengan koneksi internet aktif.

## Asumsi
- Pencarian hanya menyaring artikel yang sudah dimuat ke halaman.
- Total artikel dari JSONPlaceholder ada 100, jadi tombol "Muat Lebih Banyak" otomatis disembunyikan kalau semua sudah dimuat.
- Tombol "Muat Lebih Banyak" dinonaktifkan sementara saat proses loading agar tidak terjadi klik ganda.

## Pengujian Kondisi Error
Untuk mengetes tampilan error, saya mematikan koneksi internet / mengubah alamat `BASE_API` di `app.js`. Hasilnya muncul pesan error beserta tombol "Coba Lagi" tanpa membuat halaman rusak, dan saat koneksi normal kembali tombol "Coba Lagi" berhasil memuat datanya.
