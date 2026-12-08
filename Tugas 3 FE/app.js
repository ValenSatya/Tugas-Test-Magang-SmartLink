const dataAwal = [
  { id: 1, nama: "Kaos Polos", harga: 75000, jumlah: 2 },
  { id: 2, nama: "Topi", harga: 50000, jumlah: 1 },
  { id: 3, nama: "Tas Kecil", harga: 200000, jumlah: 1 },
];

const KUNCI_STORAGE = "keranjang_belanja_fe3";

// Ambil data keranjang dari localStorage, jika tidak ada pakai dataAwal
function muatKeranjang() {
  const tersimpan = localStorage.getItem(KUNCI_STORAGE);
  if (tersimpan !== null) {
    return JSON.parse(tersimpan);
  }
  return structuredClone(dataAwal);
}

let keranjang = muatKeranjang();

const formatRupiah = (angka) => "Rp " + angka.toLocaleString("id-ID");

const wadahBarang = document.getElementById("daftarBarang");
const keranjangKosong = document.getElementById("keranjangKosong");
const rincianPembayaran = document.getElementById("rincianPembayaran");
const btnReset = document.getElementById("btnResetKeranjang");

// Simpan ke localStorage dan perbarui tampilan
function perbaruiTampilan() {
  localStorage.setItem(KUNCI_STORAGE, JSON.stringify(keranjang));

  // Jika keranjang kosong, tampilkan pesan kosong & sembunyikan rincian
  if (keranjang.length === 0) {
    wadahBarang.innerHTML = "";
    keranjangKosong.classList.remove("hidden");
    rincianPembayaran.classList.add("hidden");
    return;
  }

  keranjangKosong.classList.add("hidden");
  rincianPembayaran.classList.remove("hidden");

  // Tampilkan daftar barang
  wadahBarang.innerHTML = keranjang
    .map(
      (item) => `
      <div class="bg-white border rounded-xl p-4 flex items-center justify-between gap-4">
        <div>
          <h3 class="font-semibold">${item.nama}</h3>
          <p class="text-sm text-gray-500">${formatRupiah(item.harga)} / pcs</p>
        </div>

        <div class="flex items-center gap-2">
          <button onclick="ubahJumlah(${item.id}, -1)" class="w-8 h-8 border rounded-lg font-bold hover:bg-gray-100">-</button>
          <span class="w-8 text-center font-medium">${item.jumlah}</span>
          <button onclick="ubahJumlah(${item.id}, 1)" class="w-8 h-8 border rounded-lg font-bold hover:bg-gray-100">+</button>
          <button onclick="hapusBarang(${item.id})" class="ml-2 px-3 py-1.5 text-xs text-red-600 border border-red-200 rounded-lg hover:bg-red-50">
            Hapus
          </button>
        </div>
      </div>
    `
    )
    .join("");

  // Hitung rincian pembayaran
  const subtotal = keranjang.reduce((total, item) => total + item.harga * item.jumlah, 0);
  const diskon = subtotal >= 300000 ? subtotal * 0.1 : 0;
  const setelahDiskon = subtotal - diskon;
  const ongkir = setelahDiskon >= 250000 ? 0 : 20000;
  const totalBayar = setelahDiskon + ongkir;

  document.getElementById("teksSubtotal").textContent = formatRupiah(subtotal);
  document.getElementById("teksDiskon").textContent = formatRupiah(diskon);
  document.getElementById("teksOngkir").textContent = ongkir === 0 ? "Gratis" : formatRupiah(ongkir);
  document.getElementById("teksTotal").textContent = formatRupiah(totalBayar);
}

// Tambah atau kurangi jumlah barang
function ubahJumlah(id, perubahan) {
  const barang = keranjang.find((item) => item.id === id);
  if (!barang) return;

  // Jika jumlah 1 dan dikurangi, minta konfirmasi sebelum hapus
  if (barang.jumlah === 1 && perubahan === -1) {
    if (confirm(`Hapus "${barang.nama}" dari keranjang?`)) {
      keranjang = keranjang.filter((item) => item.id !== id);
    }
  } else {
    barang.jumlah += perubahan;
  }

  perbaruiTampilan();
}

// Hapus barang langsung lewat tombol Hapus
function hapusBarang(id) {
  keranjang = keranjang.filter((item) => item.id !== id);
  perbaruiTampilan();
}

// Reset keranjang ke data awal
btnReset.addEventListener("click", () => {
  keranjang = structuredClone(dataAwal);
  perbaruiTampilan();
});

perbaruiTampilan();
