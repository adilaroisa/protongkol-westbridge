// =============================================================
// Protongkol – logika prototype (K01 MoU Kampus, K02 Referensi
// Kegiatan, K03 Cari & Bandingkan Partner)
// Routing pakai hash (#/mou, #/kegiatan, #/partner, ...)
// =============================================================

// ---------- Helper ----------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = (s) => String(s ?? "").toLowerCase().trim();
const byId = (arr, id) => arr.find((x) => x.id === id);
const partnerOf = (id) => byId(PARTNERS, id);
const uniqSorted = (arr) => [...new Set(arr)].sort((a, b) => a.localeCompare(b, "id"));

const STATUS_LABEL = { aktif: "Masih Berlaku", berakhir: "Sudah Berakhir", none: "Belum Memiliki MoU" };
const badge = (status) => `<span class="badge ${status}">${STATUS_LABEL[status]}</span>`;
const lingkupText = (arr) => {
  if (arr.length === 1) return arr[0];
  const low = arr.map((x, i) => (i === 0 ? x : x.toLowerCase()));
  return low.slice(0, -1).join(", ") + " dan " + low[low.length - 1];
};
// Tandai bagian teks yang cocok dengan kata kunci (untuk saran pencarian)
const mark = (text, q) => {
  const i = norm(text).indexOf(norm(q));
  if (!q || i < 0) return esc(text);
  return esc(text.slice(0, i)) + "<b>" + esc(text.slice(i, i + q.length)) + "</b>" + esc(text.slice(i + q.length));
};

// Status MoU sebuah partner (dipakai di K03)
function partnerStatus(pid) {
  const list = MOUS.filter((m) => m.partner === pid);
  if (list.some((m) => m.status === "aktif")) return "aktif";
  if (list.length) return "berakhir";
  return "none";
}
const kegiatanOf = (pid) => KEGIATAN.filter((k) => k.partner === pid);
function countBy(list, key) {
  const map = {};
  list.forEach((x) => (map[x[key]] = (map[x[key]] || 0) + 1));
  return Object.entries(map).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "id"));
}

// ---------- State (disimpan di memori, jadi filter tetap ada saat kembali) ----------
const state = {
  mou: { q: "", negara: "", lingkup: "", status: "", page: 1, per: 10 },
  keg: { q: "", prodi: "", negara: "", jenis: "", tahun: "", page: 1, per: 10 },
  par: { q: "", bidang: "", jenis: "", negara: "", status: "", page: 1, per: 10, mode: "cari", selected: [] },
};

// ---------- Toast ----------
let toastTimer;
function toast(msg) {
  let el = $("#toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "toast";
    el.className = "toast";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  el.innerHTML = icon("info", 20) + `<span>${esc(msg)}</span>`;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (el.hidden = true), 3200);
}

// ---------- Sidebar ----------
const NAV = [
  { key: "mou", label: "MoU Kampus", icon: "file-text", href: "#/mou" },
  { key: "kegiatan", label: "Referensi Kegiatan", icon: "book-open", href: "#/kegiatan" },
  { key: "partner", label: "Cari & Bandingkan Partner", icon: "magnifying-glass", href: "#/partner" },
  { key: "daftar", label: "Daftar Partner", icon: "buildings", href: "#/daftar-partner" },
  { key: "lapor", label: "Lapor Kegiatan", icon: "note-pencil", href: "#/lapor" },
];
function renderSidebar(active) {
  $("#sidebar").innerHTML = `
    <div class="brand">
      <div class="brand-logo">WU</div>
      <div>
        <div class="brand-name">Westbridge University</div>
        <div class="brand-role">Ketua Prodi · Teknologi Informasi</div>
      </div>
    </div>
    <nav class="nav" aria-label="Menu utama">
      ${NAV.map((n) => `
        <a class="nav-item ${n.key === active ? "active" : ""}" href="${n.href}" data-nav="${n.key}" ${n.key === active ? 'aria-current="page"' : ""}>
          ${icon(n.icon, 20)}<span>${n.label}</span>
        </a>`).join("")}
    </nav>`;
}

// =============================================================
// Komponen: Searchable Dropdown
// =============================================================
const DD = {}; // registry dropdown yang sedang tampil
let openDD = null;

function ddHTML(id, { allLabel, label, value, form }) {
  return `
    <div class="dd ${value && !form ? "has-value" : ""} ${form ? "dd-form" : ""}" id="dd-${id}">
      <button type="button" class="dd-btn" aria-haspopup="listbox" aria-expanded="false" data-dd="${id}">
        <span class="dd-label ${value ? "" : "ph"}">${esc(value || label || allLabel)}</span>${icon("caret-down", 20)}
      </button>
    </div>`;
}
// cfg: { options, allLabel, searchable, placeholder, value, onChange }
function registerDD(id, cfg) {
  DD[id] = cfg;
  const btn = $(`[data-dd="${id}"]`);
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    openDD === id ? closeDD() : openDropdown(id);
  });
}
function setDDValue(id, value) {
  const cfg = DD[id];
  if (!cfg) return;
  cfg.value = value;
  const wrap = $(`#dd-${id}`);
  if (!wrap) return;
  if (!cfg.form) wrap.classList.toggle("has-value", !!value);
  $(".dd-label", wrap).textContent = value || cfg.label || cfg.allLabel;
  $(".dd-label", wrap).classList.toggle("ph", !value);
}
function openDropdown(id) {
  closeDD();
  const cfg = DD[id];
  const wrap = $(`#dd-${id}`);
  wrap.classList.add("open");
  $(".dd-btn", wrap).setAttribute("aria-expanded", "true");
  $(".dd-btn .ic", wrap).outerHTML = icon("caret-up", 20);
  const panel = document.createElement("div");
  panel.className = "dd-panel";
  panel.addEventListener("click", (e) => e.stopPropagation());
  panel.innerHTML = `
    ${cfg.searchable ? `<label class="dd-search">${icon("magnifying-glass", 16)}<input type="text" placeholder="${esc(cfg.placeholder || "Cari...")}" aria-label="${esc(cfg.placeholder || "Cari")}"></label>` : ""}
    <div class="dd-list" role="listbox"></div>`;
  wrap.appendChild(panel);
  openDD = id;

  const list = $(".dd-list", panel);
  const input = $("input", panel);
  let hl = -1;
  const draw = () => {
    const q = input ? norm(input.value) : "";
    // yang diawali kata kunci tampil lebih dulu (ketik "ma" → Makau, Maladewa, Malaysia, Maroko, baru Denmark…)
    const opts = cfg.options.filter((o) => !q || norm(o).includes(q))
      .sort((a, b) => (q ? (norm(a).startsWith(q) ? 0 : 1) - (norm(b).startsWith(q) ? 0 : 1) : 0));
    const items = [];
    if (!q && !cfg.noAll) items.push({ label: cfg.allLabel, value: "", all: true });
    opts.forEach((o) => items.push({ label: o, value: o }));
    list.innerHTML = items.length
      ? items.map((it, i) => `
          <button type="button" role="option" class="dd-item ${it.all ? "all" : ""} ${it.value === cfg.value ? "sel" : ""} ${i === hl ? "hl" : ""}" data-v="${esc(it.value)}" aria-selected="${it.value === cfg.value}">
            <span>${input && q ? mark(it.label, input.value) : esc(it.label)}</span>${it.value === cfg.value ? icon("check", 16) : ""}
          </button>`).join("")
      : `<div class="dd-empty">Tidak ditemukan</div>`;
    return items;
  };
  let items = draw();
  list.addEventListener("click", (e) => {
    const b = e.target.closest(".dd-item");
    if (!b) return;
    choose(b.dataset.v);
  });
  const choose = (v) => {
    setDDValue(id, v);
    closeDD();
    $(`[data-dd="${id}"]`).focus();
    cfg.onChange(v);
  };
  const onKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); hl = Math.min(hl + 1, items.length - 1); items = draw(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); hl = Math.max(hl - 1, 0); items = draw(); }
    else if (e.key === "Enter") {
      e.preventDefault();
      const pick = items[hl >= 0 ? hl : (input && input.value ? 0 : -1)];
      if (pick) choose(pick.value);
    } else if (e.key === "Escape") { closeDD(); $(`[data-dd="${id}"]`).focus(); }
  };
  panel.addEventListener("keydown", onKey);
  if (input) {
    input.addEventListener("input", () => { hl = input.value ? 0 : -1; items = draw(); });
    input.focus();
  } else {
    panel.tabIndex = -1;
    panel.focus();
  }
}
function closeDD() {
  if (!openDD) return;
  const wrap = $(`#dd-${openDD}`);
  if (wrap) {
    wrap.classList.remove("open");
    $(".dd-panel", wrap)?.remove();
    const b = $(".dd-btn", wrap);
    b.setAttribute("aria-expanded", "false");
    $(".ic", b).outerHTML = icon("caret-down", 20);
  }
  openDD = null;
}
document.addEventListener("click", () => { closeDD(); closeSuggest(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDD(); closeSuggest(); closeModal(); } });

// =============================================================
// Komponen: kolom pencarian (full width) + saran
// =============================================================
function searchHTML(id, placeholder, value) {
  return `
    <div class="search-wrap" id="sw-${id}">
      <label class="search">
        ${icon("magnifying-glass", 16)}
        <input type="text" id="${id}" placeholder="${esc(placeholder)}" value="${esc(value)}" autocomplete="off" aria-label="${esc(placeholder)}">
        <button type="button" class="clear" aria-label="Hapus pencarian" ${value ? "" : "hidden"}>${icon("x", 16)}</button>
      </label>
    </div>`;
}
// getSuggestions(q) -> [{label, sub}]
function bindSearch(id, obj, getSuggestions, onChange) {
  const input = $("#" + id);
  const wrap = $("#sw-" + id);
  const clear = $(".clear", wrap);
  let timer, hl = -1, sug = [];
  const drawSug = () => {
    closeSuggest();
    const q = input.value.trim();
    if (!q || document.activeElement !== input) return;
    sug = getSuggestions(q).slice(0, 5);
    if (!sug.length) return;
    const box = document.createElement("div");
    box.className = "suggest";
    box.addEventListener("click", (e) => e.stopPropagation());
    box.innerHTML = sug.map((s, i) => `<button type="button" class="${i === hl ? "hl" : ""}" data-i="${i}">${mark(s.label, q)}${s.sub ? `<small>${esc(s.sub)}</small>` : ""}</button>`).join("");
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (b) pick(sug[+b.dataset.i]);
    });
    wrap.appendChild(box);
  };
  const pick = (s) => {
    input.value = s.label;
    apply();
    closeSuggest();
  };
  const apply = () => {
    obj.q = input.value.trim();
    obj.page = 1;
    clear.hidden = !input.value;
    onChange();
  };
  input.addEventListener("input", () => {
    hl = -1;
    clear.hidden = !input.value;
    drawSug();
    clearTimeout(timer);
    timer = setTimeout(apply, 250); // tanpa tombol Terapkan: hasil langsung berubah
  });
  input.addEventListener("focus", drawSug);
  input.addEventListener("click", (e) => e.stopPropagation());
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" && sug.length) { e.preventDefault(); hl = Math.min(hl + 1, sug.length - 1); drawSug(); }
    else if (e.key === "ArrowUp" && sug.length) { e.preventDefault(); hl = Math.max(hl - 1, 0); drawSug(); }
    else if (e.key === "Enter") {
      e.preventDefault();
      clearTimeout(timer);
      if (hl >= 0 && sug[hl]) pick(sug[hl]); else { apply(); closeSuggest(); }
    }
  });
  clear.addEventListener("click", (e) => {
    e.preventDefault();
    input.value = "";
    apply();
    closeSuggest();
    input.focus();
  });
}
function closeSuggest() { $$(".suggest").forEach((s) => s.remove()); }

// =============================================================
// Komponen: footer tabel (jumlah data, baris per halaman, halaman)
// =============================================================
function paginate(list, obj) {
  const pages = Math.max(1, Math.ceil(list.length / obj.per));
  if (obj.page > pages) obj.page = pages;
  const start = (obj.page - 1) * obj.per;
  return { rows: list.slice(start, start + obj.per), pages, start };
}
function footerHTML(total, start, shown, obj, pages, unit) {
  const from = total ? start + 1 : 0;
  // Nomor halaman dipendekkan dengan "…" (pola footer di Figma: 1 2 3 … 9)
  const cur = obj.page;
  let list;
  if (pages <= 5) list = Array.from({ length: pages }, (_, i) => i + 1);
  else if (cur <= 2) list = [1, 2, 3, "…", pages];
  else if (cur >= pages - 1) list = [1, "…", pages - 2, pages - 1, pages];
  else {
    list = [1];
    if (cur - 1 > 2) list.push("…");
    for (let i = Math.max(2, cur - 1); i <= Math.min(pages - 1, cur + 1); i++) list.push(i);
    if (cur + 1 < pages - 1) list.push("…");
    list.push(pages);
  }
  const nums = list.map((i) => i === "…"
    ? `<span class="dots">…</span>`
    : `<button type="button" data-page="${i}" class="${i === cur ? "cur" : ""}" ${i === cur ? 'aria-current="page"' : ""}>${i}</button>`);
  return `
    <div class="tfoot">
      <span>Menampilkan ${from}–${start + shown} dari ${total} ${unit}</span>
      <label class="per-page">Baris per halaman
        <select data-per>${[10, 20, 50].map((n) => `<option ${n === obj.per ? "selected" : ""}>${n}</option>`).join("")}</select>
      </label>
      <div class="pager">
        <button type="button" data-page="${obj.page - 1}" ${obj.page <= 1 ? "disabled" : ""}>‹ Sebelumnya</button>
        ${nums.join("")}
        <button type="button" data-page="${obj.page + 1}" ${obj.page >= pages ? "disabled" : ""}>Berikutnya ›</button>
      </div>
    </div>`;
}
function bindFooter(root, obj, redraw) {
  $$("[data-page]", root).forEach((b) => b.addEventListener("click", () => { obj.page = +b.dataset.page; redraw(); }));
  const sel = $("[data-per]", root);
  if (sel) sel.addEventListener("change", () => { obj.per = +sel.value; obj.page = 1; redraw(); });
}

function emptyHTML(title, desc, btnLabel, action) {
  return `
    <div class="empty">
      <div class="empty-ic">${icon("magnifying-glass", 40)}</div>
      <div class="empty-title">${title}</div>
      <div class="empty-desc">${esc(desc)}</div>
      ${btnLabel ? `<button type="button" class="btn btn-outline" data-empty="${action}">${esc(btnLabel)}</button>` : ""}
    </div>`;
}

// =============================================================
// K01 – MoU Kampus
// =============================================================
const mouNegara = () => uniqSorted(MOUS.map((m) => partnerOf(m.partner).negara));

function filterMou(s, { ignoreFilters = false, ignoreSearch = false } = {}) {
  return MOUS.filter((m) => {
    const p = partnerOf(m.partner);
    if (!ignoreSearch && s.q && !norm(p.nama).includes(norm(s.q))) return false;
    if (ignoreFilters) return true;
    if (s.negara && p.negara !== s.negara) return false;
    if (s.lingkup && !m.lingkup.includes(s.lingkup)) return false;
    if (s.status && STATUS_LABEL[m.status] !== s.status) return false;
    return true;
  });
}

function pageMouList() {
  const s = state.mou;
  renderSidebar("mou");
  $("#main").innerHTML = `
    <h1 class="page-title">MoU Kampus</h1>
    <p class="page-sub">Partner yang sudah memiliki dasar kerja sama dengan WU</p>
    ${searchHTML("mou-q", "Cari nama partner...", s.q)}
    <div class="filters">
      ${ddHTML("mou-negara", { allLabel: "Semua Negara", value: s.negara })}
      ${ddHTML("mou-lingkup", { allLabel: "Semua Ruang Lingkup", label: "Ruang Lingkup", value: s.lingkup })}
      ${ddHTML("mou-status", { allLabel: "Semua Status", label: "Status Masa Berlaku", value: s.status })}
      <button type="button" class="btn btn-outline tall" id="mou-reset">Reset</button>
    </div>
    <div id="results"></div>`;

  const redraw = () => drawMouResults();
  bindSearch("mou-q", s, (q) => uniqSorted(MOUS.map((m) => partnerOf(m.partner).nama)).filter((n) => norm(n).includes(norm(q))).map((n) => ({ label: n })), redraw);
  registerDD("mou-negara", { options: mouNegara(), allLabel: "Semua Negara", searchable: true, placeholder: "Cari negara...", value: s.negara, onChange: (v) => { s.negara = v; s.page = 1; redraw(); } });
  registerDD("mou-lingkup", { options: RUANG_LINGKUP, allLabel: "Semua Ruang Lingkup", label: "Ruang Lingkup", searchable: false, value: s.lingkup, onChange: (v) => { s.lingkup = v; s.page = 1; redraw(); } });
  registerDD("mou-status", { options: ["Masih Berlaku", "Sudah Berakhir"], allLabel: "Semua Status", label: "Status Masa Berlaku", searchable: false, value: s.status, onChange: (v) => { s.status = v; s.page = 1; redraw(); } });
  $("#mou-reset").addEventListener("click", () => { Object.assign(s, { q: "", negara: "", lingkup: "", status: "", page: 1 }); pageMouList(); });
  redraw();
}

function drawMouResults() {
  const s = state.mou;
  $("#mou-reset").disabled = !(s.q || s.negara || s.lingkup || s.status);
  const list = filterMou(s);
  const head = `<tr><th>Nama Partner</th><th>Status Masa Berlaku</th><th>Negara</th><th>Ruang Lingkup</th><th>Tanggal Mulai</th><th>Tanggal Berakhir</th></tr>`;
  let body, foot = "";
  if (!list.length) {
    const searchOnlyEmpty = s.q && filterMou(s, { ignoreFilters: true }).length === 0;
    const html = searchOnlyEmpty
      ? emptyHTML(`MoU dengan partner “${esc(s.q)}” tidak ditemukan`, "Periksa penulisan nama partner.", "Hapus Pencarian", "search")
      : emptyHTML("Tidak ada MoU yang sesuai", "Ubah atau reset filter untuk melihat MoU lain.", "Reset Filter", "filter");
    body = `<tr><td colspan="6" class="empty-cell">${html}</td></tr>`;
  } else {
    const { rows, pages, start } = paginate(list, s);
    body = rows.map((m) => {
      const p = partnerOf(m.partner);
      return `<tr>
        <td><a class="link" href="#/mou/${m.id}">${esc(p.nama)}</a></td>
        <td>${badge(m.status)}</td>
        <td>${esc(p.negara)}</td>
        <td>${esc(lingkupText(m.lingkup))}</td>
        <td>${m.mulai}</td>
        <td>${m.akhir}</td>
      </tr>`;
    }).join("");
    foot = footerHTML(list.length, start, rows.length, s, pages, "MoU");
  }
  $("#results").innerHTML = `<div class="table-wrap"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>${foot}`;
  bindFooter($("#results"), s, drawMouResults);
  $('[data-empty="search"]')?.addEventListener("click", () => { s.q = ""; s.page = 1; pageMouList(); $("#mou-q").focus(); });
  $('[data-empty="filter"]')?.addEventListener("click", () => { Object.assign(s, { negara: "", lingkup: "", status: "", page: 1 }); pageMouList(); });
}

function pageMouDetail(id) {
  const m = byId(MOUS, id);
  if (!m) return go("#/mou");
  const p = partnerOf(m.partner);
  renderSidebar("mou");
  const keg = KEGIATAN.filter((k) => k.mou === m.id);
  const aktifLain = MOUS.find((x) => x.partner === m.partner && x.status === "aktif" && x.id !== m.id);
  $("#main").innerHTML = `
    <div class="breadcrumb"><a href="#/mou">MoU Kampus</a><span class="sep">›</span><span class="cur">${esc(p.nama)}</span></div>
    <h1 class="page-title">${esc(p.nama)}</h1>
    <div class="card">
      <div class="card-meta">${badge(m.status)}<span>· ${esc(p.negara)}</span></div>
      <p class="card-text">Ruang lingkup: ${esc(lingkupText(m.lingkup))}<br>Periode: ${m.mulai} – ${m.akhir}</p>
    </div>
    ${m.status === "berakhir" ? `
      <div class="alert" role="note">
        <div class="alert-title">${icon("warning-circle", 20)}MoU ini sudah berakhir sejak ${m.akhir}.</div>
        <p>Kegiatan baru tidak dapat mencantumkan MoU ini. Data tetap ditampilkan sebagai riwayat kerja sama.</p>
        ${aktifLain ? `<a class="link" href="#/mou/${aktifLain.id}">Lihat MoU yang masih berlaku dengan ${esc(p.nama)} ${icon("arrow-right", 16)}</a>` : ""}
      </div>` : ""}
    <h2 class="h3">Kegiatan yang menggunakan MoU ini</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th style="width:60%">Nama Kegiatan</th><th>Prodi Pelaksana</th></tr></thead>
        <tbody>${keg.length
          ? keg.map((k) => `<tr><td><a class="link" href="#/kegiatan/${k.id}">${esc(k.nama)}</a></td><td>${esc(k.prodi)}</td></tr>`).join("")
          : `<tr><td colspan="2" class="empty-cell">${emptyHTML("MoU ini belum digunakan kegiatan", "Belum ada kegiatan yang mencantumkan MoU ini.")}</td></tr>`}
        </tbody>
      </table>
    </div>
    <div><a class="btn btn-outline btn-back" href="#/mou">${icon("arrow-left", 20)}Kembali</a></div>`;
}

// =============================================================
// K02 – Referensi Kegiatan
// =============================================================
const kegNegara = () => uniqSorted(KEGIATAN.map((k) => partnerOf(k.partner).negara));

function filterKeg(s, { ignoreFilters = false } = {}) {
  return KEGIATAN.filter((k) => {
    const p = partnerOf(k.partner);
    if (s.q) {
      const q = norm(s.q);
      if (![k.nama, k.prodi, p.nama].some((t) => norm(t).includes(q))) return false;
    }
    if (ignoreFilters) return true;
    if (s.prodi && k.prodi !== s.prodi) return false;
    if (s.negara && p.negara !== s.negara) return false;
    if (s.jenis && k.jenis !== s.jenis) return false;
    if (s.tahun && k.tahun !== s.tahun) return false;
    return true;
  });
}

function kegSuggestions(q) {
  const n = norm(q);
  const out = [];
  uniqSorted(KEGIATAN.map((k) => partnerOf(k.partner).nama)).filter((x) => norm(x).includes(n)).forEach((x) => out.push({ label: x, sub: "Partner" }));
  uniqSorted(KEGIATAN.map((k) => k.prodi)).filter((x) => norm(x).includes(n)).forEach((x) => out.push({ label: x, sub: "Prodi" }));
  KEGIATAN.map((k) => k.nama).filter((x) => norm(x).includes(n)).forEach((x) => out.push({ label: x, sub: "Kegiatan" }));
  return out;
}

function pageKegList() {
  const s = state.keg;
  renderSidebar("kegiatan");
  $("#main").innerHTML = `
    <h1 class="page-title">Referensi Kegiatan</h1>
    <p class="page-sub">Kegiatan kerja sama yang dilaporkan prodi lain</p>
    ${searchHTML("keg-q", "Cari nama kegiatan, prodi, atau partner…", s.q)}
    <div class="filters">
      ${ddHTML("keg-prodi", { allLabel: "Semua Prodi", value: s.prodi })}
      ${ddHTML("keg-negara", { allLabel: "Semua Negara", value: s.negara })}
      ${ddHTML("keg-jenis", { allLabel: "Semua jenis", label: "Jenis Kegiatan", value: s.jenis })}
      ${ddHTML("keg-tahun", { allLabel: "Semua periode", label: "Tahun Akademik", value: s.tahun })}
      <button type="button" class="btn btn-outline tall" id="keg-reset">Reset</button>
    </div>
    <div id="results"></div>`;
  const redraw = () => drawKegResults();
  bindSearch("keg-q", s, kegSuggestions, redraw);
  registerDD("keg-prodi", { options: uniqSorted(PRODI), allLabel: "Semua Prodi", searchable: true, placeholder: "Cari prodi...", value: s.prodi, onChange: (v) => { s.prodi = v; s.page = 1; redraw(); } });
  registerDD("keg-negara", { options: kegNegara(), allLabel: "Semua Negara", searchable: true, placeholder: "Cari negara...", value: s.negara, onChange: (v) => { s.negara = v; s.page = 1; redraw(); } });
  registerDD("keg-jenis", { options: JENIS_KEGIATAN, allLabel: "Semua jenis", label: "Jenis Kegiatan", searchable: false, value: s.jenis, onChange: (v) => { s.jenis = v; s.page = 1; redraw(); } });
  registerDD("keg-tahun", { options: TAHUN_AKADEMIK, allLabel: "Semua periode", label: "Tahun Akademik", searchable: false, value: s.tahun, onChange: (v) => { s.tahun = v; s.page = 1; redraw(); } });
  $("#keg-reset").addEventListener("click", () => { Object.assign(s, { q: "", prodi: "", negara: "", jenis: "", tahun: "", page: 1 }); pageKegList(); });
  redraw();
}

function drawKegResults() {
  const s = state.keg;
  $("#keg-reset").disabled = !(s.q || s.prodi || s.negara || s.jenis || s.tahun);
  const list = filterKeg(s);
  const head = `<tr><th>Nama Kegiatan</th><th>Prodi Pelaksana</th><th>Partner</th><th>Negara</th><th>Jenis Kegiatan</th><th>Tanggal Pelaksanaan</th></tr>`;
  let body, foot = "";
  if (!list.length) {
    const searchOnlyEmpty = s.q && filterKeg(s, { ignoreFilters: true }).length === 0;
    const html = searchOnlyEmpty
      ? emptyHTML(`Kegiatan dengan kata kunci “${esc(s.q)}” tidak ditemukan`, "Periksa penulisan nama kegiatan, prodi, atau partner.", "Hapus Pencarian", "search")
      : emptyHTML("Tidak ada kegiatan yang sesuai", "Ubah atau reset filter untuk melihat kegiatan lain.", "Reset Filter", "filter");
    body = `<tr><td colspan="6" class="empty-cell">${html}</td></tr>`;
  } else {
    const { rows, pages, start } = paginate(list, s);
    body = rows.map((k) => {
      const p = partnerOf(k.partner);
      return `<tr>
        <td><a class="link" href="#/kegiatan/${k.id}">${esc(k.nama)}</a></td>
        <td>${esc(k.prodi)}</td><td>${esc(p.nama)}</td><td>${esc(p.negara)}</td>
        <td>${esc(k.jenis)}</td><td>${k.tgl}</td>
      </tr>`;
    }).join("");
    foot = footerHTML(list.length, start, rows.length, s, pages, "kegiatan");
  }
  $("#results").innerHTML = `<div class="table-wrap"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>${foot}`;
  bindFooter($("#results"), s, drawKegResults);
  $('[data-empty="search"]')?.addEventListener("click", () => { s.q = ""; s.page = 1; pageKegList(); $("#keg-q").focus(); });
  $('[data-empty="filter"]')?.addEventListener("click", () => { Object.assign(s, { prodi: "", negara: "", jenis: "", tahun: "", page: 1 }); pageKegList(); });
}

function pageKegDetail(id) {
  const k = byId(KEGIATAN, id);
  if (!k) return go("#/kegiatan");
  const p = partnerOf(k.partner);
  const m = k.mou ? byId(MOUS, k.mou) : null;
  const tahunMou = m ? `${m.mulai.split(" ").pop()}–${m.akhir.split(" ").pop()}` : "";
  const deskripsi = k.deskripsi || `Kegiatan ${k.jenis} antara Prodi ${k.prodi} WU dan ${p.nama}.`;
  const hasil = k.hasil || `${k.peserta} peserta mengikuti kegiatan ini. Laporan lengkap tersedia di arsip prodi.`;
  renderSidebar("kegiatan");
  $("#main").innerHTML = `
    <div class="breadcrumb"><a href="#/kegiatan">Referensi Kegiatan</a><span class="sep">›</span><span class="cur">${esc(k.nama)}</span></div>
    <h1 class="page-title">${esc(k.nama)}</h1>
    <p class="page-sub">${esc(k.prodi)} · ${esc(k.jenis)} · ${k.tgl}</p>
    <div class="detail-grid">
      <section class="box">
        <h3>Informasi Kegiatan</h3>
        <dl class="kv">
          <dt>Bidang Kerja Sama</dt><dd>${esc(k.bidang ? k.bidang.join(", ") : PRODI_BIDANG[k.prodi] || "-")}</dd>
          <dt>Jumlah peserta</dt><dd>${k.peserta}</dd>
        </dl>
        <div><div class="label">Deskripsi</div><p>${esc(deskripsi)}</p></div>
        <div><div class="label">Hasil Kegiatan</div><p>${esc(hasil)}</p></div>
      </section>
      <section class="box">
        <div>
          <h3>Partner</h3>
          <p>${esc(p.nama)} · ${esc(p.negara)}</p>
          <a class="link" href="#/daftar-partner/${p.id}">Lihat Rekam Jejak Partner</a>
        </div>
        <div>
          <h3>MoU yang digunakan</h3>
          ${m ? `<p><a class="link" href="#/mou/${m.id}">MoU ${esc(p.nama)} ${tahunMou}</a></p>`
              : `<p class="muted">Kegiatan ini tidak menggunakan MoU</p>`}
        </div>
      </section>
    </div>
    <div><a class="btn btn-outline btn-back" href="#/kegiatan">${icon("arrow-left", 20)}Kembali</a></div>`;
}

// =============================================================
// K03 – Cari & Bandingkan Partner
// =============================================================
const MAX_PILIH = 3, MIN_PILIH = 2;

function filterPar(s, { ignoreFilters = false } = {}) {
  return PARTNERS.filter((p) => {
    if (s.q && !norm(p.nama).includes(norm(s.q))) return false;
    if (ignoreFilters) return true;
    if (s.bidang && !p.bidang.includes(s.bidang)) return false;
    if (s.jenis && !kegiatanOf(p.id).some((k) => k.jenis === s.jenis)) return false;
    if (s.negara && p.negara !== s.negara) return false;
    if (s.status && STATUS_LABEL[partnerStatus(p.id)] !== s.status) return false;
    return true;
  });
}

function pagePartner() {
  const s = state.par;
  renderSidebar("partner");
  const pilih = s.mode === "pilih";
  $("#main").innerHTML = `
    <h1 class="page-title">Cari & Bandingkan Partner</h1>
    <p class="page-sub">Tentukan partner potensial sesuai kebutuhan kegiatan prodi</p>
    ${searchHTML("par-q", "Cari nama partner...", s.q)}
    <div class="filters">
      ${ddHTML("par-bidang", { allLabel: "Semua Bidang Kerja Sama", label: "Bidang Kerja Sama", value: s.bidang })}
      ${ddHTML("par-jenis", { allLabel: "Semua Jenis Kegiatan", label: "Rencana Jenis Kegiatan", value: s.jenis })}
      ${ddHTML("par-negara", { allLabel: "Semua Negara", label: "Negara", value: s.negara })}
      ${ddHTML("par-status", { allLabel: "Semua Status MoU", label: "Status MoU", value: s.status })}
      <button type="button" class="btn btn-outline tall" id="par-reset">Reset</button>
      <span class="spacer"></span>
      ${pilih
        ? `<button type="button" class="btn btn-outline tall" id="par-batal">Batal</button>`
        : `<button type="button" class="btn btn-filled tall" id="par-mode">Bandingkan ${icon("arrows-left-right", 20)}</button>`}
    </div>
    <div id="selbar"></div>
    <div id="results"></div>`;
  const redraw = () => drawParResults();
  bindSearch("par-q", s, (q) => PARTNERS.filter((p) => norm(p.nama).includes(norm(q))).map((p) => ({ label: p.nama, sub: p.negara })), redraw);
  registerDD("par-bidang", { options: BIDANG, allLabel: "Semua Bidang Kerja Sama", label: "Bidang Kerja Sama", searchable: false, value: s.bidang, onChange: (v) => { s.bidang = v; s.page = 1; redraw(); } });
  registerDD("par-jenis", { options: JENIS_KEGIATAN, allLabel: "Semua Jenis Kegiatan", label: "Rencana Jenis Kegiatan", searchable: false, value: s.jenis, onChange: (v) => { s.jenis = v; s.page = 1; redraw(); } });
  registerDD("par-negara", { options: uniqSorted(PARTNERS.map((p) => p.negara)), allLabel: "Semua Negara", label: "Negara", searchable: true, placeholder: "Cari negara...", value: s.negara, onChange: (v) => { s.negara = v; s.page = 1; redraw(); } });
  registerDD("par-status", { options: Object.values(STATUS_LABEL), allLabel: "Semua Status MoU", label: "Status MoU", searchable: false, value: s.status, onChange: (v) => { s.status = v; s.page = 1; redraw(); } });
  $("#par-reset").addEventListener("click", () => { Object.assign(s, { q: "", bidang: "", jenis: "", negara: "", status: "", page: 1 }); pagePartner(); });
  $("#par-mode")?.addEventListener("click", () => { s.mode = "pilih"; pagePartner(); });
  $("#par-batal")?.addEventListener("click", () => { s.mode = "cari"; s.selected = []; pagePartner(); });
  redraw();
}

function drawSelbar() {
  const s = state.par;
  const el = $("#selbar");
  if (s.mode !== "pilih") { el.innerHTML = ""; return; }
  const n = s.selected.length;
  const help = n < MIN_PILIH ? "Centang minimal 2 partner untuk membandingkan"
    : n < MAX_PILIH ? `Bisa tambah ${MAX_PILIH - n} partner lagi.`
    : "Maksimal 3 partner.";
  el.innerHTML = `
    <div class="selbar" aria-live="polite">
      <div class="selbar-info">
        <div class="selbar-count">${n} dari ${MAX_PILIH} partner dipilih</div>
        <div class="selbar-help ${n === MAX_PILIH ? "warn" : ""}">${help}</div>
      </div>
      <div class="chips">${s.selected.map((id) => {
        const p = partnerOf(id);
        return `<span class="chip">${esc(p.nama)} · ${esc(p.negara)}<button type="button" data-unsel="${id}" aria-label="Hapus ${esc(p.nama)} dari pilihan">${icon("x", 16)}</button></span>`;
      }).join("")}</div>
      <button type="button" class="btn btn-filled tall" id="par-go" ${n < MIN_PILIH ? "disabled" : ""}>Bandingkan ${icon("arrows-left-right", 20)}</button>
    </div>`;
  $$("[data-unsel]", el).forEach((b) => b.addEventListener("click", () => toggleSel(b.dataset.unsel)));
  $("#par-go").addEventListener("click", () => go("#/partner/bandingkan"));
}

function toggleSel(id) {
  const s = state.par;
  const i = s.selected.indexOf(id);
  if (i >= 0) s.selected.splice(i, 1);
  else if (s.selected.length < MAX_PILIH) s.selected.push(id);
  drawParResults();
}

function drawParResults() {
  const s = state.par;
  const pilih = s.mode === "pilih";
  $("#par-reset").disabled = !(s.q || s.bidang || s.jenis || s.negara || s.status);
  drawSelbar();
  const list = filterPar(s);
  const full = s.selected.length >= MAX_PILIH;
  const cols = pilih ? 7 : 6;
  const head = `<tr>${pilih ? `<th class="col-check">Pilih</th>` : ""}<th>Nama Partner</th><th>Bidang Kerja Sama</th><th>Status MoU</th><th>Negara</th><th class="num">Jml Kegiatan dengan WU</th><th>Aksi</th></tr>`;
  let body, foot = "";
  if (!list.length) {
    const searchOnlyEmpty = s.q && filterPar(s, { ignoreFilters: true }).length === 0;
    const html = searchOnlyEmpty
      ? emptyHTML(`Partner “${esc(s.q)}” tidak ditemukan`, "Periksa penulisan nama partner.", "Hapus Pencarian", "search")
      : emptyHTML("Tidak ada partner yang sesuai", "Ubah atau reset filter untuk melihat partner lain.", "Reset Filter", "filter");
    body = `<tr><td colspan="${cols}" class="empty-cell">${html}</td></tr>`;
  } else {
    const { rows, pages, start } = paginate(list, s);
    body = rows.map((p) => {
      const sel = s.selected.includes(p.id);
      const lock = pilih && full && !sel;
      return `<tr class="${pilih ? (lock ? "row-lock" : "clickable") : ""} ${sel ? "row-sel" : ""}" ${pilih && !lock ? `data-row="${p.id}"` : ""}>
        ${pilih ? `<td class="col-check"><input type="checkbox" class="cb" data-cb="${p.id}" ${sel ? "checked" : ""} ${lock ? 'disabled title="Maksimal 3 partner"' : ""} aria-label="Pilih ${esc(p.nama)}"></td>` : ""}
        <td>${esc(p.nama)}</td>
        <td>${esc(p.bidang.join(", "))}</td>
        <td>${badge(partnerStatus(p.id))}</td>
        <td>${esc(p.negara)}</td>
        <td class="num">${kegiatanOf(p.id).length}</td>
        <td><a class="link" href="#/daftar-partner/${p.id}">Lihat Rekam Jejak</a></td>
      </tr>`;
    }).join("");
    foot = footerHTML(list.length, start, rows.length, s, pages, "partner");
  }
  $("#results").innerHTML = `<div class="table-wrap"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>${foot}`;
  bindFooter($("#results"), s, drawParResults);
  $$("#results a.link").forEach((a) => a.addEventListener("click", (e) => e.stopPropagation()));
  $$("[data-row]").forEach((tr) => tr.addEventListener("click", (e) => {
    if (e.target.matches(".cb")) return;
    toggleSel(tr.dataset.row);
  }));
  $$("[data-cb]").forEach((cb) => cb.addEventListener("change", () => toggleSel(cb.dataset.cb)));
  $('[data-empty="search"]')?.addEventListener("click", () => { s.q = ""; s.page = 1; pagePartner(); $("#par-q").focus(); });
  $('[data-empty="filter"]')?.addEventListener("click", () => { Object.assign(s, { bidang: "", jenis: "", negara: "", status: "", page: 1 }); pagePartner(); });
}

function topList(entries, title, pid) {
  if (!entries.length) return `<span class="muted">Belum ada kegiatan</span>`;
  const top = entries.slice(0, 3).map(([k, n]) => `<li>${esc(k)} (${n})</li>`).join("");
  const more = entries.length > 3 ? `<button type="button" class="link" data-more="${title}|${pid}">Lihat ${entries.length - 3} lainnya</button>` : "";
  return `<ul>${top}</ul>${more}`;
}

function pageCompare() {
  const s = state.par;
  if (s.selected.length < MIN_PILIH) return go("#/partner");
  renderSidebar("partner");
  const ps = s.selected.map(partnerOf);
  const row = (label, fn) => `<tr><td class="attr">${label}</td>${ps.map((p) => `<td>${fn(p)}</td>`).join("")}</tr>`;
  $("#main").innerHTML = `
    <div class="breadcrumb"><a href="#/partner">Cari & Bandingkan Partner</a><span class="sep">›</span><span class="cur">Perbandingan</span></div>
    <h1 class="page-title">Perbandingan Partner</h1>
    <div class="table-wrap">
      <table class="compare">
        <thead><tr><th>Atribut</th>${ps.map((p) => `<th>${esc(p.nama)}</th>`).join("")}</tr></thead>
        <tbody>
          ${row("Bidang Kerja Sama", (p) => esc(p.bidang.join(", ")))}
          ${row("Negara", (p) => esc(p.negara))}
          ${row("Status MoU", (p) => badge(partnerStatus(p.id)))}
          ${row("Jenis Kegiatan yang Pernah Dilakukan", (p) => topList(countBy(kegiatanOf(p.id), "jenis"), "jenis", p.id))}
          ${row("Jumlah Kegiatan", (p) => kegiatanOf(p.id).length)}
          ${row("Prodi WU yang Pernah Bekerja Sama", (p) => topList(countBy(kegiatanOf(p.id), "prodi"), "prodi", p.id))}
          ${row("Aksi", (p) => `<a class="link" href="#/daftar-partner/${p.id}">Lihat Rekam Jejak</a>`)}
        </tbody>
      </table>
    </div>
    <div><button type="button" class="btn btn-outline" id="ubah">${icon("arrow-left", 20)}Ubah Pilihan</button></div>`;
  $$("[data-more]").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation();
    const [kind, pid] = b.dataset.more.split("|");
    openListModal(kind, pid);
  }));
  $("#ubah").addEventListener("click", () => { s.mode = "pilih"; go("#/partner"); });
}

// Modal "Lihat N lainnya"
function openListModal(kind, pid) {
  const p = partnerOf(pid);
  const entries = countBy(kegiatanOf(pid), kind === "jenis" ? "jenis" : "prodi");
  const title = kind === "jenis" ? "Semua Jenis Kegiatan" : "Semua Prodi yang Terlibat";
  const col = kind === "jenis" ? "Jenis Kegiatan" : "Prodi";
  const back = document.createElement("div");
  back.className = "modal-back";
  back.id = "modal";
  back.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-head">
        <div><h2 id="modal-title">${title} (${entries.length})</h2><div class="muted">${esc(p.nama)}</div></div>
        <button type="button" class="icon-btn" id="modal-x" aria-label="Tutup">${icon("x", 20)}</button>
      </div>
      <label class="search">${icon("magnifying-glass", 16)}<input type="text" id="modal-q" placeholder="Cari ${col.toLowerCase()}..." aria-label="Cari"></label>
      <div class="table-wrap"><table><thead><tr><th>${col}</th><th class="num">Jumlah Kegiatan</th></tr></thead><tbody id="modal-body"></tbody></table></div>
    </div>`;
  document.body.appendChild(back);
  const draw = () => {
    const q = norm($("#modal-q").value);
    const rows = entries.filter(([k]) => norm(k).includes(q));
    $("#modal-body").innerHTML = rows.length
      ? rows.map(([k, n]) => `<tr><td>${esc(k)}</td><td class="num">${n}</td></tr>`).join("")
      : `<tr><td colspan="2" class="muted">Tidak ditemukan</td></tr>`;
  };
  draw();
  $("#modal-q").addEventListener("input", draw);
  $("#modal-x").addEventListener("click", closeModal);
  back.addEventListener("click", (e) => { if (e.target === back) closeModal(); });
  $("#modal-q").focus();
}
function closeModal() { $("#modal")?.remove(); }

// =============================================================
// Router
// =============================================================
function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
function route() {
  closeDD(); closeSuggest(); closeModal();
  const parts = (location.hash || "#/mou").replace(/^#\/?/, "").split("/");
  const [sec, id] = parts;
  if (sec === "mou") id ? pageMouDetail(id) : pageMouList();
  else if (sec === "kegiatan") id ? pageKegDetail(id) : pageKegList();
  else if (sec === "partner") id === "bandingkan" ? pageCompare() : pagePartner();
  else if (sec === "daftar-partner") id ? pageRekamJejak(id) : pageDaftarPartner();
  else if (sec === "lapor") id ? pageFormLaporan(id) : pageLaporan();
  else return go("#/mou");
  window.scrollTo(0, 0);
  const title = $("#main h1")?.textContent;
  document.title = (title ? title + " · " : "") + "Westbridge University";
}
// Riwayat navigasi, supaya tombol "Kembali" balik ke halaman sebelumnya
const HIST = [location.hash || "#/mou"];
window.addEventListener("hashchange", () => {
  const h = location.hash;
  if (HIST.length > 1 && HIST[HIST.length - 2] === h) HIST.pop(); else HIST.push(h);
});
document.addEventListener("click", (e) => {
  const b = e.target.closest(".btn-back");
  if (!b) return;
  e.preventDefault();
  if (HIST.length > 1) history.back(); else go(b.getAttribute("href"));
});
window.addEventListener("hashchange", route);
route();
