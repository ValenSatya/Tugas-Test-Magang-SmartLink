# Tugas 3 Backend: Pembersihan Data Pelanggan

Program Node.js untuk membersihkan, menstandarkan, dan memvalidasi data pelanggan dari file CSV sebelum diimpor ke sistem baru.

## Prasyarat
- Node.js (disarankan versi 18 ke atas)

## Cara Menjalankan
Jalankan langsung (otomatis membaca `pelanggan.csv` di folder yang sama) atau kirimkan nama file CSV sebagai argumen:
```bash
node Tugas3BE.js
```
atau
```bash
node Tugas3BE.js pelanggan.csv
```

## Asumsi & Keputusan untuk Kasus Khusus
- Data yang di tolak tidak di catat sebagai pemilik email pertama yang sah
- Nomor hp di bersihkan dari spasi, tanda hubung seperti `-`, dan tanda plus, jika masih ada huruf di anggap tidak valid

