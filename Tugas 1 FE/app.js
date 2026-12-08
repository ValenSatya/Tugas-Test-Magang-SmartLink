// 1. Data Produk & Format Rupiah
const daftarProduk = [
  { id: 1, nama: "Kemeja Flanel", kategori: "fashion", harga: 150000, rating: 4.5 },
  { id: 2, nama: "Sepatu Lari", kategori: "olahraga", harga: 450000, rating: 4.8 },
  { id: 3, nama: "Botol Minum", kategori: "olahraga", harga: 80000, rating: 4.2 },
  { id: 4, nama: "Kaos Polos", kategori: "fashion", harga: 60000, rating: 4.0 },
  { id: 5, nama: "Tas Ransel", kategori: "fashion", harga: 250000, rating: 4.6 },
  { id: 6, nama: "Matras Yoga", kategori: "olahraga", harga: 120000, rating: 4.7 },
];

const formatRupiah = (angka) => "Rp " + angka.toLocaleString("id-ID");

// 2. Hubungkan ke Elemen HTML (sesuai id di index.html)
const inputCari = document.getElementById("inputCari");
const pilihKategori = document.getElementById("pilihKategori");
const pilihUrutan = document.getElementById("pilihUrutan");
const infoJumlah = document.getElementById("infoJumlah");
const wadahProduk = document.getElementById("daftarProduk");
const pesanKosong = document.getElementById("pesanKosong");
const tombolReset = document.getElementById("tombolReset");

// 3. Fungsi Utama: Filter -> Urutkan -> Tampilkan ke Layar
function tampilkanProduk() {
  const kata = inputCari.value.trim().toLowerCase();
  const kategori = pilihKategori.value;
  const urutan = pilihUrutan.value;

  // Saring nama & kategori bersamaan
  const hasil = daftarProduk.filter((p) => {
    const cocokNama = p.nama.toLowerCase().includes(kata);
    const cocokKategori = kategori === "semua" || p.kategori === kategori;
    return cocokNama && cocokKategori;
  });

  // Urutkan sesuai pilihan
  if (urutan === "termurah") hasil.sort((a, b) => a.harga - b.harga);
  if (urutan === "termahal") hasil.sort((a, b) => b.harga - a.harga);
  if (urutan === "rating") hasil.sort((a, b) => b.rating - a.rating);

  // Simpan filter ke URL
  const params = new URLSearchParams();
  if (kata) params.set("cari", kata);
  if (kategori !== "semua") params.set("kategori", kategori);
  if (urutan !== "default") params.set("urut", urutan);
  const query = params.toString();
  history.replaceState(null, "", query ? `?${query}` : location.pathname);

  // Tampilkan info jumlah & kartu produk
  infoJumlah.textContent = `Menampilkan ${hasil.length} dari ${daftarProduk.length} produk`;
  pesanKosong.classList.toggle("hidden", hasil.length > 0);

  wadahProduk.innerHTML = hasil
    .map(
      (p) => `
      <div class="bg-white border rounded-xl p-4 shadow-sm flex flex-col justify-between">
        <div>
          <span class="text-xs capitalize px-2 py-0.5 rounded-full bg-slate-50 text-slate-700">${p.kategori}</span>
          <h2 class="text-lg font-semibold mt-2">${p.nama}</h2>
        </div>
        <div class="mt-4 pt-3 border-t flex justify-between items-center">
          <span class="font-bold">${formatRupiah(p.harga)}</span>
          <span class="text-sm text-amber-600"> ${p.rating}</span>
        </div>
      </div>
    `
    )
    .join("");
}

// jalankan ulang tiap kali user mengetik, memilih, atau klik reset
inputCari.addEventListener("input", tampilkanProduk);
pilihKategori.addEventListener("change", tampilkanProduk);
pilihUrutan.addEventListener("change", tampilkanProduk);

tombolReset.addEventListener("click", () => {
  inputCari.value = "";
  pilihKategori.value = "semua";
  pilihUrutan.value = "default";
  tampilkanProduk();
});

// Baca filter dari URL saat halaman pertama kali dibuka
const urlParams = new URLSearchParams(location.search);
inputCari.value = urlParams.get("cari") || "";
pilihKategori.value = urlParams.get("kategori") || "semua";
pilihUrutan.value = urlParams.get("urut") || "default";

tampilkanProduk();