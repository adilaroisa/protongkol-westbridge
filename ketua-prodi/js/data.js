// =============================================================
// Data dummy prototype Protongkol (K01, K02, K03)
// Semua data di sini fiktif, hanya untuk usability testing.
// =============================================================

const PARTNERS = [
  { id: "p1",  nama: "Chung-Ang University",             negara: "Korea Selatan", bidang: ["Bisnis dan Manajemen"] },
  { id: "p2",  nama: "Kyoto University",                 negara: "Jepang",        bidang: ["Teknologi Informasi", "Sains"] },
  { id: "p3",  nama: "Leiden University",                negara: "Belanda",       bidang: ["Kesehatan", "Sains"] },
  { id: "p4",  nama: "Mahidol University",               negara: "Thailand",      bidang: ["Kesehatan"] },
  { id: "p5",  nama: "Monash University",                negara: "Australia",     bidang: ["Teknik"] },
  { id: "p6",  nama: "Universitas Malaya",               negara: "Malaysia",      bidang: ["Teknologi Informasi", "Teknik"] },
  { id: "p7",  nama: "Chulalongkorn University",         negara: "Thailand",      bidang: ["Kesehatan"] },
  { id: "p8",  nama: "Hanyang University",               negara: "Korea Selatan", bidang: ["Teknik"] },
  { id: "p9",  nama: "Osaka University",                 negara: "Jepang",        bidang: ["Teknik"] },
  { id: "p10", nama: "Tohoku University",                negara: "Jepang",        bidang: ["Sains"] },
  { id: "p11", nama: "National University of Singapore", negara: "Singapura",     bidang: ["Teknologi Informasi"] },
];

// status: "aktif" = Masih Berlaku, "berakhir" = Sudah Berakhir
const MOUS = [
  { id: "m1",  partner: "p1",  status: "aktif",    lingkup: ["Pertukaran mahasiswa"],                      mulai: "3 Mar 2025",  akhir: "2 Mar 2028" },
  { id: "m2",  partner: "p2",  status: "aktif",    lingkup: ["Pertukaran mahasiswa", "Penelitian bersama"], mulai: "1 Sep 2024",  akhir: "31 Agu 2027" },
  { id: "m4",  partner: "p3",  status: "aktif",    lingkup: ["Kuliah tamu"],                               mulai: "15 Feb 2025", akhir: "14 Feb 2028" },
  { id: "m5",  partner: "p4",  status: "aktif",    lingkup: ["Pengabdian masyarakat"],                     mulai: "20 Jun 2025", akhir: "19 Jun 2028" },
  { id: "m6",  partner: "p5",  status: "aktif",    lingkup: ["Publikasi bersama"],                         mulai: "1 Jul 2024",  akhir: "30 Jun 2027" },
  { id: "m7",  partner: "p6",  status: "aktif",    lingkup: ["Penelitian bersama"],                        mulai: "12 Jan 2024", akhir: "12 Jan 2027" },
  { id: "m8",  partner: "p7",  status: "berakhir", lingkup: ["Pengabdian masyarakat"],                     mulai: "5 Mei 2022",  akhir: "4 Mei 2025" },
  { id: "m9",  partner: "p8",  status: "berakhir", lingkup: ["Penelitian bersama"],                        mulai: "1 Mar 2021",  akhir: "28 Feb 2026" },
  { id: "m10", partner: "p11", status: "berakhir", lingkup: ["Pertukaran mahasiswa"],                      mulai: "10 Sep 2023", akhir: "9 Sep 2026" },
  { id: "m11", partner: "p9",  status: "berakhir", lingkup: ["Kuliah tamu"],                               mulai: "1 Okt 2022",  akhir: "30 Sep 2025" },
  { id: "m3",  partner: "p2",  status: "berakhir", lingkup: ["Kuliah tamu"],                               mulai: "1 Jan 2020",  akhir: "31 Des 2023" },
  { id: "m13", partner: "p5",  status: "aktif",    lingkup: ["Pertukaran dosen"],                          mulai: "1 Mar 2026",  akhir: "28 Feb 2029" },
  { id: "m12", partner: "p6",  status: "berakhir", lingkup: ["Pertukaran dosen"],                          mulai: "1 Feb 2019",  akhir: "31 Jan 2022" },
];

const RUANG_LINGKUP = [
  "Pertukaran mahasiswa", "Pertukaran dosen", "Penelitian bersama",
  "Kuliah tamu", "Publikasi bersama", "Pengabdian masyarakat",
];

const JENIS_KEGIATAN = [
  "Student Exchange", "Lecturer Exchange", "Guest Lecture", "Joint Research",
  "Joint Publication", "International Seminar/Conference",
  "Short Course / Summer Program", "Community Service",
];

const PRODI = [
  "Teknologi Informasi", "Teknik Informatika", "Sistem Informasi", "Teknik Sipil",
  "Teknik Elektro", "Teknik Mesin", "Teknik Industri", "Manajemen", "Farmasi",
];

const BIDANG = ["Teknologi Informasi", "Teknik", "Sains", "Bisnis dan Manajemen", "Pendidikan", "Kesehatan", "Sosial dan Humaniora", "Seni dan Desain"];

const PRODI_BIDANG = {
  "Teknologi Informasi": "Teknologi Informasi", "Teknik Informatika": "Teknologi Informasi",
  "Sistem Informasi": "Teknologi Informasi", "Teknik Sipil": "Teknik", "Teknik Elektro": "Teknik",
  "Teknik Mesin": "Teknik", "Teknik Industri": "Teknik", "Manajemen": "Bisnis dan Manajemen",
  "Farmasi": "Kesehatan",
};

// tgl = tanggal pelaksanaan (teks), urut = untuk mengurutkan (yyyy-mm-dd)
const KEGIATAN = [
  { id: "k1", nama: "Pertukaran Mahasiswa Genap 2026", prodi: "Teknologi Informasi", partner: "p2", jenis: "Student Exchange", tgl: "1 Feb – 30 Jun 2026", urut: "2026-02-01", tahun: "2025/2026", mou: "m2", peserta: 12,
    deskripsi: "Program pertukaran mahasiswa selama satu semester di Kyoto University. Mahasiswa mengikuti perkuliahan reguler serta proyek riset bersama dosen pembimbing di Jepang.",
    hasil: "12 mahasiswa menyelesaikan 20 SKS dan seluruh nilai telah diakui dalam transkrip WU. Dua mahasiswa melanjutkan riset bersama dosen Kyoto University." },
  { id: "k2", nama: "Joint Research AI 2026", prodi: "Teknik Informatika", partner: "p6", jenis: "Joint Research", tgl: "15 Agu 2026", urut: "2026-08-15", tahun: "2026/2027", mou: "m7", peserta: 6 },
  { id: "k3", nama: "Guest Lecture AI in Healthcare", prodi: "Teknologi Informasi", partner: "p3", jenis: "Guest Lecture", tgl: "15 Okt 2026", urut: "2026-10-15", tahun: "2026/2027", mou: null, peserta: 80 },
  { id: "k4", nama: "Summer Program Data Science", prodi: "Sistem Informasi", partner: "p1", jenis: "Short Course / Summer Program", tgl: "15 Jul 2026", urut: "2026-07-15", tahun: "2025/2026", mou: "m1", peserta: 15 },
  { id: "k5", nama: "Joint Publication Smart City", prodi: "Teknik Sipil", partner: "p5", jenis: "Joint Publication", tgl: "3 Mar 2026", urut: "2026-03-03", tahun: "2025/2026", mou: "m6", peserta: 4 },
  { id: "k6", nama: "Pengabdian Desa Digital", prodi: "Manajemen", partner: "p4", jenis: "Community Service", tgl: "20 Mei 2026", urut: "2026-05-20", tahun: "2025/2026", mou: "m5", peserta: 25 },
  { id: "k7", nama: "International Seminar IoT 2026", prodi: "Teknik Informatika", partner: "p11", jenis: "International Seminar/Conference", tgl: "9 Sep 2026", urut: "2026-09-09", tahun: "2026/2027", mou: "m10", peserta: 120 },
  { id: "k8", nama: "Lecturer Exchange Semester Ganjil", prodi: "Teknologi Informasi", partner: "p2", jenis: "Lecturer Exchange", tgl: "1 Sep – 31 Des 2026", urut: "2026-09-01", tahun: "2026/2027", mou: "m2", peserta: 2 },
  { id: "k9", nama: "Joint Lab Workshop", prodi: "Teknik Informatika", partner: "p8", jenis: "Joint Research", tgl: "10 Apr 2026", urut: "2026-04-10", tahun: "2025/2026", mou: null, peserta: 10 },
  { id: "k10", nama: "Kuliah Tamu Cloud Computing", prodi: "Sistem Informasi", partner: "p6", jenis: "Guest Lecture", tgl: "12 Mar 2026", urut: "2026-03-12", tahun: "2025/2026", mou: null, peserta: 45,
    deskripsi: "Kuliah tamu tentang arsitektur cloud computing untuk mahasiswa Sistem Informasi. Materi mencakup layanan cloud, keamanan data, dan studi kasus penerapan di industri.",
    hasil: "45 mahasiswa mengikuti sesi materi dan diskusi. Materi kuliah tamu dijadikan bahan tambahan pada mata kuliah Komputasi Awan." },
  { id: "k11", nama: "Guest Lecture Data Science 2026", prodi: "Sistem Informasi", partner: "p2", jenis: "Guest Lecture", tgl: "20 Mar 2026", urut: "2026-03-20", tahun: "2025/2026", mou: "m2", peserta: 60 },
  { id: "k12", nama: "Kuliah Tamu Robotika 2022", prodi: "Teknologi Informasi", partner: "p2", jenis: "Guest Lecture", tgl: "14 Nov 2022", urut: "2022-11-14", tahun: "2022/2023", mou: "m3", peserta: 70 },
  { id: "k13", nama: "Guest Lecture Smart City 2023", prodi: "Teknik Sipil", partner: "p2", jenis: "Guest Lecture", tgl: "8 Mei 2023", urut: "2023-05-08", tahun: "2022/2023", mou: "m3", peserta: 55 },
  // Universitas Malaya
  { id: "k14", nama: "Joint Research Big Data 2025", prodi: "Teknologi Informasi", partner: "p6", jenis: "Joint Research", tgl: "10 Feb 2025", urut: "2025-02-10", tahun: "2024/2025", mou: "m7", peserta: 5 },
  { id: "k15", nama: "Joint Research Keamanan Siber", prodi: "Teknologi Informasi", partner: "p6", jenis: "Joint Research", tgl: "3 Nov 2025", urut: "2025-11-03", tahun: "2025/2026", mou: "m7", peserta: 4 },
  { id: "k16", nama: "Joint Research Material Bangunan", prodi: "Teknik Sipil", partner: "p6", jenis: "Joint Research", tgl: "18 Apr 2024", urut: "2024-04-18", tahun: "2023/2024", mou: "m7", peserta: 3 },
  { id: "k17", nama: "Guest Lecture Machine Learning", prodi: "Teknik Informatika", partner: "p6", jenis: "Guest Lecture", tgl: "22 Mei 2025", urut: "2025-05-22", tahun: "2024/2025", mou: "m7", peserta: 90 },
  { id: "k18", nama: "Guest Lecture Sistem Tertanam", prodi: "Teknik Elektro", partner: "p6", jenis: "Guest Lecture", tgl: "7 Okt 2025", urut: "2025-10-07", tahun: "2025/2026", mou: "m7", peserta: 50 },
  { id: "k19", nama: "Student Exchange Ganjil 2025", prodi: "Teknologi Informasi", partner: "p6", jenis: "Student Exchange", tgl: "1 Sep – 31 Des 2025", urut: "2025-09-01", tahun: "2025/2026", mou: "m7", peserta: 8 },
  { id: "k20", nama: "Student Exchange Genap 2025", prodi: "Teknik Informatika", partner: "p6", jenis: "Student Exchange", tgl: "1 Feb – 30 Jun 2025", urut: "2025-02-01", tahun: "2024/2025", mou: "m7", peserta: 6 },
  { id: "k21", nama: "Lecturer Exchange Rekayasa Perangkat Lunak", prodi: "Teknologi Informasi", partner: "p6", jenis: "Lecturer Exchange", tgl: "1 Sep – 30 Nov 2024", urut: "2024-09-01", tahun: "2024/2025", mou: "m7", peserta: 2 },
  { id: "k22", nama: "Joint Publication Jaringan Sensor", prodi: "Sistem Informasi", partner: "p6", jenis: "Joint Publication", tgl: "15 Jan 2026", urut: "2026-01-15", tahun: "2025/2026", mou: "m7", peserta: 4 },
  { id: "k23", nama: "Pengabdian Desa Pintar", prodi: "Teknik Mesin", partner: "p6", jenis: "Community Service", tgl: "12 Agu 2024", urut: "2024-08-12", tahun: "2024/2025", mou: "m7", peserta: 20 },
  // Monash
  { id: "k24", nama: "Lecturer Exchange Teknik Struktur", prodi: "Teknik Sipil", partner: "p5", jenis: "Lecturer Exchange", tgl: "1 Mar – 31 Mei 2025", urut: "2025-03-01", tahun: "2024/2025", mou: "m6", peserta: 2 },
  { id: "k25", nama: "Lecturer Exchange Manajemen Konstruksi", prodi: "Teknik Sipil", partner: "p5", jenis: "Lecturer Exchange", tgl: "14 Okt 2025", urut: "2025-10-14", tahun: "2025/2026", mou: "m6", peserta: 65 },
  // Chung-Ang
  { id: "k26", nama: "Student Exchange Bisnis Digital", prodi: "Manajemen", partner: "p1", jenis: "Student Exchange", tgl: "1 Sep – 31 Des 2025", urut: "2025-09-01", tahun: "2025/2026", mou: "m1", peserta: 6 },
  { id: "k27", nama: "Guest Lecture Kewirausahaan", prodi: "Manajemen", partner: "p1", jenis: "Guest Lecture", tgl: "10 Apr 2025", urut: "2025-04-10", tahun: "2024/2025", mou: "m1", peserta: 75 },
  { id: "k28", nama: "Joint Research Pemasaran Digital", prodi: "Manajemen", partner: "p1", jenis: "Joint Research", tgl: "2 Feb 2026", urut: "2026-02-02", tahun: "2025/2026", mou: "m1", peserta: 3 },
  // Leiden
  { id: "k29", nama: "Short Course Kesehatan Masyarakat", prodi: "Farmasi", partner: "p3", jenis: "Short Course / Summer Program", tgl: "20 Jul 2025", urut: "2025-07-20", tahun: "2024/2025", mou: null, peserta: 10 },
  // Chulalongkorn
  { id: "k30", nama: "Pengabdian Kesehatan Lansia", prodi: "Farmasi", partner: "p7", jenis: "Community Service", tgl: "10 Mar 2023", urut: "2023-03-10", tahun: "2022/2023", mou: "m8", peserta: 18 },
  { id: "k31", nama: "Guest Lecture Gizi Klinis", prodi: "Farmasi", partner: "p7", jenis: "Guest Lecture", tgl: "5 Sep 2024", urut: "2024-09-05", tahun: "2024/2025", mou: "m8", peserta: 40 },
  // Hanyang
  { id: "k32", nama: "Joint Research Robotika Industri", prodi: "Teknik Mesin", partner: "p8", jenis: "Joint Research", tgl: "14 Agu 2023", urut: "2023-08-14", tahun: "2023/2024", mou: "m9", peserta: 4 },
  { id: "k33", nama: "Student Exchange Teknik 2024", prodi: "Teknik Industri", partner: "p8", jenis: "Student Exchange", tgl: "1 Feb – 30 Jun 2024", urut: "2024-02-01", tahun: "2023/2024", mou: "m9", peserta: 5 },
  // Osaka
  { id: "k34", nama: "Guest Lecture Material Maju", prodi: "Teknik Mesin", partner: "p9", jenis: "Guest Lecture", tgl: "12 Des 2022", urut: "2022-12-12", tahun: "2022/2023", mou: "m11", peserta: 45 },
  { id: "k35", nama: "Joint Research Energi Terbarukan", prodi: "Teknik Elektro", partner: "p9", jenis: "Joint Research", tgl: "3 Jun 2024", urut: "2024-06-03", tahun: "2023/2024", mou: "m11", peserta: 3 },
  // Tohoku
  { id: "k36", nama: "International Seminar Sains Material", prodi: "Teknik Industri", partner: "p10", jenis: "International Seminar/Conference", tgl: "25 Nov 2024", urut: "2024-11-25", tahun: "2024/2025", mou: null, peserta: 100 },
];

const TAHUN_AKADEMIK = ["2026/2027", "2025/2026", "2024/2025", "2023/2024", "2022/2023"];

// ---------- Tambahan untuk K04 (kontak partner, jika tersedia) ----------
const KONTAK = {
  p1: "intl@cau.ac.kr", p2: "intl-exchange@kyoto-u.ac.jp", p3: "international@leidenuniv.nl",
  p5: "global@monash.edu", p6: "malayauniversity@gmail.com", p8: "oia@hanyang.ac.kr",
  p11: "global.relations@nus.edu.sg",
};

// ---------- Tambahan untuk K05 (laporan milik prodi Teknologi Informasi) ----------
const PRODI_SAYA = "Teknologi Informasi";
const LAPORAN_AWAL = [
  { id: "r1", nama: "Guest Lecture AI in Healthcare", partner: "", jenis: "", bidang: [], tglMulai: "", tglAkhir: "", peserta: "", deskripsi: "", hasil: "", mou: "", files: [], status: "Draft", disimpan: "28 Des 2026" },
  { id: "r2", nama: "Joint Research AI 2026", partner: "p6", jenis: "Joint Research", bidang: ["Teknologi Informasi"], tglMulai: "", tglAkhir: "", peserta: "", deskripsi: "", hasil: "", mou: "", files: [], status: "Draft", disimpan: "5 Nov 2026" },
  { id: "r3", nama: "Summer Exchange", partner: "", jenis: "", bidang: [], tglMulai: "", tglAkhir: "", peserta: "", deskripsi: "", hasil: "", mou: "", files: [], status: "Draft", disimpan: "29 Okt 2026" },
];


// ---------- Data tambahan (biar daftar negara & data lebih banyak) ----------
PARTNERS.push(
  {"id": "p12", "nama": "Universitas Gadjah Mada", "negara": "Indonesia", "bidang": ["Pendidikan"]},
  {"id": "p13", "nama": "Universitas Indonesia", "negara": "Indonesia", "bidang": ["Pendidikan"]},
  {"id": "p14", "nama": "Seoul University", "negara": "Korea Selatan", "bidang": ["Pendidikan"]},
  {"id": "p15", "nama": "Universitas Brawijaya", "negara": "Indonesia", "bidang": ["Pendidikan"]},
  {"id": "p16", "nama": "Stanford University", "negara": "Amerika Serikat", "bidang": ["Pendidikan"]},
  {"id": "p17", "nama": "Harvard University", "negara": "Amerika Serikat", "bidang": ["Pendidikan"]},
  {"id": "p18", "nama": "University of Melbourne", "negara": "Australia", "bidang": ["Sains", "Kesehatan"]},
  {"id": "p19", "nama": "Universiti Teknologi MARA", "negara": "Malaysia", "bidang": ["Teknik", "Bisnis dan Manajemen"]},
  {"id": "p20", "nama": "Universiti Kebangsaan Malaysia", "negara": "Malaysia", "bidang": ["Pendidikan", "Sosial dan Humaniora"]},
  {"id": "p21", "nama": "Maldives National University", "negara": "Maladewa", "bidang": ["Pendidikan", "Kesehatan"]},
  {"id": "p22", "nama": "Islamic University of Maldives", "negara": "Maladewa", "bidang": ["Pendidikan"]},
  {"id": "p23", "nama": "University of Macau", "negara": "Makau", "bidang": ["Bisnis dan Manajemen", "Teknologi Informasi"]},
  {"id": "p24", "nama": "Mohammed V University", "negara": "Maroko", "bidang": ["Sosial dan Humaniora"]},
  {"id": "p25", "nama": "University of Antananarivo", "negara": "Madagaskar", "bidang": ["Sains"]},
  {"id": "p26", "nama": "Peking University", "negara": "China", "bidang": ["Sains", "Teknologi Informasi"]},
  {"id": "p27", "nama": "University of Copenhagen", "negara": "Denmark", "bidang": ["Kesehatan", "Sains"]},
  {"id": "p28", "nama": "National University of Laos", "negara": "Laos", "bidang": ["Pendidikan", "Sosial dan Humaniora"]},
  {"id": "p29", "nama": "Technical University of Munich", "negara": "Jerman", "bidang": ["Teknik", "Teknologi Informasi"]},
  {"id": "p30", "nama": "University of Leeds", "negara": "Inggris", "bidang": ["Bisnis dan Manajemen", "Pendidikan"]},
  {"id": "p31", "nama": "Université Grenoble Alpes", "negara": "Prancis", "bidang": ["Sains", "Teknik"]},
  {"id": "p32", "nama": "University of British Columbia", "negara": "Kanada", "bidang": ["Pendidikan", "Sains"]},
  {"id": "p33", "nama": "Istanbul Technical University", "negara": "Turki", "bidang": ["Teknik"]},
  {"id": "p34", "nama": "Cairo University", "negara": "Mesir", "bidang": ["Kesehatan", "Sosial dan Humaniora"]},
  {"id": "p35", "nama": "United Arab Emirates University", "negara": "Uni Emirat Arab", "bidang": ["Bisnis dan Manajemen"]},
  {"id": "p36", "nama": "Indian Institute of Technology Bombay", "negara": "India", "bidang": ["Teknologi Informasi", "Teknik"]},
  {"id": "p37", "nama": "Vietnam National University", "negara": "Vietnam", "bidang": ["Teknologi Informasi", "Pendidikan"]},
  {"id": "p38", "nama": "University of the Philippines", "negara": "Filipina", "bidang": ["Sosial dan Humaniora", "Kesehatan"]},
  {"id": "p39", "nama": "Universiti Brunei Darussalam", "negara": "Brunei Darussalam", "bidang": ["Pendidikan", "Bisnis dan Manajemen"]},
  {"id": "p40", "nama": "National Taiwan University", "negara": "Taiwan", "bidang": ["Teknologi Informasi", "Sains"]},
  {"id": "p41", "nama": "University of Auckland", "negara": "Selandia Baru", "bidang": ["Pendidikan", "Kesehatan"]},
  {"id": "p42", "nama": "Politecnico di Milano", "negara": "Italia", "bidang": ["Teknik"]},
  {"id": "p43", "nama": "University of Tokyo", "negara": "Jepang", "bidang": ["Sains", "Teknik"]},
  {"id": "p44", "nama": "Qatar University", "negara": "Qatar", "bidang": ["Bisnis dan Manajemen", "Teknik"]}
);
MOUS.push(
  {"id": "m14", "partner": "p12", "status": "aktif", "lingkup": ["Pertukaran dosen"], "mulai": "1 Feb 2025", "akhir": "31 Jan 2028"},
  {"id": "m15", "partner": "p13", "status": "aktif", "lingkup": ["Kuliah tamu"], "mulai": "1 Mei 2025", "akhir": "30 Apr 2028"},
  {"id": "m16", "partner": "p14", "status": "aktif", "lingkup": ["Pertukaran mahasiswa"], "mulai": "1 Sep 2024", "akhir": "31 Agu 2027"},
  {"id": "m17", "partner": "p15", "status": "aktif", "lingkup": ["Pengabdian masyarakat"], "mulai": "1 Agu 2025", "akhir": "31 Jul 2028"},
  {"id": "m18", "partner": "p16", "status": "aktif", "lingkup": ["Penelitian bersama"], "mulai": "1 Mar 2025", "akhir": "29 Feb 2028"},
  {"id": "m19", "partner": "p17", "status": "aktif", "lingkup": ["Kuliah tamu"], "mulai": "1 Sep 2025", "akhir": "31 Agu 2028"},
  {"id": "m20", "partner": "p18", "status": "aktif", "lingkup": ["Penelitian bersama"], "mulai": "2 Mei 2025", "akhir": "1 Mei 2028"},
  {"id": "m21", "partner": "p19", "status": "aktif", "lingkup": ["Pertukaran mahasiswa"], "mulai": "1 Okt 2024", "akhir": "30 Sep 2027"},
  {"id": "m22", "partner": "p21", "status": "aktif", "lingkup": ["Pengabdian masyarakat"], "mulai": "20 Agu 2025", "akhir": "19 Agu 2028"},
  {"id": "m23", "partner": "p23", "status": "aktif", "lingkup": ["Kuliah tamu", "Publikasi bersama"], "mulai": "10 Feb 2025", "akhir": "9 Feb 2028"},
  {"id": "m24", "partner": "p24", "status": "berakhir", "lingkup": ["Pertukaran dosen"], "mulai": "1 Sep 2020", "akhir": "31 Agu 2024"},
  {"id": "m25", "partner": "p26", "status": "aktif", "lingkup": ["Penelitian bersama"], "mulai": "1 Jun 2024", "akhir": "31 Mei 2028"},
  {"id": "m26", "partner": "p27", "status": "aktif", "lingkup": ["Publikasi bersama"], "mulai": "20 Jan 2025", "akhir": "19 Jan 2028"},
  {"id": "m27", "partner": "p28", "status": "aktif", "lingkup": ["Pengabdian masyarakat", "Pertukaran dosen"], "mulai": "5 Nov 2024", "akhir": "4 Nov 2027"},
  {"id": "m28", "partner": "p29", "status": "aktif", "lingkup": ["Pertukaran mahasiswa", "Penelitian bersama"], "mulai": "1 Apr 2025", "akhir": "31 Mar 2029"},
  {"id": "m29", "partner": "p30", "status": "aktif", "lingkup": ["Pertukaran dosen"], "mulai": "1 Sep 2024", "akhir": "31 Agu 2027"},
  {"id": "m30", "partner": "p31", "status": "aktif", "lingkup": ["Pertukaran mahasiswa"], "mulai": "1 Sep 2025", "akhir": "31 Agu 2028"},
  {"id": "m31", "partner": "p33", "status": "aktif", "lingkup": ["Penelitian bersama"], "mulai": "1 Jul 2024", "akhir": "30 Jun 2027"},
  {"id": "m32", "partner": "p34", "status": "aktif", "lingkup": ["Kuliah tamu"], "mulai": "1 Okt 2025", "akhir": "30 Sep 2028"},
  {"id": "m33", "partner": "p36", "status": "aktif", "lingkup": ["Pertukaran mahasiswa", "Kuliah tamu"], "mulai": "15 Agu 2024", "akhir": "14 Agu 2027"},
  {"id": "m34", "partner": "p39", "status": "aktif", "lingkup": ["Pertukaran dosen"], "mulai": "5 Jan 2025", "akhir": "4 Jan 2028"},
  {"id": "m35", "partner": "p40", "status": "aktif", "lingkup": ["Penelitian bersama", "Publikasi bersama"], "mulai": "1 Des 2024", "akhir": "30 Nov 2028"},
  {"id": "m36", "partner": "p43", "status": "berakhir", "lingkup": ["Penelitian bersama"], "mulai": "1 Okt 2020", "akhir": "30 Sep 2024"},
  {"id": "m37", "partner": "p44", "status": "aktif", "lingkup": ["Kuliah tamu"], "mulai": "1 Nov 2025", "akhir": "31 Okt 2028"}
);
KEGIATAN.push(
  {"id": "k37", "nama": "Lecturer Exchange Pengajaran Bahasa 2026", "prodi": "Pendidikan Bahasa Inggris", "partner": "p12", "jenis": "Lecturer Exchange", "tgl": "13 Agu – 11 Nov 2026", "urut": "2026-08-13", "tahun": "2026/2027", "mou": "m14", "peserta": 1},
  {"id": "k38", "nama": "Guest Lecture Pengajaran Bahasa 2026", "prodi": "Pendidikan Bahasa Inggris", "partner": "p13", "jenis": "Guest Lecture", "tgl": "11 Des 2026", "urut": "2026-12-11", "tahun": "2026/2027", "mou": "m15", "peserta": 120},
  {"id": "k39", "nama": "Student Exchange Pengajaran Bahasa 2025", "prodi": "Pendidikan Bahasa Inggris", "partner": "p14", "jenis": "Student Exchange", "tgl": "14 Nov – 28 Nov 2025", "urut": "2025-11-14", "tahun": "2025/2026", "mou": "m16", "peserta": 12},
  {"id": "k40", "nama": "Pengabdian Pengajaran Bahasa 2026", "prodi": "Pendidikan Bahasa Inggris", "partner": "p15", "jenis": "Community Service", "tgl": "23 Jun 2026", "urut": "2026-06-23", "tahun": "2025/2026", "mou": "m17", "peserta": 24},
  {"id": "k41", "nama": "Joint Research Literasi Digital 2025", "prodi": "Pendidikan Bahasa Inggris", "partner": "p16", "jenis": "Joint Research", "tgl": "2 Jun 2025", "urut": "2025-06-02", "tahun": "2024/2025", "mou": "m18", "peserta": 5},
  {"id": "k42", "nama": "Guest Lecture Pengajaran Bahasa 2026 (2)", "prodi": "Pendidikan Bahasa Inggris", "partner": "p17", "jenis": "Guest Lecture", "tgl": "14 Apr 2026", "urut": "2026-04-14", "tahun": "2025/2026", "mou": "m19", "peserta": 113},
  {"id": "k43", "nama": "Joint Research Kesehatan Masyarakat 2025", "prodi": "Farmasi", "partner": "p18", "jenis": "Joint Research", "tgl": "17 Jul 2025", "urut": "2025-07-17", "tahun": "2024/2025", "mou": "m20", "peserta": 5},
  {"id": "k44", "nama": "Joint Research Pertanian Berkelanjutan 2025", "prodi": "Teknik Informatika", "partner": "p18", "jenis": "Joint Research", "tgl": "11 Jul 2025", "urut": "2025-07-11", "tahun": "2024/2025", "mou": "m20", "peserta": 5},
  {"id": "k45", "nama": "Student Exchange Kewirausahaan 2026", "prodi": "Akuntansi", "partner": "p19", "jenis": "Student Exchange", "tgl": "27 Apr – 25 Agu 2026", "urut": "2026-04-27", "tahun": "2025/2026", "mou": "m21", "peserta": 8},
  {"id": "k46", "nama": "Student Exchange Energi Terbarukan 2025", "prodi": "Teknik Elektro", "partner": "p19", "jenis": "Student Exchange", "tgl": "26 Jul – 25 Agu 2025", "urut": "2025-07-26", "tahun": "2024/2025", "mou": "m21", "peserta": 9},
  {"id": "k47", "nama": "Guest Lecture Literasi Digital 2026", "prodi": "Pendidikan Bahasa Inggris", "partner": "p20", "jenis": "Guest Lecture", "tgl": "19 Feb 2026", "urut": "2026-02-19", "tahun": "2025/2026", "mou": null, "peserta": 90},
  {"id": "k48", "nama": "International Seminar Pengajaran Bahasa 2025", "prodi": "Pendidikan Bahasa Inggris", "partner": "p20", "jenis": "International Seminar/Conference", "tgl": "21 Jun 2025", "urut": "2025-06-21", "tahun": "2024/2025", "mou": null, "peserta": 132},
  {"id": "k49", "nama": "Pengabdian Literasi Digital 2026", "prodi": "Pendidikan Bahasa Inggris", "partner": "p21", "jenis": "Community Service", "tgl": "10 Jul 2026", "urut": "2026-07-10", "tahun": "2025/2026", "mou": "m22", "peserta": 25},
  {"id": "k50", "nama": "Pengabdian Kesehatan Masyarakat 2025", "prodi": "Kedokteran", "partner": "p21", "jenis": "Community Service", "tgl": "11 Nov 2025", "urut": "2025-11-11", "tahun": "2025/2026", "mou": "m22", "peserta": 26},
  {"id": "k51", "nama": "Guest Lecture Pengajaran Bahasa 2026 (3)", "prodi": "Pendidikan Bahasa Inggris", "partner": "p22", "jenis": "Guest Lecture", "tgl": "17 Jan 2026", "urut": "2026-01-17", "tahun": "2025/2026", "mou": null, "peserta": 51},
  {"id": "k52", "nama": "Guest Lecture Pengajaran Bahasa 2024", "prodi": "Pendidikan Bahasa Inggris", "partner": "p22", "jenis": "Guest Lecture", "tgl": "1 Apr 2024", "urut": "2024-04-01", "tahun": "2023/2024", "mou": null, "peserta": 69},
  {"id": "k53", "nama": "Joint Publication Keamanan Siber 2026", "prodi": "Teknik Informatika", "partner": "p23", "jenis": "Joint Publication", "tgl": "12 Feb 2026", "urut": "2026-02-12", "tahun": "2025/2026", "mou": "m23", "peserta": 5},
  {"id": "k54", "nama": "Guest Lecture Cloud Computing 2023", "prodi": "Sistem Informasi", "partner": "p23", "jenis": "Guest Lecture", "tgl": "4 Jan 2023", "urut": "2023-01-04", "tahun": "2022/2023", "mou": null, "peserta": 50},
  {"id": "k55", "nama": "Lecturer Exchange Diplomasi Budaya 2022", "prodi": "Ilmu Komunikasi", "partner": "p24", "jenis": "Lecturer Exchange", "tgl": "12 Des 2022 – 11 Jan 2023", "urut": "2022-12-12", "tahun": "2022/2023", "mou": "m24", "peserta": 1},
  {"id": "k56", "nama": "Lecturer Exchange Diplomasi Budaya 2020", "prodi": "Ilmu Komunikasi", "partner": "p24", "jenis": "Lecturer Exchange", "tgl": "10 Okt – 9 Nov 2020", "urut": "2020-10-10", "tahun": "2020/2021", "mou": "m24", "peserta": 1},
  {"id": "k57", "nama": "Summer Program Biodiversitas 2026", "prodi": "Teknik Informatika", "partner": "p25", "jenis": "Short Course / Summer Program", "tgl": "19 Jan – 18 Feb 2026", "urut": "2026-01-19", "tahun": "2025/2026", "mou": null, "peserta": 16},
  {"id": "k58", "nama": "International Seminar Pertanian Berkelanjutan 2026", "prodi": "Agroteknologi", "partner": "p26", "jenis": "International Seminar/Conference", "tgl": "31 Mei 2026", "urut": "2026-05-31", "tahun": "2025/2026", "mou": null, "peserta": 67},
  {"id": "k59", "nama": "International Seminar Data Science 2024", "prodi": "Teknologi Informasi", "partner": "p26", "jenis": "International Seminar/Conference", "tgl": "23 Mei 2024", "urut": "2024-05-23", "tahun": "2023/2024", "mou": null, "peserta": 63},
  {"id": "k60", "nama": "Joint Publication Farmasi Klinis 2026", "prodi": "Kedokteran", "partner": "p27", "jenis": "Joint Publication", "tgl": "8 Mei 2026", "urut": "2026-05-08", "tahun": "2025/2026", "mou": "m26", "peserta": 4},
  {"id": "k61", "nama": "Joint Publication Farmasi Klinis 2025", "prodi": "Kedokteran", "partner": "p27", "jenis": "Joint Publication", "tgl": "14 Apr 2025", "urut": "2025-04-14", "tahun": "2024/2025", "mou": "m26", "peserta": 4},
  {"id": "k62", "nama": "Lecturer Exchange Diplomasi Budaya 2025", "prodi": "Hubungan Internasional", "partner": "p28", "jenis": "Lecturer Exchange", "tgl": "27 Jun – 25 Okt 2025", "urut": "2025-06-27", "tahun": "2024/2025", "mou": "m27", "peserta": 1},
  {"id": "k63", "nama": "Lecturer Exchange Media dan Komunikasi 2024", "prodi": "Hubungan Internasional", "partner": "p28", "jenis": "Lecturer Exchange", "tgl": "4 Des 2024 – 3 Apr 2025", "urut": "2024-12-04", "tahun": "2024/2025", "mou": "m27", "peserta": 3},
  {"id": "k64", "nama": "International Seminar Energi Terbarukan 2023", "prodi": "Teknik Sipil", "partner": "p29", "jenis": "International Seminar/Conference", "tgl": "3 Agu 2023", "urut": "2023-08-03", "tahun": "2023/2024", "mou": null, "peserta": 114},
  {"id": "k65", "nama": "Joint Research Keamanan Siber 2025", "prodi": "Teknik Informatika", "partner": "p29", "jenis": "Joint Research", "tgl": "11 Jul 2025", "urut": "2025-07-11", "tahun": "2024/2025", "mou": "m28", "peserta": 5},
  {"id": "k66", "nama": "Lecturer Exchange Ekonomi Digital 2025", "prodi": "Akuntansi", "partner": "p30", "jenis": "Lecturer Exchange", "tgl": "8 Jun – 6 Okt 2025", "urut": "2025-06-08", "tahun": "2024/2025", "mou": "m29", "peserta": 2},
  {"id": "k67", "nama": "Summer Program Ekonomi Digital 2023", "prodi": "Manajemen", "partner": "p30", "jenis": "Short Course / Summer Program", "tgl": "14 Apr – 14 Mei 2023", "urut": "2023-04-14", "tahun": "2022/2023", "mou": null, "peserta": 16},
  {"id": "k68", "nama": "Student Exchange Pertanian Berkelanjutan 2025", "prodi": "Teknik Informatika", "partner": "p31", "jenis": "Student Exchange", "tgl": "29 Sep – 13 Okt 2025", "urut": "2025-09-29", "tahun": "2025/2026", "mou": "m30", "peserta": 11},
  {"id": "k69", "nama": "Student Exchange Smart City 2026", "prodi": "Teknik Industri", "partner": "p31", "jenis": "Student Exchange", "tgl": "29 Agu – 28 Sep 2026", "urut": "2026-08-29", "tahun": "2026/2027", "mou": "m30", "peserta": 8},
  {"id": "k70", "nama": "Summer Program Pengajaran Bahasa 2023", "prodi": "Pendidikan Bahasa Inggris", "partner": "p32", "jenis": "Short Course / Summer Program", "tgl": "1 Des – 15 Des 2023", "urut": "2023-12-01", "tahun": "2023/2024", "mou": null, "peserta": 15},
  {"id": "k71", "nama": "Summer Program Pengajaran Bahasa 2025", "prodi": "Pendidikan Bahasa Inggris", "partner": "p32", "jenis": "Short Course / Summer Program", "tgl": "2 Jul – 30 Sep 2025", "urut": "2025-07-02", "tahun": "2024/2025", "mou": null, "peserta": 11},
  {"id": "k72", "nama": "Joint Research Material Maju 2025", "prodi": "Teknik Elektro", "partner": "p33", "jenis": "Joint Research", "tgl": "9 Nov 2025", "urut": "2025-11-09", "tahun": "2025/2026", "mou": "m31", "peserta": 3},
  {"id": "k73", "nama": "Joint Research Material Maju 2025 (2)", "prodi": "Teknik Industri", "partner": "p33", "jenis": "Joint Research", "tgl": "13 Mei 2025", "urut": "2025-05-13", "tahun": "2024/2025", "mou": "m31", "peserta": 6},
  {"id": "k74", "nama": "Guest Lecture Media dan Komunikasi 2026", "prodi": "Ilmu Komunikasi", "partner": "p34", "jenis": "Guest Lecture", "tgl": "7 Des 2026", "urut": "2026-12-07", "tahun": "2026/2027", "mou": "m32", "peserta": 107},
  {"id": "k75", "nama": "Guest Lecture Gizi Anak 2025", "prodi": "Farmasi", "partner": "p34", "jenis": "Guest Lecture", "tgl": "3 Des 2025", "urut": "2025-12-03", "tahun": "2025/2026", "mou": "m32", "peserta": 46},
  {"id": "k76", "nama": "Guest Lecture Rantai Pasok 2025", "prodi": "Manajemen", "partner": "p35", "jenis": "Guest Lecture", "tgl": "27 Okt 2025", "urut": "2025-10-27", "tahun": "2025/2026", "mou": null, "peserta": 107},
  {"id": "k77", "nama": "International Seminar Kewirausahaan 2026", "prodi": "Manajemen", "partner": "p35", "jenis": "International Seminar/Conference", "tgl": "24 Agu 2026", "urut": "2026-08-24", "tahun": "2026/2027", "mou": null, "peserta": 138},
  {"id": "k78", "nama": "Guest Lecture Keamanan Siber 2026", "prodi": "Teknologi Informasi", "partner": "p36", "jenis": "Guest Lecture", "tgl": "23 Jun 2026", "urut": "2026-06-23", "tahun": "2025/2026", "mou": "m33", "peserta": 57},
  {"id": "k79", "nama": "International Seminar Cloud Computing 2026", "prodi": "Sistem Informasi", "partner": "p37", "jenis": "International Seminar/Conference", "tgl": "15 Okt 2026", "urut": "2026-10-15", "tahun": "2026/2027", "mou": null, "peserta": 119},
  {"id": "k80", "nama": "Summer Program Media dan Komunikasi 2023", "prodi": "Hubungan Internasional", "partner": "p38", "jenis": "Short Course / Summer Program", "tgl": "25 Jun – 9 Jul 2023", "urut": "2023-06-25", "tahun": "2022/2023", "mou": null, "peserta": 11},
  {"id": "k81", "nama": "Lecturer Exchange Pengajaran Bahasa 2026 (2)", "prodi": "Pendidikan Bahasa Inggris", "partner": "p39", "jenis": "Lecturer Exchange", "tgl": "18 Jan – 18 Apr 2026", "urut": "2026-01-18", "tahun": "2025/2026", "mou": "m34", "peserta": 3},
  {"id": "k82", "nama": "Guest Lecture Cloud Computing 2025", "prodi": "Teknologi Informasi", "partner": "p40", "jenis": "Guest Lecture", "tgl": "12 Jul 2025", "urut": "2025-07-12", "tahun": "2024/2025", "mou": null, "peserta": 58},
  {"id": "k83", "nama": "Summer Program Gizi Anak 2024", "prodi": "Farmasi", "partner": "p41", "jenis": "Short Course / Summer Program", "tgl": "23 Nov – 7 Des 2024", "urut": "2024-11-23", "tahun": "2024/2025", "mou": null, "peserta": 14},
  {"id": "k84", "nama": "Summer Program Material Maju 2025", "prodi": "Teknik Sipil", "partner": "p42", "jenis": "Short Course / Summer Program", "tgl": "26 Mei – 9 Jun 2025", "urut": "2025-05-26", "tahun": "2024/2025", "mou": null, "peserta": 14},
  {"id": "k85", "nama": "Joint Research Otomasi Industri 2024", "prodi": "Teknik Elektro", "partner": "p43", "jenis": "Joint Research", "tgl": "25 Apr 2024", "urut": "2024-04-25", "tahun": "2023/2024", "mou": "m36", "peserta": 2},
  {"id": "k86", "nama": "Guest Lecture Kewirausahaan 2026", "prodi": "Akuntansi", "partner": "p44", "jenis": "Guest Lecture", "tgl": "10 Jul 2026", "urut": "2026-07-10", "tahun": "2025/2026", "mou": "m37", "peserta": 78}
);
Object.assign(KONTAK, {"p12": "international@universitasgad.edu", "p15": "international@universitasbra.edu", "p18": "international@universityofme.edu", "p21": "international@maldivesnation.edu", "p24": "international@mohammedvunive.edu", "p27": "international@universityofco.edu", "p30": "international@universityofle.edu", "p33": "international@istanbultechni.edu", "p36": "international@indianinstitut.edu", "p39": "international@universitibrun.edu", "p42": "international@politecnicodim.edu"});
PRODI.push("Akuntansi", "Agroteknologi", "Kedokteran", "Keperawatan", "Pendidikan Bahasa Inggris", "Hubungan Internasional", "Ilmu Komunikasi");
Object.assign(PRODI_BIDANG, { "Akuntansi": "Bisnis dan Manajemen", "Agroteknologi": "Sains", "Kedokteran": "Kesehatan", "Keperawatan": "Kesehatan", "Pendidikan Bahasa Inggris": "Pendidikan", "Hubungan Internasional": "Sosial dan Humaniora", "Ilmu Komunikasi": "Sosial dan Humaniora" });
[...new Set(KEGIATAN.map((k) => k.tahun))].forEach((t) => { if (!TAHUN_AKADEMIK.includes(t)) TAHUN_AKADEMIK.push(t); });
TAHUN_AKADEMIK.sort().reverse();
