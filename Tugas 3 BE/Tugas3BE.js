const fs = require("fs");
const path = require("path");

// pembersihan nama, email, dan nomor hp
const bersihkanNama = (nama) =>
  nama
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, (huruf) => huruf.toUpperCase());

// ubah email menjadi huruf kecil, hapus spasi, dan cek validitas
function prosesEmail(email) {
  const bersih = email.trim().toLowerCase();
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bersih);
  return { valid, nilai: bersih };
}

//ubah format nomor hp menjadi 62xxxx, hapus spasi, tanda + dan - , cek validitas
function prosesNomorHP(telepon) {
    let bersih = telepon.replace(/[\s\-+]/g, "");
    if (bersih.startsWith("0")) bersih = "62" + bersih.slice(1);
    const valid = /^628\d{8,11}$/.test(bersih);
    return { valid, nilai: bersih };
    
}

const namaFile = process.argv[2] || path.join(__dirname, "pelanggan.csv"); 
const barisList = fs.readFileSync(namaFile, "utf-8").trim().split(/\r?\n/).slice(1);

const dataBersih  = [];
const dataDitolak = [];
const emailSudahAda = new Map();


// setiap baris csv di proses, jika valid masuk ke dataBersih, jika tidak valid masuk ke dataDitolak
for (const baris of barisList) {
    if (!baris.trim()) continue;

    const [idTeks, namaMentah, emailMentah, teleponMentah] = baris.split(",");
    const id = Number(idTeks.trim());

    const hasilEmail = prosesEmail(emailMentah);
    if (!hasilEmail.valid) {
        dataDitolak.push({ id, alasan: "Email tidak valid" });
        continue;

    }
    
    if (emailSudahAda.has(hasilEmail.nilai)) {
    dataDitolak.push({ id, alasan: `email duplikat dengan id ${emailSudahAda.get(hasilEmail.nilai)}` });
    continue;
    }

    const hasilTelepon = prosesNomorHP(teleponMentah);
    if (!hasilTelepon.valid) {
        dataDitolak.push({ id, alasan: "Nomor HP tidak valid" });
        continue;
    }

     

    emailSudahAda.set(hasilEmail.nilai, id);
    dataBersih.push({
        id,
        nama: bersihkanNama(namaMentah),
        email: hasilEmail.nilai,
        telepon: hasilTelepon.nilai,
    });
}

console.log(JSON.stringify({ data_bersih: dataBersih, data_ditolak: dataDitolak }, null, 2));