let langkahSaatIni = 1;

const form = document.getElementById("formPendaftaran");
const indikator = document.getElementById("indikatorLangkah");

const langkah1 = document.getElementById("langkah1");
const langkah2 = document.getElementById("langkah2");
const langkah3 = document.getElementById("langkah3");

const btnKembali = document.getElementById("btnKembali");
const btnLanjut = document.getElementById("btnLanjut");
const isiRingkasan = document.getElementById("isiRingkasan");
const hasilSukses = document.getElementById("hasilSukses");
const outputJson = document.getElementById("outputJson");

// Tampilkan atau sembunyikan pesan error di bawah input
function aturError(idInput, idError, pesan) {
  const input = document.getElementById(idInput);
  const errorEl = document.getElementById(idError);

  if (pesan) {
    errorEl.textContent = pesan;
    errorEl.classList.remove("hidden");
    input.classList.add("border-red-500");
    return false;
  }

  errorEl.classList.add("hidden");
  input.classList.remove("border-red-500");
  return true;
}

// Validasi isian langkah 1
function validasiLangkah1() {
  const nama = document.getElementById("nama").value.trim();
  const email = document.getElementById("email").value.trim();
  const telepon = document.getElementById("telepon").value.trim();

  const okNama = aturError("nama", "errorNama", nama.length < 3 ? "Nama wajib diisi minimal 3 karakter." : "");
  const okEmail = aturError(
    "email",
    "errorEmail",
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Format email tidak valid." : ""
  );
  const okTelepon = aturError(
    "telepon",
    "errorTelepon",
    !/^08\d{8,11}$/.test(telepon) ? "Nomor telepon harus angka, diawali 08 (10-13 digit)." : ""
  );

  return okNama && okEmail && okTelepon;
}

// Validasi isian langkah 2
function validasiLangkah2() {
  const kota = document.getElementById("kota").value.trim();
  const kodePos = document.getElementById("kodePos").value.trim();

  const okKota = aturError("kota", "errorKota", !kota ? "Kota wajib diisi." : "");
  const okKodePos = aturError("kodePos", "errorKodePos", !/^\d{5}$/.test(kodePos) ? "Kode pos harus tepat 5 digit angka." : "");

  return okKota && okKodePos;
}

// Pindah tampilan antar langkah
function tampilkanLangkah() {
  langkah1.classList.toggle("hidden", langkahSaatIni !== 1);
  langkah2.classList.toggle("hidden", langkahSaatIni !== 2);
  langkah3.classList.toggle("hidden", langkahSaatIni !== 3);

  indikator.textContent = `Langkah ${langkahSaatIni}/3`;
  btnKembali.classList.toggle("hidden", langkahSaatIni === 1);
  btnLanjut.textContent = langkahSaatIni === 3 ? "Kirim" : "Lanjut";

  if (langkahSaatIni === 3) {
    isiRingkasan.innerHTML = `
      <p><strong>Nama:</strong> ${document.getElementById("nama").value.trim()}</p>
      <p><strong>Email:</strong> ${document.getElementById("email").value.trim()}</p>
      <p><strong>Telepon:</strong> ${document.getElementById("telepon").value.trim()}</p>
      <p><strong>Kota:</strong> ${document.getElementById("kota").value.trim()}</p>
      <p><strong>Kode Pos:</strong> ${document.getElementById("kodePos").value.trim()}</p>
    `;
  }
}

btnKembali.addEventListener("click", () => {
  langkahSaatIni--;
  tampilkanLangkah();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (langkahSaatIni === 1 && !validasiLangkah1()) return;
  if (langkahSaatIni === 2 && !validasiLangkah2()) return;

  if (langkahSaatIni < 3) {
    langkahSaatIni++;
    tampilkanLangkah();
    return;
  }

  // Langkah 3: tampilkan pesan sukses dan data JSON
  const dataKirim = {
    nama: document.getElementById("nama").value.trim(),
    email: document.getElementById("email").value.trim(),
    telepon: document.getElementById("telepon").value.trim(),
    kota: document.getElementById("kota").value.trim(),
    kode_pos: document.getElementById("kodePos").value.trim(),
  };

  form.classList.add("hidden");
  indikator.classList.add("hidden");
  hasilSukses.classList.remove("hidden");
  outputJson.textContent = JSON.stringify(dataKirim, null, 2);
});
