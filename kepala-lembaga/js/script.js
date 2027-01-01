// Interaksi sederhana: dropdown, filter, urutkan, pencarian, pagination, dan perbandingan prodi.
// Tampilan halaman tetap berjalan dari HTML dan CSS saja.

const TAHUN_CONTOH = "2026/2027"; // data contoh di desain hanya untuk tahun ini
const TOTAL_KEGIATAN = 25;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const tabel = $(".table");
const tbody = $("tbody", tabel);
const baris = $$("tr", tbody);
const footer = $(".table-footer");
const filter = {};                       // contoh: { status: "Aktif", negara: "Jepang" }
let halaman = 1;
let pesanKosong = null;                  // diisi jika data rincian belum ada di desain

/* ---------- Halaman rincian: isi judul dari link yang diklik ---------- */
const param = new URLSearchParams(location.search);
const nama = param.get("prodi") || param.get("jenis");
if (nama) {
  const jumlah = Number(param.get("jumlah")) || 0;
  const namaContoh = $("[data-nama]").textContent;
  $$("[data-nama]").forEach((el) => (el.textContent = nama));
  $('[data-stat="jumlah"]').textContent = jumlah;
  const status = $('[data-stat="status"]');
  if (status) status.textContent = jumlah > 0 ? "Aktif" : "Tidak Aktif";
  if (nama !== namaContoh) {
    pesanKosong = jumlah > 0
      ? `Contoh daftar kegiatan untuk ${nama} belum ada di desain.`
      : "Tidak ada kegiatan Published pada Tahun Akademik ini.";
    footer.dataset.total = 0;
  }
}

/* ---------- Dropdown ---------- */
function tutupDropdown(kecuali) {
  $$(".dropdown.open").forEach((d) => {
    if (d === kecuali) return;
    d.classList.remove("open");
    $(".dropdown-panel", d).hidden = true;
    $(".dropdown-toggle", d).setAttribute("aria-expanded", "false");
  });
}

function pilihOpsi(dropdown, opsi) {
  $$("li", dropdown).forEach((li) => li.setAttribute("aria-selected", li === opsi));
  $(".dropdown-value", dropdown).textContent = opsi.textContent;
  const semua = opsi.textContent.startsWith("Semua");
  filter[dropdown.dataset.filter] = semua ? "" : opsi.textContent;
}

$$(".dropdown").forEach((d) => {
  const tombol = $(".dropdown-toggle", d);
  const panel = $(".dropdown-panel", d);
  const cari = $(".dropdown-search", d);
  const opsi = $$("li", d);
  const saring = () => opsi.forEach((li) => (li.hidden = !!cari && !li.textContent.toLowerCase().includes(cari.value.trim().toLowerCase())));

  tombol.addEventListener("click", () => {
    const buka = panel.hidden;
    tutupDropdown();
    if (!buka) return;
    panel.hidden = false;
    d.classList.add("open");
    tombol.setAttribute("aria-expanded", "true");
    if (cari) { cari.value = ""; saring(); cari.focus(); }
    else $('[aria-selected="true"]', d).focus();
  });

  if (cari) cari.addEventListener("input", saring);

  opsi.forEach((li) => li.addEventListener("click", () => {
    pilihOpsi(d, li);
    tutupDropdown();
    tombol.focus();
    if (d.dataset.filter === "tahun") gantiTahun(li.textContent);
    halaman = 1;
    tampilkan();
  }));

  d.addEventListener("keydown", (e) => {
    if (panel.hidden) return;
    const terlihat = opsi.filter((li) => !li.hidden);
    const i = terlihat.indexOf(document.activeElement);
    if (e.key === "Escape") { tutupDropdown(); tombol.focus(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); terlihat[Math.min(i + 1, terlihat.length - 1)]?.focus(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); terlihat[Math.max(i - 1, 0)]?.focus(); }
    else if (e.key === "Enter" && i >= 0) { e.preventDefault(); terlihat[i].click(); }
  });
});

document.addEventListener("click", (e) => tutupDropdown(e.target.closest(".dropdown")));

/* ---------- Tahun Akademik ---------- */
function gantiTahun(tahun) {
  $$("[data-tahun]").forEach((el) => (el.textContent = tahun));
  $$("[data-stat]").forEach((el) => {
    el.dataset.asli ??= el.textContent;
    el.textContent = tahun === TAHUN_CONTOH ? el.dataset.asli : "–";
  });
  resetPerbandingan();
}

/* ---------- Pencarian teks ---------- */
$$("[data-search]").forEach((kotak) => {
  const input = $("input", kotak);
  const cari = () => { filter[kotak.dataset.search] = input.value.trim(); halaman = 1; tampilkan(); };
  input.addEventListener("input", cari);
  kotak.addEventListener("submit", (e) => { e.preventDefault(); cari(); });
  $(".input-clear", kotak)?.addEventListener("click", () => { input.value = ""; cari(); input.focus(); });
});

$("[data-reset]")?.addEventListener("click", () => {
  $$(".filters .dropdown").forEach((d) => pilihOpsi(d, $("li", d)));
  $$(".filters [data-search]").forEach((k) => { $("input", k).value = ""; filter[k.dataset.search] = ""; });
  halaman = 1;
  tampilkan();
});

/* ---------- Tampilkan baris tabel ---------- */
function tampilkan() {
  const tahunAda = !filter.tahun || filter.tahun === TAHUN_CONTOH;
  const aktif = Object.entries(filter).filter(([k, v]) => v && k !== "tahun" && k !== "urutkan");
  const teksBebas = $$("[data-search]").map((k) => k.dataset.search);

  const cocok = baris.filter((tr) => aktif.every(([k, v]) =>
    teksBebas.includes(k) ? tr.dataset[k].toLowerCase().includes(v.toLowerCase()) : tr.dataset[k] === v));

  if (tabel.id === "tabel-prodi") {
    const arah = filter.urutkan === "Kegiatan Tersedikit" ? 1 : -1;
    cocok.sort((a, b) => arah * (a.dataset.kegiatan - b.dataset.kegiatan));
  }

  const perHalaman = Number($("[data-per-page]")?.value || footer?.dataset.per || cocok.length);
  let total = cocok.length;
  if (footer && !aktif.length) total = Number(footer.dataset.total);
  if (!tahunAda || pesanKosong) total = 0;
  const mulai = (halaman - 1) * perHalaman;
  const isi = total ? cocok.slice(mulai, mulai + perHalaman) : [];

  tbody.replaceChildren(...isi);
  if (!isi.length) {
    const pesan = !tahunAda ? `Contoh data hanya tersedia untuk Tahun Akademik ${TAHUN_CONTOH}.`
      : pesanKosong || (total ? "Contoh data di desain hanya tersedia di halaman 1." : "Tidak ada data yang sesuai.");
    const tr = tbody.insertRow();
    const td = tr.insertCell();
    td.colSpan = $$("th", tabel).length;
    td.className = "empty";
    td.textContent = pesan;
  }

  if (footer) {
    const jumlahHalaman = Math.max(1, Math.ceil(total / perHalaman));
    const info = $("[data-info]", footer);
    if (info) info.textContent = total
      ? `Menampilkan ${mulai + 1}–${Math.min(mulai + perHalaman, total)} dari ${total} kegiatan`
      : "Menampilkan 0 kegiatan";
    const berikut = $("[data-next]", footer);
    $$(".page-num", footer).forEach((b) => b.remove());
    for (let i = 1; i <= jumlahHalaman; i++) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "page-num" + (i === halaman ? " active" : "");
      b.textContent = i;
      if (i === halaman) b.setAttribute("aria-current", "page");
      berikut.before(b);
    }
    $("[data-prev]", footer).disabled = halaman === 1;
    berikut.disabled = halaman === jumlahHalaman;
  }
  perbaruiPilihSemua();
}

footer?.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.matches("[data-prev]")) halaman--;
  else if (b.matches("[data-next]")) halaman++;
  else halaman = Number(b.textContent);
  tampilkan();
});
$("[data-per-page]")?.addEventListener("change", () => { halaman = 1; tampilkan(); });

/* ---------- Bandingkan prodi (LK01) ---------- */
const pilihSemua = $("#pilih-semua");
const petunjuk = $("#petunjuk-banding");

function perbaruiPilihSemua() {
  if (!pilihSemua) return;
  const kotak = $$(".checkbox", tbody);
  const dicentang = kotak.filter((k) => k.checked).length;
  pilihSemua.checked = kotak.length > 0 && dicentang === kotak.length;
  pilihSemua.indeterminate = dicentang > 0 && dicentang < kotak.length;
}

function resetPerbandingan() {
  if (!pilihSemua) return;
  $("#banding-hasil").hidden = true;
  $("#banding-kosong").hidden = false;
}

pilihSemua?.addEventListener("change", () => {
  $$(".checkbox", tbody).forEach((k) => (k.checked = pilihSemua.checked));
  petunjuk.classList.remove("error");
});

tbody.addEventListener("change", () => { perbaruiPilihSemua(); petunjuk?.classList.remove("error"); });

$("#tombol-banding")?.addEventListener("click", () => {
  const tahunAda = !filter.tahun || filter.tahun === TAHUN_CONTOH;
  const dipilih = tahunAda ? baris.filter((tr) => $(".checkbox", tr).checked) : [];
  petunjuk.classList.toggle("error", dipilih.length < 2);
  if (dipilih.length < 2) return resetPerbandingan();

  $("#banding-jumlah").textContent = `${dipilih.length} Prodi dipilih.`;
  const contoh = $(".chart-row");
  $("#banding-baris").replaceChildren(...dipilih.map((tr) => {
    const row = contoh.cloneNode(true);
    const persen = Math.round((tr.dataset.kegiatan / TOTAL_KEGIATAN) * 100);
    const [labelNama, labelNilai] = $$("span", row);
    labelNama.textContent = tr.dataset.nama;
    labelNilai.textContent = `${persen}% · ${tr.dataset.kegiatan} kegiatan`;
    $(".chart-bar", row).style.width = persen + "%";
    return row;
  }));
  $("#banding-kosong").hidden = true;
  $("#banding-hasil").hidden = false;
});

/* ---------- Menu yang halamannya belum dibuat ---------- */
$$("[data-belum-ada]").forEach((a) => a.addEventListener("click", (e) => e.preventDefault()));

tampilkan();
