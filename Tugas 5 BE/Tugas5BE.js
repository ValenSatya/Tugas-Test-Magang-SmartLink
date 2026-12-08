const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());


const penyimpananUrl = new Map();

 // Fungsi untuk membuat kode unik 6 karakter
function buatKodeUnik() {
    const karakter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let kode = '';

    do {
        kode = '';
        for (let i = 0; i < 6; i ++) {
            const acak = Math.floor(Math.random() * karakter.length);
            kode += karakter[acak];
        }
    } while (penyimpananUrl.has(kode));

    return kode;
}

// Endpoint untuk membuat URL pendek
app.post('/shorten', (req, res) => {
    const {url, kadaluarsa_menit, maks_klik} = req.body;

    // Validasi URL
    if (!url || (!url.startsWith('http://') && !url.startsWith('https://'))) {
        return res.status(400).json({error: 'URL tidak valid'});
    }

    const kode = buatKodeUnik();
    const sekarang = new Date();

    // Hitung tanggal kadaluarsa jika diberikan
    const kadaluarsaPada = kadaluarsa_menit ? new Date(sekarang.getTime() + kadaluarsa_menit * 60000) : null;

    penyimpananUrl.set(kode, { // Simpan data URL pendek
        kode,
        url_asli: url,
        jumlah_klik: 0,
        dibuat_pada: sekarang.toISOString(),
        kadaluarsa_pada: kadaluarsaPada,
        maks_klik: maks_klik ?? null,
    });

    res.status(201).json({
        kode,
        url_asli: url,
    });
});

// Endpoint untuk mendapatkan statistik URL pendek
app.get("/:kode/stats", (req, res) => {
    const data = penyimpananUrl.get(req.params.kode);

    if (!data) { // Jika kode tidak ditemukan, kembalikan 404
        return res.status(404).json({error: 'Kode tidak ditemukan'});
    }

    res.json({
        kode: data.kode,
        jumlah_klik: data.jumlah_klik,
        dibuat_pada: data.dibuat_pada,
    });
});

// Endpoint untuk mengakses URL pendek
app.get("/:kode", (req, res) => {
    
    const data = penyimpananUrl.get(req.params.kode);

    // Jika kode tidak ditemukan, kembalikan 404
    if (!data) {
        return res.status(404).json({error: 'Kode tidak ditemukan'});
    }
    
    // Cek apakah URL sudah kadaluarsa atau sudah mencapai batas klik

    if (data.kadaluarsa_pada && new Date() > data.kadaluarsa_pada) {
        return res.status(410).json({error: 'URL telah kadaluarsa'});
    }

    if (data.maks_klik !== null && data.jumlah_klik >= data.maks_klik) {
        return res.status(410).json({error: 'Maksimum klik telah tercapai'});
    }

    data.jumlah_klik++;
    res.redirect(data.url_asli);
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});