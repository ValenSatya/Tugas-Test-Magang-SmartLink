let modeTahunan = false;

const btnBulanan = document.getElementById("btnBulanan");
const btnTahunan = document.getElementById("btnTahunan");
const pesanPilihan = document.getElementById("pesanPilihan");
const semuaHarga = document.querySelectorAll(".harga");
const semuaTombolPilih = document.querySelectorAll(".btn-pilih");

const formatRupiah = (angka) => "Rp " + angka.toLocaleString("id-ID");

// Perbarui tampilan harga sesuai mode bulanan atau tahunan
function perbaruiHarga() {
  btnBulanan.classList.toggle("aktif", !modeTahunan);
  btnTahunan.classList.toggle("aktif", modeTahunan);
  btnBulanan.setAttribute("aria-pressed", String(!modeTahunan));
  btnTahunan.setAttribute("aria-pressed", String(modeTahunan));

  semuaHarga.forEach((elHarga) => {
    const hargaBulanan = Number(elHarga.dataset.bulanan);
    const infoTahunan = elHarga.nextElementSibling;

    if (modeTahunan) {
      const hargaDiskon = hargaBulanan * 0.8; // Diskon 20%
      const totalSetahun = hargaDiskon * 12;
      elHarga.innerHTML = `${formatRupiah(hargaDiskon)} <span>/ bulan</span>`;
      infoTahunan.textContent = `Ditagih ${formatRupiah(totalSetahun)} per tahun`;
    } else {
      elHarga.innerHTML = `${formatRupiah(hargaBulanan)} <span>/ bulan</span>`;
      infoTahunan.textContent = "";
    }
  });
}

btnBulanan.addEventListener("click", () => {
  modeTahunan = false;
  perbaruiHarga();
});

btnTahunan.addEventListener("click", () => {
  modeTahunan = true;
  perbaruiHarga();
});

// Tampilkan konfirmasi saat tombol Pilih Paket diklik
semuaTombolPilih.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    const namaPaket = tombol.dataset.paket;
    const periode = modeTahunan ? "Tahunan (Diskon 20%)" : "Bulanan";
    pesanPilihan.textContent = `Kamu memilih paket ${namaPaket} dengan penagihan ${periode}.`;
    pesanPilihan.classList.remove("tersembunyi");
  });
});

perbaruiHarga();
