# Protongkol – Hi-fi Prototype (Ketua Prodi dan Kepala Lembaga)

Prototype interaktif SRS Westbridge University, user story:
- **K01** MoU Kampus (`#/mou`) – UX Designer 1
- **K02** Referensi Kegiatan (`#/kegiatan`) – UX Designer 1
- **K03** Cari & Bandingkan Partner (`#/partner`) – UX Designer 1
- **K04** Daftar Partner & Rekam Jejak (`#/daftar-partner`) – UX Designer 2
- **K05** Lapor Kegiatan (`#/lapor`) – UX Designer 2
- **LK01** Keaktifan Prodi (`kepala-lembaga/lk01-keaktifan-prodi.html`) – UX Designer 2
- **LK04** Jenis Kegiatan (`kepala-lembaga/lk04-jenis-kegiatan.html`) – UX Designer 2

Alamat `#/...` di atas ada di dalam `ketua-prodi/index.html`.

Dibuat dengan HTML, CSS, dan JavaScript biasa (tanpa framework). Semua data fiktif Ketua Prodi ada di `ketua-prodi/js/data.js`. Data fiktif Kepala Lembaga ada di `kepala-lembaga/js/data.js`; semua jumlah di LK01 dan LK04 dihitung dari situ.

## Struktur folder
```
index.html            halaman awal, 2 tombol: Ketua Prodi dan Kepala Lembaga
css/beranda.css       tampilan halaman awal
ketua-prodi/          aplikasi Ketua Prodi (K01–K05)
  index.html          halaman utama
  css/style.css       warna, font, komponen (dari Style Guide Figma)
  js/icons.js         ikon Phosphor
  js/data.js          data dummy MoU, kegiatan, partner
  js/app.js           logika umum + K01, K02, K03 (routing, filter, dropdown, bandingkan)
  js/k04.js           K04 Daftar Partner & Rekam Jejak
  js/k05.js           K05 Lapor Kegiatan (form, kalender, upload, publish)
  fonts/              font Inter
kepala-lembaga/       aplikasi Kepala Lembaga (LK01 dan LK04)
  lk01-*.html         Keaktifan Prodi dan rinciannya
  lk04-*.html         Jenis Kegiatan dan rinciannya
  css/, js/, assets/  tampilan, interaksi, font, dan ikon
```

## Menjalankan di laptop
Buka folder ini di VS Code → klik kanan `index.html` (yang di folder paling luar) → **Open with Live Server**.

## Online-kan (GitHub + Vercel)
1. Buat repo baru di GitHub, upload semua isi folder ini.
2. Masuk vercel.com → login pakai GitHub → **Add New → Project** → pilih repo → **Deploy**.
3. Link Vercel itu yang dibuka penguji.

## Pasang Microsoft Clarity (heatmap)
1. Masuk clarity.microsoft.com → **New project** → isi nama dan link Vercel.
2. Salin **Project ID** (di Settings → Overview).
3. Ganti ID Clarity (sekarang `1025g57i55k`) dengan Project ID itu di `ketua-prodi/index.html` dan di keempat file `kepala-lembaga/*.html` → commit → Vercel update otomatis.

## Catatan
- Refresh halaman = semua filter dan pilihan kembali ke awal (pakai ini sebelum ganti penguji).
- Laporan yang di-Publish di K05 langsung muncul di K02 (Referensi Kegiatan) dan di rekam jejak partner (K04), selama halaman belum di-refresh.
- Satu link Vercel bisa dipakai bersama
