// Interaksi sederhana: dropdown, filter, urutkan, pencarian, pagination, dan perbandingan prodi.
// Isi tabel dan semua jumlah berasal dari js/data.js.

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const tabel = $(".table");
const tbody = $("tbody", tabel);
let baris = [];                          // diisi oleh gantiTahun()
const footer = $(".table-footer");
const filter = {};                       // contoh: { status: "Aktif", negara: "Jepang" }
let halaman = 1;

/* ---------- Halaman rincian: isi judul dari link yang diklik ---------- */
const param = new URLSearchParams(location.search);
const nama = param.get("prodi") || param.get("jenis") || $("[data-nama]")?.textContent;
$$("[data-nama]").forEach((el) => (el.textContent = nama));

/* ---------- Baris tabel dari data.js ---------- */
let tahunDipilih = Object.hasOwn(KEGIATAN, param.get("tahun")) ? param.get("tahun") : "2026/2027";

const linkRincian = (halamanRincian, kunci, nilai) =>
  `<a class="btn btn-outline" href="${halamanRincian}?${new URLSearchParams({ [kunci]: nilai, tahun: tahunDipilih })}">Rincian</a>`;

function buatBaris(data, sel) {
  const tr = document.createElement("tr");
  Object.assign(tr.dataset, data);
  tr.innerHTML = sel.map((isi) => `<td>${isi}</td>`).join("");
  return tr;
}

// Setiap tabel punya cara sendiri untuk mengubah daftar kegiatan satu tahun menjadi baris.
const PEMBUAT_BARIS = {
  "tabel-prodi": (kegiatan) => PRODI.map((prodi) => {
    const jumlah = kegiatan.filter((k) => k.prodi === prodi).length;
    const status = jumlah ? "Aktif" : "Tidak Aktif";
    return buatBaris({ nama: prodi, status, kegiatan: jumlah }, [
      `<input type="checkbox" class="checkbox" aria-label="Pilih ${prodi}">`,
      prodi,
      `<span class="badge ${jumlah ? "badge-aktif" : "badge-nonaktif"}">${status}</span>`,
      jumlah,
      linkRincian("lk01-rincian-prodi.html", "prodi", prodi),
    ]);
  }),

  "tabel-jenis": (kegiatan) => {
    const jumlah = JENIS_KEGIATAN.map((jenis) => kegiatan.filter((k) => k.jenis === jenis).length);
    const terbanyak = Math.max(...jumlah, 1);
    return JENIS_KEGIATAN.map((jenis, i) => buatBaris({ jenis }, [
      jenis,
      jumlah[i],
      `<div class="bar" style="width: ${((jumlah[i] / terbanyak) * 67.2).toFixed(1)}%"></div>`, // 67,2% = bar terpanjang di desain
      linkRincian("lk04-rincian-jenis-kegiatan.html", "jenis", jenis),
    ]));
  },

  "tabel-kegiatan-prodi": (kegiatan) => kegiatan.filter((k) => k.prodi === nama)
    .map((k) => buatBaris(k, [k.nama, k.partner, k.negara, k.jenis])),

  "tabel-kegiatan-jenis": (kegiatan) => kegiatan.filter((k) => k.jenis === nama)
    .map((k) => buatBaris(k, [k.nama, k.prodi, k.partner, k.negara, k.tanggal])),
};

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
  tahunDipilih = tahun;
  const kegiatan = KEGIATAN[tahun].map(([nama, prodi, jenis, partner, tanggal]) =>
    ({ nama, prodi, jenis, partner, negara: NEGARA_PARTNER[partner], tanggal }));
  baris = PEMBUAT_BARIS[tabel.id](kegiatan);

  const aktif = baris.filter((tr) => tr.dataset.status === "Aktif").length;
  const stat = {
    total: kegiatan.length,
    aktif,
    nonaktif: baris.length - aktif,
    jumlah: baris.length,
    status: baris.length ? "Aktif" : "Tidak Aktif",
  };
  $$("[data-stat]").forEach((el) => (el.textContent = stat[el.dataset.stat]));
  $$("[data-tahun]").forEach((el) => (el.textContent = tahun));
  // Tahun yang dipilih ikut terbawa saat kembali ke halaman daftar.
  $$(".breadcrumb a, .btn-back").forEach((a) => (a.search = new URLSearchParams({ tahun })));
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
  const aktif = Object.entries(filter).filter(([k, v]) => v && k !== "tahun" && k !== "urutkan");
  const teksBebas = $$("[data-search]").map((k) => k.dataset.search);

  const cocok = baris.filter((tr) => aktif.every(([k, v]) =>
    teksBebas.includes(k) ? tr.dataset[k].toLowerCase().includes(v.toLowerCase()) : tr.dataset[k] === v));

  if (tabel.id === "tabel-prodi") {
    const arah = filter.urutkan === "Kegiatan Tersedikit" ? 1 : -1;
    cocok.sort((a, b) => arah * (a.dataset.kegiatan - b.dataset.kegiatan));
  }

  const perHalaman = Number($("[data-per-page]")?.value || footer?.dataset.per || cocok.length);
  const total = cocok.length;
  const mulai = (halaman - 1) * perHalaman;
  const isi = cocok.slice(mulai, mulai + perHalaman);

  tbody.replaceChildren(...isi);
  if (!isi.length) {
    const pesan = baris.length ? "Tidak ada data yang sesuai." : "Tidak ada kegiatan Published pada Tahun Akademik ini.";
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
  const dipilih = baris.filter((tr) => $(".checkbox", tr).checked);
  petunjuk.classList.toggle("error", dipilih.length < 2);
  if (dipilih.length < 2) return resetPerbandingan();

  $("#banding-jumlah").textContent = `${dipilih.length} Prodi dipilih.`;
  const contoh = $(".chart-row");
  $("#banding-baris").replaceChildren(...dipilih.map((tr) => {
    const row = contoh.cloneNode(true);
    const persen = Math.round((tr.dataset.kegiatan / KEGIATAN[tahunDipilih].length) * 100);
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

/* ---------- Tampilan awal ---------- */
const dropdownTahun = $('[data-filter="tahun"]');
pilihOpsi(dropdownTahun, $$("li", dropdownTahun).find((li) => li.textContent === tahunDipilih));
gantiTahun(tahunDipilih);
tampilkan();
