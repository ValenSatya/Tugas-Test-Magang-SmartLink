
// siapkan daftar pesanan

const daftarPemesanan = [
  { id: "B1", ruang: "A", mulai: "09:00", selesai: "10:30" },
  { id: "B2", ruang: "A", mulai: "10:00", selesai: "11:00" },
  { id: "B3", ruang: "A", mulai: "13:00", selesai: "14:00" },
  { id: "B4", ruang: "A", mulai: "14:00", selesai: "15:00" },
  { id: "B5", ruang: "B", mulai: "08:00", selesai: "09:00" },
];

// buat function untuk mengubah jam ke menit dan menit ke jam
function convertMenit(jamTeks) {
    const[jam, menit] = jamTeks.split(":").map(Number);
    return jam * 60 + menit;
}

function convertJam(totalMenit) {
    const jam = String(Math.floor(totalMenit / 60)).padStart(2, "0");
    const menit = String(totalMenit % 60).padStart(2, "0");
    return `${jam}:${menit}`;
}

// buat function untuk mendeteksi jadwal bentrok dan mencari slot kosong
function deteksiBentrok(pemesanan) {
    const bentrok = [];

    for (let i = 0; i < pemesanan.length; i++) {
        for (let j = i + 1; j < pemesanan.length; j++) {
            const a = pemesanan[i];
            const b = pemesanan[j];

            if (a.ruang !== b.ruang) continue;

            const mulaiA = convertMenit(a.mulai);
            const selesaiA = convertMenit(a.selesai);
            
            const mulaiB = convertMenit(b.mulai);
            const selesaiB = convertMenit(b.selesai);

            if (mulaiA < selesaiB && mulaiB < selesaiA) {
                bentrok.push([a.id, b.id]);
            }

        }
    }

    return bentrok;
}

function cariJadwalKosong(pemesanan, namaRuang, durasiMenit) {
    const JAM_BUKA = convertMenit("08:00");
    const JAM_TUTUP = convertMenit("17:00")

    const jadwalRuang = pemesanan
        .filter((item) => item.ruang == namaRuang)
        .map((item) => ({
            mulai: convertMenit(item.mulai),
            selesai : convertMenit(item.selesai),
        }))
        .sort ((a,b) => a.mulai - b.mulai);
    
        let waktuSekarang = JAM_BUKA;

        for (const jadwal of jadwalRuang) {
            if (jadwal.mulai - waktuSekarang >= durasiMenit) {
                return {
                    mulai: convertJam(waktuSekarang),
                    selesai: convertJam(waktuSekarang + durasiMenit),
                };
            }

            if (jadwal.selesai > waktuSekarang) {
                waktuSekarang = jadwal.selesai;
            }
        }
        if (JAM_TUTUP - waktuSekarang >= durasiMenit) {
            return {
                mulai: convertJam(waktuSekarang),
                selesai: convertJam(waktuSekarang + durasiMenit),
            };
        }

        return `Ruangan ${namaRuang} penuh untuk durasi ${durasiMenit} menit`;
}

console.log("Jadwal Bentrok:", deteksiBentrok(daftarPemesanan));
console.log("Slot Ruang A (120 menit):", cariJadwalKosong(daftarPemesanan, "A", 120));
console.log("Slot Ruang B (60 menit):", cariJadwalKosong(daftarPemesanan, "B", 60));
console.log("Slot Ruang A (300 menit):", cariJadwalKosong(daftarPemesanan, "A", 300));