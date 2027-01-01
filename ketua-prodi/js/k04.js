// =============================================================
// K04 – Daftar Partner & Rekam Jejak Partner
// Acuan: hi-fi Figma UX Designer 2 (frame "k04" dan "Frame 72")
// =============================================================

const stateK04 = {
  list: { q: "", bidang: "", negara: "", page: 1, per: 10 },
  detail: { pid: null, prodi: "", jenis: "", tahun: "", page: 1, per: 10 },
};
const TAHUN_DEFAULT = ""; // "" = Semua Tahun, supaya seluruh rekam jejak langsung terlihat
// "3 Maret 2026" → "2025/2026" (Tahun Akademik dimulai bulan Agustus, sama dengan Kepala Lembaga)
function tahunDariTanggal(tgl) {
  const [, bulan, tahun] = tgl.split(" ");
  const y = +tahun;
  return ["Agustus", "September", "Oktober", "November", "Desember"].includes(bulan) ? `${y}/${y + 1}` : `${y - 1}/${y}`;
}
const SHORT_STATUS = { aktif: "Berlaku", berakhir: "Berakhir", none: "Belum Ada MoU" };
const badgeShort = (st) => `<span class="badge ${st}">${SHORT_STATUS[st]}</span>`;

// ---------- Data khusus K04 (isi mengikuti desain Figma) ----------
// Disimpan terpisah dari data.js supaya menu MoU Kampus, Referensi Kegiatan,
// dan Cari & Bandingkan Partner tidak ikut berubah.
const BIDANG_K04 = { p1: ["Sains"], p8: ["Sains"] };
const KEGIATAN_K04 = {
  p1: ["k4", "k28"], // Chung-Ang University: 2 kegiatan
  p6: [ // Universitas Malaya: 12 kegiatan, 7 prodi
    ["Joint Research AI 2026", "Teknologi Informasi", "Joint Research", "15 Agustus 2026"],
    ["Guest Lecture AI in Healthcare", "Sistem Informasi", "Guest Lecture", "15 Oktober 2026"],
    ["Short Course Data Science", "Teknik Sipil", "Short Course / Summer Program", "3 Maret 2026"],
    ["Student Exchange Semester Ganjil 2026", "Artificial Intelligence", "Student Exchange", "7 Maret 2026"],
    ["Guest Lecture Cybersecurity Trends", "Teknologi Informasi", "Guest Lecture", "22 Juni 2026"],
    ["Joint Publication IoT untuk Pemantauan Banjir", "Teknik Elektro", "Joint Publication", "30 Juni 2026"],
    ["Short Course Data Visualization", "Sistem Informasi", "Short Course / Summer Program", "12 Juli 2026"],
    ["Community Service Pelatihan Literasi Digital UMKM", "Sistem Informasi", "Community Service", "18 Agustus 2026"],
    ["International Seminar on Sustainable Engineering", "Teknik Sipil", "International Seminar/Conference", "24 Agustus 2026"],
    ["Guest Lecture Pengantar Kerja Sama Internasional", "Teknologi Informasi", "Guest Lecture", "4 Oktober 2026"],
    ["Joint Research Manufaktur Cerdas", "Teknik Mesin", "Joint Research", "20 Oktober 2026"],
    ["Lecturer Exchange Optimasi Rantai Pasok", "Teknik Industri", "Lecturer Exchange", "9 November 2026"],
  ].map(([nama, prodi, jenis, tgl]) => ({ nama, prodi, jenis, tgl, tahun: tahunDariTanggal(tgl) })),
};
const MOU_K04 = { p6: ["m7"] };
const URUT_PRODI_K04 = ["Teknologi Informasi", "Sistem Informasi", "Teknik Sipil", "Teknik Mesin", "Teknik Elektro", "Artificial Intelligence", "Teknik Industri"];
const JENIS_K04 = ["Student Exchange", "Lecturer Exchange", "Guest Lecture", "International Seminar/Conference", "Community Service", "Joint Research", "Joint Publication", "Short Course / Summer Program"];

const bidangK04 = (p) => BIDANG_K04[p.id] || p.bidang;
// Kegiatan yang baru dipublikasikan lewat Lapor Kegiatan (baru: true) selalu ikut tampil
function kegiatanK04(pid) {
  const semua = kegiatanOf(pid).slice().sort((a, b) => b.urut.localeCompare(a.urut));
  const khusus = KEGIATAN_K04[pid];
  if (!khusus) return semua;
  return [...semua.filter((k) => k.baru), ...khusus.map((k) => (typeof k === "string" ? byId(KEGIATAN, k) : k))];
}
function prodiK04(pid) {
  const urut = (pr) => { const i = URUT_PRODI_K04.indexOf(pr); return i < 0 ? 99 : i; };
  return countBy(kegiatanK04(pid), "prodi").sort((a, b) => b[1] - a[1] || urut(a[0]) - urut(b[0]));
}
const NAMA_BULAN = { Jan: "Januari", Feb: "Februari", Mar: "Maret", Apr: "April", Jun: "Juni", Jul: "Juli", Agu: "Agustus", Sep: "September", Okt: "Oktober", Nov: "November", Des: "Desember" };
const tglPanjang = (t) => t.replace(/\b(Jan|Feb|Mar|Apr|Jun|Jul|Agu|Sep|Okt|Nov|Des)\b/g, (b) => NAMA_BULAN[b]);

// ---------- Daftar Partner ----------
function filterK04(s) {
  return PARTNERS.filter((p) => {
    if (s.q && !norm(p.nama).includes(norm(s.q))) return false;
    if (s.bidang && !bidangK04(p).includes(s.bidang)) return false;
    if (s.negara && p.negara !== s.negara) return false;
    return true;
  }).sort((a, b) => rankK04(a) - rankK04(b));
}
// Urutan halaman pertama mengikuti contoh di Figma (frame "k04"), sisanya menyusul
const URUT_K04 = ["Universitas Malaya", "Kyoto University", "Hanyang University", "Chung-Ang University", "Universitas Gadjah Mada",
  "Universitas Indonesia", "Seoul University", "Universitas Brawijaya", "Stanford University", "Harvard University"];
const rankK04 = (p) => { const i = URUT_K04.indexOf(p.nama); return i >= 0 ? i : 100 + PARTNERS.indexOf(p); };

function pageDaftarPartner() {
  const s = stateK04.list;
  renderSidebar("daftar");
  $("#main").innerHTML = `<div class="k4">
    <h1 class="page-title">Daftar Partner</h1>
    <p class="page-sub">Pilih partner untuk melihat rekam jejak kerja samanya dengan WU.</p>
    <div class="field-label">Cari partner</div>
    <div class="filters k4-filters">
      <div style="width:302px">${searchHTML("k4-q", "Ketik nama partner, misal. Malaya", s.q).replace('class="search"', 'class="search tall"')}</div>
      ${ddHTML("k4-bidang", { allLabel: "Semua Bidang Kerja Sama", label: "Bidang Kerja Sama", value: s.bidang })}
      ${ddHTML("k4-negara", { allLabel: "Semua Negara", value: s.negara })}
    </div>
    <div id="results"></div></div>`;
  const redraw = () => drawDaftarPartner();
  bindSearch("k4-q", s, (q) => PARTNERS.filter((p) => norm(p.nama).includes(norm(q))).map((p) => ({ label: p.nama, sub: p.negara })), redraw);
  registerDD("k4-bidang", { options: BIDANG, allLabel: "Semua Bidang Kerja Sama", label: "Bidang Kerja Sama", searchable: false, value: s.bidang, onChange: (v) => { s.bidang = v; s.page = 1; redraw(); } });
  registerDD("k4-negara", { options: uniqSorted(PARTNERS.map((p) => p.negara)), allLabel: "Semua Negara", searchable: true, placeholder: "Cari negara...", value: s.negara, onChange: (v) => { s.negara = v; s.page = 1; redraw(); } });
  redraw();
}

function drawDaftarPartner() {
  const s = stateK04.list;
  const list = filterK04(s);
  const head = `<tr><th>Nama Partner</th><th>Negara</th><th>Bidang Kerja Sama</th><th>Total Kegiatan</th><th>Status MoU</th><th>Aksi</th></tr>`;
  let body, foot = "";
  if (!list.length) {
    body = `<tr><td colspan="6" class="empty-cell">${emptyHTML("Tidak ada partner yang sesuai", "Ubah kata kunci atau filter untuk melihat partner lain.", "Reset Pencarian", "all")}</td></tr>`;
  } else {
    const { rows, pages, start } = paginate(list, s);
    body = rows.map((p) => `<tr>
        <td>${esc(p.nama)}</td><td>${esc(p.negara)}</td><td>${esc(bidangK04(p).join(", "))}</td>
        <td>${kegiatanK04(p.id).length}</td><td>${badgeShort(partnerStatus(p.id))}</td>
        <td><a class="link" href="#/daftar-partner/${p.id}">Lihat Rekam Jejak</a></td>
      </tr>`).join("");
    foot = footerHTML(list.length, start, rows.length, s, pages, "Partner");
  }
  $("#results").innerHTML = `<div class="table-wrap k4-daftar"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>${foot}`;
  bindFooter($("#results"), s, drawDaftarPartner);
  $('[data-empty="all"]')?.addEventListener("click", () => { Object.assign(s, { q: "", bidang: "", negara: "", page: 1 }); pageDaftarPartner(); });
}

// ---------- Rekam Jejak Partner ----------
function pageRekamJejak(pid) {
  const p = partnerOf(pid);
  if (!p) return go("#/daftar-partner");
  const s = stateK04.detail;
  if (s.pid !== pid) Object.assign(s, { pid, prodi: "", jenis: "", tahun: TAHUN_DEFAULT, page: 1 });
  renderSidebar("daftar");
  const keg = kegiatanK04(pid);
  const prodiCount = prodiK04(pid);
  const mous = MOUS.filter((m) => m.partner === pid && (!MOU_K04[pid] || MOU_K04[pid].includes(m.id))).sort((a, b) => (a.status === b.status ? 0 : a.status === "aktif" ? -1 : 1));
  const st = partnerStatus(pid);
  const initials = p.nama.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
  $("#main").innerHTML = `<div class="k4">
    <div class="breadcrumb"><a href="#/daftar-partner">Daftar Partner</a><span class="sep">›</span><span class="cur">${esc(p.nama)}</span></div>
    <section class="profile">
      <div class="profile-logo" aria-hidden="true">${esc(initials)}</div>
      <div class="profile-info">
        <h1 class="page-title">${esc(p.nama)}</h1>
        <div class="profile-meta"><span>${esc(p.negara)} ·</span>${bidangK04(p).map((b) => `<span class="tag">${esc(b)}</span>`).join("")}</div>
        <div class="muted">${KONTAK[pid] ? `Kontak: ${esc(KONTAK[pid])}` : "Kontak: belum tersedia"}</div>
      </div>
      <div class="stats">
        ${statCard("Total Kegiatan", keg.length)}
        ${statCard("Prodi Terlibat", prodiCount.length)}
        ${statCard("Status MoU", SHORT_STATUS[st])}
      </div>
    </section>
    <div class="two-col">
      <section>
        <h2 class="h3">Riwayat MoU</h2>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Tanggal Mulai</th><th>Tanggal Berakhir</th><th>Status</th></tr></thead>
            <tbody>${mous.length
              ? mous.map((m) => `<tr><td>${m.mulai}</td><td>${m.akhir}</td><td>${badgeShort(m.status)}</td></tr>`).join("")
              : `<tr><td colspan="3" class="muted">Partner ini belum memiliki MoU dengan WU.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h2 class="h3">Prodi WU yang Pernah Bekerja Sama</h2>
        <div class="tag-box">
          ${prodiCount.length
            ? prodiCount.slice(0, 3).map(([pr]) => `<span class="tag">${esc(pr)}</span>`).join("") +
              (prodiCount.length > 3 ? `<span class="count-dot">${prodiCount.length - 3}+</span><button type="button" class="btn btn-filled sm" id="prodi-more">Lainnya</button>` : "")
            : `<span class="muted">Belum ada prodi yang bekerja sama.</span>`}
        </div>
      </section>
    </div>
    <h2 class="h3">Riwayat Kegiatan Kerja Sama</h2>
    <div class="filters labeled">
      <div><div class="field-label">Prodi</div>${ddHTML("k4d-prodi", { allLabel: "Semua Prodi", value: s.prodi })}</div>
      <div><div class="field-label">Jenis Kegiatan</div>${ddHTML("k4d-jenis", { allLabel: "Semua Jenis", value: s.jenis })}</div>
      <div><div class="field-label">Periode (Tahun Akademik)</div>${ddHTML("k4d-tahun", { allLabel: "Semua Tahun", value: s.tahun })}</div>
      <button type="button" class="btn btn-outline tall" id="k4d-reset">Reset</button>
    </div>
    <div id="results"></div></div>`;

  const redraw = () => drawRiwayatKegiatan(pid);
  registerDD("k4d-prodi", { options: uniqSorted(keg.map((k) => k.prodi)), allLabel: "Semua Prodi", searchable: false, value: s.prodi, onChange: (v) => { s.prodi = v; s.page = 1; redraw(); } });
  registerDD("k4d-jenis", { options: JENIS_K04, allLabel: "Semua Jenis", searchable: false, value: s.jenis, onChange: (v) => { s.jenis = v; s.page = 1; redraw(); } });
  registerDD("k4d-tahun", { options: TAHUN_AKADEMIK, allLabel: "Semua Tahun", searchable: false, value: s.tahun, onChange: (v) => { s.tahun = v; s.page = 1; redraw(); } });
  $("#k4d-reset").addEventListener("click", () => { Object.assign(s, { prodi: "", jenis: "", tahun: TAHUN_DEFAULT, page: 1 }); pageRekamJejak(pid); });
  $("#prodi-more")?.addEventListener("click", (e) => { e.stopPropagation(); openProdiModal(pid); });
  redraw();
}

function statCard(label, value) {
  return `<div class="stat"><div class="stat-label">${esc(label)}</div><div class="stat-value">${esc(value)}</div></div>`;
}

function drawRiwayatKegiatan(pid) {
  const s = stateK04.detail;
  $("#dd-k4d-tahun")?.classList.toggle("has-value", !!s.tahun && s.tahun !== TAHUN_DEFAULT);
  $("#k4d-reset").disabled = !(s.prodi || s.jenis || s.tahun !== TAHUN_DEFAULT);
  const list = kegiatanK04(pid).filter((k) =>
    (!s.prodi || k.prodi === s.prodi) && (!s.jenis || k.jenis === s.jenis) && (!s.tahun || k.tahun === s.tahun)
  );
  const head = `<tr><th>Nama Kegiatan</th><th>Prodi Pelaksana</th><th>Jenis Kegiatan</th><th>Tanggal Pelaksanaan</th></tr>`;
  let body, foot = "";
  if (!list.length) {
    const onlyPeriod = !s.prodi && !s.jenis && s.tahun;
    body = `<tr><td colspan="4" class="empty-cell">${onlyPeriod
      ? emptyHTML(`Belum ada kegiatan pada ${esc(s.tahun)}`, "Pilih periode lain atau lihat semua tahun.", "Lihat Semua Tahun", "alltahun")
      : emptyHTML("Tidak ada kegiatan yang sesuai", "Ubah atau reset filter untuk melihat kegiatan lain.", "Reset Filter", "reset")}</td></tr>`;
  } else {
    const { rows, pages, start } = paginate(list, s);
    body = rows.map((k) => `<tr><td>${esc(k.nama)}</td><td>${esc(k.prodi)}</td><td>${esc(k.jenis)}</td><td>${tglPanjang(k.tgl)}</td></tr>`).join("");
    foot = footerHTML(list.length, start, rows.length, s, pages, "Kegiatan");
  }
  $("#results").innerHTML = `<div class="table-wrap"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>
    <div class="note">Hanya kegiatan berstatus Published yang dihitung.</div>${foot}`;
  bindFooter($("#results"), s, () => drawRiwayatKegiatan(pid));
  $('[data-empty="alltahun"]')?.addEventListener("click", () => { s.tahun = ""; s.page = 1; setDDValue("k4d-tahun", ""); drawRiwayatKegiatan(pid); });
  $('[data-empty="reset"]')?.addEventListener("click", () => { Object.assign(s, { prodi: "", jenis: "", tahun: TAHUN_DEFAULT, page: 1 }); pageRekamJejak(pid); });
}

// ---------- Popup "Lainnya": semua prodi yang terlibat ----------
function openProdiModal(pid) {
  const entries = prodiK04(pid);
  const OPSI = [5, 10, 20];
  const m = { page: 1, per: 10 };
  const back = document.createElement("div");
  back.className = "modal-back k4-back";
  back.id = "modal";
  back.innerHTML = `
    <div class="modal k4-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button type="button" class="icon-btn k4-x" id="modal-x" aria-label="Tutup">${icon("x", 20)}</button>
      <h2 id="modal-title">Semua Prodi yang Terlibat (${entries.length})</h2>
      <input type="text" class="k4-cari" id="modal-q" placeholder="Cari..." aria-label="Cari prodi">
      <div class="k4-baris">Jumlah baris ditampilkan:
        <button type="button" id="per-min" aria-label="Kurangi jumlah baris">&lt;</button>
        <span id="per-val"></span>
        <button type="button" id="per-plus" aria-label="Tambah jumlah baris">&gt;</button>
      </div>
      <div class="table-wrap"><table><thead><tr><th>Prodi</th><th>Jumlah Kegiatan</th></tr></thead><tbody id="modal-body"></tbody></table></div>
      <div class="k4-nav">
        <button type="button" class="btn btn-filled" id="modal-back">${icon("arrow-left", 20)}Back</button>
        <button type="button" class="btn btn-filled" id="modal-next">Next${icon("arrow-right", 20)}</button>
      </div>
    </div>`;
  document.body.appendChild(back);
  const draw = () => {
    const q = norm($("#modal-q").value);
    const list = entries.filter(([k]) => norm(k).includes(q));
    const { rows, pages } = paginate(list, m);
    $("#modal-body").innerHTML = rows.length
      ? rows.map(([k, n]) => `<tr><td>${esc(k)}</td><td>${n}</td></tr>`).join("")
      : `<tr><td colspan="2" class="muted">Tidak ditemukan</td></tr>`;
    $("#per-val").textContent = m.per;
    $("#per-min").disabled = m.per === OPSI[0];
    $("#per-plus").disabled = m.per === OPSI[OPSI.length - 1];
    $("#modal-back").disabled = m.page <= 1;
    $("#modal-next").disabled = m.page >= pages;
  };
  const gantiPer = (arah) => { m.per = OPSI[OPSI.indexOf(m.per) + arah]; m.page = 1; draw(); };
  $("#modal-q").addEventListener("input", () => { m.page = 1; draw(); });
  $("#per-min").addEventListener("click", () => gantiPer(-1));
  $("#per-plus").addEventListener("click", () => gantiPer(1));
  $("#modal-back").addEventListener("click", () => { m.page--; draw(); });
  $("#modal-next").addEventListener("click", () => { m.page++; draw(); });
  $("#modal-x").addEventListener("click", closeModal);
  back.addEventListener("click", (e) => { if (e.target === back) closeModal(); });
  draw();
  $("#modal-q").focus();
}
