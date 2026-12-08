# Tugas 2 Backend: Penjadwalan Ruang Meeting

Program Node.js untuk mendeteksi jadwal pemesanan ruang meeting yang bentrok serta mencari slot waktu kosong paling awal pada jam operasional.

## Prasyarat
- Node.js (disarankan versi 18 ke atas)

## Cara Menjalankan
```bash
node Tugas2BE.js
```

## Asumsi yang Dibuat
- Jam operasional ruang meeting dimulai pada pukul 08:00 - 17:00
- Pemesanan yang selesai dan mulai di jam yang sama tidak dianggap bentrok
- Input jadwal boleh acak karena program mengurutkan jadwal per ruangan terlebih dahulu

## Skenario Uji (Test Case)
1. **Deteksi Bentrok & Jadwal Bersambung**
   - **Input:** `B1` (`A`, `09:00–10:30`), `B2` (`A`, `10:00–11:00`), `B3` (`A`, `13:00–14:00`), `B4` (`A`, `14:00–15:00`), `B5` (`B`, `08:00–09:00`).
   - **Hasil yang diharapkan:** `[["B1", "B2"]]` (`B3` dan `B4` tidak bentrok karena hanya bersambung).

2. **Cari Jadwal Kosong dengan Data Bentrok (Ruang A, 120 menit)**
   - **Input:** `ruang = "A"`, `durasi = 120` menit.
   - **Hasil yang diharapkan:** `{ "mulai": "11:00", "selesai": "13:00" }` (celah `08:00–09:00` hanya 60 menit, dan `B1`+`B2` selesai pada `11:00`).

3. **Cari Jadwal Kosong di Ruangan Lain (Ruang B, 60 menit)**
   - **Input:** `ruang = "B"`, `durasi = 60` menit.
   - **Hasil yang diharapkan:** `{ "mulai": "09:00", "selesai": "10:00" }`.

4. **Ruangan Penuh / Durasi Tidak Mencukupi (Ruang A, 300 menit)**
   - **Input:** `ruang = "A"`, `durasi = 300` menit.
   - **Hasil yang diharapkan:** `"Ruangan A penuh untuk durasi 300 menit"`.
