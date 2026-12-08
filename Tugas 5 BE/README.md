# Tugas 5 Backend: Mini URL Shortener API

REST API sederhana berbasis Express.js untuk membuat link pendek, melakukan redirect ke URL asli, dan melihat statistik jumlah klik.

## Prasyarat
- Node.js (disarankan versi 18 ke atas)
- npm

## Cara Menjalankan
1. Masuk ke folder `Tugas 5 BE` dan install dependency:
   ```bash
   npm install
   ```
2. Jalankan server:
   ```bash
   node Tugas5BE.js
   ```
   Server berjalan di `http://localhost:3000`.

## Asumsi yang Dibuat
- Data link pendek disimpan di memori sementara (Map), sehingga data akan hilang jika server dimatikan
- Kode pendek acak sepanjang 6 karakter huruf/angka dijamin unik selama server berjalan.
- Link yang melewati batas waktu kadaluarsa atau batas maksimal klik tidak lagi melakukan redirect dan mengembalikan status 410.

## Contoh Pengujian dengan `curl`

### 1. Membuat Link Pendek (`POST /shorten`)
```bash
curl -X POST http://localhost:3000/shorten \
  -H "Content-Type: application/json" \
  -d '{"url":"https://google.com","kadaluarsa_menit":60,"maks_klik":5}'
```
Contoh respons (`201 Created`):
```json
{
  "kode": "aB3xY9",
  "url_asli": "https://google.com"
}
```

### 2. Menguji URL Tidak Valid (`400 Bad Request`)
```bash
curl -X POST http://localhost:3000/shorten \
  -H "Content-Type: application/json" \
  -d '{"url":"google.com"}'
```

### 3. Membuka Link Pendek (`GET /:kode`)
```bash
curl -i http://localhost:3000/aB3xY9
```
*(Mengembalikan `302 Found` dengan header `Location: https://google.com` dan menambah `jumlah_klik`).*

### 4. Melihat Statistik (`GET /:kode/stats`)
```bash
curl http://localhost:3000/aB3xY9/stats
```
Contoh respons (`200 OK`):
```json
{
  "kode": "aB3xY9",
  "jumlah_klik": 1,
  "dibuat_pada": "2026-12-08T13:20:00.000Z"
}
```
