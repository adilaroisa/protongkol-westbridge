// =============================================================
// K04 – Daftar Partner & Rekam Jejak Partner
// Acuan: hi-fi Figma UX Designer 2 (frame "k04" dan "Frame 72")
// =============================================================

const stateK04 = {
  list: { q: "", bidang: "", negara: "", page: 1, per: 10 },
  detail: { pid: null, prodi: "", jenis: "", tahun: "2026/2027", page: 1, per: 10 },
};
const TAHUN_DEFAULT = "2026/2027";
const SHORT_STATUS = { aktif: "Berlaku", berakhir: "Berakhir", none: "Belum Ada MoU" };
const badgeShort = (st) => `<span class="badge ${st}">${SHORT_STATUS[st]}</span>`;

// ---------- Daftar Partner ----------
function filterK04(s) {
  return PARTNERS.filter((p) => {
    if (s.q && !norm(p.nama).includes(norm(s.q))) return false;
    if (s.bidang && !p.bidang.includes(s.bidang)) return false;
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
  $("#main").innerHTML = `
    <h1 class="page-title">Daftar Partner</h1>
    <p class="page-sub">Pilih partner untuk melihat rekam jejak kerja samanya dengan WU.</p>
    <div class="field-label">Cari partner</div>
    <div class="filters" style="margin-top:-10px">
      <div style="width:302px">${searchHTML("k4-q", "Ketik nama partner, misal. Malaya", s.q).replace('class="search"', 'class="search tall"')}</div>
      ${ddHTML("k4-bidang", { allLabel: "Semua Bidang Kerja Sama", label: "Bidang Kerja Sama", value: s.bidang })}
      ${ddHTML("k4-negara", { allLabel: "Semua Negara", value: s.negara })}
    </div>
    <div id="results"></div>`;
  const redraw = () => drawDaftarPartner();
  bindSearch("k4-q", s, (q) => PARTNERS.filter((p) => norm(p.nama).includes(norm(q))).map((p) => ({ label: p.nama, sub: p.negara })), redraw);
  registerDD("k4-bidang", { options: BIDANG, allLabel: "Semua Bidang Kerja Sama", label: "Bidang Kerja Sama", searchable: false, value: s.bidang, onChange: (v) => { s.bidang = v; s.page = 1; redraw(); } });
  registerDD("k4-negara", { options: uniqSorted(PARTNERS.map((p) => p.negara)), allLabel: "Semua Negara", searchable: true, placeholder: "Cari negara...", value: s.negara, onChange: (v) => { s.negara = v; s.page = 1; redraw(); } });
  redraw();
}

function drawDaftarPartner() {
  const s = stateK04.list;
  const list = filterK04(s);
  const head = `<tr><th>Nama Partner</th><th>Negara</th><th>Bidang Kerja Sama</th><th class="num">Total Kegiatan</th><th>Status MoU</th><th>Aksi</th></tr>`;
  let body, foot = "";
  if (!list.length) {
    body = `<tr><td colspan="6" class="empty-cell">${emptyHTML("Tidak ada partner yang sesuai", "Ubah kata kunci atau filter untuk melihat partner lain.", "Reset Pencarian", "all")}</td></tr>`;
  } else {
    const { rows, pages, start } = paginate(list, s);
    body = rows.map((p) => `<tr>
        <td>${esc(p.nama)}</td><td>${esc(p.negara)}</td><td>${esc(p.bidang.join(", "))}</td>
        <td class="num">${kegiatanOf(p.id).length}</td><td>${badgeShort(partnerStatus(p.id))}</td>
        <td><a class="link" href="#/daftar-partner/${p.id}">Lihat Rekam Jejak</a></td>
      </tr>`).join("");
    foot = footerHTML(list.length, start, rows.length, s, pages, "Partner");
  }
  $("#results").innerHTML = `<div class="table-wrap"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>${foot}`;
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
  const keg = kegiatanOf(pid);
  const prodiCount = countBy(keg, "prodi");
  const mous = MOUS.filter((m) => m.partner === pid).sort((a, b) => (a.status === b.status ? 0 : a.status === "aktif" ? -1 : 1));
  const st = partnerStatus(pid);
  const initials = p.nama.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");
  $("#main").innerHTML = `
    <div class="breadcrumb"><a href="#/daftar-partner">Daftar Partner</a><span class="sep">›</span><span class="cur">${esc(p.nama)}</span></div>
    <section class="profile">
      <div class="profile-logo" aria-hidden="true">${esc(initials)}</div>
      <div class="profile-info">
        <h1 class="page-title">${esc(p.nama)}</h1>
        <div class="profile-meta"><span>${esc(p.negara)} ·</span>${p.bidang.map((b) => `<span class="tag">${esc(b)}</span>`).join("")}</div>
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
              (prodiCount.length > 3 ? `<button type="button" class="btn btn-filled sm" id="prodi-more">Lainnya <span class="count-dot">${prodiCount.length - 3}+</span></button>` : "")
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
    <div id="results"></div>
    <div><a class="btn btn-outline" href="#/daftar-partner">${icon("arrow-left", 20)}Kembali ke daftar</a></div>`;

  const redraw = () => drawRiwayatKegiatan(pid);
  registerDD("k4d-prodi", { options: uniqSorted(keg.map((k) => k.prodi)), allLabel: "Semua Prodi", searchable: true, placeholder: "Cari prodi...", value: s.prodi, onChange: (v) => { s.prodi = v; s.page = 1; redraw(); } });
  registerDD("k4d-jenis", { options: JENIS_KEGIATAN, allLabel: "Semua Jenis", searchable: false, value: s.jenis, onChange: (v) => { s.jenis = v; s.page = 1; redraw(); } });
  registerDD("k4d-tahun", { options: TAHUN_AKADEMIK, allLabel: "Semua Tahun", searchable: false, value: s.tahun, onChange: (v) => { s.tahun = v; s.page = 1; redraw(); } });
  $("#k4d-reset").addEventListener("click", () => { Object.assign(s, { prodi: "", jenis: "", tahun: TAHUN_DEFAULT, page: 1 }); pageRekamJejak(pid); });
  $("#prodi-more")?.addEventListener("click", (e) => { e.stopPropagation(); openListModal("prodi", pid); });
  redraw();
}

function statCard(label, value) {
  return `<div class="stat"><div class="stat-label">${esc(label)}</div><div class="stat-value">${esc(value)}</div></div>`;
}

function drawRiwayatKegiatan(pid) {
  const s = stateK04.detail;
  // Dropdown Periode yang bukan bawaan ikut diberi warna "terisi"
  $("#dd-k4d-tahun")?.classList.toggle("has-value", !!s.tahun && s.tahun !== TAHUN_DEFAULT);
  $("#k4d-reset").disabled = !(s.prodi || s.jenis || s.tahun !== TAHUN_DEFAULT);
  const list = kegiatanOf(pid).filter((k) =>
    (!s.prodi || k.prodi === s.prodi) && (!s.jenis || k.jenis === s.jenis) && (!s.tahun || k.tahun === s.tahun)
  ).sort((a, b) => b.urut.localeCompare(a.urut));
  const head = `<tr><th>Nama Kegiatan</th><th>Prodi Pelaksana</th><th>Jenis Kegiatan</th><th>Tanggal Pelaksanaan</th></tr>`;
  let body, foot = "";
  if (!list.length) {
    const onlyPeriod = !s.prodi && !s.jenis && s.tahun;
    body = `<tr><td colspan="4" class="empty-cell">${onlyPeriod
      ? emptyHTML(`Belum ada kegiatan pada ${esc(s.tahun)}`, "Pilih periode lain atau lihat semua tahun.", "Lihat Semua Tahun", "alltahun")
      : emptyHTML("Tidak ada kegiatan yang sesuai", "Ubah atau reset filter untuk melihat kegiatan lain.", "Reset Filter", "reset")}</td></tr>`;
  } else {
    const { rows, pages, start } = paginate(list, s);
    body = rows.map((k) => `<tr><td><a class="link" href="#/kegiatan/${k.id}">${esc(k.nama)}</a></td><td>${esc(k.prodi)}</td><td>${esc(k.jenis)}</td><td>${k.tgl}</td></tr>`).join("");
    foot = footerHTML(list.length, start, rows.length, s, pages, "Kegiatan");
  }
  $("#results").innerHTML = `<div class="table-wrap"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>
    <div class="note">Hanya kegiatan berstatus Published yang dihitung.</div>${foot}`;
  bindFooter($("#results"), s, () => drawRiwayatKegiatan(pid));
  $('[data-empty="alltahun"]')?.addEventListener("click", () => { s.tahun = ""; s.page = 1; setDDValue("k4d-tahun", ""); drawRiwayatKegiatan(pid); });
  $('[data-empty="reset"]')?.addEventListener("click", () => { Object.assign(s, { prodi: "", jenis: "", tahun: TAHUN_DEFAULT, page: 1 }); pageRekamJejak(pid); });
}
