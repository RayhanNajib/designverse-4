import type { CaseStudyReport } from "./reportTypes";

export const MIPA_CONNECT_REPORT: CaseStudyReport = {
  slug: "mipa-connect",
  name: "MIPA Connect",
  tagline:
    "Portal Akademik & Ekosistem Sains Terpadu Satu Pintu FMIPA UM — Jadwal H-1, Resi Surat 4-Tahap (Auto-Sync Wadek), Kuota Dospem Transparan, Hub PhET + Locked Exam, & Tiket Foto Tendik",
  domainLabel: "Tema Pendidikan · Portal Akademik Kampus (Mobile & Full HD)",
  theme: "pendidikan",
  logoReady: true,
  accentHex: "#0B6E4F",
  accentLightHex: "#ECFDF5",
  accentTextClass: "text-emerald-800",
  figmaUrl:
    "https://www.figma.com/proto/bUTR72oJgJ6G7YmZ3qM2dd?page-id=1%3A9&node-id=43-155&starting-point-node-id=43%3A155",
  figmaDesignUrl: "https://www.figma.com/design/bUTR72oJgJ6G7YmZ3qM2dd",
  figmaDesktopProtoUrl:
    "https://www.figma.com/proto/bUTR72oJgJ6G7YmZ3qM2dd?page-id=91%3A983&node-id=91-984&starting-point-node-id=91%3A984&scaling=scale-down&content-scaling=fixed&device-frame=false",
  figmaNote:
    "Tahap Perencanaan & Prototipe v2 Siap Uji — 9 Halaman Figma (Brand Hexa-Prism, 30 Color Variables WCAG 2.1, 9 CompSets, 29 Mobile Bento 390×844 & 8 Portal Web Full HD 1920×1080 · 237 Reaksi Interaktif). Uji pengguna lapangan belum dijalankan (lihat Bab 5.2).",
  heroSummary:
    "MIPA Connect merancang perombakan menyeluruh fragmentasi layanan FMIPA UM (jadwal H-1 mendadak di grup WA, link IG terpencar, web mobile mikroteks terpotong, surat membeku tanpa kejelasan rotasi Wadek, serta aduan proyektor/alat lab ralat ±18%) menjadi portal Bento Observatory terpadu di HP (390×844) dan Desktop Full HD (1920×1080).",
  metadata: {
    course: "UI/UX Desain (User-Centered Design)",
    lecturer: "Shofiyah Al Idrus, S.Pd., M.Pd.",
    program: "S1 Pendidikan Teknik Informatika · Universitas Negeri Malang",
    period: "8 Minggu Perencanaan & Overhaul v2 · Semester Ganjil 2026/2027",
    executionStatus:
      "SEBATAS PERENCANAAN & AUDIT INTERNAL PROTOTIPE (Uji Usability ke Mahasiswa & Tendik Belum Dilaksanakan — Rencana Uji Lengkap di Bab 5 & Lampiran D)",
    readingGuide:
      "Laporan ini disusun berdasar pedoman Struktur Laporan UCD Ibu Shofiyah: Bab 1–2 merangkum lingkup perencanaan dan akar masalah layanan FMIPA; Bab 3 mendokumentasikan wawancara riil Rauli & Arkan, Competitive Analysis, Affinity, POV/HMW/RQ, Keterbatasan Data, & Matriks Keterlacakan P1–P10 -> F0–F10; Bab 4 memaparkan Scope Restraint, Sitemap 5 Tab, User Flow dengan 4 jalur Look-Back (LB-1..LB-4), tabel lengkap 30 Design Tokens, Wireframe Library + Low-Fi, serta galeri Hi-Fi Mobile & Desktop Full HD; Bab 5 berfokus pada audit internal Figma dan protokol Rencana Usability Testing tanpa klaim hasil uji fiktif, diikuti Penutup, Pustaka APA 7, dan Lampiran A–D.",
    coverFigure: {
      figureNumber: "Cover · Gambar 1.0",
      title: "Website Gateway Full HD (D00) & Mobile Splash Bento Observatory — MIPA Connect v2",
      caption:
        "Portal Desktop 1920×1080 bersama kartu hero Gedung Sains FMIPA UM, status Live Jadwal Besok 08:00 WIB, dan stempel Resi TTE #FMIPA-2026-084 beridentitas vektor Hexa-Prism.",
      image: "/images/mipa/09_d00_hero_web.png",
      specTag: "Cover · Desktop 1920×1080",
    },
  },
  personas: [
    {
      roleTag: "PERSONA 1 · PRIMER (TERVALIDASI WAWANCARA)",
      name: "Rauli (Mahasiswa Fisika FMIPA '25)",
      profile: "Praktikan Lab Fisika Modern/Kuantum · Pewawancara: Muhammad Rayhan Najib.",
      avatar: "/images/evidence/portrait/rauli-portrait.jpg",
      painSummary:
        "Kewalahan memantau jadwal H-3/H-1 dari WA & IG, terganggu website FMIPA yang terpotong ke samping di HP, bingung surat online hanya tertulis 'diproses', frustrasi alat praktikum selisih 18–20% terhadap PhET, serta terganggu proyektor B21 bocor ungu/kuning & izin WC saat ujian.",
      goal:
        "Satu portal dengan jadwal H-1 terverifikasi, resi surat 4 tahap, simulasi PhET terintegrasi Mode Locked Exam, dan form foto kerusakan ruang langsung ke tendik.",
    },
    {
      roleTag: "PERSONA 2 · PRIMER (TERVALIDASI WAWANCARA)",
      name: "Arkan (Mahasiswa Bioteknologi FMIPA '24)",
      profile: "Aktivis Sihumas himpunan mahasiswa (durasi 12:49) · Pewawancara: Fahmi, Hafidz, & Lisa.",
      avatar: "/images/evidence/portrait/arkan-portrait.jpg",
      painSummary:
        "Terhambat mengurus surat RAP saat terjadi rotasi Wakil Dekan (Dosen A ke Dosen B) tanpa info sistem sehingga harus membuat ulang dari awal, huruf web FMIPA mikroskopis/ketutup overlay menu di HP, ruang panas tanpa AC, serta jalur aspirasi EMF/DMF terasa macet.",
      goal:
        "Auto-Sync nama Wadek/Plt aktif sebelum surat dicetak, tipografi mobile lega >=14px bebas overlap menu, peminjaman ruang cepat tanpa G-Form berulang, dan papan aspirasi terbuka.",
    },
    {
      roleTag: "PERSONA 3 · DOSEN / KEPALA LAB & KOSEK (TERVERIFIKASI FOTO PROFIL)",
      name: "Dr. Cahyo Aji Hapsoro, M.Si. & Ibu Ratih Tetiana R",
      profile: "Kepala Lab Fisika UM (Lektor) & Bagian Pelayanan Kosek FMIPA UM · Foto bukti lapangan terlampir.",
      avatar: "/images/evidence/portrait/bu-ratih-kosek.jpg",
      painSummary:
        "Mengelola validasi surat disposisi, ketersediaan ruang & praktikum Laboratorium Fisika, serta antrean tiket aduan kerusakan sarana/kalibrasi lab agar tidak bertumpuk di pesan WA terpisah maupun tanpa bukti foto ruang.",
      goal:
        "Console antrean SLA terarah (< 2 jam), ACC/revisi disposisi surat Auto-Sync tanpa merusak lampiran (LB-2), dan sinkronisasi kalender pemakaian lab & kalibrasi alat.",
    },
  ],
  traceabilityMatrix: [
    {
      problemId: "P1",
      problemSummary: "Info jadwal H-3/H-1 mendadak tersebar di grup WA & Instagram terpisah.",
      source: "Wawancara Rauli",
      featureId: "F0 · F1",
      solutionMechanism: "Beranda H-1 Observatory & Papan Pengumuman Satu Pintu Real-Time.",
    },
    {
      problemId: "P2",
      problemSummary: "Website FMIPA di HP terpotong kanan-kiri, huruf mikroteks, menu menutupi layar.",
      source: "Rauli & Arkan",
      featureId: "F1 · Layout",
      solutionMechanism: "Mobile Bento 390×844 (body >=14px) + BottomNavDock tanpa menu overlap.",
    },
    {
      problemId: "P3",
      problemSummary: "Surat daring hanya tertulis 'diproses' tanpa jejak meja staf/Wadek.",
      source: "Wawancara Rauli",
      featureId: "F2",
      solutionMechanism: "Pelacak Resi 4-Tahap (#FMIPA-2026-084) lengkap stempel TTE & QR PDF.",
    },
    {
      problemId: "P4",
      problemSummary: "Rotasi pejabat Wakil Dekan (Dosen A -> B) membuat surat RAP gagal & diketik ulang.",
      source: "Wawancara Arkan (03:32)",
      featureId: "F3 + LB-2",
      solutionMechanism: "PejabatAccordion Auto-Sync Plt. Wadek & Look-Back LB-2 revisi draf utuh.",
    },
    {
      problemId: "P5",
      problemSummary: "Peminjaman ruang & lab lambat via Google Form & tunggu email manual.",
      source: "Rauli & Arkan",
      featureId: "F4 + LB-4",
      solutionMechanism: "Kalender Ruang B21 Real-Time & Look-Back LB-4 alternatif ruang gedung sama.",
    },
    {
      problemId: "P6",
      problemSummary: "Pembagian Dospem penuh kabar burung (kuota 5 tetapi pendaftar 11 orang).",
      source: "Wawancara Rauli",
      featureId: "F5 + LB-3",
      solutionMechanism: "Matriks Kuota Transparan (x/5) & Look-Back LB-3 alih ke dosen serumpun 3/5.",
    },
    {
      problemId: "P7",
      problemSummary: "Simulasi PhET terpisah; alat lab kuantum ralat 18–20%; ujian kertas rawan izin WC.",
      source: "Wawancara Rauli",
      featureId: "F6",
      solutionMechanism: "Hub PhET Split Canvas (grafik deviasi ±18.4%) & Mode Locked Exam anti keluar tab.",
    },
    {
      problemId: "P8",
      problemSummary: "Proyektor B21 bocor ungu/kuning, colokan mati, kursi rusak, AC panas, Wi-Fi pincang.",
      source: "Rauli & Arkan",
      featureId: "F7",
      solutionMechanism: "Tiket Lapor Foto B21 terlampir bukti gambar nyata + SLA < 2 jam ke teknisi.",
    },
    {
      problemId: "P9",
      problemSummary: "Aspirasi mahasiswa lewat EMF/DMF terasa mengendap sebelum sampai pelaksana.",
      source: "Wawancara Arkan",
      featureId: "F8 · F9",
      solutionMechanism: "Papan Aspirasi Terpantau Dekanat + Console Tendik & Banding SLA 4-step.",
    },
    {
      problemId: "P10",
      problemSummary: "Koordinasi akun lintas peran (Mahasiswa <-> Tendik) belum terhubung SSO tunggal.",
      source: "Sintesis Tim Kelompok 4",
      featureId: "F10 + LB-1",
      solutionMechanism: "SSO Kampus Switch Peran Instan + Look-Back LB-1 sandi salah tanpa hapus NIM.",
    },
  ],
  buttonFlowOutcomes: [
    {
      id: "FLOW 01",
      buttonLabel: "Ajukan & Sinkron Pejabat",
      variant: "Primary",
      systemFlow: "Auto-Sync deteksi rotasi Wadek (Dosen A -> Plt. Wadek I) -> Kunci Resi 4/4 (BEZIER 0.25s).",
      endGoal: "Dokumen PDF Surat Terbit Sah ber-QR TTE (#FMIPA-2026-084) + Seal Hexa-Prism.",
      previewImage: "/images/mipa/09_m04c_qr_pdf.png",
      routeTrace: "02 -> 03a..03d -> 04c",
    },
    {
      id: "FLOW 02",
      buttonLabel: "Pilih Dosen Pembimbing",
      variant: "Obsidian",
      systemFlow: "Cek kuota real-time (5/5 Penuh -> pemicu Look-Back LB-3 rekomendasi serumpun 3/5).",
      endGoal: "Slot Dr. M. Arif (3/5 Tersedia) terkunci digital + Toast konfirmasi Spring.",
      previewImage: "/images/mipa/09_m05c_lb3.png",
      routeTrace: "03 -> 05a..05c -> 10c",
    },
    {
      id: "FLOW 03",
      buttonLabel: "Mulai PhET & Locked Exam",
      variant: "Info",
      systemFlow: "Muat Split Canvas Lab Optik + grafik komparasi ralat ±18.4% & timer anti pindah tab.",
      endGoal: "Simulasi PhET & Log Ujian Fisika Kuantum terkunci aman (00:44:58).",
      previewImage: "/images/mipa/09_d05_phet_web.png",
      routeTrace: "06 & D05 Split Canvas",
    },
    {
      id: "FLOW 04",
      buttonLabel: "Lapor Masalah + Foto B21",
      variant: "Warning",
      systemFlow: "Unggah foto kerusakan (Proyektor Ungu/AC/Colokan) -> tag ruang otomatis B21-102.",
      endGoal: "Tiket foto masuk ke Console antrean Tendik dengan target respon SLA < 2 Jam.",
      previewImage: "/images/mipa/09_m07_lapor_foto.png",
      routeTrace: "07 -> 10e -> 08 / D06",
    },
    {
      id: "FLOW 05",
      buttonLabel: "Verifikasi Tendik / Banding",
      variant: "LookBack",
      systemFlow: "Kosek FMIPA (Ibu Ratih) & Plt. Wadek I klik ACC atau Kembalikan Revisi LB-2 (data & lampiran tetap utuh).",
      endGoal: "Dashboard antrean SLA Tendik tersinkron dengan status Resi Mahasiswa & Banding SLA.",
      previewImage: "/images/mipa/09_d07_tendik_web.png",
      routeTrace: "08 & D07 -> 10f",
    },
  ],
  wcagMetrics: [
    { pair: "hero-ink (#F8FAFC) / green-900 (#062E22)", ratio: "14.12 : 1", status: "AAA Pass" },
    { pair: "ink (#0F172A) / surface (#FFFFFF)", ratio: "17.85 : 1", status: "AAA Pass" },
    { pair: "ink-muted (#475569) / surface", ratio: "7.58 : 1", status: "AAA Pass" },
    { pair: "surface (#FFFFFF) / green-800 (#0B6E4F)", ratio: "6.25 : 1", status: "AA Pass" },
    { pair: "warning (#92400E) / warning-soft (#FFFBEB)", ratio: "6.84 : 1", status: "AA Pass" },
    { pair: "LARANGAN: white / warning-solid (#F59E0B)", ratio: "2.15 : 1", status: "FAIL (Dilarang)" },
  ],
  mockupGallery: [
    {
      id: "sf-riset",
      category: "Sitemap & Wireframe",
      title: "01 · Board Riset UCD, Persona & Keterlacakan P1–P10",
      subtitle:
        "Sintesis 9 poin Rauli, 5 poin Arkan, 3 Mhs Matematika '25, matriks keterlacakan F0–F10, & peran Dr. Cahyo + Ibu Ratih.",
      image: "/images/mipa/01_riset_ucd.png",
      specTag: "Page 01 · Empathize-Define",
    },
    {
      id: "sf-flow",
      category: "Sitemap & Wireframe",
      title: "02 · Sitemap 5 Tab & User Flow Formal (4 Look-Back)",
      subtitle: "Diagram flowchart vektor bersimbol baku dengan cabang Decision < > dan 4 panah Look-Back merah putus-putus.",
      image: "/images/mipa/02_sitemap_userflow.png",
      specTag: "Page 02 · Architecture",
    },
    {
      id: "sf-wflib",
      category: "Sitemap & Wireframe",
      title: "04 · Wireframe Library Grayscale (17 Komponen Monokrom)",
      subtitle: "Skala warna abu-abu, status fokus ring 2dp, slot error look-back, & segel cetak Hexa-Prism.",
      image: "/images/mipa/04_wireframe_lib.png",
      specTag: "Page 04 · Wireframe Kit",
    },
    {
      id: "sf-wf",
      category: "Sitemap & Wireframe",
      title: "05 · Low-Fi Mobile Splash + Anotasi Button Goal",
      subtitle: "Kerangka awal 704×844 lengkap keterangan tujuan komponen sebelum memasuki Hi-Fi Bento v2.",
      image: "/images/mipa/05_lowfi_mobile.png",
      specTag: "Page 05 · Low-Fi Annotated",
    },
    {
      id: "sf-lfdospem",
      category: "Sitemap & Wireframe",
      title: "07 · Low-Fi Kuota Dospem 5/5 -> Look-Back LB-3 & PhET",
      subtitle: "Pemetaan interaksi antar layar untuk skenario slot penuh 5/5 menuju dosen serumpun 3/5 dan modul praktikum.",
      image: "/images/mipa/07_lowfi_dospem.png",
      specTag: "Page 07 · Low-Fi Academic",
    },
    {
      id: "ds-brand",
      category: "Design System",
      title: "03 · Brand Identity Hexa-Prism & Media Kontekstual Nyata",
      subtitle: "Logo vektor editable 4 varian (Splash, HeroDark, AppBar, Seal) + fotografi riil FMIPA & proyektor B21.",
      image: "/images/mipa/03_b1_brand_media.png",
      specTag: "Page 03 · Board 1",
    },
    {
      id: "ds-tokens",
      category: "Design System",
      title: "03 · 30 Color Variables, Elevasi & Audit WCAG 2.1",
      subtitle: "Token 2-lapis Observatory Obsidian × Botanical Alabaster beserta uji kontras terhitung otomatis.",
      image: "/images/mipa/03_b2_tokens_wcag.png",
      specTag: "Page 03 · Board 2",
    },
    {
      id: "ds-type",
      category: "Design System",
      title: "03 · Tipografi Trio, 8 Ikon 2px & Grafik PhET",
      subtitle: "Space Grotesk + Plus Jakarta Sans + JetBrains Mono, 8 ikon SVG konsisten tanpa emoji, serta stempel QR TTE.",
      image: "/images/mipa/03_b3_type_viz.png",
      specTag: "Page 03 · Board 3",
    },
    {
      id: "ds-flowbtn",
      category: "Design System",
      title: "03 · Flow Button -> Validasi -> End Goal + Preview",
      subtitle: "Menunjukkan tombol pemicu, alur validasi sistem, serta tangkapan gambar hasil akhir tiap layanan.",
      image: "/images/mipa/03_b4_flow_buttons.png",
      specTag: "Page 03 · Board 4",
    },
    {
      id: "mob-ready",
      category: "Mobile (390×844)",
      title: "00c · Splash Ready (Gedung Sains FMIPA UM)",
      subtitle: "Splash logo Hexa-Prism center dipadukan foto atrium FMIPA & tombol SSO responsif.",
      image: "/images/mipa/09_m00c_ready.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mob-home",
      category: "Mobile (390×844)",
      title: "01 · Beranda Bento Asimetris & Jadwal H-1",
      subtitle: "Kartu Hero Obsidian Fisika Kuantum, grid 2×2 ikon SVG, pengumuman satu pintu, & BottomNavDock.",
      image: "/images/mipa/09_m01_bento_home.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mob-qr",
      category: "Mobile (390×844)",
      title: "04c · Dokumen Sah Terbit & QR TTE Plt. Wadek",
      subtitle: "Stempel resmi Hexa-Prism Seal + QR digital #FMIPA-2026-084 siap unduh PDF.",
      image: "/images/mipa/09_m04c_qr_pdf.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mob-lb3",
      category: "Mobile (390×844)",
      title: "05c · Look-Back LB-3 Kuota Dospem 5/5 -> Serumpun 3/5",
      subtitle: "Pencegahan error penumpukan kuota bimbingan dengan alih slot dosen serumpun yang masih terbuka.",
      image: "/images/mipa/09_m05c_lb3.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mob-phet",
      category: "Mobile (390×844)",
      title: "06 · Hub PhET, Foto Lab Optik & Locked Exam",
      subtitle: "Timer ujian monospaced, foto lab laser, dan grafik gelombang ralat alat ±18.4%.",
      image: "/images/mipa/09_m06_phet_exam.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mob-lapor",
      category: "Mobile (390×844)",
      title: "07 · Tiket Lapor Foto Proyektor Ungu B21-102",
      subtitle: "Lampiran foto proyektor bocor ungu/kuning verbatim temuan Rauli terarah ke SLA Tendik.",
      image: "/images/mipa/09_m07_lapor_foto.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mob-sheet",
      category: "Mobile (390×844)",
      title: "09 · Overlay Sheet Konfirmasi & Chat Tendik",
      subtitle: "Bottom sheet konfirmasi pengajuan tanpa memindahkan pengguna keluar dari halaman utama.",
      image: "/images/mipa/09_m09_sheet.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "web-d00",
      category: "Desktop Full HD",
      title: "D00 · Website Gateway & Hero Split Observatory",
      subtitle: "Landing portal Full HD 1920×1080 dengan foto atrium FMIPA UM & kartu resi mengambang.",
      image: "/images/mipa/09_d00_hero_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "web-d01",
      category: "Desktop Full HD",
      title: "D01 · Workspace Beranda, Kuota Bar & Sidebar Persisten",
      subtitle: "Rail navigasi 276px, kartu Hero H-1, bar kuota Dospem 5/5 vs 3/5, foto lab & foto B21.",
      image: "/images/mipa/09_d01_bento_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "web-d02",
      category: "Desktop Full HD",
      title: "D02 · Surat RAP Auto-Sync Pejabat + Preview TTE",
      subtitle: "Split form revisi LB-2 sebelah kiri dan pratinjau dokumen sah ber-QR di kanan.",
      image: "/images/mipa/09_d02_surat_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "web-d03",
      category: "Desktop Full HD",
      title: "D03 · Kalender Ruang Lab B21, Lintas Prodi & Audit Sarpras LB-4",
      subtitle: "Penguncian ruang instan bebas Google Form, jadwal R. B19 Matematika & Lab B22, serta status proyektor/colokan.",
      image: "/images/mipa/09_d03_ruang_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "web-d04",
      category: "Desktop Full HD",
      title: "D04 · Direktori Kuota Dospem (x/5) & Routing Serumpun LB-3",
      subtitle: "Transparansi kuota real-time lintas prodi termasuk Dr. Cahyo Aji Hapsoro (3/5) mencegah antrean kabar burung 5 vs 11.",
      image: "/images/mipa/09_d04_dospem_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "web-d05",
      category: "Desktop Full HD",
      title: "D05 · Split Canvas PhET, Kalibrasi Lab & Locked Exam + Photo-to-PDF",
      subtitle: "Parameter optik & ralat alat ±18,4% Kepala Lab di kiri berdampingan soal Locked Exam 1–10 dan scan tugas PDF di kanan.",
      image: "/images/mipa/09_d05_phet_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "web-d06",
      category: "Desktop Full HD",
      title: "D06 · Pelaporan Foto Proyektor B21 & Papan Aspirasi 428 Suara",
      subtitle: "Bukti foto proyektor bocor ungu, deteksi ruang B21-102, & pelacakan aspirasi terbuka anti-macet EMF/DMF.",
      image: "/images/mipa/09_d06_lapor_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "web-d07",
      category: "Desktop Full HD",
      title: "D07 · Console Kosek (Ibu Ratih) & Kepala Lab (Dr. Cahyo) SLA <2j",
      subtitle: "Antrean batch disposisi surat Auto-Sync Plt. Wadek, penugasan teknisi sarpras, & log kalibrasi ralat lab.",
      image: "/images/mipa/09_d07_tendik_web.png",
      specTag: "Desktop 1920×1080",
    },
  ],
  bab1Overview: {
    summary:
      "MIPA Connect adalah perencanaan ekosistem portal akademik dan layanan lab terpadu berbasis User-Centered Design (UCD) untuk mahasiswa, dosen, kepala lab, dan staf pelayanan FMIPA Universitas Negeri Malang. Pekerjaan Kelompok 4 mencakup penuh fase Empathize (Rauli Fisika '25, Arkan Biotek '24, 3 Mhs Matematika '25, serta dokumentasi Kosek Ibu Ratih Tetiana R & Kepala Lab Fisika Dr. Cahyo Aji Hapsoro, M.Si.), Define (Competitive Analysis, Affinity Diagram, Persona, POV, HMW, RQ), Ideate & Architecture (Scope Restraint, Sitemap 5 Tab, User Flow dengan 4 jalur Look-Back, Wireframe Kit 17 komponen, Low-Fi beranotasi 29 Mobile + 11 Desktop), Prototype Hi-Fi v2 (Logo Vektor Hexa-Prism, 30 Variables WCAG 2.1, 9 CompSets, 29 Mobile Bento 390×844 & 8 Portal Web Full HD 1920×1080 padat informasi · 237 reaksi interaktif), hingga Audit Internal Figma serta Rencana Pengujian Usability.",
    duration: "8 Minggu Perencanaan & Overhaul v2 (Riset Primer -> Low-Fi -> Hexa-Prism Hi-Fi v2)",
    targetDevice:
      "Dual-Platform Terintegrasi: Mobile App (iPhone 14 · 390×844 · Safe-Area >= 48px) & Portal Website Full HD (1920×1080 Auto-Layout)",
    coreFeatures: [
      {
        code: "F0–F1 · Beranda",
        name: "Beranda H-1 Satu Pintu & Mobile Bento",
        desc: "Menyatukan jadwal kuliah/ujian H-1 ber-countdown pada layout HP >=14px tanpa scroll horizontal atau menu menutupi layar.",
      },
      {
        code: "F2–F3 + LB-2",
        name: "Resi Surat 4-Tahap & Auto-Sync Wadek",
        desc: "Pelacakan meja staf/Wadek beserta Auto-Sync saat pejabat berotasi (Dosen A -> Plt. Wadek I) dan revisi draf utuh.",
      },
      {
        code: "F4–F6 + LB-3/4",
        name: "Ruang B21, Kuota Dospem 5/5 & PhET Exam",
        desc: "Kalender ruang tanpa G-Form (LB-4), kuota bimbingan serumpun (LB-3), dan split Hub PhET (±18.4%) + Mode Locked Exam.",
      },
      {
        code: "F7–F10 + LB-1",
        name: "Tiket Foto Proyektor B21 & Console Tendik",
        desc: "Lapor foto kerusakan (proyektor ungu/AC/colokan), papan aspirasi terpantau dekanat, & antrean SLA Kosek Ibu Ratih / Kepala Lab Dr. Cahyo (< 2 jam).",
      },
    ],
    phaseJourney: [
      {
        phase: "1 · Empathize",
        status: "Selesai (Perencanaan & Desain)",
        output: "Wawancara Fisika '25 (Rauli), Biotek '24 (Arkan 12:49), 3 Mhs Matematika '25, serta bukti peran Dr. Cahyo & Ibu Ratih.",
      },
      {
        phase: "2 · Define",
        status: "Selesai (Perencanaan & Desain)",
        output: "Matriks P1–P10 -> F0–F10, Competitive Audit, Affinity 3 klaster, 3 Persona terverifikasi, POV/HMW/RQ.",
      },
      {
        phase: "3 · Ideate & IA",
        status: "Selesai (Perencanaan & Desain)",
        output: "Scope Restraint, Sitemap 5 Tab, User Flow formal 4 Look-Back (LB-1..LB-4), & Wireframe Kit + Low-Fi.",
      },
      {
        phase: "4 · Prototype & Tokens v2",
        status: "Selesai (Perencanaan & Desain)",
        output: "Brand Hexa-Prism, 30 Tokens WCAG 2.1, foto konteks riil, 29 Mobile + 8 Desktop Full HD padat informasi (237 reaksi).",
      },
      {
        phase: "5 · Audit QA Internal & Test Plan",
        status: "Selesai (Perencanaan & Desain)",
        output: "Render QA v2 lengkap (unboundVisibleUi: 0, brokenSelfNav: 0) & protokol Rencana Testing lengkap.",
      },
      {
        phase: "6 · Uji Pengguna & Konfirmasi Operasional",
        status: "Rencana Uji (Belum Dijalankan)",
        output: "Menunggu jadwal uji usability langsung ke 5 mahasiswa FMIPA + konfirmasi langsung staf Kosek Ibu Ratih & Lab Dr. Cahyo.",
      },
    ],
    tools: [
      {
        name: "Figma Design System & Prototyping",
        purpose:
          "30 Variables, 8 Text Styles, 4 Elevation Effect Styles, Logo Hexa-Prism Vector, 29 Mobile + 8 Desktop screens, & 237 interaksi prototype.",
      },
      {
        name: "Enterprise UX Skills (figma-design-skill & ui-ux-pro-max)",
        purpose:
          "Panduan Bento Observatory, nol emoji (ikon SVG 2px), kontrak Flow Button -> End Goal, & audit aksesibilitas WCAG 2.1.",
      },
      {
        name: "Next.js 15, Tailwind v4 & Transkrip Riset",
        purpose: "Portofolio laporan web lengkap berserta Lightbox resolusi penuh & bukti transkrip audio Rauli/Arkan.",
      },
    ],
    teamRoles: [
      {
        member: "Muhammad Rayhan Najib",
        responsibility:
          "Pewawancara responden Fisika (Rauli), arsitektur Hub PhET + Locked Exam, portofolio Next.js, & sinkronisasi User Flow Look-Back.",
      },
      {
        member: "Lisa Rukmana Nur Indriana",
        responsibility:
          "Pewawancara Bioteknologi (Arkan), Competitive Analysis, sintesis Affinity Diagram, Persona, POV, HMW, & Research Question.",
      },
      {
        member: "Hafidz Qandis Fitrarobi",
        responsibility:
          "Perancangan Sitemap 5 tab, Resi Surat 4-Tahap (Auto-Sync Wadek), Matriks Ruang LB-4, & Console Banding SLA.",
      },
      {
        member: "Muhammad Ali Fahmi",
        responsibility:
          "Audit tampilan mobile web FMIPA, perombakan Design Tokens Hexa-Prism v2 (30 Tokens), & penyusunan rencana uji SUS/SEQ.",
      },
    ],
  },
  bab2Background: {
    contextParagraph:
      "Mahasiswa FMIPA UM menghadapi fragmentasi layanan akademik harian yang menguras waktu serta menurunkan kepastian proses. Informasi jadwal kuliah dan ujian sering baru diumumkan pada H-3 hingga H-1 lewat grup WhatsApp yang tertimbun, sementara website FMIPA eksisting mengalami kerusakan tampilan di layar HP (teks mikroteks, tabel terpotong kanan-kiri, menu menutupi layar). Pada administrasi, surat RAP tidak menunjukkan meja pejabat aktif sehingga rotasi Wakil Dekan memaksa mahasiswa mengetik ulang surat, kuota pembimbing penuh kabar burung, simulasi PhET terpisah dari lab riil (±18–20%), dan kerusakan ruang kuliah tidak langsung sampai ke tendik.",
    painHighlights: [
      "Informasi jadwal kuliah/ujian H-3 hingga H-1 serta link pengumuman tersebar di grup WhatsApp, Instagram, dan web terpisah.",
      "Website FMIPA di ponsel menampilkan huruf mikroteks, scroll kanan-kiri terpotong, dan menu opsi yang menutupi seluruh layar.",
      "Surat online berhenti di status 'diproses' tanpa kejelasan meja pejabat; rotasi Wakil Dekan (Dosen A ke B) memaksa pengetikan ulang surat RAP.",
      "Peminjaman ruang manual via Google Form + tunggu email; perebutan kuota Dospem 5 vs 11 pendaftar acak; alat lab selisih 18–20%, ujian rawan izin WC, serta proyektor ungu & ruang panas tidak langsung masuk ke antrean tendik.",
    ],
    userRealityTable: [
      {
        actor: "Mahasiswa Reguler & Praktikan (Rauli)",
        situationBefore: "Cek jadwal H-1 di banyak grup WA, akses web FMIPA harus geser kanan-kiri, & PhET terpisah dari log alat lab ralat 18–20%.",
        impactGap: "Ketinggalan perubahan jadwal mendadak, bingung alur surat online, & hasil praktikum tidak langsung terkalibrasi.",
      },
      {
        actor: "Pengurus Himpunan / Surat RAP (Arkan)",
        situationBefore: "Mengajukan surat RAP dan pinjam ruang B21 via G-Form/G-Doc tanpa info pergantian pejabat Wakil Dekan.",
        impactGap: "Saat Dosen A diganti Dosen B, surat ditolak/terhenti sehingga wajib diketik ulang dari awal di komputer.",
      },
      {
        actor: "Calon Konselor / Tendik (Asumsi Proto)",
        situationBefore: "Laporan proyektor rusak atau pertanyaan posisi berkas datang terpisah tanpa foto ruang dan tiket terstruktur.",
        impactGap: "Waktu tanggap perbaikan ruang B21 melambat dan staf kewalahan menjawab pertanyaan status surat berulang.",
      },
    ],
    designProblemStatement:
      "Bagaimana menyatukan layanan jadwal H-1, resi surat 4-tahap ber-Auto-Sync Wadek, kalender ruang lab, kuota dospem transparan, simulasi PhET + Mode Locked Exam, dan pelaporan fasilitas berfoto ke dalam satu portal Bento Observatory responsif (Mobile 390×844 & Desktop Full HD) di mana setiap tombol aksi memetakan tujuan akhir jelas serta menjaga pemulihan kesalahan lewat 4 jalur Look-Back (LB-1..LB-4)?",
    empathizeDefineDigest:
      "Dari sintesis Empathize (Rauli — Fisika '25 & Arkan — Bioteknologi '24) dan Define (POV, HMW, serta 10 poin keterlacakan P1–P10 -> F0–F10), solusi inti harus berupa portal Bento responsif satu pintu dengan kejelasan End-Goal di setiap tombol aksi serta menjaga progres data pengguna agar tidak pernah diketik ulang saat terjadi revisi atau slot penuh.",
  },
  bab3Research: {
    researchApproach:
      "Riset tahap perencanaan dilakukan dengan metode kualitatif melalui wawancara semi-terstruktur terhadap dua mahasiswa lintas jurusan FMIPA UM (Fisika angkatan 2025 & Bioteknologi angkatan 2024 berdurasi 12:49 menit), dilengkapi audit sekunder tampilan web FMIPA pada viewport smartphone dan referensi desain enterprise.",
    primaryCollection: [
      {
        respondent: "Rauli",
        background: "Mahasiswa S1 Fisika FMIPA UM · Angkatan 2025",
        interviewer: "Muhammad Rayhan Najib (Responden 2A)",
        methodAndDuration: "Wawancara tatap muka · Rekaman audio (`Rekaman baru 114.m4a`, 16 menit) & transkrip lengkap",
        photoFull: "/images/evidence/full/mipa-rauli-full.jpg",
        photoFullCaption: "Foto Full Bukti (`Foto Bukti Mhs Rauli.jpeg`): Sesi wawancara lapangan bersama Najib & Tim di gazebo FMIPA.",
        photoPortrait: "/images/evidence/portrait/rauli-portrait.jpg",
        photoPortraitCaption: "Preview / Profil Narasumber (`Foto Rauli.jpeg`).",
        photoStatusNote:
          "Status Bukti Lengkap: Foto penuh wawancara di gazebo + foto preview profil + audio verbatim 16 menit terlampir.",
        verbatimQuote:
          "Kalau di HP layout-nya agak kepotong, ada sidebar yang digeser baru kelihatan fiturnya... Surat online itu keterangannya cuma 'surat diproses', kita tidak tahu menunggu siapa, surat sudah di mana.",
        keyFindings: [
          "Jadwal kuliah dan ujian kerap disebar mendadak (H-3 lalu direvisi H-1 via WhatsApp), sedangkan info lomba/akademik terpencar di IG dan banyak link.",
          "Website sulit dioperasikan lewat smartphone karena layout terpotong, wajib scroll horizontal, dan memiliki sidebar yang mengganggu.",
          "Pengajuan surat daring hanya berstatus 'diproses' tanpa pelacakan tahap; pinjam ruang/lab masih memakai Google Form plus konfirmasi email manual.",
          "Informasi kuota dosen pembimbing masih bersifat 'kabar burung' (kuota 5 tetapi pendaftar 11 orang lalu dilempar acak).",
          "Materi, tugas, & simulasi PhET terpisah; alat praktikum Fisika Modern/Kuantum mengalami ralat ±18–20%; ujian kertas rawan izin WC cari jawaban; fasilitas ruang (colokan mati, Wi-Fi pincang, proyektor bocor ungu/kekuningan, kursi rusak, atap bocor) butuh aduan langsung ke tendik.",
        ],
      },
      {
        respondent: "Arkan",
        background: "Mahasiswa S1 Bioteknologi FMIPA UM · Angkatan 2024 (Sihumas Himpunan)",
        interviewer: "Muhammad Ali Fahmi, Hafidz Qandis, & Lisa Rukmana (Responden 2B)",
        methodAndDuration: "Wawancara rekaman audio `Responden 2.m4a` (12 menit 49 detik) & transkrip lengkap",
        photoFull: "/images/evidence/full/mipa-arkan-full.jpg",
        photoFullCaption:
          "Foto Full Bukti (`Foto Bukti Mhs Arkan.jpeg`): Lisa & tim Kelompok 4 mewawancarai Arkan di selasar Departemen Fisika.",
        photoPortrait: "/images/evidence/portrait/arkan-portrait.jpg",
        photoPortraitCaption: "Preview / Profil Narasumber (`Arkan.jpeg`).",
        photoStatusNote:
          "Status Bukti Lengkap: Foto penuh dokumentasi wawancara + preview profil + transkrip 4 halaman timestamped terlampir.",
        verbatimQuote:
          "Yang dulu ke bapak A, ternyata sekarang ganti bapak B. Jadi surat yang sudah jadi harus dibuat ulang agar bisa dikirimkan. Di HP kurang profesional untuk mobile.",
        keyFindings: [
          "Pengurusan surat RAP memakan waktu berhari-hari dan belum menyediakan timeline posisi tanda tangan Wakil Dekan.",
          "Saat membuka website FMIPA di ponsel, ukuran huruf sangat kecil (mikroteks) dan menu opsi menutupi area baca utama.",
          "Mengalami langsung kasus rotasi pejabat (Dosen A digantikan Dosen B) tanpa pembaruan sistem sehingga dokumen surat RAP harus dibuat ulang dari nol.",
          "Proses peminjaman ruang lambat, kelas terasa panas tanpa AC, dan penyampaian aspirasi lewat EMF/DMF terasa belum langsung tersampaikan ke staf tendik pelaksana.",
          "Berharap antarmuka baru tampil unik, segar, dan tidak generik/monoton baik di desktop maupun HP.",
        ],
      },
      {
        respondent: "Responden Mahasiswa Matematika FMIPA '25",
        background: "3 Mahasiswa Prodi Matematika FMIPA UM · Angkatan 2025",
        interviewer: "Lisa Rukmana, Hafidz Qandis, & Rayhan Najib (`Responden 2 MIPA.mp3`)",
        methodAndDuration: "Wawancara kelompok lapangan (7 menit 37 detik) · Selasar FMIPA",
        photoFull: "/images/evidence/full/mipa-mahasiswa-lain-full.jpg",
        photoFullCaption:
          "Foto Full Bukti (`Foto Bukti Mahasiwa MIPA Responden lain.jpeg`): Tim berjaket PTI mewawancarai mahasiswa FMIPA di luar gedung.",
        photoStatusNote:
          "Status Bukti Lengkap: Foto full dokumentasi lapangan + rekaman audio verbatim `Responden 2 MIPA.mp3` terlampir.",
        verbatimQuote:
          "Kadang telat terus mendadak ada perubahan jadwal atau kelas... pernah udah diganti hari, terus aku tuh kelasnya nggak dapat kelas. Pengen fitur foto tugas langsung dijadikan dokumen biar nggak pindah-pindah aplikasi kirim ke SIPEJAR.",
        keyFindings: [
          "Mengonfirmasi perubahan jadwal mendadak hingga kasus pergantian hari kuliah namun ruangan kelas belum tersedia (menghambat kegiatan belajar).",
          "Pengumpulan tugas masih berpindah-pindah antar kamera HP, aplikasi konversi PDF, Google Drive, dan SIPEJAR.",
          "Menilai integrasi ujian terkunci + pengumpulan tugas + jadwal dalam satu portal sangat membantu (50-50 setuju untuk menjaga kemurnian hasil ujian tanpa menyontek).",
        ],
      },
      {
        respondent: "Dr. Cahyo Aji Hapsoro, M.Si.",
        background: "Lektor · Kepala Laboratorium Fisika FMIPA UM (NIP 198805282022031004 · NIDN 28058808)",
        interviewer: "Tim Riset Kelompok 4 · Dokumentasi Profil Kepala Lab (`cahyo.ajihapsoro.fmipa@um.ac.id`)",
        methodAndDuration: "Validasi konteks Kepala Lab Fisika UM & bidang keahlian (Geophysics & Computational Modeling)",
        photoFull: "/images/evidence/portrait/pak-cahyo-profil-card.jpg",
        photoFullCaption:
          "Kartu Profil Resmi FMIPA UM: Dr. Cahyo Aji Hapsoro, M.Si. — Lektor, NIP 198805282022031004, NIDN 28058808, Kepala Lab Fisika UM.",
        photoPortrait: "/images/evidence/portrait/pak-cahyo-lab.jpg",
        photoPortraitCaption: "Preview / Profil Resmi Kepala Lab Fisika UM (`Foto dosen Dr.-Cahyo-Aji-Hapsoro-M.Si Kepala Lab.jpg`).",
        photoStatusNote:
          "Status Bukti: Profil resmi FMIPA & foto Kepala Lab terlampir lengkap; rekaman suara wawancara terpisah tidak tersimpan di folder arsip lokal (kebutuhan laboratorium dipetakan bersama temuan praktikan Rauli).",
        verbatimQuote:
          "Catatan Transparansi Riset: Rekaman audio/transkrip lisan terpisah Bapak Dr. Cahyo Aji Hapsoro tidak tersimpan dalam folder berkas; peran beliau sebagai Kepala Lab Fisika UM mengonfirmasi urgensi Kalender Lab Terpusat & Log Kalibrasi Praktikum pada MIPA Connect.",
        keyFindings: [
          "Identitas resmi terverifikasi: Lektor (NIP 198805282022031004, NIDN 28058808) & Kepala Lab Fisika UM dengan keahlian Geophysics, Computational Geophysics, Modeling and Inversion, Magnetotelluric, TDEM.",
          "Menjadi rujukan struktur tata kelola peminjaman laboratorium Fisika serta sinkronisasi kalibrasi instrumen praktikum (±18–20% deviasi alat yang dikeluhkan praktikan Fisika).",
          "Memvalidasi penempatan modul Kalender Ruang & Lab B21/B22 beserta tombol Look-Back LB-4 alternatif jadwal praktikum pada portal MIPA Connect.",
        ],
      },
      {
        respondent: "Ibu Ratih Tetiana R",
        background: "Dosen / Staf Pelayanan Bagian Kosek FMIPA UM",
        interviewer: "Lisa Rukmana Nur Indriana",
        methodAndDuration: "Wawancara tatap muka langsung di meja pelayanan kantor FMIPA (Foto Full & Preview terlampir)",
        photoFull: "/images/evidence/full/mipa-ratih-full.jpg",
        photoFullCaption:
          "Foto Full Bukti (`Foto Bukti Retih Retiana.jpeg`): Lisa mewawancarai Ibu Ratih Tetiana R di ruang kantor dengan papan nama meja 'Ratih Tetiana R · Ready to serve you'.",
        photoPortrait: "/images/evidence/portrait/bu-ratih-kosek.jpg",
        photoPortraitCaption: "Preview / Profil Narasumber (`Retih Retiana Dosen Bagian Kosek.jpeg`).",
        photoStatusNote:
          "Status Bukti: Foto penuh bersama pewawancara (Lisa) + preview profil terlampir; catatan audio lisan lengkap tidak tersimpan di folder lokal dan dijadwalkan untuk validasi skrip pada pengujian Bab 5.2.",
        verbatimQuote:
          "Catatan Transparansi Riset: Bukti foto pertemuan langsung di ruang pelayanan/kosek FMIPA telah terdokumentasi bersama Lisa ('Ratih Tetiana R · Ready to serve you'), melengkapi dasar perancangan Console Layanan & Persuratan sebelum uji usability lapangan.",
        keyFindings: [
          "Mengonfirmasi keberadaan kanal pelayanan administrasi/kosek FMIPA sebagai ujung tombak penanganan surat mahasiswa dan alur layanan meja staf.",
          "Menjadi landasan pembaruan desain Console Pelayanan & Disposisi Surat 4-Tahap Auto-Sync (Look-Back LB-2) agar staf dapat mengembalikan kolom revisi tanpa memaksa mahasiswa mengulang pengajuan.",
          "Keterbatasan berkas: file audio lisan wawancara Ibu Ratih tidak tersimpan pada folder kerja sehingga validasi kuantitatif beban antrean dicantumkan pada skenario Bab 5.2.",
        ],
      },
    ],
    secondaryCollection: [
      "Audit langsung website akademik FMIPA pada viewport mobile 360px–390px: tercatat pelanggaran keterbacaan (<12px mikroteks), horizontal overflow, serta menu drawer yang menimpa teks isi.",
      "Benchmarking standar Enterprise UI/UX (`malvin-design-dev/figma-design-skill` & `ui-ux-pro-max-skill`) dan studi komponen Dribbble Academic Bento Dashboard untuk menetapkan arsitektur token 2-lapis serta alur tombol Flow -> End Goal.",
    ],
    competitiveAnalysis: [
      {
        platform: "Website Resmi FMIPA & SIAKAD Mobile Eksisting",
        strength: "Menyediakan direktori informasi formal departemen, format berkas resmi, & autentikasi kampus.",
        criticalGap:
          "Tidak responsif di HP (scroll horizontal, mikroteks <12px, menu overlay menutup isi); status surat daring membeku di label 'diproses'; belum memberi notifikasi rotasi Wadek.",
        ourDifferentiation:
          "Desain Mobile-First Bento 390×844 >=14px bebas overflow + Desktop Full HD 1920×1080, Resi 4-Tahap Auto-Sync Wadek, & LB-2 revisi utuh.",
      },
      {
        platform: "Grup WhatsApp Angkatan + Instagram + Google Form Ruang",
        strength: "Pembaruan jadwal cepat dibaca harian dan terhubung dengan admin departemen.",
        criticalGap:
          "Jadwal H-3/H-1 mudah tertimbun pesan chat; pengisian G-Form ruang butuh menunggu balasan email manual dan tidak mendeteksi jadwal bentrok.",
        ourDifferentiation:
          "Beranda Satu Pintu H-1 ber-countdown, Kalender Ruang B21 Real-Time dengan Look-Back LB-4 alternatif ruangan gedung sama.",
      },
      {
        platform: "PhET Terpisah + Ujian Kertas + Aduan EMF/DMF",
        strength: "PhET efektif memvisualkan konsep Fisika Modern bila dibuka tersendiri.",
        criticalGap:
          "Tidak menyambung ke pencatatan deviasi alat lab ±18–20%; ujian kertas rawan kecurangan; aduan proyektor ungu/AC tak langsung ke pelaksana Tendik.",
        ourDifferentiation:
          "Hub PhET Split Canvas + grafik deviasi & Mode Locked Exam anti keluar tab, plus Tiket Foto B21 langsung ke Console Tendik SLA.",
      },
    ],
    affinityClusters: [
      {
        cluster: "1. Sentralisasi Jadwal H-1, Materi & Simulasi Lab (F0 · F1 · F6)",
        frequencyTag: "Keresahan Harian",
        points: [
          "Beranda Satu Pintu menampilkan pengingat kuliah/ujian H-1 ber-countdown tanpa perlu mengecek tiga grup WhatsApp.",
          "Hub PhET menyandingkan grafik osilasi/ralat ±18.4% dengan foto lab optik serta mode Locked Exam anti pindah tab.",
        ],
      },
      {
        cluster: "2. Transparansi Surat, Auto-Sync Wadek, Ruang & Kuota (F2–F5)",
        frequencyTag: "Bottleneck Administrasi",
        points: [
          "Stepper Resi 4-Tahap (#FMIPA-2026-084) + Auto-Sync Plt. Wadek I + Look-Back LB-2 mencegah ketik ulang surat.",
          "Kalender Ruang B21 real-time (LB-4 alternatif ruangan) & Matriks Kuota Dospem x/5 (LB-3 serumpun 3/5).",
        ],
      },
      {
        cluster: "3. Desain Bento Mobile-First, Bukti Foto & Console Tendik (F7–F10)",
        frequencyTag: "Kualitas Sarana & UX",
        points: [
          "Layout Mobile Bento 390×844 & Website Portal 1920×1080 dengan kontras WCAG AAA/AA terukur dan bebas mikroteks.",
          "Tiket laporan proyektor ungu/AC/alat lab berfoto nyata masuk langsung ke Console Tendik Ibu Ratih / Lab Dr. Cahyo (SLA < 2 jam) + Banding SLA.",
        ],
      },
    ],
    observationInsights: [
      "Mahasiswa tidak kekurangan sumber informasi, melainkan lelah menggabungkan informasi yang terpecah di WA, IG, link G-Drive, dan web yang rusak di mobile.",
      "Pengulangan pekerjaan adalah pemicu frustrasi paling berat: surat RAP harus diketik ulang saat Wakil Dekan berotasi, dan form peminjaman diulang bila ruangan penuh.",
      "Di ruang praktikum & ujian, integrasi alat visual (PhET), catatan galat alat lab ±18%, serta mekanisme pengawasan ujian dan pelaporan fasilitas berfoto muncul langsung dari keluhan autentik responden.",
    ],
    observationOutcome:
      "Akar masalah mahasiswa FMIPA bukanlah kurangnya peraturan, melainkan ketiadaan visibilitas status dan jalur pemulihan (Look-Back) saat terjadi anomali di lapangan—seperti pergantian Wakil Dekan yang tidak sinkron, kuota pembimbing 5/5 tanpa jalur alternatif, serta website kampus yang patah di layar smartphone.",
    povHmwList: [
      {
        userPersona: "Mahasiswa Fisika & Bioteknologi FMIPA (Rauli '25 & Arkan '24)",
        need: "Mendapat pengumuman jadwal H-1 dalam satu layar mobile yang lega, melacak posisi surat beserta nama Wadek aktifnya, mengecek kuota dospem real-time, serta mengakses PhET/ujian & lapor kerusakan ruang secara langsung.",
        insight: "Mahasiswa membuang waktu memantau grup WA/IG terpecah, mengulang cetak surat saat pejabat berganti, dan kehilangan kepercayaan karena aduan proyektor/AC tak kunjung terpantau.",
        hmw: "Bagaimana kita merancang satu ekosistem portal Mobile & Desktop yang memetakan setiap aksi pengguna menjadi alur terprediksi lengkap dengan jalur Look-Back pemulihan kesalahan?",
        researchQuestion:
          "Arsitektur antarmuka, komponen status, dan alur tombol-ke-tujuan seperti apa yang menghilangkan mikroteks HP, mencegah pengulangan ketik saat revisi/rotasi pejabat, serta mempercepat tindak lanjut laporan fasilitas ke tendik?",
      },
      {
        userPersona: "Kepala Lab Fisika & Pelayanan Kosek FMIPA (Dr. Cahyo Aji Hapsoro & Ibu Ratih Tetiana R)",
        need: "Menerima berkas surat bersih tanpa bolak-balik revisi manual serta memperoleh bukti foto dan kode ruang pasti atas laporan kerusakan proyektor/kursi/AC.",
        insight: "Tanpa tiket terstruktur dan Auto-Sync pejabat, beban pertanyaan manual mahasiswa menumpuk dan perbaikan sarana B21 kehilangan prioritas SLA.",
        hmw: "Bagaimana kita memampukan Tendik memverifikasi surat atau mengembalikan revisi LB-2 tanpa menghilangkan lampiran serta memproses tiket kerusakan berfoto di bawah SLA 2 jam?",
        researchQuestion: "Indikator antrean dan umpan balik status apa yang dibutuhkan antarmuka Console Tendik agar SLA persuratan dan sarana transparan bagi kedua belah pihak?",
      },
    ],
    dataLimitations: [
      "Seluruh foto dokumentasi lapangan dari folder `Foto/` kini telah dipilah dan dilampirkan menurut kategori Foto Full Bukti (Rauli, Arkan, Mahasiswa Matematika, Ibu Ratih) vs Preview/Profil (Dr. Cahyo Aji Hapsoro Kepala Lab, Ibu Ratih, Rauli, Arkan).",
      "Kejujuran Arsip Rekaman: Audio verbatim Rauli (`Rekaman baru 114.m4a`), Arkan (`Responden 2.m4a`), dan Mahasiswa Matematika (`Responden 2 MIPA.mp3`) tersimpan lengkap; sedangkan dokumentasi Dr. Cahyo Aji Hapsoro & Ibu Ratih Tetiana R tervalidasi lewat kartu profil/foto tatap muka tanpa file audio lisan terpisah di folder kerja.",
      "Hasil yang ditampilkan di Bab 5 saat ini sebatas verifikasi kesiapan prototipe Figma & perbaikan internal tim — uji usability ke mahasiswa/tendik belum dijalankan.",
    ],
    researchBoardFigure: {
      figureNumber: "Gambar 3.1",
      title: "Board Riset UCD, Kutipan Wawancara, Persona & Keterlacakan P1–P10 -> F0–F10 (Figma Page 01)",
      caption:
        "Rangkuman visual lengkap 9 temuan Rauli, 5 temuan Arkan, temuan 3 Mhs Matematika '25, matriks traceability P1–P10 -> F0–F10, & peran Dr. Cahyo + Ibu Ratih.",
      image: "/images/mipa/01_riset_ucd.png",
      specTag: "Page 01 · Riset UCD",
    },
  },
  bab4Solution: {
    scopeExclusions: [
      {
        excludedFeature: "Menulis Ulang Database Induk SIAKAD & Pembayaran UKT",
        reason:
          "MIPA Connect diposisikan sebagai Portal Layanan Akademik & Lab Satu Pintu berbasis SSO UM, bukan duplikasi sistem keuangan/KRS inti SIAKAD.",
      },
      {
        excludedFeature: "Forum Chat Bebas Mirip Grup WhatsApp Massal di Dalam Portal",
        reason:
          "Menghindari kembalinya masalah informasi H-1 yang tenggelam dalam obrolan panjang; pengumuman dikunci dalam Papan Pengumuman H-1 Terstruktur.",
      },
      {
        excludedFeature: "Pemilihan Dosen Pembimbing Tanpa Batas Kuota & Jalur Serumpun",
        reason:
          "Ditolak untuk menghentikan fenomena 'kabar burung' 11 pendaftar pada kuota 5; diganti batas keras 5/5 yang langsung mengarahkan ke serumpun 3/5 (LB-3).",
      },
      {
        excludedFeature: "Tiket Kerusakan Fasilitas Anonim Tanpa Foto / Kode Ruang",
        reason:
          "Menjaga kejelasan tindak lanjut teknisi & Tendik (temuan proyektor ungu R. B21-102) agar laporan tidak kabur atau duplikatif.",
      },
    ],
    sitemap: [
      {
        section: "00 · Gateway SSO & Switch Peran (F10)",
        route: "00a..00c /sso -> D00",
        children: [
          "Splash Hexa-Prism Center (Observatory Obsidian)",
          "Login SSO UM (Simpan NIM otomatis via LB-1)",
          "Switch Peran Instan: Mahasiswa <-> Tendik / Plt. Wadek",
        ],
      },
      {
        section: "Tab 1 · Beranda Satu Pintu & Jadwal H-1 (F0, F1)",
        route: "01 /beranda -> D01",
        children: [
          "Kartu Hero Live Fisika Kuantum Besok 08:00 WIB",
          "Grid Bento 2×2 Asimetris (Surat, Kuota, PhET, Lapor)",
          "Papan Pengumuman Satu Pintu Fakultas (Anti WA/IG)",
        ],
      },
      {
        section: "Tab 2 · Surat 4-Tahap, Pejabat & Ruang (F2, F3, F4)",
        route: "02..04c & D02..D03",
        children: [
          "Auto-Sync Pejabat Wadek (Dosen A -> Plt. Wadek I)",
          "Resi Paket 4-Tahap (#FMIPA-2026-084) + PDF QR Seal",
          "Kalender Ruang Lab B21 + LB-4 Alternatif B21-104",
        ],
      },
      {
        section: "Tab 3 · Akademik, Kuota Dospem & PhET Exam (F5, F6)",
        route: "03, 05a..05c, 06 & D04..D05",
        children: [
          "Matriks Kuota Dospem x/5 + LB-3 Serumpun (3/5)",
          "Hub PhET Gelombang Osiloskop & Log Ralat ±18.4%",
          "Mode Locked Exam (Countdown + Anti-Switch Tab)",
        ],
      },
      {
        section: "Tab 4 · Lapor Foto, Aspirasi & Console Tendik (F7–F9)",
        route: "07..08 & D06..D07",
        children: [
          "Bukti Foto Proyektor Ungu B21-102 + SLA < 2 Jam",
          "Papan Aspirasi Publik Dekanat (Anti Macet EMF/DMF)",
          "Console Antrean Kosek Ibu Ratih & Lab Dr. Cahyo: ACC, LB-2 & SLA <2j",
        ],
      },
    ],
    architectureFigure: {
      figureNumber: "Gambar 4.1",
      title: "Diagram Sitemap 5 Tab & User Flow Formal dengan 4 Look-Back LB-1..LB-4 (Figma Page 02)",
      caption:
        "Arsitektur lengkap Sitemap satu pintu beserta User Flow bersimbol Oval Start/End, Kotak Layar, Belah Ketupat Decision < >, dan 4 jalur Look-Back putus-putus merah (Sandi Salah LB-1, Revisi Surat LB-2, Kuota Dospem Penuh LB-3, dan Bentrok Ruang LB-4).",
      image: "/images/mipa/02_sitemap_userflow.png",
      specTag: "Page 02 · Sitemap & 4 Look-Back",
    },
    userFlow: [
      {
        id: "MC-1",
        kind: "Start",
        label: "Mulai & Booting Aplikasi MIPA Connect (00a -> 00c / D00)",
        detail: "Splash terpusat logo vektor Hexa-Prism menjalankan sinkronisasi awal jadwal H-1 dan status pejabat aktif.",
      },
      {
        id: "MC-2",
        kind: "Auth",
        label: "Login SSO UM (F10) — Mahasiswa / Dosen / Tendik",
        detail: "Identitas prodi & NIM terisi otomatis ke template surat tanpa mengetik ulang.",
        lookBackTo: "LB-1 (Sandi Salah): Kolom sandi saja yang dikosongkan; NIM dan pilihan peran tetap tersimpan aman.",
      },
      {
        id: "MC-3",
        kind: "Page",
        label: "Beranda Bento Jadwal H-1 & Pemilihan Layanan (01 / D01)",
        detail: "Menampilkan kuliah/ujian H-1 besok 08:00 di R. B21-102 serta 4 jalur layanan utama bebas mikroteks.",
      },
      {
        id: "MC-4",
        kind: "Decision",
        label: "Pengajuan Surat RAP (F3): Terjadi Rotasi Wadek?",
        detail: "Sistem memeriksa penandatangan resmi aktif sebelum surat masuk ke langkah kunci 2/4.",
        lookBackTo:
          "LB-2 (Revisi Berkas & Rotasi Pejabat): Bila Wadek berotasi ke Plt. atau ada berkas kurang, Auto-Sync memperbarui nama pejabat & mengembalikan ke Edit Draf tanpa menghapus lampiran PDF.",
      },
      {
        id: "MC-5",
        kind: "Decision",
        label: "Kuota Dospem (F5) atau Ruang Lab (F4): Slot Penuh / Bentrok?",
        detail: "Pengecekan batas keras 5 mahasiswa/dosen serta ketersediaan jam ruang B21 real-time.",
        lookBackTo:
          "LB-3 (Kuota 5/5 Penuh) & LB-4 (Bentrok Ruang): Sistem langsung memandu balik ke rekomendasi Dosen Serumpun (3/5) atau jam ruang kosong terdekat di gedung yang sama (B21-104).",
      },
      {
        id: "MC-6",
        kind: "Interaction",
        label: "Hub PhET (Ralat ±18.4%) + Locked Exam & Tiket Foto B21 (F6–F8)",
        detail: "Mahasiswa dapat menjalankan simulasi optik/ujian terkunci tab serta mengirim tiket kerusakan proyektor dengan lampiran foto nyata.",
      },
      {
        id: "MC-7",
        kind: "End",
        label: "PDF TTE QR Terbit / Ujian Tersubmit / ACC Console Tendik (04c / D07)",
        detail: "Mahasiswa memperoleh dokumen resmi berstempel Hexa-Prism Seal + QR, jawaban ujian aman, atau tindak lanjut Tendik SLA < 2 jam.",
      },
    ],
    designSystem: {
      conceptName: "Observatory Obsidian × Botanical Alabaster (30 Figma Variables · Enterprise v2)",
      conceptRationale:
        "Memadukan karakter laboratorium sains malam yang fokus (#062E22 Herbarium Obsidian) dengan permukaan ceramic alabaster terang (#F1F5F3) agar nyaman dibaca seharian di layar HP maupun monitor lab tanpa kelelahan mata atau mikroteks.",
      typography: [
        {
          role: "Display / Hero",
          font: "Space Grotesk (Bold 700)",
          spec: "36px–50px Desktop / 24px–28px Mobile · Tracking -0.03em memberi karakter sains modern yang khas.",
        },
        {
          role: "Heading & Body UI",
          font: "Plus Jakarta Sans (400–700)",
          spec: "14px–24px · Line-height 1.5 mengakhiri keluhan huruf kekecilan (mikroteks) pada layar smartphone.",
        },
        {
          role: "Telemetri & Resi Monospace",
          font: "JetBrains Mono (500–700)",
          spec: "11px–13px tabular-nums khusus kode resi #FMIPA-2026-084, ralat alat ±18.4%, kuota 3/5, & timer 00:44:58.",
        },
      ],
      colors: [
        {
          token: "green-900 · #062E22",
          name: "Herbarium Obsidian (Observatory Hero)",
          hex: "#062E22",
          tier: "Primary",
          usage:
            "Kontras utama kartu Hero Jadwal H-1, latar logo gelap, kanvas osiloskop PhET, pill sidebar desktop, serta toast feedback dengan rasio 14.12:1 terhadap hero-ink (#F8FAFC).",
        },
        {
          token: "green-800 · #0B6E4F",
          name: "Emerald Atelier (Primary Action CTA)",
          hex: "#0B6E4F",
          tier: "Primary",
          usage:
            "Satu tombol aksi komitmen utama per layar (Ajukan & Sinkron Pejabat, Kunci Slot 3/5, Submit Ujian) terikat penuh dengan kontras AA 6.25:1 pada teks putih.",
        },
        {
          token: "surface-alt · #F1F5F3 & surface · #FFFFFF",
          name: "Botanical Alabaster & Ceramic Light",
          hex: "#F1F5F3 / #FFFFFF",
          tier: "Surface",
          usage:
            "Kanvas UI terang berkarakter sejuk laboratorium dipadukan 4 Effect Style elevasi (Card Soft, Bento Float, Button Glow) serta zero unbound variables.",
        },
        {
          token: "warning / danger / info",
          name: "Amber Rotasi, Crimson LB & Azure PhET",
          hex: "#92400E / #B91C1C / #1D4ED8",
          tier: "Semantic",
          usage:
            "Status semantik terverifikasi AA/AAA untuk PejabatAccordion (Amber), Look-Back LB-1..LB-4 & Kuota 5/5 Penuh (Crimson), serta Lab PhET & Console Tendik (Azure).",
        },
      ],
      tokenSpecs: [
        {
          group: "Color (Brand & Surface)",
          primitiveToken: "herbarium-900 / hero-surface",
          semanticToken: "color.surface.observatory",
          componentUsage: "HeroJadwalCard, OscilloscopeCanvas, SidebarActiveRail",
          valueSpec: "#062E22 / #0A3D2E (hero-ink #F8FAFC)",
          wcagOrRule: "14.12:1 (AAA Pass) & 9.69:1 (mint)",
        },
        {
          group: "Color (Brand & Surface)",
          primitiveToken: "emerald-800 / emerald-600",
          semanticToken: "color.action.primary.default",
          componentUsage: "PrimaryCommitBtn (Ajukan Surat, Kunci Slot, Submit Ujian)",
          valueSpec: "#0B6E4F (White text #FFFFFF)",
          wcagOrRule: "6.25:1 (AA Pass, hampir AAA 7:1)",
        },
        {
          group: "Color (Brand & Surface)",
          primitiveToken: "alabaster-100 / ceramic-000",
          semanticToken: "color.bg.canvas / color.surface.card",
          componentUsage: "PageCanvas, BentoTile, ResiDocumentCard",
          valueSpec: "#F1F5F3 / #FFFFFF / ink #0F172A",
          wcagOrRule: "17.85:1 (AAA Pass)",
        },
        {
          group: "Color (Semantic Status)",
          primitiveToken: "amber-800 / amber-050",
          semanticToken: "color.status.warning.text / bg",
          componentUsage: "PejabatAccordion Rotasi Wadek, Peringatan Waktu Ujian",
          valueSpec: "#92400E di atas #FFFBEB (Dilarang putih/amber-solid!)",
          wcagOrRule: "6.84:1 (AA Pass) vs larangan #F59E0B 2.15:1 FAIL",
        },
        {
          group: "Color (Semantic Status)",
          primitiveToken: "crimson-700 / azure-700",
          semanticToken: "color.status.danger / info",
          componentUsage: "LookBackBanner LB-1..LB-4, Kuota 5/5 Penuh, Lab PhET",
          valueSpec: "#B91C1C (5.91:1) / #1D4ED8 (6.16:1)",
          wcagOrRule: "AA Pass + dipasangkan ikon SVG 2px",
        },
        {
          group: "Typography",
          primitiveToken: "Space Grotesk + Jakarta Sans + JetBrains Mono",
          semanticToken: "type.hero / type.body / type.telemetry",
          componentUsage: "Hero H1, Body Kartu Bebas Mikroteks, Resi #FMIPA & PhET ±18.4%",
          valueSpec: "36–50px Bold / 14–16px Regular / 11–13px Tabular Mono",
          wcagOrRule: "Memenuhi minimum >=14px mobile (solusi Arkan & Rauli)",
        },
        {
          group: "Spacing, Radius & Elevation",
          primitiveToken: "space.48 / card-soft / bento-float / btn-glow",
          semanticToken: "elevation.cardSoft / touch.minTarget",
          componentUsage: "iPhone 14 Top Notch Safe Area, Bento Grid, Primary CTA",
          valueSpec: "SafeArea 48px, CTA >= 46–48dp, y:4 blur:16 (6%) / y:10 blur:28 (12%)",
          wcagOrRule: "Lolos Touch Target >= 44/48dp & 0px horizontal scroll",
        },
      ],
      nonColorCues: [
        {
          state: "Slot Dospem Tersedia (3/5) vs Penuh (5/5)",
          colorPair: "Hijau #0B6E4F vs Merah #B91C1C",
          nonColorMarker: "Progress bar kapasitas terisi eksplisit + angka rasio '3/5 Tersedia' vs badge '5/5 PENUH -> Alih LB-3'",
          whereUsed: "Halaman 03, 05a..05c, D01 KuotaMeterPanel",
        },
        {
          state: "Deteksi Rotasi Pejabat Wakil Dekan",
          colorPair: "Amber #92400E di atas #FFFBEB",
          nonColorMarker: "Ikon sinkronisasi melingkar + banner eksplisit 'Auto-Sync Aktif: Dosen A -> Plt. Wadek I'",
          whereUsed: "Halaman 02, 04a & D02 Surat RAP",
        },
        {
          state: "Look-Back Error Pemulihan (LB-1..LB-4)",
          colorPair: "Crimson #B91C1C di atas #FEF2F2",
          nonColorMarker: "Ikon tanda seru [!] + garis bingkai putus-putus khusus + tombol arah pemulihan utuh",
          whereUsed: "Page 02 Diagram + Layar SSO, Surat, Dospem, Ruang",
        },
      ],
      buttons: [
        {
          variant: "Primary Button",
          appearance: "Solid Emerald #0B6E4F + Effect Button Glow, Radius 12–14px, Tinggi >= 46–48dp",
          role: "Memicu aksi akhir paling menentukan pada layar (Ajukan Surat -> Resi 4/4 -> PDF QR Sah; Kunci Slot Dospem; Submit Locked Exam).",
          exampleLabel: "Ajukan & Kunci Surat (4 Tahap)",
        },
        {
          variant: "Secondary Button",
          appearance: "Ceramic #FFFFFF, Border Strong #64748B, Teks #0F172A, Tinggi >= 44dp",
          role: "Aksi pendukung atau Look-Back non-destruktif seperti Revisi LB-2, Banding SLA, atau Switch Peran ke Console Tendik.",
          exampleLabel: "Kembalikan Revisi LB-2",
        },
        {
          variant: "Ghost / Utility Button",
          appearance: "Chip tint semantic (#FFFBEB Amber / #FEF2F2 Crimson / #EFF6FF Azure) + ikon SVG 2px",
          role: "Navigasi antar-modul Bento, pembuka Bottom Sheet Chat Tendik (09), serta pemicu Look-Back alternatif ruang B21-104.",
          exampleLabel: "Cari Alternatif Gedung Sama (LB-4)",
        },
      ],
      boardFigures: [
        {
          figureNumber: "Gambar 4.2",
          title: "Board 1 · Identitas Vektor Hexa-Prism (4 Varian Logo) & Media Kontekstual Riil",
          caption: "Transformasi placeholder 'Logo Menyusul' menjadi Logo Hexa-Prism editable plus fotografi nyata gedung FMIPA, proyektor ungu B21, & meja lab optik.",
          image: "/images/mipa/03_b1_brand_media.png",
          specTag: "Page 03 · Board 1 Brand",
        },
        {
          figureNumber: "Gambar 4.3",
          title: "Board 2 · Sistem 30 Token Warna, 3 Level Elevasi & Matriks WCAG 2.1 Otomatis",
          caption: "Kumpulan Figma Variables terukur otomatis termasuk menandai secara tegas pasangan terlarang (#F59E0B / putih = 2.15:1 FAIL).",
          image: "/images/mipa/03_b2_tokens_wcag.png",
          specTag: "Page 03 · Board 2 Tokens",
        },
        {
          figureNumber: "Gambar 4.4",
          title: "Board 3 · Skala Tipografi Trio, 8 Ikon SVG 2px (Zero Emoji) & SVG PhET / QR TTE",
          caption: "Menghapus emoji tidak konsisten menjadi set ikon SVG seragam 2px, tipografi >=14px, grafik gelombang ±18.4%, dan segel TTE.",
          image: "/images/mipa/03_b3_type_viz.png",
          specTag: "Page 03 · Board 3 Typography",
        },
        {
          figureNumber: "Gambar 4.5",
          title: "Board 4 · Kontrak Arsitektur Flow Button -> Validasi -> End Goal + Pratinjau",
          caption: "Setiap tombol aksi utama dipetakan lengkap dari pemicu, mekanisme validasi sistem, hingga hasil akhir nyatanya (FLOW 01–05).",
          image: "/images/mipa/03_b4_flow_buttons.png",
          specTag: "Page 03 · Board 4 Button Flow",
        },
      ],
    },
    lowFiWireframes: [
      {
        screen: "Page 04 · Wireframe Library Grayscale (17 Komponen)",
        stage: "Standar Komponen",
        structureNotes: [
          "Daftar state tombol Primer/Sekunder/Fokus/Disabled, input error Look-Back, dan AcademicCard monokrom.",
          "Menetapkan aturan tinggi tombol >= 44–48pt dan spacing 8-pt sebelum penerapan warna.",
        ],
      },
      {
        screen: "Page 05 · Booting, Auth SSO (LB-1) & Beranda Jadwal H-1",
        stage: "Tahap 1 · Gateway",
        structureNotes: [
          "Splash ber-anotasi di sisi kanan yang menjelaskan tujuan tiap layar dan target tombol.",
          "Menjaga NIM mahasiswa tidak terhapus bila salah memasukkan sandi (LB-1).",
        ],
      },
      {
        screen: "Page 06 · Surat 4-Tahap Auto-Sync Wadek (LB-2) & Ruang B21 (LB-4)",
        stage: "Tahap 2 · Administrasi",
        structureNotes: [
          "Kerangka Wizard Surat RAP dengan Accordion pejabat berotasi dan kalender ketersediaan ruang lab.",
        ],
      },
      {
        screen: "Page 07–08 · Kuota Dospem LB-3, Hub PhET, Lapor Foto & Tendik Console",
        stage: "Tahap 3–4 · Pembelajaran & SLA",
        structureNotes: [
          "Alur checkout kuota 4/4, Split Hub PhET + Locked Exam, hingga Console Kosek Ibu Ratih & Lab Dr. Cahyo.",
        ],
      },
    ],
    wireframeFigures: [
      {
        figureNumber: "Gambar 4.6",
        title: "Wireframe Library Grayscale & Komponen Fokus 2dp (Figma Page 04)",
        caption: "Kit monokrom resmi untuk memastikan keterbacaan struktur tombol, kartu resi, dan dropzone foto sebelum tahap Hi-Fi.",
        image: "/images/mipa/04_wireframe_lib.png",
        specTag: "Page 04 · Wireframe Kit",
      },
      {
        figureNumber: "Gambar 4.7",
        title: "Low-Fi Mobile 05 (Splash + Anotasi) & 07 (Kuota Dospem LB-3)",
        caption: "Kanvas Low-Fi 704×844 disertai kotak anotasi tujuan tugas, aturan safe-area, dan logika pemicu cabang gagal.",
        image: "/images/mipa/07_lowfi_dospem.png",
        specTag: "Pages 05 & 07 · Low-Fi",
      },
    ],
    interactiveStages: [
      {
        id: "jadwal",
        stageLabel: "FLOW 01 · Jadwal H-1 & Ruang",
        title: "Pusat Info Satu Pintu & Kalender Ruang B21",
        subtitle: "Menggantikan info H-3/H-1 yang tercecer di WA/IG serta peminjaman G-Form dengan Bento Observatory & Look-Back LB-4.",
        highlightBadge: "Bebas Mikroteks · 0px Overflow",
        fields: [
          { label: "Jadwal Besok Terkunci", value: "Fisika Kuantum · 08:00 WIB · Gedung SPA R. B21-102 (Sisa 12 Jam)" },
          { label: "Alternatif LB-4 Siap", value: "R. B21-104 (10:00–12:00) · Proyektor normal, data formulir utuh" },
          { label: "Tampilan Mobile & Web", value: "iPhone 14 (390×844 Safe-Area 48px) + Website Portal (1920×1080)" },
        ],
        actionLabel: "Kunci Alternatif R. B21-104",
        feedbackToast: "Slot Ruang B21-104 terkonfirmasi tanpa perlu mengisi Google Form ulang!",
      },
      {
        id: "surat",
        stageLabel: "FLOW 02 · Surat RAP & Wadek",
        title: "Resi 4-Tahap (#FMIPA-2026-084) + Auto-Sync Pejabat",
        subtitle: "Mengakhiri status buntu 'diproses' dan mencegah surat RAP diulang saat Wakil Dekan berotasi (Dosen A -> Plt. Wadek I).",
        highlightBadge: "Auto-Sync Wadek + Seal QR",
        fields: [
          { label: "Dokumen & Resi", value: "Surat Izin Lab & Penelitian · #FMIPA-2026-084" },
          { label: "Sinkronisasi Pejabat", value: "Auto-Sync Aktif: Dosen A -> Plt. Wadek I (Berkas Tetap Aman)" },
          { label: "End Goal Dokumen", value: "PDF TTE Sah dengan Logo Hexa-Prism Seal & QR Terverifikasi" },
        ],
        actionLabel: "Terbitkan & Unduh PDF Sah QR",
        feedbackToast: "Dokumen TTE #FMIPA-2026-084 terbit sah tanpa kehilangan berkas revisi LB-2!",
      },
      {
        id: "akademik",
        stageLabel: "FLOW 03 · Dospem, PhET & Exam",
        title: "Kuota Dospem Transparan (LB-3) & Split Hub PhET",
        subtitle: "Mencegah penumpukan pendaftar acak (5 vs 11) dan menyatukan kalibrasi ralat lab Fisika Modern ±18.4% dengan Locked Exam.",
        highlightBadge: "LB-3 Serumpun 3/5 · Anti Tab",
        fields: [
          { label: "Matriks Kuota Dospem", value: "Prof. Hendra (5/5 Penuh -> Alih LB-3) · Dr. M. Arif (3/5 Tersedia)" },
          { label: "Telemetri PhET", value: "Grafik Osiloskop & Meja Laser Optik · Deviasi Ralat Alat ±18.4%" },
          { label: "Locked Exam Guard", value: "Countdown 00:44:58 · Kunci Tab & Auto-Save Jawaban Aman" },
        ],
        actionLabel: "Kunci Slot 3/5 & Submit Ujian",
        feedbackToast: "Slot bimbingan Dr. M. Arif (3/5) terkunci & log jawaban ujian terverifikasi!",
      },
      {
        id: "fasilitas",
        stageLabel: "FLOW 04 · Lapor Foto & Tendik",
        title: "Tiket Foto Proyektor B21 & Console Tendik SLA < 2 Jam",
        subtitle: "Kendala proyektor bocor ungu/kuning, AC mati, & aspirasi EMF/DMF langsung masuk antrean Kosek (Ibu Ratih) disertai bukti foto.",
        highlightBadge: "Bukti Foto B21 -> SLA Tendik",
        fields: [
          { label: "Bukti Foto Terlampir", value: "Proyektor Ruang B21-102 Bocor Warna Ungu/Kuning (Foto Riil 36:5)" },
          { label: "Aspirasi Dekanat", value: "Usulan AC Ruang Bioteknologi & Kalibrasi Alat Kuantum Terpantau" },
          { label: "Console Tendik (Proto)", value: "Tiket #TKT-B21-09 Masuk Antrean · SLA Target < 2 Jam" },
        ],
        actionLabel: "Kirim ke Antrean Tendik & Banding",
        feedbackToast: "Tiket berfoto proyektor B21 siap ditindaklanjuti di Console Tendik (validasi Tendik menyusul)!",
      },
    ],
  },
  bab5Testing: {
    planningStatusHeadline:
      "STATUS: SEBATAS PERENCANAAN — AUDIT INTERNAL PROTOTIPE v2 & RENCANA UJI USABILITY (BELUM DIUJI KE RESPONDEN AKHIR)",
    planningStatusNote:
      "Sesuai batasan ruang lingkup proyek semester ini (perencanaan & kesiapan prototipe), MIPA Connect belum diujikan secara langsung ke responden mahasiswa FMIPA maupun staf Tendik. Bagian 5.1 mendokumentasikan audit QA internal tim di Figma (v1 -> v2), sedangkan Bagian 5.2 menyajikan protokol Rencana Pengujian Usability beserta skenario tanpa bias UI dan instrumen metrik Sauro & Lewis (2016).",
    evaluationApproach:
      "Audit internal yang telah dieksekusi mencakup verifikasi programatik dan inspeksi visual 17 tangkapan layar Figma v2 (`bUTR72oJgJ6G7YmZ3qM2dd`): memastikan seluruh 30 Variables warna terikat (`unboundVisibleUi: 0`), tidak ada navigasi rusak (`brokenSelfNav: 0`), mengecek keterbacaan kontras WCAG 2.1, serta memeriksa kerapian posisi elemen pada frame Mobile 390×844 dan Website Full HD 1920×1080.",
    readinessFindings: [
      {
        aspect: "Audit Internal Token, Kontras WCAG 2.1 & Nol Warna Lepas",
        result: "30 Variables aktif (unboundVisibleUi: 0); kontras 17.85:1 (ink/surface), 14.12:1 (Hero Obsidian), & 6.25:1 (Primary CTA).",
        status: "Audit Internal ✓",
      },
      {
        aspect: "Audit Internal 237 Reaksi Figma & 4 Jalur Look-Back",
        result: "237 prototype reactions pada 2 Flow Starting Points (Mobile Bento & Website Full HD) dengan brokenSelfNav = 0.",
        status: "Siap Diuji ✓",
      },
      {
        aspect: "Usability Testing Lapangan ke Mahasiswa & Validasi Tendik",
        result: "Belum dilaksanakan. Terjadwal dengan skenario SK-01..04 (Bagian 5.2) serta konfirmasi langsung staf Kosek Ibu Ratih & Kepala Lab Dr. Cahyo.",
        status: "RENCANA UJI",
      },
    ],
    iterations: [
      {
        title: "Iterasi Internal 1 · Perombakan Identitas Generik Menjadi Hexa-Prism Bento Observatory (v1 -> v2)",
        before:
          "Draf awal masih menggunakan kotak placeholder 'Logo Menyusul' bergaris putus-putus hijau, warna #126B3A seragam, emoji campur aduk, tanpa gambar konteks maupun pemetaan tujuan akhir tombol.",
        after:
          "Dibangun logo vektor asli 'Hexa-Prism & Orbital Nucleus' (4 varian), 30 Color Variables WCAG, foto konteks FMIPA/proyektor ungu/lab optik, ikon SVG 2px seragam, serta Board 4 'Flow Button -> End Goal'.",
        rationale: "Hasil audit desain internal mengacu standar `figma-design-skill` & `ui-ux-pro-max` sebelum rancangan dibawa ke uji pengguna.",
      },
      {
        title: "Iterasi Internal 2 · Perbaikan Tumpang-Tindih TopBar & Avatar Beranda Mobile (`01`)",
        before:
          "Pada render audit awal v2 Mobile `01 · Beranda`, `TopBar` melebar melewati batas 390px sehingga memotong sebagian avatar kanan dan kartu Hero menyentuh garis bawah judul.",
        after:
          "Lencana status dipadatkan ke Hero Bento, lebar `TopBar` dikunci 390×60px, avatar dirapikan ke 32×32px, dan posisi konten diturunkan ke `y: 114` (`09_m01_bento_home.png`).",
        rationale: "Temuan audit visual internal tim agar tipografi dan kontrol atas bebas terpotong di viewport smartphone.",
      },
      {
        title: "Iterasi Internal 3 · Perbaikan Crop Foto Dospem (`D01`), Floating Resi (`D00`), & Pill Sidebar (`D07`)",
        before:
          "Pada Portal Full HD v2, kartu `Kuota Dospem` di `D01` memotong bagian dada potret dosen, kartu `FloatingResi` menempel tepi kanan foto kampus, dan pill sidebar `D07` terlalu rapat.",
        after:
          "Diubah menjadi `KuotaMeterPanel` berkapasitas 5/5 vs 3/5 dengan avatar utuh 40px, jarak `FloatingResi` dilonggarkan 28px, dan pill `D07` dirapikan presisi di dalam rail 276px.",
        rationale: "Memenuhi standar komposisi foto dan ergonomi navigasi desktop 1920×1080.",
      },
      {
        title: "Iterasi Internal 4 · Penyempurnaan Oval Start/End & Label Panah Flowchart (`Page 02`)",
        before:
          "Oval `MULAI`, `TERBIT PDF`, `SELESAI` sempat terlalu sempit dan label pill `Dospem / Ruang` menyinggung kotak proses.",
        after:
          "Oval diberi padding horizontal 20px auto-width dan panjang segmen panah dilebarkan agar label duduk bersih di tengah.",
        rationale: "Menjaga standar diagram alir formal Bu Shofiyah agar mudah dibaca penguji.",
      },
    ],
    testPlan: {
      objectives: [
        "Menguji kemampuan mahasiswa menemukan jadwal kuliah H-1 dan mengajukan surat RAP ber-Auto-Sync Wadek tanpa bantuan fasilitator ('what user does, not what user says').",
        "Memverifikasi keefektifan Look-Back LB-2 (revisi tanpa ketik ulang), LB-3 (alih slot Dospem penuh 5/5 -> serumpun 3/5), dan LB-4 (ruang alternatif B21-104).",
        "Mengonfirmasi kesesuaian antarmuka Console Antrean SLA & Kalibrasi Lab bersama Kosek Ibu Ratih & Dr. Cahyo Aji Hapsoro.",
      ],
      participantStrategy:
        "Direncanakan melibatkan n = 5 mahasiswa FMIPA lintas departemen (Fisika, Biologi/Bioteknologi, Kimia, Matematika) ditambah konfirmasi alur kerja staf Kosek Ibu Ratih & Kepala Lab Dr. Cahyo pada tahap uji formatif awal (Bu Shofi Modul UT; `1 - (1 - p)^n`), dan diperbesar ke n >= 12 mahasiswa bila dilanjutkan ke pengukuran benchmark sumatif SUS (Sauro & Lewis, 2016).",
      thinkAloudRules: [
        "Fasilitator hanya membacakan Scenario cerita bebas label UI (tidak menyebut 'Bento', 'Auto-Sync', 'LB-3', atau 'Locked Exam').",
        "Peserta melakukan Think-Aloud (menyuarakan ekspektasi klik & kebingungan) sementara fasilitator mencatat titik macet dan waktu penyelesaian.",
        "Segala bentuk gangguan yang menyebabkan peserta harus mengulang ketik berkas dari awal langsung ditandai sebagai kegagalan Look-Back.",
      ],
      taskScenarios: [
        {
          id: "MC-SK1",
          internalTask: "Memeriksa jadwal kuliah esok hari dan mengajukan surat penelitian meski Wadek I sedang berotasi ke Plt.",
          userScenarioNoBias:
            "Besok Anda ada jadwal Fisika Kuantum pagi sekaligus butuh surat pengantar penelitian ke lab. Cek pukul dan ruang kuliah Anda besok, lalu ajukan surat tersebut meski minggu ini baru saja terjadi pergantian Wakil Dekan I.",
          targetOutcome: "Peserta menemukan jadwal 08:00 R. B21-102 lalu berhasil memproses surat hingga resi QR #FMIPA-2026-084 tanpa mengetik ulang.",
        },
        {
          id: "MC-SK2",
          internalTask: "Memilih dosen pembimbing saat kuota dosen pilihan pertama sudah penuh 5/5 (uji Look-Back LB-3).",
          userScenarioNoBias:
            "Anda ingin memilih Prof. Hendra sebagai pembimbing skripsi. Silakan buka layanan pembimbing dan selesaikan penguncian dosen yang topiknya serumpun apabila kuota beliau ternyata sudah penuh.",
          targetOutcome: "Peserta memahami badge 5/5 Penuh dan memanfaatkan arah balik sistem memilih Dr. M. Arif (3/5 Tersedia).",
        },
        {
          id: "MC-SK3",
          internalTask: "Membuka Hub simulasi PhET + perbandingan ralat lab dan mengaktifkan mode ujian aman.",
          userScenarioNoBias:
            "Saat praktikum Fisika Modern alat memberi hasil melenceng sekitar 18%, lalu dosen meminta kuis dikerjakan tanpa berpindah tab. Buka materi praktikum tersebut dan mulai pengerjaan kuisnya.",
          targetOutcome: "Peserta membuka grafik deviasi PhET & masuk ke mode ujian ber-timer tanpa bingung.",
        },
        {
          id: "MC-SK4",
          internalTask: "Melaporkan proyektor B21 yang warnanya rusak ungu/kuning dengan foto ke Tendik.",
          userScenarioNoBias:
            "Di ruang kuliah B21-102, proyektor memancarkan warna ungu sehingga materi tidak terbaca. Anda baru memotret layarnya. Kirimkan laporan kerusakan ini agar segera ditangani petugas kampus.",
          targetOutcome: "Peserta melampirkan bukti foto proyektor & memantau status antrean SLA menuju tim Tendik.",
        },
      ],
      plannedMetrics: [
        {
          isoPillar: "Effectiveness",
          metricName: "Task Completion & Look-Back Success Rate (%)",
          instrument: "Skor biner tuntas/gagal per skenario MC-SK1..4",
          targetBenchmark: ">= 85% tugas tuntas tanpa bantuan fasilitator & 0 pengulangan ketik",
          statisticalPlan: "Adjusted-Wald 95% CI (+2 sukses / +2 gagal) dan Exact/Mid-p Binomial terhadap threshold.",
        },
        {
          isoPillar: "Efficiency",
          metricName: "Time on Task & Recovery Time",
          instrument: "Catatan detik dari selesai baca skenario hingga End Goal PDF/Slot/Tiket",
          targetBenchmark: "MC-SK1 <= 95 dtk; alih kuota LB-3 <= 25 dtk",
          statisticalPlan: "Log-transform ln(t) -> Geometric Mean & 95% t-CI untuk n < 25 (Sauro & Lewis Bab 3).",
        },
        {
          isoPillar: "Satisfaction (Post-Task)",
          metricName: "Single Ease Question (SEQ 7-Poin)",
          instrument: "Skor 1–7 di akhir setiap skenario tugas",
          targetBenchmark: "Mean SEQ >= 5.6 / 7.0 per modul",
          statisticalPlan: "t-Confidence Interval (df = n - 1) & perbandingan antar tugas via One-Way ANOVA.",
        },
        {
          isoPillar: "Satisfaction (Post-Study)",
          metricName: "SUS Bahasa Indonesia + Sub-Skala Usable/Learnable",
          instrument: "10 item skala 1–5; audit khusus responden bila muncul gejala 3 'Ms'",
          targetBenchmark: ">= 74.1 (Grade B pada Curved Grading Scale Sauro-Lewis Tabel 8.5)",
          statisticalPlan: "One-sample t-test 1-arah terhadap norma global SUS 68.0 (n >= 12 saat uji sumatif).",
        },
      ],
      severityProtocol: [
        {
          level: "Critical",
          nielsenScale: "Skor 4 · Usability Catastrophe",
          actionRule: "Pengguna terjebak saat rotasi Wadek/kuota 5/5 atau kehilangan lampiran saat kembali halaman — wajib revisi segera.",
        },
        {
          level: "Serious",
          nielsenScale: "Skor 3 · Major Problem",
          actionRule: "Pengguna kesulitan membedakan Hub PhET dan Mode Ujian atau ragu apakah foto proyektor terkirim — perbaikan prioritas tinggi.",
        },
        {
          level: "Minor",
          nielsenScale: "Skor 1–2 · Cosmetic / Minor",
          actionRule: "Kejelasan label microcopy atau kontras badge sekunder — diperbaiki pada penyempurnaan Design System v2.1.",
        },
      ],
    },
  },
  penutup: {
    conclusion:
      "Perencanaan MIPA Connect v2 membuktikan bahwa penerapan siklus UCD secara disiplin—dimulai dari transkrip wawancara nyata mahasiswa Fisika & Bioteknologi, matriks keterlacakan P1–P10 -> F0–F10, Scope Restraint, Sitemap 5 Tab, User Flow dengan 4 jalur Look-Back (LB-1..LB-4), spesifikasi 30 Design Tokens WCAG 2.1, hingga prototipe Hi-Fi dual-platform—memberikan blueprint sistem akademik FMIPA yang matang dan siap diuji.",
    futureImpacts: [
      {
        horizon: "Efisiensi Administrasi Surat & Ketepatan Jadwal Mahasiswa",
        outcome:
          "Mahasiswa terbebas dari pengulangan pembuatan surat RAP akibat rotasi pejabat, hilangnya keterlambatan info perubahan jadwal H-1, serta berkurangnya antrean konfirmasi manual di loket Tata Usaha.",
        tiedFeature: "Beranda H-1 Satu Pintu, Resi 4-Tahap Auto-Sync Wadek (LB-2), & Kalender Ruang B21 (LB-4)",
      },
      {
        horizon: "Kualitas Praktikum Sains, Integritas Ujian & Respon SLA Sarana",
        outcome:
          "Asisten dan dosen dapat mengkalibrasi selisih alat praktikum (±18–20%) bersama PhET secara terpusat, menjaga integritas ujian lewat Locked Exam, serta mempercepat perbaikan proyektor/AC/kursi melalui bukti foto terarah ke Tendik.",
        tiedFeature: "Hub PhET Split Canvas + Locked Exam (F6) & Tiket Foto Console Tendik SLA < 2 Jam (F7–F9)",
      },
    ],
    nextSteps: [
      "Melampirkan dokumentasi foto bersama narasumber Rauli dan Arkan ke Lampiran B guna menyempurnakan keabsahan data wawancara.",
      "Melakukan uji operasional antarmuka Console SLA bersama Ibu Ratih Tetiana R (Kosek) & Dr. Cahyo Aji Hapsoro (Kepala Lab Fisika) sebelum rilis kampus.",
      "Menjalankan skenario uji MC-SK1..4 secara tatap muka bersama 5 mahasiswa FMIPA dan mengumpulkan skor SEQ serta SUS Bahasa Indonesia.",
    ],
    realWorldBoundaries: [
      "Integrasi SSO UM, sinkronisasi jadwal Siakad, dan tanda tangan QR elektronik (TTE) memerlukan izin API resmi dari pengelola TIK & Dekanat FMIPA UM.",
      "Kepatuhan SLA perbaikan < 2 jam pada Console Tendik sangat bergantung pada ketersediaan teknisi sarana di lapangan.",
    ],
  },
  references: [
    "Brooke, J. (1996). SUS: A 'quick and dirty' usability scale. In P. W. Jordan et al. (Eds.), Usability Evaluation in Industry (pp. 189–194). Taylor & Francis.",
    "British Design Council. (2005). Eleven lessons: Managing design in eleven global brands (Double Diamond framework). Design Council UK.",
    "International Organization for Standardization. (2018). Ergonomics of human-system interaction — Part 11: Usability (ISO 9241-11:2018).",
    "Kirana, C. (2024). Interaksi Manusia dan Komputer: Mastering UI/UX. Malang: Media Nusa Creative.",
    "Marcotte, E. (2010). Responsive Web Design. A List Apart.",
    "Nielsen, J. (1994). Enhancing the explanatory power of usability heuristics & Severity ratings. Nielsen Norman Group.",
    "Plattner, H. (2010). An Introduction to Design Thinking: Process Guide. Stanford d.school.",
    "Sauro, J., & Lewis, J. R. (2016). Quantifying the User Experience: Practical Statistics for User Research (2nd ed.). Morgan Kaufmann.",
    "Shofiyah, A. I. (2025). Modul Perkuliahan Desain UI/UX: Evaluasi dan Testing & Pedoman Struktur Laporan UCD. Universitas Negeri Malang.",
    "World Wide Web Consortium. (2023). Web Content Accessibility Guidelines (WCAG) 2.2. W3C.",
  ],
  appendices: [
    {
      id: "lampiran-a",
      title: "Lampiran A — Daftar Topik Panduan Wawancara Mahasiswa FMIPA",
      description: "Panduan wawancara semi-terstruktur yang dipakai Kelompok 4 ketika mewawancarai Rauli (Fisika '25) dan Arkan (Bioteknologi '24).",
      headers: ["Kode Topik", "Pertanyaan Inti Wawancara", "Konteks Temuan yang Digali"],
      rows: [
        ["T1 · Kanal Info", "Dari mana biasanya Anda memantau jadwal kuliah/ujian, revisi jadwal, & info lomba fakultas? Pernahkah tertinggal info?", "Fragmentasi WhatsApp H-3/H-1 vs Instagram departemen vs web."],
        ["T2 · Pengalaman Web Mobile", "Bagaimana kenyamanan membuka website resmi FMIPA dari HP terkait tata letak, menu, dan ukuran hurufnya?", "Layout terpotong horizontal, sidebar mengganggu, mikroteks <12px."],
        ["T3 · Surat & Pinjam Ruang", "Bagaimana alur pengajuan surat (RAP/izin) dan peminjaman ruang lab selama ini? Bagian mana yang paling lambat?", "Status membeku 'diproses', rotasi pejabat bikin ketik ulang, G-Form ruang."],
        ["T4 · Dospem, Lab & Fasilitas", "Kendala apa yang dialami saat pembagian Dospem, praktikum/PhET, ujian kelas, serta kondisi sarana (proyektor/AC/Wi-Fi)?", "Kuota 5 vs 11, alat lab ralat 18–20%, Locked Exam, proyektor ungu B21."],
      ],
    },
    {
      id: "lampiran-b",
      title: "Lampiran B — Rekam Transkrip & Status Foto Narasumber",
      description: "Catatan keaslian rekaman wawancara serta penandaan jujur bagian dokumentasi yang masih akan dilengkapi.",
      headers: ["Narasumber & Peran", "Bukti Audio / Berkas Tersedia", "Hasil Pilah Foto Dokumentasi (Full vs Preview)"],
      rows: [
        ["Rauli (Fisika '25 · Pewawancara: Najib)", "Audio `Rekaman baru 114.m4a` + `HASIL_WAWANCARA_FMIPA_Responden2_Rauli.txt`", "LENGKAP — Foto Full (`Foto Bukti Mhs Rauli.jpeg`) & Preview (`Foto Rauli.jpeg`)."],
        ["Arkan (Bioteknologi '24 · Fahmi, Hafidz, Lisa)", "Audio `Responden 2.m4a` (12:49) + `Transkrip_Wawancara_Responden_2_Arkan.pdf`", "LENGKAP — Foto Full (`Foto Bukti Mhs Arkan.jpeg`) & Preview (`Arkan.jpeg`)."],
        ["3 Mahasiswa Matematika FMIPA '25", "Audio verbatim `Responden 2 MIPA.mp3` (7:37) wawancara Lisa/Hafidz/Najib", "LENGKAP — Foto Full (`Foto Bukti Mahasiwa MIPA Responden lain.jpeg`)."],
        ["Dr. Cahyo Aji Hapsoro, M.Si. (Kepala Lab Fisika UM)", "Kartu Profil Resmi FMIPA (NIP 198805282022031004 / NIDN 28058808) tanpa file audio lokal", "PREVIEW / KARTU RESMI — Foto Kepala Lab (`Foto dosen Dr.-Cahyo-Aji-Hapsoro-M.Si Kepala Lab.jpg`) + Kartu Profil FMIPA."],
        ["Ibu Ratih Tetiana R (Bagian Kosek FMIPA UM)", "Pertemuan langsung bersama Lisa (`Ratih Tetiana R · Ready to serve you`), tanpa file audio lokal", "LENGKAP — Foto Full (`Foto Bukti Retih Retiana.jpeg`) & Preview (`Retih Retiana Dosen Bagian Kosek.jpeg`)."],
      ],
    },
    {
      id: "lampiran-c",
      title: "Lampiran C — Spesifikasi 4 Aturan Look-Back (LB-1..LB-4) & Logika Akademik",
      description: "Aturan pencegahan error dan pemulihan alur yang menjadi syarat wajib diagram User Flow Ibu Shofiyah.",
      headers: ["Kode Aturan", "Pemicu Keputusan (Decision Node)", "Mekanisme Pemulihan Tanpa Hilang Data"],
      rows: [
        ["LB-1 · SSO Auth", "Kata sandi SSO salah atau sesi kedaluwarsa saat masuk", "Hanya mengosongkan kolom sandi; NIM & peran aktif tetap terkunci aman."],
        ["LB-2 · Revisi Surat", "Wadek berotasi (Dosen A -> Plt. Wadek I) atau revisi berkas Tendik", "Auto-Sync nama penandatangan & kembali ke edit kolom kurang dengan PDF lampiran utuh."],
        ["LB-3 · Kuota Dospem", "Dosen pembimbing pilihan sudah penuh 5/5 mahasiswa", "Tidak membuang pilihan mahasiswa secara acak; langsung mengarahkan ke serumpun 3/5."],
        ["LB-4 · Ruang B21", "Jam pemakaian ruang B21-102 bentrok jadwal kuliah/praktikum", "Menyorot jam kosong atau ruang se-gedung terdekat (B21-104) dengan detail acara utuh."],
      ],
    },
    {
      id: "lampiran-d",
      title: "Lampiran D — Lembar Observasi Kosong & Kuesioner SUS Siap Uji (Belum Dijalankan)",
      description: "Instrumen evaluasi resmi menurut Modul Bu Shofi & Sauro-Lewis (2016) yang siap dicetak/dibagikan ketika uji lapangan dilakukan.",
      headers: ["Item / Metrik", "Pertanyaan / Kriteria Pengamatan Siap Pakai", "Status Pelaksanaan"],
      rows: [
        ["Observasi MC-SK1..4", "Catat: Sukses Mandiri (0/1), Detik Penyelesaian, Salah Klik, Keberhasilan Look-Back, & Skor SEQ (1–7)", "Kosong (Menunggu Uji Pengguna)"],
        ["Kuesioner SUS Item Ganjil (1,3,5,7,9)", "Frekuensi pakai, kemudahan fitur bento/resi, integrasi modul, cepat dipelajari, & percaya diri memakai MIPA Connect", "Kosong (Target Mean >= 68 / Grade B >= 74.1)"],
        ["Kuesioner SUS Item Genap (2,4,6,8,10)", "Kerumitan tak perlu, butuh bantuan teknis (Learnable), inkonsistensi antar layar, rasa canggung, & perlu banyak belajar dulu", "Kosong (Wajib audit 3 'Ms' setelah terkumpul)"],
      ],
    },
  ],
};
