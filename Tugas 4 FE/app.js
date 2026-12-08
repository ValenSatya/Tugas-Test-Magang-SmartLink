const BASE_API = "https://jsonplaceholder.typicode.com";
const LIMIT = 10;

let halaman = 1;
let sedangMemuat = false;
let semuaArtikel = [];

const inputCari = document.getElementById("inputCari");
const wadahArtikel = document.getElementById("daftarArtikel");
const pesanKosong = document.getElementById("pesanKosong");
const statusLoading = document.getElementById("statusLoading");
const kotakError = document.getElementById("kotakError");
const btnCobaLagi = document.getElementById("btnCobaLagi");
const btnMuatLagi = document.getElementById("btnMuatLagi");

const modal = document.getElementById("modalKomentar");
const judulModal = document.getElementById("judulModal");
const isiKomentar = document.getElementById("isiKomentar");

// Tampilkan artikel sesuai kata pencarian
function tampilkanArtikel() {
  const kata = inputCari.value.trim().toLowerCase();
  const hasil = semuaArtikel.filter((a) => a.title.toLowerCase().includes(kata));

  pesanKosong.classList.toggle("hidden", hasil.length > 0 || semuaArtikel.length === 0);

  wadahArtikel.innerHTML = hasil
    .map(
      (a) => `
      <article onclick="bukaKomentar(${a.id}, '${a.title.replace(/'/g, "\\'")}')"
        class="bg-white border rounded-xl p-4 cursor-pointer hover:border-blue-400 transition">
        <h2 class="font-semibold text-base capitalize">${a.title}</h2>
        <p class="text-sm text-gray-600 mt-1 line-clamp-2">${a.body}</p>
      </article>
    `
    )
    .join("");
}

// Ambil 10 artikel dari API
async function muatArtikel() {
  if (sedangMemuat) return; // Cegah klik ganda

  sedangMemuat = true;
  btnMuatLagi.disabled = true;
  kotakError.classList.add("hidden");
  statusLoading.classList.remove("hidden");

  try {
    const res = await fetch(`${BASE_API}/posts?_page=${halaman}&_limit=${LIMIT}`);
    if (!res.ok) throw new Error("Gagal mengambil data");

    const data = await res.json();
    semuaArtikel.push(...data);
    halaman++;

    // Sembunyikan tombol jika data sudah habis
    if (data.length < LIMIT || semuaArtikel.length >= 100) {
      btnMuatLagi.classList.add("hidden");
    }

    tampilkanArtikel();
  } catch (err) {
    kotakError.classList.remove("hidden");
  } finally {
    sedangMemuat = false;
    btnMuatLagi.disabled = false;
    statusLoading.classList.add("hidden");
  }
}

// Ambil komentar saat artikel diklik
async function bukaKomentar(idArtikel, judul) {
  judulModal.textContent = judul;
  isiKomentar.innerHTML = `<p class="text-gray-500">Memuat komentar...</p>`;
  modal.classList.remove("hidden");

  try {
    const res = await fetch(`${BASE_API}/posts/${idArtikel}/comments`);
    if (!res.ok) throw new Error("Gagal mengambil komentar");

    const komentarList = await res.json();
    isiKomentar.innerHTML = komentarList
      .map(
        (k) => `
        <div class="bg-gray-50 border rounded-lg p-3">
          <p class="font-semibold text-xs text-blue-700">${k.email}</p>
          <p class="text-gray-700 mt-1">${k.body}</p>
        </div>
      `
      )
      .join("");
  } catch (err) {
    isiKomentar.innerHTML = `
      <p class="text-red-600">Gagal memuat komentar.</p>
      <button onclick="bukaKomentar(${idArtikel}, '${judul.replace(/'/g, "\\'")}')"
        class="mt-2 px-3 py-1.5 text-xs bg-red-600 text-white rounded-lg">Coba Lagi</button>
    `;
  }
}

inputCari.addEventListener("input", tampilkanArtikel);
btnMuatLagi.addEventListener("click", muatArtikel);
btnCobaLagi.addEventListener("click", muatArtikel);
document.getElementById("btnTutupModal").addEventListener("click", () => modal.classList.add("hidden"));

// Muat 10 artikel pertama saat halaman dibuka
muatArtikel();
