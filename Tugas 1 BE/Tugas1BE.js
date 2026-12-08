const fs = require("fs");

// Fungsi bantu: membaca 1 baris log dan mengubahnya jadi objek data
// Jika baris rusak/tidak sesuai format, kembalikan null
function parseBarisLog(baris) {
  const bagian = baris.trim().split(" ");
  if (bagian.length !== 6) return null;

  const [tanggal, waktu, method, endpoint, statusTeks, durasiTeks] = bagian;

  const kodeStatus = Number(statusTeks);
  if (!durasiTeks.endsWith("ms")) return null;

  const durasiMs = Number(durasiTeks.replace("ms", ""));
  if (isNaN(kodeStatus) || isNaN(durasiMs)) return null;

  const jam = waktu.split(":")[0];
  if (!jam || jam.length !== 2) return null;

  return { tanggal, jam, method, endpoint, kodeStatus, durasiMs };
}

// Ambil nama file dari argumen terminal
const namaFile = process.argv[2];
if (!namaFile) {
  console.log("Cara pakai: node Tugas1BE.js <nama_file_log>");
  process.exit(1);
}

// Baca file log (pakai try-catch agar tidak crash kalau file tidak ada)
let isiFile;
try {
  isiFile = fs.readFileSync(namaFile, "utf-8");
} catch (error) {
  console.log(`Gagal membaca file "${namaFile}": ${error.message}`);
  process.exit(1);
}

const barisList = isiFile.trim().split("\n");

// Siapkan wadah untuk menampung hasil hitungan
let barisValid = 0;
let barisTidakValid = 0;
const status = { "2xx": 0, "4xx": 0, "5xx": 0 };
const dataEndpoint = {};
const dataJam = {};

// setiap baris log di proses berapa yang valid berapa yang tidak
for (const baris of barisList) {
  const data = parseBarisLog(baris);

  if (!data) {
    barisTidakValid++;
    continue;
  }

  barisValid++;

  // kelompok status http, 2 aman 4 error di user 5 error di server
  if (data.kodeStatus >= 200 && data.kodeStatus < 300) {
    status["2xx"]++;
  } else if (data.kodeStatus >= 400 && data.kodeStatus < 500) {
    status["4xx"]++;
  } else if (data.kodeStatus >= 500 && data.kodeStatus < 600) {
    status["5xx"]++;
  }

  // Hitung total durasi & jumlah request per endpoint
  if (!dataEndpoint[data.endpoint]) {
    dataEndpoint[data.endpoint] = { totalMs: 0, jumlah: 0 };
  }
  dataEndpoint[data.endpoint].totalMs += data.durasiMs;
  dataEndpoint[data.endpoint].jumlah++;

  // Hitung jumlah request per jam
  dataJam[data.jam] = (dataJam[data.jam] || 0) + 1;
}

//Cari 3 endpoint dengan rata-rata durasi paling lambat
const endpointTerlambat = Object.entries(dataEndpoint)
  .map(([endpoint, info]) => ({
    endpoint,
    rata_rata_ms: Number((info.totalMs / info.jumlah).toFixed(2)),
  }))
  .sort((a, b) => b.rata_rata_ms - a.rata_rata_ms)
  .slice(0, 3);

//Cari jam tersibuk
let jamTersibuk = null;
for (const [jam, jumlah] of Object.entries(dataJam)) {
  if (!jamTersibuk || jumlah > jamTersibuk.jumlah_request) {
    jamTersibuk = {
      rentang: `${jam}:00-${jam}:59`,
      jumlah_request: jumlah,
    };
  }
}

//Tampilkan hasil akhir dalam format JSON
const hasil = {
  baris_valid: barisValid,
  baris_tidak_valid: barisTidakValid,
  status,
  endpoint_terlambat: endpointTerlambat,
  jam_tersibuk: jamTersibuk,
};

console.log(JSON.stringify(hasil, null, 2));