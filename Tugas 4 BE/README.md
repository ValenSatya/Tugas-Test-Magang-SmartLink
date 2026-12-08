# Tugas 4 Backend: Pencatatan Stok Gudang (FIFO)

Program Node.js untuk memproses transaksi barang masuk dan keluar menggunakan metode FIFO (*First In, First Out*), menghitung HPP per transaksi keluar, total HPP, serta sisa stok akhir beserta nilainya.

## Prasyarat
- Node.js (disarankan versi 18 ke atas)

## Cara Menjalankan
```bash
node Tugas4BE.js
```

## Asumsi yang Dibuat
- Data transaksi disimpan di dalam array riwayatTransaksi pada kode agar mudah diubah untuk pengujian.
- Setiap nama barang memiliki antrian sendiri
- jika transaksi keluar melebihi stok, transaksi akan di tolak
