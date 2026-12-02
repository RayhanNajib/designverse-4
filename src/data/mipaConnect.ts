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
    "https://www.figma.com/proto/bUTR72oJgJ6G7YmZ3qM2dd?page-id=1%3A9&node-id=44-800&starting-point-node-id=44%3A800",
  figmaNote:
    "Prototipe v2 Lengkap (Brand Hexa-Prism, 30 Token Variables, 9 CompSets, 29 Mobile Bento 390×844 & 8 Portal Web Full HD 1920×1080 · 237 Reaksi Interaktif) aktif di Figma.",
  heroSummary:
    "MIPA Connect merombak total fragmentasi layanan FMIPA UM (jadwal H-1 mendadak di grup WA, tautan IG terpencar, web mobile mikroteks terpotong, surat membeku tanpa kejelasan rotasi Wadek, serta aduan proyektor/alat lab ralat ±18%) menjadi satu portal Bento Observatory responsif di HP (390×844) dan Desktop Full HD (1920×1080).",
  personas: [
    {
      roleTag: "PERSONA 1 · PRIMER",
      name: "Rauli (Mahasiswa Fisika FMIPA '25)",
      profile: "Praktikan Lab Fisika Modern/Kuantum & mahasiswa aktif reguler.",
      painSummary:
        "Kewalahan memantau jadwal H-3/H-1 dari WA & IG, terganggu website FMIPA yang terpotong di HP, bingung surat online hanya tertulis 'diproses', frustrasi alat praktikum selisih 18–20% terhadap simulasi PhET, serta terganggu proyektor B21 bocor ungu/kuning & izin WC saat ujian.",
      goal:
        "Satu portal dengan jadwal H-1 terverifikasi, resi surat 4 tahap, simulasi PhET terintegrasi Mode Locked Exam, dan form foto kerusakan ruang langsung ke tendik.",
      avatar: "/images/portrait-najib.jpg",
    },
    {
      roleTag: "PERSONA 2 · PRIMER",
      name: "Arkan (Mahasiswa Bioteknologi FMIPA '24)",
      profile: "Aktivis organisasi/kegiatan mahasiswa yang rutin mengurus surat RAP & ruang.",
      painSummary:
        "Terhambat mengurus surat RAP saat terjadi rotasi Wakil Dekan (Dosen A ke Dosen B) tanpa info sistem sehingga harus mengulang dari awal, teks web FMIPA mikroskopis/ketutup overlay menu di HP, ruang panas tanpa AC, serta jalur aspirasi EMF/DMF terasa macet.",
      goal:
        "Auto-Sync nama Wadek/Plt aktif sebelum surat dicetak, tipografi mobile lega >=14px bebas overlap menu, peminjaman ruang cepat tanpa G-Form berulang, dan papan aspirasi terbuka.",
      avatar: "/images/portrait-hafidz.jpg",
    },
    {
      roleTag: "PERSONA 3 · PERSONA PROTO (PERLU KONFIRMASI TENDIK)",
      name: "Bu Retno (Tendik & Plt. Wadek I FMIPA)",
      profile: "Staf verifikator administrasi, penjadwal ruang B21, & tindak lanjut SLA fasilitas.",
      painSummary:
        "Menghadapi antrean mahasiswa bertanya status surat secara manual, ketidaksinkronan lampiran saat revisi berkas, serta laporan kerusakan proyektor/AC yang tidak disertai bukti foto dan nomor ruang yang pasti.",
      goal:
        "Console antrean SLA (< 2 jam), ACC / Revisi surat 1-klik tanpa menghilangkan berkas mahasiswa (Look-Back LB-2), dan tiket kerusakan berfoto siap eksekusi.",
      avatar: "/images/portrait-lisa.jpg",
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
      source: "Wawancara Arkan (12:49)",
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
      systemFlow: "Auto-Sync deteksi rotasi Wadek (Dosen A -> Plt. Wadek) -> Kunci Resi 4/4 (BEZIER 0.25s).",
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
      systemFlow: "Bu Retno klik ACC atau Kembalikan Revisi LB-2 (data & lampiran mahasiswa tetap utuh).",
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
      id: "ds-brand",
      category: "Design System",
      title: "03 · Brand Identity Hexa-Prism & Media Nyata",
      subtitle: "Logo vektor editable 4 varian (Splash, HeroDark, AppBar, Seal) + fotografi riil FMIPA & proyektor B21.",
      image: "/images/mipa/03_b1_brand_media.png",
      specTag: "Page 03 · Board 1",
    },
    {
      id: "ds-tokens",
      category: "Design System",
      title: "03 · 30 Color Variables, Elevation & Audit WCAG 2.1",
      subtitle: "Token 2-lapis Observatory Obsidian × Botanical Alabaster beserta uji kontras terhitung otomatis.",
      image: "/images/mipa/03_b2_tokens_wcag.png",
      specTag: "Page 03 · Board 2",
    },
    {
      id: "ds-type",
      category: "Design System",
      title: "03 · Tipografi Trio, Ikon 2px & Grafik PhET",
      subtitle: "Space Grotesk + Plus Jakarta Sans + JetBrains Mono, 8 ikon SVG konsisten, serta stempel QR TTE.",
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
      id: "sf-riset",
      category: "Sitemap & Wireframe",
      title: "01 · Board Riset UCD, Persona & Keterlacakan P1–P10",
      subtitle: "Sintesis 9 poin Rauli, 5 poin Arkan, matriks keterlacakan ke fitur F0–F10, dan Persona Proto Tendik.",
      image: "/images/mipa/01_riset_ucd.png",
      specTag: "Page 01",
    },
    {
      id: "sf-flow",
      category: "Sitemap & Wireframe",
      title: "02 · Sitemap 5 Tab & User Flow Formal (4 Look-Back)",
      subtitle: "Diagram flowchart vektor dengan cabang Decision < > dan 4 panah Look-Back merah putus-putus.",
      image: "/images/mipa/02_sitemap_userflow.png",
      specTag: "Page 02",
    },
    {
      id: "sf-wf",
      category: "Sitemap & Wireframe",
      title: "04 · Wireframe Library Grayscale & Low-Fi 704×844",
      subtitle: "17 komponen wireframe fokus ring 2dp + kanvas Low-Fi Mobile beranotasi Button Goal.",
      image: "/images/mipa/05_lowfi_mobile.png",
      specTag: "Pages 04–05",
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
      id: "web-d05",
      category: "Desktop Full HD",
      title: "D05 · Split Canvas Simulasi PhET & Ujian Terkunci",
      subtitle: "Gelombang osiloskop & ralat optik berdampingan dengan soal ujian yang terkunci anti-tab.",
      image: "/images/mipa/09_d05_phet_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "web-d07",
      category: "Desktop Full HD",
      title: "D07 · Console Antrean Tendik (Bu Retno Persona Proto)",
      subtitle: "KPI antrean SLA 1.8 jam, tombol ACC / Revisi LB-2, serta verifikasi foto proyektor B21.",
      image: "/images/mipa/09_d07_tendik_web.png",
      specTag: "Desktop 1920×1080",
    },
  ],
  bab1Overview: {
    summary:
      "MIPA Connect adalah platform portal akademik dan layanan lab terpadu berbasis User-Centered Design (UCD) untuk mahasiswa, dosen, dan tendik FMIPA Universitas Negeri Malang. Siklus perancangan lengkap mencakup Empathize (wawancara mendalam Fisika '25 & Bioteknologi '24), Define (Affinity Diagram, Persona, POV, HMW, RQ), Ideate & Architecture (Sitemap, User Flow 4 Look-Back, Wireframe Kit 17 komponen, Low-Fi beranotasi 29 Mobile + 11 Desktop), Prototype Hi-Fi v2 (Logo Vektor Hexa-Prism, 30 Tokens, 9 CompSets, 29 Mobile Bento 390×844 & 8 Portal Web Full HD 1920×1080 dengan 237 reaksi interaktif), hingga Testing & Iterasi visual.",
    duration: "8 Minggu (Riset Primer -> Low-Fi -> Rebrand & Overhaul Hi-Fi v2)",
    targetDevice:
      "Dual-Platform Terintegrasi: Mobile App (iPhone 14 · 390×844 · Safe-Area >= 48px) & Portal Website Full HD (1920×1080 Auto-Layout)",
    tools: [
      {
        name: "Figma Design System & Prototyping",
        purpose:
          "30 Variables, 8 Text Styles, 4 Elevation Effect Styles, Logo Hexa-Prism Vector, 29 Mobile + 8 Desktop screens, & 237 interaksi prototype",
      },
      {
        name: "Enterprise UX Skills (figma-design-skill & ui-ux-pro-max)",
        purpose:
          "Panduan Bento Observatory, nol emoji (ikon SVG 2px), kontrak Flow Button -> End Goal, & audit aksesibilitas WCAG 2.1",
      },
      {
        name: "Next.js + Tailwind CSS + python-docx",
        purpose:
          "Portofolio laporan web statis interaktif & penyusunan dokumen laporan resmi terstruktur Microsoft Word (.docx)",
      },
    ],
    teamRoles: [
      {
        member: "Muhammad Rayhan Najib",
        responsibility:
          "Pewawancara responden Fisika (Rauli), arsitektur Hub PhET + Locked Exam, portofolio Next.js, & sinkronisasi User Flow Look-Back",
      },
      {
        member: "Lisa Rukmana Nur Indriana",
        responsibility:
          "Pewawancara Bioteknologi (Arkan), sintesis Affinity Diagram, penyusunan Persona, POV, HMW, & Research Question",
      },
      {
        member: "Hafidz Qandis Fitrarobi",
        responsibility:
          "Perancangan Sitemap 5 tab, Resi Surat 4-Tahap (Auto-Sync Wadek), Matriks Ruang LB-4, & Console Banding SLA",
      },
      {
        member: "Muhammad Ali Fahmi",
        responsibility:
          "Audit tampilan mobile web FMIPA, perombakan Design System Hexa-Prism v2 (30 Tokens + Button Flow), & audit kontras WCAG 2.1",
      },
    ],
  },
  bab2Background: {
    contextParagraph:
      "Mahasiswa FMIPA UM menghadapi fragmentasi layanan akademik harian yang menguras waktu serta menurunkan kepastian proses. Informasi jadwal kuliah dan ujian sering baru diumumkan pada H-3 hingga H-1 lewat grup WhatsApp yang tertimbun, sementara website FMIPA eksisting mengalami kerusakan tampilan di layar HP (teks mikroteks, tabel terpotong kanan-kiri, menu menutupi layar). Pada administrasi, surat RAP tidak menunjukkan meja pejabat aktif sehingga rotasi Wakil Dekan memaksa mahasiswa mengetik ulang surat, kuota pembimbing penuh kabar burung, simulasi PhET terpisah dari lab riil (ralat ±18–20%), dan kerusakan ruang kuliah/proyektor tidak langsung sampai ke tendik.",
    painHighlights: [
      "Informasi jadwal kuliah/ujian H-3 hingga H-1 serta link pengumuman tersebar di grup WhatsApp, Instagram, dan web terpisah.",
      "Website FMIPA di ponsel menampilkan huruf mikroteks, scroll kanan-kiri terpotong, dan menu opsi yang menutupi seluruh layar.",
      "Surat online berhenti di status 'diproses' tanpa kejelasan meja pejabat; rotasi Wakil Dekan (Dosen A ke B) memaksa pengetikan ulang surat RAP.",
      "Peminjaman ruang manual via Google Form + tunggu email; perebutan kuota Dospem 5 vs 11 pendaftar acak; alat lab selisih 18–20%, ujian rawan izin WC, serta proyektor ungu & ruang panas tidak langsung masuk ke antrean tendik.",
    ],
    empathizeDefineDigest:
      "Dari sintesis Empathize (Rauli — Fisika '25 & Arkan — Bioteknologi '24) dan Define (POV, HMW, serta 10 poin keterlacakan P1–P10 -> F0–F10), solusi inti harus berupa portal Bento responsif satu pintu dengan kejelasan End-Goal di setiap tombol aksi: jadwal H-1 terverifikasi, resi surat 4-tahap ber-Auto-Sync pejabat + Look-Back LB-2, kuota Dospem berbatas adil (LB-3), Hub PhET + Locked Exam, dan pelaporan fasilitas berfoto langsung ke Console Tendik SLA.",
  },
  bab3Research: {
    primaryCollection: [
      {
        respondent: "Rauli",
        background: "Mahasiswa Fisika FMIPA UM · Angkatan 2025",
        interviewer: "Muhammad Rayhan Najib (Responden 2A)",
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
        background: "Mahasiswa Bioteknologi FMIPA UM · Angkatan 2024 (Durasi 12:49)",
        interviewer: "Muhammad Ali Fahmi, Hafidz Qandis, & Lisa Rukmana (Responden 2B)",
        keyFindings: [
          "Pengurusan surat RAP memakan waktu berhari-hari dan belum menyediakan timeline posisi tanda tangan Wakil Dekan.",
          "Saat membuka website FMIPA di ponsel, ukuran huruf sangat kecil (mikroteks) dan menu opsi menutupi area baca utama sehingga terasa kurang profesional.",
          "Mengalami langsung kasus rotasi pejabat (Dosen A digantikan Dosen B) tanpa pembaruan sistem sehingga dokumen surat RAP harus dibuat ulang dari nol.",
          "Proses peminjaman ruang lambat, kelas terasa panas tanpa AC, dan penyampaian aspirasi lewat EMF/DMF terasa belum langsung tersampaikan ke staf tendik pelaksana.",
          "Berharap antarmuka baru tampil unik, segar, dan tidak generik/monoton baik di desktop maupun HP.",
        ],
      },
    ],
    secondaryCollection: [
      "Audit langsung website akademik FMIPA pada viewport mobile 360px–390px: tercatat pelanggaran keterbacaan (<12px mikroteks), horizontal overflow, serta menu drawer yang menimpa teks isi.",
      "Benchmarking standar Enterprise UI/UX (`malvin-design-dev/figma-design-skill` & `ui-ux-pro-max-skill`) dan studi komponen Dribbble Academic Bento Dashboard untuk menetapkan arsitektur token 2-lapis serta alur tombol Flow -> End Goal.",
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
          "Tiket laporan proyektor ungu/AC/alat lab berfoto nyata (36:5) masuk langsung ke Console Tendik Bu Retno (SLA < 2 jam) + Banding SLA.",
        ],
      },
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
    ],
  },
  bab4Solution: {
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
          "Console Antrean Bu Retno (Persona Proto): ACC, LB-2 & Banding",
        ],
      },
    ],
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
        lookBackTo:
          "LB-1 (Sandi Salah): Kolom sandi saja yang dikosongkan; NIM dan pilihan peran tetap tersimpan aman.",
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
            "Kontras utama kartu Hero Jadwal H-1, latar logo gelap, kanvas osiloskop PhET, pill sidebar aktif desktop, serta toast feedback dengan rasio 14.12:1 terhadap hero-ink (#F8FAFC).",
        },
        {
          token: "green-800 · #0B6E4F",
          name: "Emerald Atelier (Primary Action CTA)",
          hex: "#0B6E4F",
          tier: "Primary",
          usage:
            "Satu tombol aksi komitmen utama per layar (Ajukan & Sinkron Pejabat, Kunci Slot 3/5, Submit Ujian) terikat pada variabel dengan kontras AA 6.25:1 pada teks putih.",
        },
        {
          token: "surface-alt · #F1F5F3 & surface · #FFFFFF",
          name: "Botanical Alabaster & Ceramic Light",
          hex: "#F1F5F3 / #FFFFFF",
          tier: "Surface",
          usage:
            "Kanvas UI Terang bernuansa sejuk laboratorium untuk keterbacaan tinggi di kelas dan lab, dipadukan 4 Effect Style elevasi (Card Soft, Bento Float, Button Glow).",
        },
        {
          token: "warning / danger / info",
          name: "Amber Rotasi, Crimson LB & Azure PhET",
          hex: "#92400E / #B91C1C / #1D4ED8",
          tier: "Semantic",
          usage:
            "Status semantik terverifikasi AA/AAA untuk PejabatAccordion (Amber), Look-Back LB-1..LB-4 & Kuota 5/5 Penuh (Crimson), serta modul Lab PhET & Console Tendik (Azure).",
        },
      ],
      buttons: [
        {
          variant: "Primary Button",
          appearance: "Solid Emerald #0B6E4F + Effect Button Glow, Radius 12–14px, Tinggi >= 46–48dp",
          role: "Memicu aksi akhir paling menentukan pada layar (Ajukan Surat -> Resi 4/4 -> PDF QR Sah; Kunci Slot Dospem; Submit Jawaban Locked Exam).",
          exampleLabel: "Ajukan & Kunci Surat (4 Tahap)",
        },
        {
          variant: "Secondary Button",
          appearance: "Ceramic #FFFFFF, Border Strong #64748B, Teks #0F172A, Tinggi >= 44dp",
          role: "Aksi pendukung atau Look-Back non-destruktif seperti Revisi LB-2, Banding SLA, Pratinjau Dokumen, atau Switch Peran ke Console Tendik.",
          exampleLabel: "Kembalikan Revisi LB-2",
        },
        {
          variant: "Ghost / Utility Button",
          appearance: "Chip tint semantic (#FFFBEB Amber / #FEF2F2 Crimson / #EFF6FF Azure) + ikon SVG 2px",
          role: "Navigasi antar-modul Bento, pembuka Bottom Sheet Chat Tendik (09), serta pemicu Look-Back alternatif ruang B21-104.",
          exampleLabel: "Cari Alternatif Gedung Sama (LB-4)",
        },
      ],
    },
    lowFiWireframes: [
      {
        screen: "Page 05 · Input, Booting & Auth SSO (7 Mobile 704×844 + 3 Desktop 1920×1080)",
        stage: "Tahap 1 · Gateway SSO + LB-1",
        structureNotes: [
          "Splash Intro/Booting/Ready dengan segel Hexa-Prism terpusat, diikuti Login SSO dan Beranda Jadwal H-1 / Empty State.",
          "Setiap papan Mobile disertai kolom Annotation 290px berisi tag BUTTON GOAL -> END OUTCOME.",
        ],
      },
      {
        screen: "Page 06 · Surat 4-Tahap, Pejabat & Ruang (5 Mobile + 2 Desktop Full HD)",
        stage: "Tahap 2 · Pengolahan Administrasi",
        structureNotes: [
          "Kerangka Wizard Surat RAP, Accordion Rotasi Wadek, Resi 4-step, Kalender Lab B21, & alternatif LB-4.",
          "Menghilangkan pola G-Form terputus & risiko surat diketik ulang.",
        ],
      },
      {
        screen: "Page 07 · Kuota Dospem 5/5, LB-3 & PhET Exam (9 Mobile + 3 Desktop)",
        stage: "Tahap 3 · Pembelajaran & Penjadwalan",
        structureNotes: [
          "Alur checkout 4/4 bertahap (LF-06a..d), Look-Back kuota penuh LB-3, dan split hub PhET + Locked Exam.",
        ],
      },
      {
        screen: "Page 08 · Lapor Foto B21, Tendik Console & Banding (8 Mobile + 3 Desktop)",
        stage: "Tahap 4 · Sarana & Verifikasi SLA",
        structureNotes: [
          "Kerangka upload bukti foto fasilitas, papan aspirasi EMF/DMF, antrean Tendik Bu Retno, dan Banding SLA 4 langkah.",
        ],
      },
    ],
    interactiveStages: [
      {
        id: "jadwal",
        stageLabel: "FLOW 01 · Jadwal H-1 & Ruang",
        title: "Pusat Info Satu Pintu & Kalender Ruang B21",
        subtitle:
          "Menggantikan informasi jadwal H-3/H-1 yang tercecer di WA/IG serta peminjaman ruang via G-Form dengan Bento Observatory & Look-Back LB-4.",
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
        subtitle:
          "Mengakhiri status buntu 'diproses' dan mencegah surat RAP diulang saat Wakil Dekan berotasi (Dosen A -> Plt. Wadek I Bu Retno).",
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
        subtitle:
          "Mencegah penumpukan pendaftar acak (5 vs 11) dan menyatukan kalibrasi ralat lab Fisika Modern ±18.4% dengan mode Locked Exam.",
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
        subtitle:
          "Kendala proyektor bocor ungu/kuning, AC mati, colokan rusak, & aspirasi EMF/DMF langsung masuk antrean Bu Retno disertai foto bukti.",
        highlightBadge: "Bukti Foto B21 -> SLA Tendik",
        fields: [
          { label: "Bukti Foto Terlampir", value: "Proyektor Ruang B21-102 Bocor Warna Ungu/Kuning (Foto Riil 36:5)" },
          { label: "Aspirasi Dekanat", value: "Usulan AC Ruang Bioteknologi & Kalibrasi Alat Kuantum Terpantau" },
          { label: "Console Tendik (Proto)", value: "Tiket #TKT-B21-09 Masuk Antrean · SLA Target < 2 Jam" },
        ],
        actionLabel: "Kirim ke Antrean Tendik & Banding",
        feedbackToast: "Tiket berfoto proyektor B21 masuk antrean Console Tendik (< 2 Jam SLA)!",
      },
    ],
  },
  bab5Testing: {
    evaluationApproach:
      "Evaluasi dilakukan secara komprehensif melalui audit struktural & visual langsung terhadap 9 halaman Figma (`bUTR72oJgJ6G7YmZ3qM2dd`): inspeksi 17 render audit v2 (Mobile `390×844` + Desktop Full HD `1920×1080`), pengecekan kontras WCAG 2.1, keterikatan 30 variabel token, serta verifikasi jalur navigasi 237 prototype reactions sebelum pengujian Usability (SUS >= 68) ke responden.",
    readinessFindings: [
      {
        aspect: "Integritas Token, Kontras WCAG 2.1 & Nol Warna Lepas",
        result:
          "30 Variables aktif (unboundVisibleUi: 0); kontras mencapai 17.85:1 (ink/surface), 14.12:1 (Obsidian Hero), dan 6.25:1 (Primary CTA).",
        status: "Lolos 100% WCAG",
      },
      {
        aspect: "Kelengkapan Interaksi Prototype & Keamanan Look-Back",
        result:
          "237 prototype reactions aktif pada 2 Flow Starting Points (Mobile Bento & Website Full HD) dengan brokenSelfNav = 0 dan 4 jalur Look-Back LB-1..LB-4.",
        status: "237 Reaksi Valid",
      },
      {
        aspect: "Keterlacakan 10 Masalah Riil Rauli & Arkan",
        result:
          "Seluruh 10 masalah (P1–P10 -> F0–F10) terpenuhi pada Mobile & Desktop, dengan Persona 3 (Bu Retno) ditandai eksplisit sebagai Persona Proto untuk validasi Tendik lanjutan.",
        status: "10/10 Terpetakan",
      },
    ],
    iterations: [
      {
        title: "Iterasi 1 · Perombakan Identitas Generik Menjadi Hexa-Prism Bento Observatory (v1 -> v2)",
        before:
          "Draf awal masih menggunakan kotak placeholder bertuliskan 'Logo Menyusul' dengan garis putus-putus hijau di dalam frame komponen, warna #126B3A seragam, tanpa gambar konteks atau penjelasan tujuan akhir tiap tombol.",
        after:
          "Diciptakan logo vektor asli 'Hexa-Prism & Orbital Nucleus' (4 varian bebas dashed outline), sistem token Herbarium Obsidian × Botanical Alabaster (30 variables), foto nyata kampus/proyektor ungu/lab optik, grafik SVG PhET & QR, serta Board 4 'Flow Button -> End Goal + Contoh Gambar'.",
        rationale:
          "Menjawab masukan pengguna dan standar enterprise `figma-design-skill` + `ui-ux-pro-max` agar MIPA Connect memiliki karakter unik, profesional, serta alur prototype terstruktur.",
      },
      {
        title: "Iterasi 2 · Perbaikan Tumpang-Tindih TopBar & Avatar Mobile Beranda (`01`)",
        before:
          "Pada render awal v2 Mobile `01 · Login SSO & Beranda Jadwal H-1`, `TopBar` melebar melewati batas `390px` sehingga memotong sebagian foto avatar di kanan dan kartu Hero menimpa garis bawah nama aplikasi.",
        after:
          "Lencana status disederhanakan ke dalam Hero Bento, lebar `TopBar` dikunci `390×60px`, avatar dirapikan ke `32×32px`, dan posisi konten digeser ke `y: 114` dengan verifikasi ulang screenshot `09_m01_bento_home.png`.",
        rationale:
          "Menjaga kerapian Safe-Area iPhone 14 dan memastikan tidak ada elemen visual yang terpotong di tepi layar smartphone.",
      },
      {
        title: "Iterasi 3 · Perbaikan Crop Foto Dospem (`D01`), Posisi Floating Resi (`D00`), & Pill Sidebar (`D07`)",
        before:
          "Pada Portal Full HD v2, kartu `Kuota Dospem` di `D01` memotong bagian dada potret dosen, kartu `FloatingResi` di `D00` menempel tepi kanan foto kampus, dan pill `Mode: Tendik` di sidebar `D07` sedikit terpotong.",
        after:
          "Kartu `Kuota Dospem` `D01` diubah menjadi `KuotaMeterPanel` (avatar utuh 40px + grafik kapasitas 5/5 merah vs 3/5 hijau), `FloatingResi` digeser berjarak 28px bersih di dalam hero, dan teks pill sidebar `D07` disesuaikan agar presisi di lebar rail `276px`.",
        rationale:
          "Mematuhi aturan `Imagery & Illustration` (subjek foto tidak boleh terpotong canggung) dan ergonomi sidebar Full HD `1920×1080`.",
      },
      {
        title: "Iterasi 4 · Penyempurnaan Oval Start/End & Label Panah Flowchart (`Page 02`)",
        before:
          "Oval `MULAI`, `TERBIT PDF`, `SELESAI` sempat terlalu sempit tanpa padding horizontal serta label pill `Dospem / Ruang` menyinggung kotak `Kuota Dospem`.",
        after:
          "Keempat oval Start/End diberi padding 20px horizontal auto-width dan jarak segmen panah dilebarkan sehingga pill label duduk tepat di tengah tanpa menabrak kotak proses.",
        rationale:
          "Memastikan diagram arsitektur Sitemap & User Flow dapat dibaca jelas sebagai dokumen standar UCD.",
      },
    ],
  },
  penutup: {
    conclusion:
      "Perombakan total MIPA Connect v2 membuktikan bahwa integrasi metodologi User-Centered Design (riset riil Rauli & Arkan), arsitektur pemulihan kesalahan (4 Look-Back LB-1..LB-4), serta sistem desain modern Bento Observatory mampu menyatukan jadwal kuliah, pelacakan surat ber-Auto-Sync Wadek, transparansi kuota Dospem, lab PhET + Locked Exam, hingga aduan foto tendik dalam satu pengalaman Mobile dan Desktop yang koheren.",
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
  },
};
