const riwayatTransaksi = [
  { id: 1, tipe: "MASUK",  barang: "Kopi", jumlah: 10, harga: 5000 },
  { id: 2, tipe: "MASUK",  barang: "Kopi", jumlah: 5,  harga: 6000 },
  { id: 3, tipe: "KELUAR", barang: "Kopi", jumlah: 12 },
  { id: 4, tipe: "MASUK",  barang: "Kopi", jumlah: 8,  harga: 7000 },
  { id: 5, tipe: "KELUAR", barang: "Kopi", jumlah: 9 },
  { id: 6, tipe: "KELUAR", barang: "Kopi", jumlah: 5 },
];

// Fungsi untuk menampilkan angka dengan format ribuan
function formatAngka(angka) {
    return angka.toLocaleString("id-ID");
}

const rakGudang = {};
let totalHpp = 0;

// Proses setiap transaksi
for (const trx of riwayatTransaksi) {
    if (!rakGudang[trx.barang]) {
        rakGudang[trx.barang] = [];
    }   

    const antrianBatch = rakGudang[trx.barang];

    // barang masuk akan di taruh di antrian belakang

    if (trx.tipe == "MASUK") {
        antrianBatch.push({ jumlah: trx.jumlah, harga: trx.harga });
        continue;
    }

    // barang keluar akan di ambil dari batch terdepan lalu hitung hpp
    // jika batch depan habis, hapus dari antrian
    if (trx.tipe == "KELUAR") {
        let stokTersedia = 0;
        for (const batch of antrianBatch) {
            stokTersedia += batch.jumlah;
        }
        // Cek apakah stok cukup untuk transaksi keluar

        if (trx.jumlah > stokTersedia) {
            console.log(`Stok tidak cukup untuk barang ${trx.barang} (tersedia: ${stokTersedia}, diminta: ${trx.jumlah})`);
            continue;
        }

        let sisaDiminta = trx.jumlah;
        let hppTransaksi = 0;
        const rincian = [];

        while (sisaDiminta > 0) {
            const batchDepan = antrianBatch[0];

            const diambil = Math.min(batchDepan.jumlah, sisaDiminta);

            hppTransaksi += diambil * batchDepan.harga;
            rincian.push(`${diambil} x ${formatAngka(batchDepan.harga)}`);

            batchDepan.jumlah -= diambil;
            sisaDiminta -= diambil;

            if (batchDepan.jumlah === 0) {
                antrianBatch.shift();
            }
        }

        totalHpp += hppTransaksi;
        console.log(
      `Transaksi ${trx.id} (${trx.barang} - KELUAR ${trx.jumlah}): HPP = ${formatAngka(hppTransaksi)} (${rincian.join(" + ")})`
    );
    }
}

console.log(`Total HPP semua transaksi: ${formatAngka(totalHpp)}`);

for (const [namaBarang, antrianBatch] of Object.entries(rakGudang)) {
    let totalUnit = 0;
    const rincianStok = [];

    for (const batch of antrianBatch) {
        totalUnit += batch.jumlah;
        rincianStok.push(`${batch.jumlah} x ${formatAngka(batch.harga)} = ${formatAngka(batch.jumlah * batch.harga)}`);
 }

  const infoRincian = rincianStok.length > 0 ? `(${rincianStok.join(", ")})` : "(kosong)";
  console.log(`Sisa stok ${namaBarang} : ${totalUnit} unit ${infoRincian}`);
}