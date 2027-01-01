// =============================================================
// K05 – Lapor Kegiatan Kerja Sama
// Acuan: hi-fi Figma UX Designer 2 (Frame 74–87)
// =============================================================

const BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const BULAN_PANJANG = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const pad2 = (n) => String(n).padStart(2, "0");
const toISO = (d) => `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const fmtTgl = (iso) => { const d = parseISO(iso); return `${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`; };
function fmtRange(a, b) {
  if (!a) return "";
  if (!b || a === b) return fmtTgl(a);
  const da = parseISO(a), db = parseISO(b);
  const first = da.getFullYear() === db.getFullYear() ? `${da.getDate()} ${BULAN[da.getMonth()]}` : fmtTgl(a);
  return `${first} – ${fmtTgl(b)}`;
}
// Di form dan popup publish, nama bulan ditulis lengkap (12 Oktober 2026)
const fmtRangePanjang = (a, b) => tglPanjang(fmtRange(a, b));
const tahunAkademikOf = (iso) => { const d = parseISO(iso); const y = d.getFullYear(); return d.getMonth() >= 7 ? `${y}/${y + 1}` : `${y - 1}/${y}`; };
const todayLabel = () => fmtTgl(toISO(new Date()));

// ---------- Data khusus K05 (isi mengikuti desain Figma) ----------
// Baru dimasukkan ke data bersama ketika laporan yang memakainya dipublikasikan.
const PARTNER_K05 = [{ id: "p45", nama: "Universitas Malaka", negara: "Malaysia", bidang: ["Pendidikan"] }];
const MOU_K05 = [{ id: "m38", partner: "p6", status: "berakhir", lingkup: ["Pertukaran mahasiswa"], mulai: "5 Mar 2020", akhir: "5 Mar 2023" }];
const JENIS_K05 = ["Guest Lecture", "Joint Research", "Student Exchange", "Joint Publication", "International Seminar/Conference", "Lecturer Exchange", "Community Service", "Short Course / Summer Program"];
const partnerK05 = (id) => partnerOf(id) || byId(PARTNER_K05, id);
const mouK05 = (id) => byId(MOUS, id) || byId(MOU_K05, id);
const gabung = (a, b) => [...a, ...b.filter((x) => !byId(a, x.id))];

const IKON_KALENDER = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="17.5" rx="3"/><path d="M3 9h18M7.5 2v4M16.5 2v4"/><path stroke-width="2" d="M7.5 13h.01M12 13h.01M16.5 13h.01M7.5 17h.01M12 17h.01M16.5 17h.01"/></svg>`;
const IKON_HAPUS = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 5h20v14H2zM8 8l8 8M16 8l-8 8"/></svg>`;

const stateK05 = {
  laporan: LAPORAN_AWAL.map((r, i) => ({ ...r, urutSimpan: ["2026-12-28", "2026-11-05", "2026-10-29"][i] || "" })),
  list: { q: "", jenis: "", prodi: "", page: 1, per: 10 },
  form: null,
  counter: 4,
};

// ---------- Daftar laporan ----------
function filterLaporan(s) {
  return stateK05.laporan.filter((r) => {
    const p = r.partner ? partnerK05(r.partner).nama : "";
    if (s.q && ![r.nama, p, PRODI_SAYA].some((t) => norm(t).includes(norm(s.q)))) return false;
    if (s.jenis && r.jenis !== s.jenis) return false;
    if (s.prodi && s.prodi !== PRODI_SAYA) return false;
    return true;
  }).sort((a, b) => (b.urutSimpan || "").localeCompare(a.urutSimpan || ""));
}

function pageLaporan() {
  const s = stateK05.list;
  renderSidebar("lapor");
  const all = stateK05.laporan;
  $("#main").innerHTML = `<div class="k5">
    <div class="head-row">
      <div>
        <h1 class="page-title">Laporan Kegiatan Kerja Sama</h1>
        <p class="page-sub" style="margin-top:4px">Prodi: ${PRODI_SAYA} · Buat laporan baru atau lanjutkan laporan yang belum selesai.</p>
      </div>
      <div class="stats">
        ${statCard("Semua", all.length)}
        ${statCard("Laporan Published", all.filter((r) => r.status === "Published").length)}
        ${statCard("Laporan Draft", all.filter((r) => r.status === "Draft").length)}
      </div>
    </div>
    <div><a class="btn btn-filled" href="#/lapor/baru">${icon("plus", 20)}Buat Laporan Baru</a></div>
    <div class="filters">
      ${ddHTML("k5-jenis", { allLabel: "Semua Jenis Kegiatan", label: "Jenis Kegiatan", value: s.jenis })}
      ${ddHTML("k5-prodi", { allLabel: "Semua Prodi", value: s.prodi })}
      <div class="k5-cari">${searchHTML("k5-q", "Cari nama kegiatan, prodi, atau partner…", s.q).replace('class="search"', 'class="search tall"')}</div>
    </div>
    <h2 class="h3">Laporan Draft Prodi</h2>
    <div id="results"></div></div>`;
  const redraw = () => drawLaporan();
  bindSearch("k5-q", s, (q) => all.filter((r) => norm(r.nama).includes(norm(q))).map((r) => ({ label: r.nama })), redraw);
  registerDD("k5-jenis", { options: JENIS_K05, allLabel: "Semua Jenis Kegiatan", label: "Jenis Kegiatan", searchable: false, value: s.jenis, onChange: (v) => { s.jenis = v; s.page = 1; redraw(); } });
  registerDD("k5-prodi", { options: uniqSorted(PRODI), allLabel: "Semua Prodi", searchable: true, placeholder: "Cari prodi...", value: s.prodi, onChange: (v) => { s.prodi = v; s.page = 1; redraw(); } });
  redraw();
}

function drawLaporan() {
  const s = stateK05.list;
  const list = filterLaporan(s);
  const head = `<tr><th>Nama Kegiatan</th><th>Partner</th><th>Jenis Kegiatan</th><th>Terakhir Disimpan</th><th>Status</th><th>Aksi</th></tr>`;
  let body, foot = "";
  if (!list.length) {
    body = `<tr><td colspan="6" class="empty-cell">${emptyHTML("Tidak ada laporan yang sesuai", "Ubah kata kunci atau filter untuk melihat laporan lain.", "Reset Filter", "all")}</td></tr>`;
  } else {
    const { rows, pages, start } = paginate(list, s);
    body = rows.map((r) => `<tr>
        <td>${esc(r.nama)}</td>
        <td>${r.partner ? esc(partnerK05(r.partner).nama) : "—"}</td>
        <td>${r.jenis ? esc(r.jenis) : "—"}</td>
        <td>${r.disimpan || "—"}</td>
        <td><span class="badge ${r.status === "Draft" ? "draft" : "published"}">${r.status}</span></td>
        <td>${r.status === "Draft"
          ? `<a class="btn btn-outline" href="#/lapor/${r.id}">Lanjutkan Draft</a>`
          : `<a class="btn btn-outline" href="#/kegiatan/${r.kid}">Lihat Laporan</a>`}</td>
      </tr>`).join("");
    foot = footerHTML(list.length, start, rows.length, s, pages, "Laporan");
  }
  $("#results").innerHTML = `<div class="table-wrap"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>
    <div class="note">Klik "Lanjutkan Draft" untuk membuka form dengan data yang sudah tersimpan. Hanya laporan milik prodi sendiri yang tampil.</div>${foot}`;
  bindFooter($("#results"), s, drawLaporan);
  $('[data-empty="all"]')?.addEventListener("click", () => { Object.assign(s, { q: "", jenis: "", prodi: "", page: 1 }); pageLaporan(); });
}

// ---------- Form laporan ----------
const teksMou = (m) => `${partnerK05(m.partner).nama} · ${lingkupText(m.lingkup)} · ${m.mulai} – ${m.akhir}`;
// MoU yang masih berlaku, ditambah MoU dari desain K05
function mouOptions(pid) {
  const list = [...MOUS.filter((m) => m.status === "aktif"), ...MOU_K05].filter((m) => !pid || m.partner === pid);
  const map = { "Tidak Menggunakan MoU": "none" };
  list.forEach((m) => (map[teksMou(m)] = m.id));
  return map;
}
const mouLabel = (id) => {
  if (id === "none") return "Tidak Menggunakan MoU";
  const m = mouK05(id);
  return m ? teksMou(m) : "";
};

function field(name, label, inner, extraClass = "") {
  return `<div class="field ${extraClass}" data-field="${name}"><label class="field-label">${label.replace("*", '<span class="wajib">*</span>')}</label>${inner}<div class="err-msg"></div></div>`;
}

function pageFormLaporan(id) {
  if (id === "baru") {
    stateK05.form = { id: "r" + stateK05.counter, baru: true, nama: "", partner: "", jenis: "", bidang: [], tglMulai: "", tglAkhir: "", peserta: "", deskripsi: "", hasil: "", mou: "", files: [], status: "Draft" };
  } else {
    const r = stateK05.laporan.find((x) => x.id === id);
    if (!r || r.status !== "Draft") return go("#/lapor");
    stateK05.form = JSON.parse(JSON.stringify(r));
  }
  const f = stateK05.form;
  renderSidebar("lapor");
  const p = f.partner ? partnerK05(f.partner) : null;
  $("#main").innerHTML = `<div class="k5">
    <div class="head-row">
      <div>
        <h1 class="page-title">Laporan Kegiatan Kerja Sama</h1>
        <p class="page-sub" style="margin-top:4px">Prodi: ${PRODI_SAYA} · Kolom bertanda * wajib diisi untuk Publish.</p>
      </div>
      <div class="status-pill">Status : Draft</div>
    </div>

    <section class="form-card">
      <h2>1. Identitas Kegiatan</h2>
      <div class="grid2">
        ${field("nama", "Nama Kegiatan *", `<input class="input" id="f-nama" value="${esc(f.nama)}" placeholder="Contoh. Guest Lecture AI in Healthcare">`)}
        ${field("prodi", "Prodi Pengusul (Otomatis)", `<input class="input" value="${PRODI_SAYA}" disabled>`)}
        ${field("partner", "Partner *", `<div class="search-wrap" id="sw-f-partner"><input class="input" id="f-partner" autocomplete="off" value="${esc(p ? p.nama : "")}" placeholder="Ketik nama partner, misal. Malaya"></div>`)}
        ${field("negara", "Negara (Otomatis)", `<input class="input" id="f-negara" value="${esc(p ? p.negara : "")}" placeholder="Asal Negara Partner" disabled>`)}
        ${field("jenis", "Jenis Kegiatan *", ddHTML("f-jenis", { allLabel: "Jenis Kegiatan", value: f.jenis, form: true }))}
        ${field("bidang", "Bidang Kerja Sama * (boleh lebih dari satu)", `<div class="check-grid">${BIDANG.map((b) => `<label class="check"><input type="checkbox" class="cb" value="${esc(b)}" ${f.bidang.includes(b) ? "checked" : ""}> ${esc(b)}</label>`).join("")}</div>`)}
      </div>
    </section>

    <section class="form-card">
      <h2>2. Isi Pelaksanaan</h2>
      <div class="grid2">
        ${field("tanggal", "Tanggal Pelaksanaan * <span class='hint'>(Pilih 1 tanggal untuk kegiatan 1 hari, atau 2 tanggal untuk rentang waktu).</span>",
          `<div class="cal-wrap"><button type="button" class="input cal-btn" id="f-tgl"><span id="f-tgl-label" class="${f.tglMulai ? "" : "ph"}">${f.tglMulai ? fmtRangePanjang(f.tglMulai, f.tglAkhir) : "Pilih Tanggal Pelaksanaan"}</span><span class="cal-ic">${IKON_KALENDER}</span></button></div>`)}
        ${field("peserta", "Jumlah Peserta *", `<input class="input" id="f-peserta" type="number" min="1" value="${esc(f.peserta)}" placeholder="Contoh. 50">`)}
        ${field("deskripsi", "Deskripsi Singkat *", `<textarea class="input" id="f-deskripsi">${esc(f.deskripsi)}</textarea>`)}
        ${field("hasil", "Hasil Kegiatan *", `<textarea class="input" id="f-hasil">${esc(f.hasil)}</textarea>`)}
      </div>
    </section>

    <section class="form-card">
      <h2>3. Data Pelengkap (Opsional)</h2>
      <div class="grid2">
        ${field("mou", "MoU yang Digunakan", ddHTML("f-mou", { allLabel: "Pilih MoU/Tidak Menggunakan MoU", value: mouLabel(f.mou), form: true }))}
        ${field("files", "Dokumentasi / Lampiran (PDF, JPG, PNG, JPEG)", `
          <label class="dropzone" id="f-drop">
            <input type="file" id="f-file" multiple accept=".pdf,.jpg,.jpeg,.png" hidden>
            <span class="drop-text">Tarik file ke sini atau <u>pilih file</u></span>
            <div class="file-list" id="f-files"></div>
          </label>`)}
      </div>
    </section>

    <div class="form-actions">
      <button type="button" class="btn btn-outline" id="f-draft">Simpan Sebagai Draft</button>
      <button type="button" class="btn btn-filled" id="f-publish">Publish Laporan</button>
    </div></div>`;
  bindForm();
}

function bindForm() {
  const f = stateK05.form;
  const clearErr = (name) => { const el = $(`[data-field="${name}"]`); el?.classList.remove("has-err"); if (el) $(".err-msg", el).textContent = ""; };
  $("#f-nama").addEventListener("input", (e) => { f.nama = e.target.value; clearErr("nama"); });
  $("#f-peserta").addEventListener("input", (e) => { f.peserta = e.target.value; clearErr("peserta"); });
  $("#f-deskripsi").addEventListener("input", (e) => { f.deskripsi = e.target.value; clearErr("deskripsi"); });
  $("#f-hasil").addEventListener("input", (e) => { f.hasil = e.target.value; clearErr("hasil"); });
  $$(".check-grid .cb").forEach((cb) => cb.addEventListener("change", () => {
    f.bidang = $$(".check-grid .cb").filter((c) => c.checked).map((c) => c.value);
    clearErr("bidang");
  }));

  // Jenis kegiatan
  registerDD("f-jenis", { options: JENIS_K05, allLabel: "Jenis Kegiatan", noAll: true, form: true, searchable: false, value: f.jenis, onChange: (v) => { f.jenis = v; clearErr("jenis"); } });

  // MoU (opsinya mengikuti partner yang dipilih; hanya MoU yang masih berlaku)
  const setMouOptions = () => {
    const map = mouOptions(f.partner);
    DD["f-mou"].options = Object.keys(map);
    DD["f-mou"].map = map;
    DD["f-mou"].searchable = !f.partner; // kotak cari hanya perlu kalau daftarnya panjang
    if (f.mou && f.mou !== "none" && !Object.values(map).includes(f.mou)) { f.mou = ""; setDDValue("f-mou", ""); }
  };
  registerDD("f-mou", { options: [], allLabel: "Pilih MoU/Tidak Menggunakan MoU", noAll: true, form: true, searchable: true, placeholder: "Cari MoU...", value: mouLabel(f.mou),
    onChange: (v) => { f.mou = DD["f-mou"].map[v] || ""; } });
  setMouOptions();

  // Partner: ketik lalu pilih dari saran
  const inp = $("#f-partner"), wrap = $("#sw-f-partner");
  const drawSug = () => {
    closeSuggest();
    const q = inp.value.trim();
    if (!q) return;
    const sug = gabung(PARTNERS, PARTNER_K05).filter((p) => norm(p.nama).includes(norm(q))).slice(0, 6);
    const box = document.createElement("div");
    box.className = "suggest";
    box.addEventListener("click", (e) => e.stopPropagation());
    box.innerHTML = sug.length
      ? sug.map((p) => `<button type="button" data-p="${p.id}">${mark(p.nama, q)}<small>${esc(p.negara)}</small></button>`).join("")
      : `<div class="dd-empty">Partner tidak ditemukan</div>`;
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const p = partnerK05(b.dataset.p);
      f.partner = p.id; inp.value = p.nama; $("#f-negara").value = p.negara;
      clearErr("partner"); closeSuggest(); setMouOptions();
    });
    wrap.appendChild(box);
  };
  inp.addEventListener("input", () => { f.partner = ""; $("#f-negara").value = ""; setMouOptions(); drawSug(); });
  inp.addEventListener("focus", drawSug);
  inp.addEventListener("click", (e) => e.stopPropagation());

  // Kalender
  $("#f-tgl").addEventListener("click", (e) => { e.stopPropagation(); $(".cal-panel") ? closeCal() : openCal(); });

  // Upload
  const drawFiles = () => {
    $("#f-files").innerHTML = f.files.map((n, i) => `<div class="file-item"><span>${esc(n)}</span><button type="button" data-rm="${i}" aria-label="Hapus ${esc(n)}">${IKON_HAPUS}</button></div>`).join("");
    $("#f-drop").classList.toggle("has-files", f.files.length > 0);
    $$("[data-rm]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); f.files.splice(+b.dataset.rm, 1); drawFiles(); }));
  };
  const addFiles = (list) => { [...list].forEach((file) => f.files.push(file.name)); drawFiles(); };
  $("#f-file").addEventListener("change", (e) => { addFiles(e.target.files); e.target.value = ""; });
  const drop = $("#f-drop");
  drop.addEventListener("dragover", (e) => { e.preventDefault(); drop.classList.add("over"); });
  drop.addEventListener("dragleave", () => drop.classList.remove("over"));
  drop.addEventListener("drop", (e) => { e.preventDefault(); drop.classList.remove("over"); addFiles(e.dataTransfer.files); });
  drawFiles();

  $("#f-draft").addEventListener("click", simpanDraft);
  $("#f-publish").addEventListener("click", cekPublish);
}

// ---------- Kalender (pilih 1 tanggal atau rentang) ----------
let calView, calTmp;
function openCal() {
  const f = stateK05.form;
  calTmp = { a: f.tglMulai, b: f.tglAkhir };
  const base = f.tglMulai ? parseISO(f.tglMulai) : new Date();
  calView = new Date(base.getFullYear(), base.getMonth(), 1);
  const panel = document.createElement("div");
  panel.className = "cal-panel";
  panel.addEventListener("click", (e) => e.stopPropagation());
  $(".cal-wrap").appendChild(panel);
  drawCal();
}
function closeCal() { $(".cal-panel")?.remove(); }
function drawCal() {
  const panel = $(".cal-panel");
  const y = calView.getFullYear(), m = calView.getMonth();
  const first = new Date(y, m, 1).getDay(); // Minggu = 0
  const days = new Date(y, m + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i++) cells.push(`<span></span>`);
  for (let d = 1; d <= days; d++) {
    const iso = `${y}-${pad2(m + 1)}-${pad2(d)}`;
    const sel = iso === calTmp.a || iso === calTmp.b;
    const inRange = calTmp.a && calTmp.b && iso > calTmp.a && iso < calTmp.b;
    cells.push(`<button type="button" class="day ${sel ? "sel" : ""} ${inRange ? "range" : ""}" data-d="${iso}">${d}</button>`);
  }
  const sisa = (7 - (cells.length % 7)) % 7;
  for (let d = 1; d <= sisa; d++) cells.push(`<span class="day next">${d}</span>`);
  panel.innerHTML = `
    <div class="cal-head">
      <button type="button" class="icon-btn" data-nav="-1" aria-label="Bulan sebelumnya">${icon("caret-left", 18)}</button>
      <b>${BULAN_PANJANG[m]} ${y}</b>
      <button type="button" class="icon-btn" data-nav="1" aria-label="Bulan berikutnya">${icon("caret-right", 18)}</button>
    </div>
    <div class="cal-grid">${["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d) => `<span class="wd">${d}</span>`).join("")}${cells.join("")}</div>
    <div class="cal-foot"><button type="button" class="btn-terapkan" ${calTmp.a ? "" : "disabled"}>Terapkan</button></div>`;
  $$("[data-nav]", panel).forEach((b) => b.addEventListener("click", () => { calView = new Date(y, m + +b.dataset.nav, 1); drawCal(); }));
  $$("button.day", panel).forEach((b) => b.addEventListener("click", () => {
    const d = b.dataset.d;
    if (!calTmp.a || calTmp.b) calTmp = { a: d, b: "" };
    else if (d < calTmp.a) calTmp = { a: d, b: calTmp.a };
    else if (d === calTmp.a) calTmp = { a: d, b: "" };
    else calTmp.b = d;
    drawCal();
  }));
  $(".btn-terapkan", panel).addEventListener("click", () => {
    const f = stateK05.form;
    f.tglMulai = calTmp.a; f.tglAkhir = calTmp.b;
    $("#f-tgl-label").textContent = fmtRangePanjang(f.tglMulai, f.tglAkhir);
    $("#f-tgl-label").classList.remove("ph");
    const el = $('[data-field="tanggal"]'); el.classList.remove("has-err"); $(".err-msg", el).textContent = "";
    closeCal();
  });
}
document.addEventListener("click", () => closeCal());

// ---------- Simpan & Publish ----------
function showErrors(errs) {
  $$(".field").forEach((el) => { el.classList.remove("has-err"); $(".err-msg", el).textContent = ""; });
  Object.entries(errs).forEach(([k, msg]) => {
    const el = $(`[data-field="${k}"]`);
    if (el) { el.classList.add("has-err"); $(".err-msg", el).textContent = msg; }
  });
  const firstEl = $(".field.has-err");
  if (firstEl) firstEl.scrollIntoView({ behavior: "smooth", block: "center" });
}

function simpanLaporan(status) {
  const f = stateK05.form;
  f.status = status;
  f.disimpan = todayLabel();
  f.urutSimpan = toISO(new Date());
  const rec = { ...f };
  delete rec.baru;
  const i = stateK05.laporan.findIndex((r) => r.id === f.id);
  if (i >= 0) stateK05.laporan[i] = rec; else { stateK05.laporan.push(rec); stateK05.counter++; }
  return rec;
}

function simpanDraft() {
  const f = stateK05.form;
  if (!f.nama.trim()) return showErrors({ nama: "Isi nama kegiatan dulu untuk menyimpan draft." });
  simpanLaporan("Draft");
  go("#/lapor");
  toast("Draft tersimpan. Kamu bisa melanjutkannya kapan saja.");
}

function cekPublish() {
  const f = stateK05.form;
  const errs = {};
  if (!f.nama.trim()) errs.nama = "Nama kegiatan wajib diisi.";
  if (!f.partner) errs.partner = $("#f-partner").value.trim() ? "Pilih partner dari daftar saran." : "Partner wajib diisi.";
  if (!f.jenis) errs.jenis = "Pilih jenis kegiatan.";
  if (!f.bidang.length) errs.bidang = "Pilih minimal satu bidang kerja sama.";
  if (!f.tglMulai) errs.tanggal = "Pilih tanggal pelaksanaan.";
  if (!(+f.peserta > 0)) errs.peserta = "Isi jumlah peserta.";
  if (!f.deskripsi.trim()) errs.deskripsi = "Deskripsi singkat wajib diisi.";
  if (!f.hasil.trim()) errs.hasil = "Hasil kegiatan wajib diisi.";
  if (Object.keys(errs).length) {
    showErrors(errs);
    toast(`Masih ada ${Object.keys(errs).length} kolom wajib yang belum lengkap.`);
    return;
  }
  showErrors({});
  openPublishModal();
}

function openPublishModal() {
  const f = stateK05.form;
  const p = partnerK05(f.partner);
  const m = f.mou && f.mou !== "none" ? mouK05(f.mou) : null;
  const back = document.createElement("div");
  back.className = "modal-back k4-back";
  back.id = "modal";
  back.innerHTML = `
    <div class="modal k5-modal" role="dialog" aria-modal="true" aria-labelledby="pub-title">
      <h2 id="pub-title">Publish laporan kegiatan?</h2>
      <p>Laporan akan dipublikasikan dan bisa dilihat prodi lain sebagai referensi.<br>Pastikan semua data sudah benar.</p>
      <div class="summary">
        <b>${esc(f.nama)}</b><br>
        ${esc(p.nama)} · ${esc(f.jenis)}<br>
        ${fmtRangePanjang(f.tglMulai, f.tglAkhir)} · ${+f.peserta} peserta<br>
        MoU: ${m ? esc(partnerK05(m.partner).nama) : "Tidak menggunakan MoU"}
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-outline" id="pub-batal">Batal, Kembali ke Form</button>
        <button type="button" class="btn btn-filled" id="pub-ya">Ya, Publish</button>
      </div>
    </div>`;
  document.body.appendChild(back);
  $("#pub-batal").addEventListener("click", closeModal);
  back.addEventListener("click", (e) => { if (e.target === back) closeModal(); });
  $("#pub-ya").addEventListener("click", publish);
  $("#pub-ya").focus();
}

function publish() {
  const f = stateK05.form;
  const kid = "k" + (KEGIATAN.length + 100);
  if (!partnerOf(f.partner)) PARTNERS.push(partnerK05(f.partner));
  if (f.mou && f.mou !== "none" && !byId(MOUS, f.mou)) MOUS.push(mouK05(f.mou));
  KEGIATAN.unshift({
    id: kid, nama: f.nama.trim(), prodi: PRODI_SAYA, partner: f.partner, jenis: f.jenis,
    tgl: fmtRange(f.tglMulai, f.tglAkhir), urut: f.tglMulai, tahun: tahunAkademikOf(f.tglMulai),
    mou: f.mou && f.mou !== "none" ? f.mou : null, peserta: +f.peserta,
    deskripsi: f.deskripsi.trim(), hasil: f.hasil.trim(), bidang: f.bidang.slice(), baru: true,
  });
  f.kid = kid;
  simpanLaporan("Published");
  closeModal();
  go("#/lapor");
  toast("Laporan berhasil dipublikasikan dan sudah muncul di Referensi Kegiatan.");
}
