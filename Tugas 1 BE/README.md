# Tugas 1 Backend: Rekap Log Akses Server

Program Node.js untuk membaca file log akses server, menyaring baris yang valid/tidak valid, mengelompokkan status HTTP (`2xx`, `4xx`, `5xx`), mencari 3 endpoint terlambat, dan menentukan jam tersibuk.

## Prasyarat
- Node.js (disarankan versi 18 ke atas)

## Cara Menjalankan
Berikan nama/path file log sebagai argumen saat menjalankan program:
```bash
node Tugas1BE.js log.txt
```

## Asumsi yang Dibuat
- Format log yang valid di pisahkan oleh spasi seperti: `tanggal jam method endpoint status durasi`
- Baris yang tidak sesuai atau tidak valid di lewati agar program terus berjalan
- jika ada lebih dari 3 endpoint, yang di tampilkan hanya 3 teratas dengan durasi paling lambat
