import type { CaseStudyReport } from "./reportTypes";

export const MUATIN_REPORT: CaseStudyReport = {
  slug: "muatin",
  name: "Muatin",
  tagline:
    "Platform digital transportasi dan logistik angkutan barang besar berbasis armada pick-up yang menghubungkan penyewa dengan pengemudi mitra lokal secara transparan, fleksibel, dan terjamin.",
  domainLabel: "Tema Industri · Logistik & Angkutan Pickup (Mobile & Full HD)",
  theme: "industri",
  logoReady: true,
  accentHex: "#B14612",
  accentLightHex: "#FEF0E9",
  accentTextClass: "text-orange-700",
  figmaUrl:
    "https://www.figma.com/proto/27vPMqE2WHDmyAxaqYftL6/MUATIN?page-id=136%3A2&node-id=138-2&starting-point-node-id=138%3A2",
  figmaDesignUrl: "https://www.figma.com/design/27vPMqE2WHDmyAxaqYftL6/MUATIN",
  figmaDesktopProtoUrl:
    "https://www.figma.com/proto/27vPMqE2WHDmyAxaqYftL6/MUATIN?page-id=262%3A486&node-id=262-487&starting-point-node-id=262%3A487&scaling=scale-down&content-scaling=fixed&device-frame=false",
  figmaNote:
    "Tahap Perencanaan & Prototipe Hi-Fi Siap Uji — 9 Halaman Figma (Logo Resmi M + Kotak Muatan, 24 Color Variables WCAG AA, 29 Mobile iPhone 14 390×844 & 8 Desktop Full HD 1920×1080 · 297 Reaksi Interaktif). Uji pengguna lapangan terjadwal pada tahap berikutnya.",
  heroSummary:
    "Muatin merancang solusi terstruktur atas kekacauan pemesanan pickup mahasiswa, UMKM, dan panitia acara: pengemudi telat malam, pungutan tambahan tunai Rp20.000+ di luar kesepakatan, notifikasi Multi-Order tertukar, ketiadaan foto ukuran bak, hingga perlindungan mitra pengemudi (potongan 22% transparan & Banding Online 4-tahap) pada antarmuka Mobile (390×844) dan Portal Desktop Full HD (1920×1080).",
  metadata: {
    course: "UI/UX Desain (User-Centered Design)",
    lecturer: "Shofiyah Al Idrus, S.Pd., M.Pd.",
    program: "S1 Pendidikan Teknik Informatika · Universitas Negeri Malang",
    period: "8 Minggu Perencanaan · Semester Ganjil 2026/2027",
    executionStatus:
      "SEBATAS PERENCANAAN & AUDIT INTERNAL PROTOTIPE (Uji Usability ke Pengguna Nyata Belum Dilakukan — Rencana Uji Lengkap Terlampir di Bab 5 & Lampiran D)",
    readingGuide:
      "Laporan mengikuti sistematika perkuliahan UCD Ibu Shofiyah: Bab 1–2 merangkum lingkup dan akar masalah lapangan; Bab 3 mendokumentasikan wawancara riil, competitive analysis, affinity diagram, POV/HMW/RQ, serta keterbatasan bukti foto; Bab 4 memaparkan Scope Restraint, Sitemap, User Flow ber-Look-Back, spesifikasi lengkap Design Tokens (Primitive -> Semantic -> Component), Low-Fi, serta galeri Hi-Fi Mobile & Desktop; Bab 5 berfokus pada validasi internal prototipe dan protokol lengkap Rencana Pengujian Usability (BELUM dijalankan ke responden akhir), ditutup oleh Future Impact, Daftar Pustaka APA 7, dan Lampiran A–D.",
    coverFigure: {
      figureNumber: "Cover · Gambar 1.0",
      title: "Portal Web Full HD & Mobile Splash Identitas Resmi Muatin (M + Kotak Muatan)",
      caption:
        "Tampilan gateway desktop 1920×1080 dan splash iPhone 14 (390×844) dengan logo resmi Muatin berbentuk kotak muatan pentagon terakota #B14612.",
      image: "/images/muatin/09_d00_hero_web.png",
      specTag: "Cover · Desktop 1920×1080",
    },
  },
  personas: [
    {
      roleTag: "PERSONA A · CUSTOMER PRIMER (TERVALIDASI WAWANCARA)",
      name: "Nadia Putri (21 th · Pindahan & Panitia Event)",
      profile: "Sintesis responden Inggrid & Hafiz (PTI '24) · Rute Kampus UM Gerbang 3 -> Batu (14,2 km).",
      painSummary:
        "Khawatir sopir membatalkan order karena barang (Kasur double ×1, Kardus ×3, Kursi ×6) tidak muat di bak pickup, menagih tambahan Rp20.000 di luar kesepakatan, atau mencampur notifikasi ketika memesan 2 unit pickup sekaligus.",
      goal:
        "Mengetahui ukuran armada yang pasti muat lewat foto bak + dimensi nyata, mengunci tarif final Rp123.000 (QRIS), dan memantau Order 1 & Order 2 pada tab terpisah.",
    },
    {
      roleTag: "PERSONA B · MITRA DRIVER PRIMER (TERVALIDASI WAWANCARA)",
      name: "Sulistyo (34 th · Mitra Pickup 3 Dek H-1234-AB)",
      profile: "Sintesis responden Pak Rendy (Driver Malang) · Beroperasi area Blimbing & Jl. Veteran Malang.",
      painSummary:
        "Terbebani potongan aplikasi 22% yang tidak transparan di awal, order fiktif atau pooling bermuatan tak sesuai yang merusak rating, serta kewajiban banding pembekuan akun (#4471 & #4486) tatap muka ke Surabaya.",
      goal:
        "Melihat rincian bersih transparan (Rp123.000 - potongan 22% Rp27.060 = terima Rp95.940; estimasi bersih pasca BBM ±Rp70.940) serta mengajukan Banding Online 4-tahap berbukti rekaman/chat.",
    },
  ],
  traceabilityMatrix: [
    {
      problemId: "M1",
      problemSummary: "Tidak ada foto bak & estimasi dimensi sehingga muatan sering tidak muat di pickup.",
      source: "Inggrid & Hafiz",
      featureId: "F1 · 02 Armada",
      solutionMechanism: "Kartu berfoto terurut: 2 Dek [Kurang], 3 Dek [Muat ✓ 300×150×160], & Engkel Box 1.000 kg.",
    },
    {
      problemId: "M2",
      problemSummary: "Pengemudi meminta ongkos tambahan tunai +Rp20.000+ setibanya di lokasi muat.",
      source: "Hafiz & Konsultasi Bu Shofi",
      featureId: "F2 · 03 Rincian",
      solutionMechanism: "Total Terkunci Rp123.000 + Banner 'Tidak ada tunai di luar app' & tombol Tolak Biaya.",
    },
    {
      problemId: "M3",
      problemSummary: "Tawaran ongkos sepihak terlalu rendah diabaikan driver sehingga pesanan sepi.",
      source: "Arahan Bu Shofi & Pak Rendy",
      featureId: "F3 · Tawar Wajar",
      solutionMechanism: "Stepper 'Ajukan harga sendiri' dalam rentang batas aman agar kedua pihak saling diuntungkan.",
    },
    {
      problemId: "M4",
      problemSummary: "Memesan 2 unit pickup sekaligus membuat notifikasi & lokasi sopir tercampur.",
      source: "Wawancara Hafiz",
      featureId: "F4 · 04a/04b Multi",
      solutionMechanism: "Tab terisolasi Order 1 (Truk bergerak ETA 08:26 + H-1234-AB) vs Order 2 (Searching terpisah).",
    },
    {
      problemId: "M5",
      problemSummary: "Area sepi / timeout pencarian driver memaksa pengguna mengetik ulang rute panjang.",
      source: "Audit Keandalan UX",
      featureId: "F5 · 05a..05c Cache",
      solutionMechanism: "Pencarian Ulang radius +1.3s, tampilan data cadangan ±6,8 km, & Look-Back aman ke Pesan Pickup.",
    },
    {
      problemId: "M6",
      problemSummary: "Mitra rugi saat order luar kota akibat potongan 22% dan ongkos BBM tersembunyi.",
      source: "Wawancara Pak Rendy",
      featureId: "F6 · 06 Mitra",
      solutionMechanism: "Beranda Mitra menampilkan kalkulasi penuh (Terima Rp95.940 / Bersih ±Rp70.940) dalam timer 20s.",
    },
    {
      problemId: "M7",
      problemSummary: "Sanksi suspensi sepihak akibat order fiktif harus diurus ke kantor pusat Surabaya.",
      source: "Wawancara Pak Rendy",
      featureId: "F7 · 08 Banding",
      solutionMechanism: "Riwayat #4471/#4486, lampiran rekaman & chat, dan Stepper Banding Online 4-tahap (±1×24 jam).",
    },
    {
      problemId: "M8",
      problemSummary: "Navigasi status bar terpotong notch iPhone 14 & belum ada tampilan website desktop.",
      source: "Review Visual & Ergonomi",
      featureId: "F8 · Responsive",
      solutionMechanism: "29 Frame iPhone 14 (Top Safe-Area >= 48pt) + 8 Layar Portal Website Full HD (1920×1080).",
    },
  ],
  buttonFlowOutcomes: [
    {
      id: "FLOW 01",
      buttonLabel: "Lihat Armada yang Muat",
      variant: "Primary",
      systemFlow:
        "Validasi rute Kampus UM Gerbang 3 -> Batu & muatan (Kasur×1, Kardus×3, Kursi×6) lalu analisis kapasitas 0.8s (01b).",
      endGoal:
        "Rekomendasi terurut 2 Dek [Kurang], Pickup 3 Dek [Muat ✓ Rp98rb], & Engkel Box berfoto unit asli.",
      previewImage: "/images/muatin/09_m02_pilih_armada.png",
      routeTrace: "01 -> 01b -> 02 / D02",
    },
    {
      id: "FLOW 02",
      buttonLabel: "Konfirmasi Pesanan (Rp123rb)",
      variant: "Obsidian",
      systemFlow:
        "Rincian terbuka (98rb+20rb+5rb QRIS) + animasi Checkout 4-Tahap (03a..03d): Validasi -> Kunci Tarif -> Dispatch -> Centang.",
      endGoal: "Tarif Rp123.000 terkunci digital permanen dan siap dipantau pada tracker aktif.",
      previewImage: "/images/muatin/09_m03d_checkout_ok.png",
      routeTrace: "03 -> 03a..03d -> D03",
    },
    {
      id: "FLOW 03",
      buttonLabel: "Tolak Biaya Tambahan (+20rb)",
      variant: "Warning",
      systemFlow:
        "Banner merah memblokir pungutan tunai liar di lokasi saat memantau Order 1 & 2 terpisah serta membuka Chat CS (09).",
      endGoal: "Order #1 (Sulistyo) & Order #2 tetap terisolasi dengan tarif kesepakatan awal terlindungi.",
      previewImage: "/images/muatin/09_d04_multiorder_web.png",
      routeTrace: "04a/04b -> 09 -> 10e / D04",
    },
    {
      id: "FLOW 04",
      buttonLabel: "Cari Lagi / Cache Lokal",
      variant: "Info",
      systemFlow:
        "Saat timeout driver (05a Idle), sistem mencoba radius lebih luas 1.3s (05b) atau memuat Cache Cadangan ±6,8 km (05c).",
      endGoal: "Data cadangan & alamat jemput tetap tersimpan aman (Look-Back aman ke 01 tanpa ketik ulang).",
      previewImage: "/images/muatin/09_d05_error_web.png",
      routeTrace: "05a -> 05b -> 05c / D05",
    },
    {
      id: "FLOW 05",
      buttonLabel: "Ambil Order / Ajukan Banding",
      variant: "LookBack",
      systemFlow:
        "Mitra memeriksa net Rp95.940 pasca potongan 22% di 06, atau mengirim bukti rekaman/chat #4471/#4486 di Akun & Banding (08).",
      endGoal: "Order terkunci transparan atau Tiket Banding Online 4-tahap terkirim (±1×24 jam) ke CS.",
      previewImage: "/images/muatin/09_d07_banding_web.png",
      routeTrace: "06 & 08 -> 10b/10c / D06–D07",
    },
  ],
  wcagMetrics: [
    { pair: "ink (#0B1424) / surface (#FFFFFF)", ratio: "18.42 : 1", status: "AAA Pass" },
    { pair: "ink-secondary (#1F2D45) / surface", ratio: "13.82 : 1", status: "AAA Pass" },
    { pair: "orange-pressed (#8A3410) / surface", ratio: "8.14 : 1", status: "AAA Pass" },
    { pair: "surface (#FFFFFF) / orange-900 (#B14612)", ratio: "5.59 : 1", status: "AA Pass" },
    { pair: "info (#1D4ED8) / info-soft (#E7EDFD)", ratio: "5.72 : 1", status: "AA Pass" },
    { pair: "danger (#B42318) / danger-soft (#FBEAE8)", ratio: "5.65 : 1", status: "AA Pass" },
  ],
  mockupGallery: [
    {
      id: "mu-sw-riset",
      category: "Sitemap & Wireframe",
      title: "01 · Board Riset Lapangan (Pak Rendy, Inggrid, Hafiz) & Persona",
      subtitle:
        "Catatan konsultasi Ibu Shofi, Competitive Analysis vs eksisting, POV/HMW, serta Persona Customer & Mitra Driver.",
      image: "/images/muatin/01_riset_ucd.png",
      specTag: "Page 01 · Empathize-Define",
    },
    {
      id: "mu-sw-flow",
      category: "Sitemap & Wireframe",
      title: "02 · Sitemap 5 Tab BottomNav & User Flow Formal Look-Back",
      subtitle:
        "Peta hierarki 5 tab + diagram alir standar (Oval Start/End, Decision < >, serta jalur Look-Back pemulihan gagal driver).",
      image: "/images/muatin/02_sitemap_userflow.png",
      specTag: "Page 02 · Architecture",
    },
    {
      id: "mu-sw-lowfi",
      category: "Sitemap & Wireframe",
      title: "05 · Low-Fi Grayscale 704×844 & Anotasi iPhone 14",
      subtitle:
        "Struktur kerangka Input Rute, muatan Kasur/Kardus/Kursi, & rekomendasi awal Pickup 3 Dek bebas distraksi warna.",
      image: "/images/muatin/05_lowfi_mobile.png",
      specTag: "Page 05 · Low-Fi",
    },
    {
      id: "mu-ds-color",
      category: "Design System",
      title: "03 · Fondasi 24 Color Variables & Aturan Oranye v2",
      subtitle:
        "Skala Terakota (orange-050..orange-pressed), ink slate gelap, serta token semantik terikat penuh tanpa warna lepas.",
      image: "/images/muatin/03_color_foundation.png",
      specTag: "Page 03 · Tokens",
    },
    {
      id: "mu-ds-wcag",
      category: "Design System",
      title: "03 · Tabel Audit Kontras WCAG 2.x (14 Pasangan Lolos)",
      subtitle:
        "Seluruh pasangan teks & tombol (18.42:1 ink, 5.59:1 orange-900, 5.65:1 danger) terverifikasi lulus AA/AAA.",
      image: "/images/muatin/03_tabel_kontras.png",
      specTag: "Page 03 · WCAG AA",
    },
    {
      id: "mu-ds-type",
      category: "Design System",
      title: "03 · Tipografi Inter, Hirarki Tombol & Grid iPhone 14",
      subtitle:
        "Logo Mark M + Kotak Muatan, CTA Primer #B14612 48pt (1 per layar), Sekunder netral, Bahaya (Tolak), & Safe-Area 48pt.",
      image: "/images/muatin/03_typo_tombol_logo.png",
      specTag: "Page 03 · Hierarchy",
    },
    {
      id: "mu-mob-ready",
      category: "Mobile (390×844)",
      title: "00c · Splash Identitas Asli Muatin (iPhone 14 Ready)",
      subtitle:
        "Logo mark M + Kotak Muatan (#B14612), slogan 'Kirim yang penting, tanpa rumit', bebas plagiasi merek lama.",
      image: "/images/muatin/09_m00c_ready.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mu-mob-pickup",
      category: "Mobile (390×844)",
      title: "01 · Pesan Pickup (Input Rute, Barang & Jadwal)",
      subtitle:
        "Safe-area notch 48pt rapi, tag muatan (Kasur×1, Kardus×3, Kursi×6), & pemicu simulasi area tanpa driver.",
      image: "/images/muatin/09_m01_pesan_pickup.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mu-mob-armada",
      category: "Mobile (390×844)",
      title: "02 · Pilih Armada Terurut berfoto Unit Asli Bak",
      subtitle: "2 Dek (Kurang untuk kursi×6), 3 Dek (Muat Rp98.000 dengan foto bak & terpal), & Engkel Box.",
      image: "/images/muatin/09_m02_pilih_armada.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mu-mob-rincian",
      category: "Mobile (390×844)",
      title: "03 · Rincian Tarif Terkunci Rp123rb & Ajukan Harga",
      subtitle: "Breakdown biaya transparan (98rb+20rb+5rb), banner anti-tunai luar app, & opsi tawar wajar.",
      image: "/images/muatin/09_m03_rincian_tawar.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mu-mob-checkout",
      category: "Mobile (390×844)",
      title: "03d · Checkout 4-Tahap & Kunci Harga Digital",
      subtitle: "Konfirmasi berhasil sesudah animasi validasi rute, penguncian harga, & pengiriman order ke mitra.",
      image: "/images/muatin/09_m03d_checkout_ok.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mu-mob-order1",
      category: "Mobile (390×844)",
      title: "04a · Order Saya (Multi-Order Tab & Tolak Tambahan)",
      subtitle: "Tab Order 1 vs Order 2 terpisah total, rute live Sulistyo H-1234-AB, & peringatan +Rp20.000.",
      image: "/images/muatin/09_m04a_order1.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mu-mob-banding",
      category: "Mobile (390×844)",
      title: "08 · Akun & Banding Online 4-Tahap (Order #4471/#4486)",
      subtitle: "Unggah bukti rekaman suara/chat langsung di HP agar mitra tak perlu mengurus sanksi ke Surabaya.",
      image: "/images/muatin/09_m08_akun_banding.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mu-web-d00",
      category: "Desktop Full HD",
      title: "D00 · Portal Website Muatin & Hero Pencarian (1920×1080)",
      subtitle: "Gateway portal desktop dengan bilah jemput-antar cepat, tombol Switch iPhone 14, & 3 pilar solusi.",
      image: "/images/muatin/09_d00_hero_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "mu-web-d01",
      category: "Desktop Full HD",
      title: "D01 · Workspace Pesan Pickup & Peta Pratinjau Langsung",
      subtitle: "Form kiri untuk rute/muatan + estimasi jarak 18,4 km, ETA 08:26, & rentang tawar aman di kanan.",
      image: "/images/muatin/09_d01_pesan_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "mu-web-d02",
      category: "Desktop Full HD",
      title: "D02 · Komparasi 3 Armada Bak Berfoto (Grid 3 Kolom & Checklist)",
      subtitle: "Membandingkan kapasitas 2 Dek (Agak Sempit 78%), 3 Dek (Muat 62% ✓), dan Engkel Box lengkap checklist kesesuaian muatan.",
      image: "/images/muatin/09_d02_armada_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "mu-web-d03",
      category: "Desktop Full HD",
      title: "D03 · Rincian Tarif Rp123.000, Tawar Wajar & Alokasi 78%/22%",
      subtitle: "Breakdown terkunci (98rb+20rb+5rb), pembagian hak mitra Rp95.940 vs fee 22%, rentang tawar aman, & Escrow QRIS.",
      image: "/images/muatin/09_d03_rincian_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "mu-web-d04",
      category: "Desktop Full HD",
      title: "D04 · Monitor Multi-Order Terisolasi, Bukti Foto & Chat CS",
      subtitle: "Sidebar pemisah Order 1 & 2, log anti-bocor notifikasi, verifikasi foto bak H-1234-AB, & pemblokir +Rp20rb.",
      image: "/images/muatin/09_d04_multiorder_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "mu-web-d05",
      category: "Desktop Full HD",
      title: "D05 · Engine Pemulihan Driver 3-Tahap & Cache Lokal 6,8 km",
      subtitle: "Auto-retry radius 12 km, snapshot rute/payload tersimpan offline-safe, & 3 opsi pemulihan tanpa ketik ulang.",
      image: "/images/muatin/09_d05_error_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "mu-web-d06",
      category: "Desktop Full HD",
      title: "D06 · Beranda Mitra Driver, Kalkulator Net & Proteksi Luar Kota",
      subtitle: "Kalkulator bersih Rp95.940 (−22%) → ±Rp70.940 pasca BBM, antrean order Surabaya anti-rugi, & proteksi rating.",
      image: "/images/muatin/09_d06_mitra_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "mu-web-d07",
      category: "Desktop Full HD",
      title: "D07 · Escrow QRIS Terkunci & Stepper Banding Online 4-Tahap",
      subtitle: "Invoice escrow anti-pungli tunai, riwayat nota PDF, & audit banding #4471/#4486 lokal Malang ≤24 jam.",
      image: "/images/muatin/09_d07_banding_web.png",
      specTag: "Desktop 1920×1080",
    },
  ],
  bab1Overview: {
    summary:
      "Muatin adalah perencanaan platform digital pemesanan pickup & mobil barang berbasis User-Centered Design (UCD) untuk pelanggan umum dan mitra pengemudi lokal. Ruang lingkup pengerjaan Kelompok 4 mencakup penuh tahapan Empathize (wawancara penyewa pickup kampus & mitra pengemudi Malang), Define (Competitive Analysis, Affinity Diagram, Persona, POV, HMW, RQ), Ideate & Architecture (Scope Restraint, Sitemap 5 tab, User Flow ber-Look-Back, Wireframe Low-Fi, Design Tokens 24 variabel WCAG AA), hingga Prototype Hi-Fi interaktif di Figma (29 Mobile + 8 Desktop Full HD) beserta Rencana Pengujian Usability yang siap dieksekusi ke lapangan.",
    duration: "8 Minggu Perencanaan & Prototipe (Perkuliahan UI/UX Semester Ganjil 2026/2027)",
    targetDevice:
      "Dual-Platform Terintegrasi: Mobile iOS (iPhone 14 · 390×844 · Safe-Area >= 48pt) & Website Full HD (1920×1080 Auto-Layout)",
    coreFeatures: [
      {
        code: "F1 · 02 Armada",
        name: "Rekomendasi Bak Terurut & Dimensi",
        desc: "Membandingkan 2 Dek, 3 Dek (300×150×160 cm), dan Engkel Box lengkap dengan badge kecocokan muatan serta foto bak.",
      },
      {
        code: "F2–F3 · 03 Rincian",
        name: "Tarif Terkunci + Tawar Berbatas Wajar",
        desc: "Mengunci Rp123.000 bebas ongkos tunai luar aplikasi dan membatasi penawaran dalam rentang adil pengemudi.",
      },
      {
        code: "F4–F5 · 04a/05c",
        name: "Tracker Multi-Order Terisolasi & Cache",
        desc: "Memisahkan Order 1 dan Order 2 ke tab berbeda serta menyimpan rute di cache lokal ketika driver timeout.",
      },
      {
        code: "F6–F7 · 06/08",
        name: "Transparansi Mitra 22% & Banding Online",
        desc: "Menampilkan pendapatan bersih pasca potongan 22% serta Banding Online 4-tahap berbukti rekaman/chat.",
      },
    ],
    phaseJourney: [
      {
        phase: "1 · Empathize",
        status: "Selesai (Perencanaan & Desain)",
        output: "Wawancara 3 narasumber (Inggrid, Hafiz, Pak Rendy) & observasi layanan angkutan eksisting.",
      },
      {
        phase: "2 · Define",
        status: "Selesai (Perencanaan & Desain)",
        output: "Competitive Analysis, Affinity Diagram 3 klaster, 2 Persona (Customer + Mitra), POV, HMW, RQ.",
      },
      {
        phase: "3 · Ideate & IA",
        status: "Selesai (Perencanaan & Desain)",
        output: "Scope Restraint, Sitemap 5 tab, User Flow ber-Look-Back, & Wireframe Low-Fi beranotasi 704×844.",
      },
      {
        phase: "4 · Prototype & Tokens",
        status: "Selesai (Perencanaan & Desain)",
        output: "Logo M + Kotak Muatan, 24 Color Variables WCAG AA, 29 Mobile + 8 Web screens (297 reaksi Figma).",
      },
      {
        phase: "5 · Audit Internal & Test Plan",
        status: "Selesai (Perencanaan & Desain)",
        output: "Perbaikan Safe-Area Notch 48pt, rebrand bebas kompetitor, & protokol Rencana Testing lengkap.",
      },
      {
        phase: "6 · Uji Pengguna Lapangan",
        status: "Rencana Uji (Belum Dijalankan)",
        output: "Siap diuji ke 5 penyewa & 5 driver per persona dengan skenario tanpa bias, SEQ 7-poin, & SUS.",
      },
    ],
    tools: [
      {
        name: "Figma Design System & Prototyping",
        purpose:
          "24 Color Variables WCAG AA, Wireframe Kit Grayscale, 29 Mobile iPhone 14 + 8 Website Full HD screens, & 297 reaksi prototype.",
      },
      {
        name: "Next.js 15, Tailwind v4 & Framer Motion",
        purpose: "Dokumentasi laporan web terstruktur lengkap, galeri resolusi penuh Lightbox, & widget simulasi alur 4 tahap.",
      },
      {
        name: "Wawancara Lapangan & Konsultasi Dosen",
        purpose: "Catatan wawancara penyewa (Inggrid & Hafiz), mitra driver (Pak Rendy Malang), & konsultasi Ibu Shofiyah.",
      },
    ],
    teamRoles: [
      { member: "Muhammad Rayhan Najib", responsibility: "Arsitektur web Next.js, perumusan User Flow look-back & komponen simulasi." },
      { member: "Lisa Rukmana Nur Indriana", responsibility: "Wawancara pengguna, Competitive Analysis, Affinity Diagram, POV & HMW." },
      { member: "Hafidz Qandis Fitrarobi", responsibility: "Sitemap sistem Multi-Order, state pencarian driver & alur Banding Online." },
      { member: "Muhammad Ali Fahmi", responsibility: "Design System Tokens Primer/Sekunder/WCAG, safe-area iPhone 14 & rencana uji." },
    ],
  },
  bab2Background: {
    contextParagraph:
      "Mahasiswa, UKM, UMKM, dan panitia kegiatan di sekitar Universitas Negeri Malang rutin menyewa mobil pickup untuk mengangkut drum alat musik, meja, perlengkapan camping ground, dan properti dekorasi. Dari hasil wawancara awal fase Empathize & Define, penyewa maupun mitra driver sama-sama dirugikan oleh ketimpangan informasi ukuran muatan, ketidakpastian komponen tarif, serta pencampuran status ketika memesan lebih dari satu unit.",
    painHighlights: [
      "Pesanan 2 armada sekaligus menyebabkan notifikasi & lokasi driver 1 dan 2 tercampur dalam satu riwayat.",
      "Pengemudi datang terlambat hingga malam (19.30–20.00 WIB) dan meminta tambahan biaya tunai Rp20.000+ di lokasi karena tidak ada kesepakatan harga dan panduan kapasitas barang sejak awal.",
      "Pengguna kesulitan membayangkan apakah drum, meja, kasur, dan kardus muat ke bak armada karena tidak ada foto kendaraan maupun dimensi bak.",
      "Mitra driver lokal terbebani potongan 22% yang baru terasa belakangan, order pooling berat bermuatan penuh, serta sanksi pembekuan akun yang memaksa banding tatap muka ke Surabaya.",
    ],
    userRealityTable: [
      {
        actor: "Penyewa Pindahan / Panitia Acara",
        situationBefore: "Pesan lewat WA kenalan atau memesan 2 unit pickup di aplikasi eksisting tanpa panduan muatan.",
        impactGap: "Order 1 dan 2 bercampur notifikasinya, barang berisiko tak muat di tempat, dan muncul pungutan +Rp20rb malam hari.",
      },
      {
        actor: "Penyewa dengan Tawaran Murah",
        situationBefore: "Memasukkan tarif tawar sepihak terlalu rendah agar hemat biaya sewa.",
        impactGap: "Pesanan berjam-jam diabaikan sopir atau dibatalkan setelah sopir menghitung ongkos BBM vs jarak tempuh.",
      },
      {
        actor: "Mitra Driver Pickup Malang",
        situationBefore: "Menerima order tanpa tahu detail bersih setelah potongan 22% dan estimasi BBM; akun disuspensi tanpa kanal lokal.",
        impactGap: "Rugi di rute luar kota dan terpaksa pergi tatap muka ke Surabaya hanya untuk klarifikasi order fiktif.",
      },
    ],
    designProblemStatement:
      "Bagaimana merancang platform angkutan pickup dua sisi (penyewa & mitra) dalam alur 4 tahap yang mencegah salah ukuran bak sebelum pesan, mengunci kesepakatan harga adil kedua pihak di awal, memisahkan tracker Multi-Order sepenuhnya, menyediakan jalur pemulihan aman saat pencarian driver gagal, serta memberi transparansi net 22% dan Banding Online bagi mitra pengemudi?",
    empathizeDefineDigest:
      "Berangkat dari fase Empathize (3 responden riil: 2 penyewa & 1 mitra driver) serta arahan konsultasi Ibu Shofiyah agar platform berlaku untuk seluruh kebutuhan angkutan besar dan melakukan rebrand penuh, teridentifikasi bahwa kepercayaan pengguna dibangun dari transparansi visual armada, kejelasan nominal terkunci, batas tawar wajar, pemisahan tab multi-order, dan Look-Back tanpa ketik ulang.",
  },
  bab3Research: {
    researchApproach:
      "Penelitian awal menggunakan pendekatan kualitatif deskriptif melalui wawancara langsung semi-terstruktur kepada penyewa mahasiswa dan mitra driver pickup di Malang, disertai konsultasi dosen pengampu dan observasi sekunder terhadap alur pemesanan aplikasi angkutan eksisting (Lalamove & InDrive).",
    primaryCollection: [
      {
        respondent: "Inggrid Donatan Putong",
        background: "Mahasiswa Psikologi S1 UM · Penyewa Pickup Kegiatan Kampus",
        interviewer: "Tim Riset Kelompok 4 (Responden 1 · Responden 1.mp3)",
        methodAndDuration: "Wawancara tatap muka semi-terstruktur (6 menit 11 detik) + Foto Gazebo",
        photoFull: "/images/evidence/full/muatin-inggrid-full.jpg",
        photoFullCaption:
          "Foto Full Bukti (`Foto Bukti Mhs Psikolog Inggrid.jpeg`): Wawancara di gazebo kampus bersama Hafidz Qandis & tim Kelompok 4.",
        photoStatusNote:
          "Status Bukti: Foto full wawancara di gazebo terlampir. Catatan integritas: berkas crop wajah `Inggrid Donatan Putong.jpeg` pada folder mentah ternyata foto anggota tim (Hafidz) sehingga dikecualikan agar tidak keliru label.",
        verbatimQuote:
          "Menyewa pickup lewat nomor WA kenalan/rektorat... sepakat harga lewat chat dulu biar pas hari-H nggak cekcok karena waktunya mepet, dan butuh mitra yang terpercaya.",
        keyFindings: [
          "Menyewa mobil pickup eksternal UM untuk mengangkut perlengkapan berat acara seperti set drum, meja, dan dekorasi panggung.",
          "Pemesanan masih dilakukan manual lewat nomor WhatsApp kenalan atau rekomendasi rektorat karena belum ada aplikasi khusus yang terasa aman.",
          "Harus mengunci kesepakatan harga sejak chat awal sebelum keberangkatan untuk menghindari konflik saat hari pelaksanaan yang serba terburu-buru.",
        ],
      },
      {
        respondent: "Muhammad Dani Firmansyah",
        background: "Mahasiswa S1 Teknik Elektro UM · Angkatan 2025 (Kegiatan Pengabdian)",
        interviewer: "Muhammad Ali Fahmi, Najib, & Hafidz (Responden 2.mp3)",
        methodAndDuration: "Wawancara tatap muka semi-terstruktur (5 menit 43 detik) + Dokumentasi Tim",
        photoFull: "/images/evidence/full/muatin-tim-lain-full.jpg",
        photoFullCaption:
          "Foto Full Dokumentasi Lapangan Kelompok 4 (`Foto Mhs Bukti Lain Muatin.jpeg`): Dokumentasi wawancara mahasiswa Muatin di gazebo.",
        photoStatusNote:
          "Status Bukti: Dokumentasi penuh tim wawancara lapangan terlampir alongside rekaman audio verbatim `Responden 2.mp3`.",
        verbatimQuote:
          "Nominalnya langsung dikasih tahu, tapi kita nggak dikasih tahu pickup-nya ukuran berapa—cuma dibilang 2 dek, 3 dek. Harusnya berangkat jam 8 malah jam 08.20, dan sopir matok tambahan +Rp20 ribu di luar aplikasi.",
        keyFindings: [
          "Menyewa Lalamove untuk mengangkut perlengkapan kegiatan pengabdian, namun gagal menaksir ukuran bak karena hanya tertulis 'Pickup 2 Dek / 3 Dek' tanpa foto dan dimensi.",
          "Kendaraan yang tiba kekecilan sehingga barang terlalu penuh, memicu peningkatan jenis armada mendadak beserta tambahan biaya di tempat.",
          "Driver meminta +Rp20.000 tunai di luar harga aplikasi saat berangkat (padahal saat pulang dengan muatan sama tidak ditarik tambahan) dan tiba terlambat ±20 menit dari jadwal.",
        ],
      },
      {
        respondent: "Hafiz",
        background: "Mahasiswa S1 PTI UM '24 · Panitia Proker di Camping Ground",
        interviewer: "Ali Fahmi, Rayhan Najib, & Tim (Responden 3.mp3)",
        methodAndDuration: "Wawancara semi-terstruktur (8 menit 20 detik) · Skenario riil pesan 2 pickup pukul 17.30 WIB",
        photoFull: "/images/evidence/full/muatin-hafiz-full.jpg",
        photoFullCaption:
          "Foto Full Bukti (`Foto Bukti Mhs Hafiz.jpeg`): Dokumentasi wawancara lapangan anggota Kelompok 4 (Fahmi, Hafidz, Najib).",
        photoStatusNote:
          "Status Bukti: Foto penuh kegiatan wawancara terlampir; data skenario 2 pickup & chat tercampur diverifikasi dari audio `Responden 3.mp3`.",
        verbatimQuote:
          "Pickup kedua telat hampir setengah jam sampai magrib, sopirnya marah dan minta tambahan charge di atas Rp20.000, sementara order kedua justru masuk notif ke driver pertama.",
        keyFindings: [
          "Memesan 2 unit pickup sekaligus pukul 17.00–18.00 WIB karena lokasi tujuan camping ground cukup sepi; sempat kesulitan mendapatkan driver (~5 menit menunggu).",
          "Order kedua bercampur ke thread/driver pickup pertama ('Mas ini 2 kali ya?'), mengacaukan pelacakan dua kelompok pengangkut.",
          "Menginginkan sistem batas harga rekomendasi wajar (gaya InDrive + koridor aman) serta foto kendaraan & muatan maksimal langsung saat memilih armada.",
        ],
      },
      {
        respondent: "Pak Rendy",
        background: "Mitra Driver Pickup Lokal (Lalamove & Offline) · Area Malang Raya",
        interviewer: "Riset Primer Lapangan Sisi Mitra (New Recording 5 & 6)",
        methodAndDuration: "Wawancara lapangan pengemudi ±10 menit + sesi lanjutan 80 detik + Foto Profil",
        photoPortrait: "/images/evidence/portrait/pak-rendy-portrait.jpg",
        photoPortraitCaption:
          "Preview / Profil Narasumber (`Pak Rendy.jpeg`): Foto potret resmi mitra pengemudi pickup di lokasi operasional.",
        photoStatusNote:
          "Status Bukti: Foto preview profil narasumber + rekaman wawancara `New Recording 5 & 6` terlampir (foto full kelompok menyusul jika diperlukan).",
        verbatimQuote:
          "Dari Malang ke Surabaya ongkosnya cuma Rp200 ribuan padahal setoran mobil saja Rp100–120 ribu dan kepotong komisi; kalau keputusan akun permanen harus ke kantor di Surabaya, di online nggak bisa.",
        keyFindings: [
          "Mengandalkan order online dan offline; mengeluhkan potongan aplikasi (komisi 12–22%) serta tarif antarkota Malang->Surabaya ±Rp200–250rb yang mepet setelah dipotong setoran mobil Rp100–120rb/hari dan BBM.",
          "Kerap bermasalah saat order kos-kosan / pooling karena barang lebih banyak dari deskripsi tanpa terpal/helper yang jelas atau terkena order fiktif tanpa konfirmasi.",
          "Sanksi/pelanggaran permanen mengharuskan driver datang langsung ke kantor operasional di Surabaya karena kanal banding online belum memadai.",
        ],
      },
    ],
    secondaryCollection: [
      "Konsultasi Dosen Pengampu (Ibu Shofiyah Al Idrus, S.Pd., M.Pd.): perluas segmen ke seluruh kebutuhan angkutan besar umum, hilangkan argo liar di luar app, terapkan deal harga dua sisi berbatas wajar, serta rebrand total bebas merek kompetitor.",
      "Observasi komparatif alur pemesanan angkutan eksisting (Lalamove/InDrive & order WA) terhadap kejelasan dimensi bak, pemisahan multi-order, dan ergonomi notch iPhone 14.",
    ],
    competitiveAnalysis: [
      {
        platform: "Aplikasi Kurir Instan Eksisting (cth. Lalamove)",
        strength: "Armada pickup dan engkel tersedia cepat dengan estimasi tarif dasar.",
        criticalGap:
          "Notifikasi order ganda bercampur saat pesan 2 pickup; belum mencegah tagihan tambahan tunai di tempat; tidak ada panduan visual kecocokan barang (kasur/kursi/drum).",
        ourDifferentiation:
          "Tab terisolasi Order #1 vs Order #2, Banner kunci tarif Rp123.000 + Tolak Biaya Tambahan, & kartu rekomendasi 2 Dek/3 Dek berfoto ukuran bak.",
      },
      {
        platform: "Model Tawar Bebas (cth. InDrive)",
        strength: "Kebebasan negosiasi harga antara penumpang dan pengemudi.",
        criticalGap:
          "Tawaran terlalu murah sepihak diabaikan pengemudi; belum didesain khusus untuk muatan pickup besar dan proteksi banding mitra.",
        ourDifferentiation:
          "Stepper Tawar Tarif Berbatas Wajar (koridor minimum–maksimum adil) agar driver mau mengambil order tanpa merugi.",
      },
      {
        platform: "Pickup Kenalan via WhatsApp / Rektorat",
        strength: "Komunikasi langsung dengan sopir lokal terpercaya dan bisa sepakat harga awal.",
        criticalGap:
          "Tanpa live tracking, jadwal kedatangan rawan molor malam tanpa SLA, tidak ada riwayat digital atau sistem cache rute.",
        ourDifferentiation:
          "Pelacak status ETA real-time, cache rute otomatis saat timeout driver, serta bukti foto bongkar muat + banding CS.",
      },
    ],
    affinityClusters: [
      {
        cluster: "1. Kepastian Harga & Anti-Pungutan Tambahan",
        frequencyTag: "3/3 Responden",
        points: [
          "Negosiasi harga transparan dengan batas bawah/atas rekomendasi sebelum pickup berangkat.",
          "Tolak & Laporkan Banding otomatis apabila mitra meminta ongkos tambahan di luar kesepakatan aplikasi.",
        ],
      },
      {
        cluster: "2. Visual Armada & Kalkulator Kelayakan Muat",
        frequencyTag: "Kebutuhan Kunci Penyewa",
        points: [
          "Foto asli bak pickup/van beserta dimensi panjang × lebar dan daya angkut dalam kg.",
          "Label kecocokan barang konkret (misalnya: set drum, kasur double ×1, kardus ×3, kursi ×6).",
        ],
      },
      {
        cluster: "3. Isolasi Multi-Order, Transparansi 22% & Look-Back Error",
        frequencyTag: "Keandalan Dua Sisi",
        points: [
          "Kartu Order #1 dan Order #2 terpisah total lengkap dengan plat nomor dan chat masing-masing sopir.",
          "Rincian bersih driver pasca potongan 22%, Banding Online 4-tahap, serta Cache Lokal jika pencarian driver timeout.",
        ],
      },
    ],
    observationInsights: [
      "Perselisihan di titik muat jarang disebabkan jarak tempuh, melainkan ketidaksesuaian ukuran bak dan biaya tak terduga (helper, terpal, atau ongkos malam).",
      "Pada skenario panitia kampus/event yang menyewa 2 mobil sekaligus, pencampuran thread notifikasi langsung melumpuhkan koordinasi tim bongkar muat.",
      "Dari sisi mitra driver, potongan 22% dan sanksi order fiktif perlu ditangani transparan di antarmuka (Banding Online) agar driver tidak mencari kompensasi dengan meminta tambahan tunai di lapangan.",
    ],
    observationOutcome:
      "Hasil sintesis riset membuktikan bahwa ketidakpercayaan penyewa angkutan dan keluhan driver berpangkal pada satu akar masalah: absennya keterbukaan informasi pra-keberangkatan (kapasitas bak, tarif terkunci, net mitra) serta ketiadaan isolasi Multi-Order dan jalur pemulihan kesalahan.",
    povHmwList: [
      {
        userPersona: "Panitia proker & penyewa pickup (Inggrid & Hafiz)",
        need: "Mendapat kejelasan kapasitas armada, kepastian harga sejak awal, dan pemisahan tracking jika memesan lebih dari satu mobil sekaligus.",
        insight: "Sopir sering menaikkan tarif mendadak dan notifikasi order ganda tercampur sehingga koordinasi di lapangan ricuh.",
        hmw: "Bagaimana kita membantu penyewa memastikan muatan cocok dengan armada dan mengunci kesepakatan harga transparan sebelum driver tiba?",
        researchQuestion: "Elemen informasi apa pada kartu armada dan rincian tarif yang paling efektif mencegah perselisihan harga di titik penjemputan?",
      },
      {
        userPersona: "Mitra driver pickup lokal (Pak Rendy)",
        need: "Melihat pendapatan bersih setelah potongan 22% sebelum menerima order serta mengajukan klarifikasi pembekuan akun tanpa pergi ke luar kota.",
        insight: "Ketidakjelasan net pendapatan dan susahnya banding tatap muka mendorong konflik tarif di titik antar-jemput.",
        hmw: "Bagaimana kita memberikan transparansi kalkulasi bersih order dan mekanisme Banding Online berbukti nyata langsung dari aplikasi mitra?",
        researchQuestion: "Apakah penyajian rincian bersih -22% dan Banding 4-tahap meningkatkan persepsi keadilan mitra saat mengevaluasi tawaran order?",
      },
    ],
    dataLimitations: [
      "Sebagian besar dokumentasi foto & rekaman audio responden (Inggrid, Dani, Hafiz, Pak Rendy) sudah dilampirkan di Bab 3.1 dan dipilah menurut Foto Full vs Preview/Profil; hanya file crop `Inggrid Donatan Putong.jpeg` yang dikecualikan karena berisi wajah anggota tim.",
      "Evaluasi penggunaan terhadap responden akhir pasca-prototipe Hi-Fi belum dilaksanakan (ruang lingkup saat ini berfokus penuh pada fase perencanaan & kesiapan desain).",
      "Angka simulasi di prototipe (rute UM Gerbang 3 -> Batu 14,2 km, tarif Rp123.000, potongan 22% -Rp27.060, dan nomor banding #4471/#4486) merupakan skenario konsisten untuk menjaga keterlacakan antarmuka, bukan data transaksi produksi.",
    ],
    researchBoardFigure: {
      figureNumber: "Gambar 3.1",
      title: "Board Riset Primer, Persona & Competitive Analysis Muatin (Figma Page 01)",
      caption:
        "Rekapitulasi wawancara Pak Rendy, Inggrid, Hafiz, catatan konsultasi Ibu Shofi, Competitive Analysis, POV/HMW/RQ, serta Persona A & B.",
      image: "/images/muatin/01_riset_ucd.png",
      specTag: "Page 01 · Riset UCD",
    },
  },
  bab4Solution: {
    scopeExclusions: [
      {
        excludedFeature: "Lelang Tarif Terbuka Tanpa Batas Bawah Minimum",
        reason:
          "Ditolak berdasarkan wawancara Pak Rendy dan arahan Ibu Shofiyah karena tarif terlalu rendah akan diabaikan pengemudi atau memicu pungutan tambahan di lokasi.",
      },
      {
        excludedFeature: "Pelacakan GPS Armada Berbasis Chat Bebas Tanpa Kunci Order",
        reason:
          "Untuk mencegah pengemudi atau penyewa memutus kesepakatan aplikasi dan beralih ke transaksi tunai liar di luar sistem pengamanan tarif.",
      },
      {
        excludedFeature: "Gabungan Feed Order 1 & Order 2 dalam Satu Kartu Tunggal",
        reason:
          "Sengaja dipisahkan ke Tab Terisolasi agar kendala Hafiz (notifikasi dan ETA driver pertama & kedua tertukar) terselesaikan total di level arsitektur informasi.",
      },
      {
        excludedFeature: "Fitur Dompet Pinjaman / Kredit Armada Jangka Panjang",
        reason:
          "Di luar lingkup tugas utama UCD pemesanan pickup; tim menjaga kesederhanaan kognitif 4 tahap agar waktu pemesanan tetap ringkas.",
      },
    ],
    sitemap: [
      {
        section: "00 · Onboarding & Autentikasi",
        route: "00a..00c -> /login",
        children: ["Splash Identitas Resmi Muatin (M + Kotak Muatan)", "Masuk OTP Nomor HP", "Switch Peran: Penyewa <-> Mitra Driver"],
      },
      {
        section: "01 · Tab Pesan Pickup (Tahap Input)",
        route: "01..01b -> D01",
        children: ["Pin Titik Jemput UM Gerbang 3 & Tujuan Batu", "Checklist Muatan (Kasur, Kardus, Kursi)", "Pilih Jadwal + Trigger Simulasi Tanpa Driver"],
      },
      {
        section: "02 · Pilih Armada & Tawar (Pengolahan)",
        route: "02..03d -> D02/D03",
        children: ["Kartu 2 Dek / 3 Dek / Engkel Box berfoto bak & dimensi", "Toggle Ajukan Harga Wajar", "Rincian Terkunci Rp123rb + Checkout 4-Tahap"],
      },
      {
        section: "03 · Order Saya & Error Recovery (Output Terurut)",
        route: "04a..05c -> D04/D05",
        children: ["Tab Terpisah: Order #1 & Order #2", "Error Driver 3-Status (Idle / Retry / Cache Lokal ±6,8 km)", "Beranda Mitra Driver (Potongan 22%)"],
      },
      {
        section: "04 · Bukti, Chat CS & Banding Online",
        route: "06..09 -> D06/D07",
        children: ["Chat Terisolasi per Driver & CS", "Upload Bukti Foto Muat / Selesai", "Tolak Ongkos Tambahan -> Stepper Banding #4471/#4486"],
      },
    ],
    architectureFigure: {
      figureNumber: "Gambar 4.1",
      title: "Diagram Sitemap 5 Tab & User Flow Formal Muatin (Figma Page 02)",
      caption:
        "Menampilkan hierarki 5 tab navigasi beserta diagram User Flow lengkap bersimbol baku (Oval Start/End, Kotak Layar/Aksi, Belah Ketupat Decision < >, serta panah Look-Back dari layar 05c Timeout ke 01 dan 02).",
      image: "/images/muatin/02_sitemap_userflow.png",
      specTag: "Page 02 · Sitemap & User Flow",
    },
    userFlow: [
      {
        id: "UF-1",
        kind: "Start",
        label: "Mulai: Buka Aplikasi Muatin (00a..00c)",
        detail: "Splash singkat menampilkan Logo Mark M + Kotak Muatan (#B14612) lalu verifikasi sesi akun.",
      },
      {
        id: "UF-2",
        kind: "Auth",
        label: "Login OTP Nomor HP & Pilih Peran",
        detail: "Autentikasi identitas penyewa atau mitra driver agar riwayat pesan, cache rute, dan banding valid.",
      },
      {
        id: "UF-3",
        kind: "Page",
        label: "Tahap 1: Input Rute, Barang & Jadwal (01)",
        detail: "Isi alamat jemput/tujuan serta daftar muatan (Kasur double ×1, Kardus ×3, Kursi ×6) untuk analisis kapasitas 0.8s (01b).",
      },
      {
        id: "UF-4",
        kind: "Decision",
        label: "Decision 1: Muatan Cocok dengan Bak & Sepakat Tarif?",
        detail: "Pengguna meninjau armada 2 Dek [Kurang], 3 Dek [Muat ✓ Rp98rb], dan Engkel Box, lalu memilih menerima tarif standar atau Tawar Wajar.",
        lookBackTo: "Look-Back 1: Jika muatan melebihi kapasitas atau ingin ubah jadwal setelah checkout preview, sistem mengembalikan ke halaman Pilih Armada (02) / Pesan (01) tanpa menghapus data.",
      },
      {
        id: "UF-5",
        kind: "Decision",
        label: "Decision 2: Driver Tersedia dalam Radius Pencarian?",
        detail: "Pencocokan pengemudi mitra dalam radius area Malang (03a..03d).",
        lookBackTo: "Look-Back 2 (Wajib): Jika gagal/timeout (05a/05b), layar 05c menyediakan 'Cari Lagi' (loop pencarian) atau kembali ke 01 dengan Cache Lokal utuh tanpa mengetik ulang alamat.",
      },
      {
        id: "UF-6",
        kind: "Interaction",
        label: "Multi-Order Tracker, Beranda Mitra & Tolak Pungutan",
        detail: "Pantau Order #1 dan Order #2 secara terisolasi (04a/04b); bila ditagih tunai ekstra, klik Tolak -> ajukan Banding berbukti foto/chat (08/09).",
      },
      {
        id: "UF-7",
        kind: "End",
        label: "Selesai: Muatan Tiba & Bukti Terverifikasi (04c)",
        detail: "Animasi centang kedatangan tampil dengan Toast 10a, lalu sesi direset aman kembali ke Beranda.",
      },
    ],
    designSystem: {
      conceptName: "Terakota Logistik × Slate Presisi (WCAG AA 24 Variables)",
      conceptRationale:
        "Skema terang berlatar putih bersih dan permukaan #F4F5F7 menjaga keterbacaan tinggi di bawah sinar matahari saat bongkar muat siang hari, dipadukan satu aksen primer Terakota #B14612 dan slate #0B1424 agar tombol konfirmasi serta peringatan tarif langsung menonjol.",
      typography: [
        { role: "Display & Heading", font: "Inter / Plus Jakarta Sans (Bold 700)", spec: "22pt Display Rp123.000 & 17pt AppBar · Tracking rapat untuk keterbacaan cepat di luar ruangan." },
        { role: "Body & Form Input", font: "Inter (Regular 400 / Medium 500)", spec: "14pt–15pt · Line-height 1.5 memastikan alamat rute panjang tidak menumpuk." },
        { role: "Tarif, Dimensi & Nomor Banding", font: "JetBrains Mono / Tabular Figures", spec: "11pt–14pt tabular-nums untuk Rp98.000 / -22% / #4471 agar angka sejajar lurus saat tawar harga." },
      ],
      colors: [
        {
          token: "orange-900 · #B14612",
          name: "Terakota Aksi (Primary CTA Figma)",
          hex: "#B14612",
          tier: "Primary",
          usage: "Satu CTA utama >=48pt per layar (kontras 5.59:1 pada putih) beserta state hover (#A33F0F) & pressed (#8A3410).",
        },
        {
          token: "ink · #0B1424 & ink-secondary · #1F2D45",
          name: "Slate Gelap Arsitektural",
          hex: "#0B1424",
          tier: "Secondary",
          usage: "Tipografi judul utama (18.42:1), tombol iPhone 14 Switch & kartu fokus agar warna oranye tidak mendominasi mata.",
        },
        {
          token: "surface · #FFFFFF & surface-alt · #F4F5F7",
          name: "Kanvas Terang & Panel Abu Lembut",
          hex: "#FFFFFF / #F4F5F7",
          tier: "Surface",
          usage: "Lapisan kartu form, kotak breakdown tarif Rp123.000, serta dasar wireframe menuju hi-fi dalam 24 token terikat.",
        },
        {
          token: "danger · #B42318 & success · #047857",
          name: "Merah Tolak Biaya & Hijau Muat ✓",
          hex: "#B42318 / #047857",
          tier: "Semantic",
          usage: "Penanda terukur AA untuk blokir tambahan +Rp20rb (#B42318, 5.65:1), validasi Muat ✓ (#047857), & pencarian (#1D4ED8).",
        },
      ],
      tokenSpecs: [
        {
          group: "Color (Brand & Surface)",
          primitiveToken: "terracotta-900",
          semanticToken: "color.action.primary.default",
          componentUsage: "PrimaryButton, BrandSquircle, ActiveProgressPill",
          valueSpec: "#B14612 (Hover #A33F0F / Pressed #8A3410)",
          wcagOrRule: "5.59:1 (AA) / 8.14:1 (AAA) vs Putih",
        },
        {
          group: "Color (Brand & Surface)",
          primitiveToken: "orange-050 / orange-100",
          semanticToken: "color.surface.brandTint",
          componentUsage: "HeroHighlightBanner, EstimasiTarifCard",
          valueSpec: "#FEF0E9 / #FACEBC",
          wcagOrRule: "15.9:1 vs ink #0B1424",
        },
        {
          group: "Color (Brand & Surface)",
          primitiveToken: "slate-950 / slate-800 / white",
          semanticToken: "color.text.primary / color.surface.card",
          componentUsage: "Heading, BodyForm, ModalCard, AppBar",
          valueSpec: "#0B1424 / #1F2D45 / #FFFFFF",
          wcagOrRule: "18.42:1 (AAA) & 13.82:1 (AAA)",
        },
        {
          group: "Color (Semantic Status)",
          primitiveToken: "crimson-700 / rose-050",
          semanticToken: "color.status.danger / danger-soft",
          componentUsage: "TolakBiayaTambahanBanner, DriverErrorLookBack",
          valueSpec: "#B42318 di atas #FBEAE8",
          wcagOrRule: "5.65:1 (AA Pass) + wajib ikon [!]",
        },
        {
          group: "Color (Semantic Status)",
          primitiveToken: "emerald-700 / azure-700 / amber-700",
          semanticToken: "color.status.success / info / warning",
          componentUsage: "Badge 3 Dek Muat ✓, Searching Driver, Info Kapasitas",
          valueSpec: "#047857 / #1D4ED8 (5.72:1) / #B45309",
          wcagOrRule: "Dipasangkan teks status & ikon SVG (no color alone)",
        },
        {
          group: "Typography",
          primitiveToken: "font.sans (Inter / Jakarta Sans)",
          semanticToken: "type.display / type.title / type.body",
          componentUsage: "Harga Rp123.000, Judul Layar, Label Alamat",
          valueSpec: "22pt Bold / 17pt Bold / 14pt Medium",
          wcagOrRule: "Body >= 14pt, nol paragraf ALL-CAPS panjang",
        },
        {
          group: "Spacing, Radius & Elevation",
          primitiveToken: "space.48 / space.16 / radius.12",
          semanticToken: "layout.safeAreaTop / touch.minTarget",
          componentUsage: "iPhone 14 Notch Safe Area, PrimaryCTA, BottomNav",
          valueSpec: "Top 48pt, CTA >= 48pt, IconBtn >= 44pt, Radius 12px",
          wcagOrRule: "Lolos iPhone 14 Hardware & Apple HIG / MD3",
        },
      ],
      nonColorCues: [
        {
          state: "Muatan Muat Sempurna (3 Dek)",
          colorPair: "Teks #047857 di atas #E7F6F0",
          nonColorMarker: "Ikon centang (✓) + label eksplisit 'Muat ✓ · 300×150×160 cm'",
          whereUsed: "Halaman 02 & D02 Pilih Armada",
        },
        {
          state: "Bak Terlalu Kecil (2 Dek)",
          colorPair: "Teks #92400E di atas #FCF1DC",
          nonColorMarker: "Label eksplisit '[Kurang untuk kursi ×6]' + catatan alas",
          whereUsed: "Halaman 02 & D02 Pilih Armada",
        },
        {
          state: "Peringatan Biaya Ilegal / Error Driver",
          colorPair: "Teks #B42318 di atas #FBEAE8",
          nonColorMarker: "Ikon peringatan segitiga [!] + garis batas tegas + tombol aksi pemulihan",
          whereUsed: "Halaman 04a/05a–05c & Banner Tolak Biaya",
        },
      ],
      buttons: [
        {
          variant: "Primary Button",
          appearance: "Fill Solid Terakota #B14612, Teks Putih #FFFFFF, Radius 12px, Tinggi >= 48pt",
          role: "Satu aksi konfirmasi utama pada tiap layar (contoh: Lihat Armada yang Muat, Konfirmasi Pesanan, Ambil Order).",
          exampleLabel: "Lihat Armada yang Muat",
        },
        {
          variant: "Secondary Button",
          appearance: "Latar Terang #FFFFFF / #F4F5F7, Border #D8D8D8, Teks #0B1424, Tinggi >= 44pt",
          role: "Aksi pendamping non-destruktif tanpa menyalip CTA primer (contoh: Ajukan Harga Sendiri, Hubungi CS, Simpan Rute).",
          exampleLabel: "Ajukan Harga Sendiri",
        },
        {
          variant: "Ghost / Utility Button",
          appearance: "Banner Bahaya #B42318 / Teks Aksi #8A3410 (8.14:1)",
          role: "Penolakan pungutan tambahan ilegal (+Rp20rb), pemicu simulasi error driver, serta akses Sheet Chat (09).",
          exampleLabel: "Tolak Biaya Tambahan",
        },
      ],
      boardFigures: [
        {
          figureNumber: "Gambar 4.2",
          title: "Board Fondasi 24 Variabel Warna & Skala Terakota (Figma Page 03)",
          caption:
            "Seluruh warna terikat pada Figma Variables (orange-050..orange-pressed, ink slate, dan status semantik) tanpa gradien agar kontras terjaga.",
          image: "/images/muatin/03_color_foundation.png",
          specTag: "Page 03 · 24 Variables",
        },
        {
          figureNumber: "Gambar 4.3",
          title: "Tabel Audit Kontras WCAG 2.x — 14 Pasangan Warna Lulus AA/AAA",
          caption:
            "Verifikasi matematis rasio kontras antara warna teks, latar kartu, banner bahaya, dan tombol aksi utama sebelum masuk fase prototyping.",
          image: "/images/muatin/03_tabel_kontras.png",
          specTag: "Page 03 · Audit Kontras",
        },
        {
          figureNumber: "Gambar 4.4",
          title: "Logo Mark M + Kotak Muatan, Skala Tipografi, Hirarki Tombol & Safe-Area",
          caption:
            "Penerapan logo resmi Muatin bersama hirarki tombol Primer (#B14612), Sekunder, Bahaya, dan aturan jarak notch iPhone 14 (48pt).",
          image: "/images/muatin/03_typo_tombol_logo.png",
          specTag: "Page 03 · Typography & Logo",
        },
      ],
    },
    lowFiWireframes: [
      {
        screen: "01 · Pesan Pickup (Low-Fi Skeleton 704×844)",
        stage: "Tahap Input",
        structureNotes: [
          "Safe-area atas 48px bersih dari notch iPhone 14 + Progress Bar Langkah 1/4.",
          "Kartu input rute bertumpuk: Titik Jemput -> Titik Tujuan -> Barang Bawaan.",
          "Anotasi eksplisit di samping wireframe menjelaskan tujuan tugas dan cabang error LF-03.",
        ],
      },
      {
        screen: "02 · Pilih Armada & Tawar (Low-Fi)",
        stage: "Tahap Pengolahan",
        structureNotes: [
          "Placeholder foto bak terbuka, ukuran P×L, kapasitas kg, serta badge cocok barang.",
          "Accordion Rincian Tarif + OfferToggle rentang tawar tarif aman.",
        ],
      },
      {
        screen: "03 · Order Saya Multi-Tab & Error",
        stage: "Tahap Output Terurut",
        structureNotes: [
          "Switch pill 'Order #1' dan 'Order #2' untuk memisahkan thread driver ganda.",
          "Panel fallback timeout dengan tombol Retry & Simpan Cache Lokal.",
        ],
      },
      {
        screen: "04 · Bukti Muat & Ajukan Banding",
        stage: "Tahap Bukti & Resolusi",
        structureNotes: [
          "Galeri foto barang terpasang & status pembayaran QRIS.",
          "Banner Tolak Tambahan Ongkos yang langsung membuka bottom-sheet CS.",
        ],
      },
    ],
    wireframeFigures: [
      {
        figureNumber: "Gambar 4.5",
        title: "Wireframe Low-Fi Grayscale 01 · Pesan Pickup + Anotasi Alur (704×844)",
        caption:
          "Transformasi Sitemap ke struktur grayscale sebelum pewarnaan, dilengkapi anotasi komponen, hierarki Rute -> Muatan -> Jadwal -> CTA, serta pemicu Look-Back LF-03.",
        image: "/images/muatin/05_lowfi_mobile.png",
        specTag: "Page 05 · Low-Fi Annotated",
      },
    ],
    interactiveStages: [
      {
        id: "input",
        stageLabel: "Tahap 1 · Input",
        title: "Pesan Pickup & Jenis Muatan",
        subtitle: "Pengguna mengisi rute dan memilih profil barang agar sistem memfilter armada yang benar-benar muat.",
        highlightBadge: "Safe-Area iPhone 14 >= 48px",
        fields: [
          { label: "Lokasi Jemput", value: "Kampus UM — Gerbang 3, Malang" },
          { label: "Tujuan", value: "Camping Ground, Kota Batu (14,2 km)" },
          { label: "Daftar Muatan", value: "Kasur double ×1, Kardus ×3, Kursi ×6" },
        ],
        actionLabel: "Cek Rekomendasi Armada",
        feedbackToast: "Rute & daftar muatan tersimpan di cache lokal. Melanjutkan ke analisis kapasitas bak...",
      },
      {
        id: "process",
        stageLabel: "Tahap 2 · Pengolahan",
        title: "Pilih Bak Pickup & Kunci Tarif Tawar",
        subtitle: "Foto bak + ukuran tertera jelas. Penawaran tarif dibatasi pada koridor harga adil agar driver tidak menolak atau memalak.",
        highlightBadge: "Tarif Terkunci Rp123.000",
        fields: [
          { label: "Armada Dipilih", value: "Pickup 3 Dek · Muat ✓ · 300×150×160 cm (Rp98.000)" },
          { label: "Rincian Lengkap", value: "Armada Rp98rb + Helper Rp20rb + Terpal Rp5rb = Rp123rb" },
          { label: "Mitra Bersih (22%)", value: "Terima Rp95.940 (Potongan -Rp27.060, Est. BBM)" },
        ],
        actionLabel: "Kunci Harga & Checkout 4-Tahap",
        feedbackToast: "Tarif Rp123.000 terkunci digital. Banner anti-tunai luar aplikasi aktif!",
      },
      {
        id: "output",
        stageLabel: "Tahap 3 · Output Terurut",
        title: "Isolasi Order #1 & Order #2 (+Pemulihan Error)",
        subtitle: "Mencegah bercampurnya notifikasi order kedua ke driver pertama; setiap order memiliki tracker, plat, dan chat terpisah.",
        highlightBadge: "2 Order Terisolasi Rapi",
        fields: [
          { label: "Tab Order #1", value: "Pak Sulistyo (H-1234-AB) · ETA 08:26 · Chat Aktif" },
          { label: "Tab Order #2", value: "SearchingPulse Terpisah (Radius Kota Malang)" },
          { label: "Fallback Jaringan", value: "Data Cache Cadangan ±6,8 km & Look-Back Aman ke 01" },
        ],
        actionLabel: "Simulasikan Driver Minta +Rp20rb",
        feedbackToast: "Order #2 tetap terisolasi. Banner Tolak Biaya Tambahan siap melindungi kesepakatan!",
      },
      {
        id: "proof",
        stageLabel: "Tahap 4 · Bukti",
        title: "Foto Serah Terima, Tolak Tambahan & Banding Online",
        subtitle: "Bila driver menagih ongkos luar kesepakatan atau terkena order fiktif, penyewa maupun mitra cukup melampirkan bukti di Banding 4-tahap.",
        highlightBadge: "Banding #4471 / #4486 Online",
        fields: [
          { label: "Proteksi Penyewa", value: "Tombol Tolak Biaya Tambahan -> Sheet Chat CS (09)" },
          { label: "Banding Mitra (08)", value: "Lampirkan Rekaman Suara & Chat (Estimasi ±1×24 jam)" },
          { label: "Status Perencanaan", value: "Prototipe Siap Uji Usability ke 5 Penyewa & 5 Driver" },
        ],
        actionLabel: "Simulasikan Banding & Konfirmasi Tiba",
        feedbackToast: "Skenario alur verifikasi bukti dan Banding Online lengkap tervalidasi di Figma!",
      },
    ],
  },
  bab5Testing: {
    planningStatusHeadline:
      "STATUS: SEBATAS PERENCANAAN — VALIDASI INTERNAL PROTOTIPE & RENCANA UJI PENGGUNA (BELUM DIUJI KE RESPONDEN AKHIR)",
    planningStatusNote:
      "Kelompok 4 menegaskan bahwa hingga laporan ini disusun, proyek Muatin berada pada fase penyelesaian perencanaan dan kesiapan prototipe Hi-Fi di Figma. Bagian 5.1 merekam audit internal teknis dan perbaikan iterasi antarmuka oleh tim, sedangkan Bagian 5.2 adalah protokol lengkap Rencana Usability Testing yang disiapkan untuk diujikan langsung ke calon pengguna.",
    evaluationApproach:
      "Evaluasi yang sudah dilakukan tim berupa inspeksi struktural & ergonomi langsung terhadap 9 halaman Figma (`27vPMqE2WHDmyAxaqYftL6`): pengecekan keterbacaan pada safe-area notch iPhone 14, audit kontras 24 Color Variables (14 pasangan WCAG AA/AAA), kelengkapan Look-Back dari 05c/03, dan integritas navigasi 297 reaksi interaktif antara 29 frame Mobile dan 8 frame Website Full HD.",
    readinessFindings: [
      {
        aspect: "Audit Internal Safe-Area Notch iPhone 14 & Web Full HD",
        result: "Top Safe-Area >= 48pt diverifikasi bersih di 29 frame Mobile serta tersambung ke 8 layar Website Full HD 1920×1080.",
        status: "Audit Internal ✓",
      },
      {
        aspect: "Audit Internal Kontras WCAG & 297 Reaksi Figma",
        result: "24 Color Variables terkunci (14 pasangan lolos >= 4.5:1 / AA+) dengan 297 prototype reactions aktif sebelum uji lapangan.",
        status: "Siap Diuji ✓",
      },
      {
        aspect: "Pengujian Lapangan ke Responden Nyata (PUTARAN 1)",
        result: "Belum dijalankan. Menunggu jadwal eksekusi dengan protokol Task vs Scenario, Think-Aloud, SEQ 7-poin, & kuesioner SUS di Bagian 5.2.",
        status: "RENCANA UJI",
      },
    ],
    iterations: [
      {
        title: "Iterasi Internal 1 · Perbaikan Tabrakan Notch iPhone 14 pada AppBar",
        before:
          "Pada draf wireframe/hi-fi awal, ikon Pesan Pickup dan Langkah 1/4 terlalu dekat ke tepi atas (y ~16px) sehingga berisiko tertutup lengkungan Dynamic Island / notch iPhone 14.",
        after:
          "Seluruh frame Hi-Fi dan Low-Fi diberi top safe-area >= 48px (76px header container) agar judul, tombol kembali, dan indikator langkah terbaca penuh.",
        rationale: "Temuan audit ergonomi internal untuk mencegah salah tekan (*fat-finger error*) serta menjaga standar Safe-Area iOS Apple HIG.",
      },
      {
        title: "Iterasi Internal 2 · Rebranding Asli 'Muatin' & Sinkronisasi Logo",
        before:
          "Sebagian judul frame awal masih memakai referensi aplikasi pesaing serta penanda placeholder generik.",
        after:
          "Rebranding penuh menjadi 'Muatin' dengan Logo Mark resmi (M + Kotak Muatan pentagon #B14612), disamakan persis antara Figma (halaman 00–09 & Board 03) dan portofolio web Next.js.",
        rationale: "Memenuhi arahan keaslian karya desain Kelompok 4 dan konsistensi identitas lintas media.",
      },
      {
        title: "Iterasi Internal 3 · Jalur Look-Back Saat Gagal Cari Driver (05a–05c)",
        before:
          "Rancangan awal berhenti buntu pada teks 'Driver tidak ditemukan' tanpa mempertahankan rute yang sudah diketik.",
        after:
          "Disisipkan layar 3-status (Idle / Pencarian Ulang +1.3s / Data Cache Cadangan ±6,8 km) dengan tombol kembali ke 01 tanpa kehilangan isian rute & muatan.",
        rationale: "Menerapkan kaidah User Flow Look-Back serta Heuristic #9 (*Recover from Errors*) sebelum diujikan ke pengguna nyata.",
      },
    ],
    testPlan: {
      objectives: [
        "Mengukur efektivitas dan efisiensi alur pemesanan pickup 4 tahap (memilih armada yang muat, mengunci harga wajar Rp123rb, dan memantau 2 order terpisah) pada kondisi nyata tanpa bantuan fasilitator — mengacu prinsip 'what user does, not what user says'.",
        "Menguji keterpahaman layar pemulihan error driver (Cache Lokal) dan keberanian penyewa menekan Tolak Biaya Tambahan saat simulasi pungutan liar.",
        "Mengukur persepsi transparansi potongan 22% dan kemudahan navigasi Banding Online 4-tahap dari sudut pandang mitra driver lokal.",
      ],
      participantStrategy:
        "Direncanakan merekrut n = 5 peserta per segmen persona utama sesuai panduan Modul Evaluasi Ibu Shofiyah (5 mahasiswa/pelaku UMKM yang pernah menyewa pickup + 5 mitra driver pickup lokal di Malang) untuk uji formatif temuan masalah (p >= 0.31 -> ~85% temuan), dan diperluas hingga n >= 12 bila tim berlanjut ke pengukuran benchmark skor SUS secara sumatif (Sauro & Lewis, 2016).",
      thinkAloudRules: [
        "Fasilitator membacakan cerita Scenario konteks lapangan TANPA pernah menyebut label tombol ('Lihat Armada', 'Tolak Biaya', atau 'Cari Lagi').",
        "Peserta diminta menyuarakan pikiran dan kebingungannya secara spontan (Think-Aloud Protocol) selama menjalankan tugas.",
        "Fasilitator dilarang membimbing (*leading*) atau membela desain; bila peserta bertanya letak menu, fasilitator membalikkan tanya secara netral: 'Menurut Anda, informasi itu seharusnya ada di bagian mana?'",
      ],
      taskScenarios: [
        {
          id: "SK-01",
          internalTask: "Memesan pickup yang muat membawa kasur double, kardus, & kursi ke Batu dengan rincian harga final.",
          userScenarioNoBias:
            "Anda menjadi panitia acara kampus di Batu dan harus membawa 1 kasur double, 3 kardus besar, serta 6 kursi dari Gerbang 3 UM besok pukul 08.00. Gunakan prototipe ini untuk memilih mobil yang pasti muat sampai kesepakatan harga terkunci.",
          targetOutcome: "Peserta memilih 3 Dek [Muat ✓] (bukan 2 Dek yang kurang) dan melihat rincian total Rp123.000.",
        },
        {
          id: "SK-02",
          internalTask: "Menangani kegagalan pencarian driver sementara (timeout) tanpa mengetik ulang rute.",
          userScenarioNoBias:
            "Pukul 19.30 WIB sinyal di area kampus melemah dan kendaraan sulit ditemukan untuk rute yang baru Anda masukkan tadi. Coba lanjutkan pencarian atau amankan pesanan Anda agar tidak perlu mengisi ulang data dari awal.",
          targetOutcome: "Peserta mengenali opsi Cari Ulang / Data Cadangan Cache Lokal dan berhasil kembali ke rute tersimpan.",
        },
        {
          id: "SK-03",
          internalTask: "Memantau 2 unit mobil sekaligus dan menolak pungutan ongkos tambahan tunai di lokasi.",
          userScenarioNoBias:
            "Anda menyewa 2 mobil sekaligus. Saat mobil pertama dalam perjalanan, sopir menelepon meminta uang tambahan Rp20.000 tunai di luar kesepakatan. Periksa kondisi kedua mobil Anda dan lakukan tindakan perlindungan tarif melalui aplikasi.",
          targetOutcome: "Peserta bisa berpindah antara Order 1 dan Order 2 tanpa bingung, lalu memicu fitur penolakan biaya tambahan.",
        },
        {
          id: "SK-04",
          internalTask: "Mengajukan keberatan pembekuan akun mitra pengemudi dengan lampiran bukti.",
          userScenarioNoBias:
            "(Skenario Peran Driver) Setelah menyelesaikan order, akun Anda terkena sanksi karena order fiktif kemarin (#4471). Anda punya rekaman percakapan dengan pemesan. Ajukan klarifikasi resmi Anda lewat aplikasi tanpa datang ke Surabaya.",
          targetOutcome: "Peserta menemukan riwayat pelanggaran #4471, melampirkan bukti, dan menyelesaikan pengajuan Banding 4-tahap.",
        },
      ],
      plannedMetrics: [
        {
          isoPillar: "Effectiveness",
          metricName: "Task Completion Rate (%)",
          instrument: "Catatan berhasil/gagal biner per skenario (0/1)",
          targetBenchmark: "Minimal >= 80% selesai mandiri tanpa panduan",
          statisticalPlan: "Adjusted-Wald 95% CI (+2 sukses/+2 gagal bila n kecil); uji Exact/Mid-p Binomial jika sukses/gagal < 15.",
        },
        {
          isoPillar: "Efficiency",
          metricName: "Time on Task & Error Recovery Rate",
          instrument: "Timer detik penyelesaian SK-01..04 & hitungan salah klik",
          targetBenchmark: "SK-01 <= 90 detik; Look-Back recovery <= 20 detik",
          statisticalPlan: "Untuk n < 25: Log-Transform ln(t) & Geometric Mean + 95% t-CI (Sauro & Lewis Bab 3–4).",
        },
        {
          isoPillar: "Satisfaction (Post-Task)",
          metricName: "Single Ease Question (SEQ)",
          instrument: "1 item skala 7-poin langsung setelah setiap tugas (1=Sangat Sulit, 7=Sangat Mudah)",
          targetBenchmark: "Rata-rata >= 5.5 / 7.0",
          statisticalPlan: "Mean & t-Confidence Interval per skenario.",
        },
        {
          isoPillar: "Satisfaction (Post-Study)",
          metricName: "System Usability Scale (SUS Bahasa Indonesia)",
          instrument: "10 item skala Likert 1–5 di akhir seluruh sesi + inspeksi 3 'Ms'",
          targetBenchmark: ">= 68.0 (Rata-rata Global) — Target Grade >= B (74.1+)",
          statisticalPlan: "Curved Grading Scale Sauro-Lewis (Tabel 8.5), sub-skala Usable & Learnable, & One-Sample t-test vs 68.",
        },
      ],
      severityProtocol: [
        {
          level: "Critical",
          nielsenScale: "Skor 4 · Usability Catastrophe",
          actionRule: "Menghalangi tugas tuntas (mis. tidak sadar bisa tolak biaya tambahan / data terhapus saat Look-Back) — wajib diperbaiki sebelum rilis.",
        },
        {
          level: "Serious",
          nielsenScale: "Skor 3 · Major Problem",
          actionRule: "Membuat peserta bingung > 30 detik atau salah mengira biaya bersih driver — prioritas tinggi perbaikan UI/copy.",
        },
        {
          level: "Minor",
          nielsenScale: "Skor 1–2 · Cosmetic / Minor",
          actionRule: "Ketidaknyamanan visual kecil tanpa menghambat tujuan — dicatat untuk penyempurnaan Design System.",
        },
      ],
    },
  },
  penutup: {
    conclusion:
      "Muatin membuktikan bahwa penerapan siklus perencanaan User-Centered Design secara terstruktur—mulai dari wawancara riil penyewa dan mitra, analisis kompetitif, definisi Scope Restraint, Sitemap & User Flow ber-Look-Back, spesifikasi 24 Design Tokens WCAG AA, hingga prototipe Hi-Fi dual-platform—mampu memetakan solusi menyeluruh atas konflik tarif liar, salah kapasitas bak, dan tercampurnya Multi-Order sebelum satu baris kode backend dibangun.",
    futureImpacts: [
      {
        horizon: "Jangka Pendek (Lingkungan Kampus & Event Mahasiswa)",
        outcome:
          "Kepanitiaan organisasi dan mahasiswa pindahan tidak lagi bergantung pada negosiasi WhatsApp tanpa jaminan, karena ukuran bak, total biaya Rp123.000, dan pelacakan 2 armada tercatat jelas.",
        tiedFeature: "Kalkulator Kecocokan Bak 3 Dek & Tawar Tarif Berbatas Wajar",
      },
      {
        horizon: "Jangka Menengah (Skala Mitra Pickup Kota Malang)",
        outcome:
          "Pengemudi pickup lokal memperoleh kalkulasi penghasilan bersih pasca potongan 22% sejak awal order serta hak klarifikasi sanksi via Banding Online tanpa meninggalkan pekerjaannya untuk ke Surabaya.",
        tiedFeature: "Beranda Mitra Transparan 22% & Banding Online 4-Tahap (#4471/#4486)",
      },
    ],
    nextSteps: [
      "Melampirkan bukti foto dokumentasi bersama responden wawancara (Inggrid, Hafiz, Pak Rendy) untuk melengkapi Lampiran B.",
      "Menjalankan Putaran 1 Usability Testing langsung terhadap 5 penyewa pickup kampus dan 5 mitra pengemudi sesuai skenario SK-01..SK-04 di Bab 5.2.",
      "Menghitung Adjusted-Wald Completion Rate, Geometric Mean waktu tugas, SEQ, dan SUS Bahasa Indonesia untuk menentukan iterasi desain pasca-uji.",
    ],
    realWorldBoundaries: [
      "Tarif, jarak 14,2 km, potongan 22%, dan nomor pelanggaran pada prototipe masih memakai skenario simulasi dan memerlukan kalibrasi API tarif aktual pada tahap pengembangan.",
      "Keberhasilan Banding Online di produksi nyata bergantung pada SLA tim operasional layanan pelanggan serta kebijakan mitra aplikasi.",
    ],
  },
  references: [
    "Brooke, J. (1996). SUS: A 'quick and dirty' usability scale. In P. W. Jordan, B. Thomas, B. A. Weerdmeester, & A. L. McClelland (Eds.), Usability Evaluation in Industry (pp. 189–194). Taylor & Francis.",
    "British Design Council. (2005). Eleven lessons: Managing design in eleven global brands (Double Diamond framework). Design Council UK.",
    "International Organization for Standardization. (2018). Ergonomics of human-system interaction — Part 11: Usability: Definitions and concepts (ISO 9241-11:2018).",
    "Kirana, C. (2024). Interaksi Manusia dan Komputer: Mastering UI/UX. Malang: Media Nusa Creative.",
    "Marcotte, E. (2010). Responsive Web Design. A List Apart.",
    "Nielsen, J. (1994). Enhancing the explanatory power of usability heuristics / Severity ratings for usability problems. Nielsen Norman Group.",
    "Plattner, H. (2010). An Introduction to Design Thinking: Process Guide. Hasso Plattner Institute of Design at Stanford (d.school).",
    "Sauro, J., & Lewis, J. R. (2016). Quantifying the User Experience: Practical Statistics for User Research (2nd ed.). Morgan Kaufmann.",
    "Shofiyah, A. I. (2025). Modul Perkuliahan Desain UI/UX: Evaluasi dan Testing & Pedoman Struktur Laporan UCD. Universitas Negeri Malang.",
    "World Wide Web Consortium. (2023). Web Content Accessibility Guidelines (WCAG) 2.2. W3C.",
  ],
  appendices: [
    {
      id: "lampiran-a",
      title: "Lampiran A — Panduan Pertanyaan Wawancara Awal (Customer & Mitra)",
      description: "Butir pertanyaan terbuka yang dipakai tim pada fase Empathize sebelum mensintesis Persona dan Affinity Diagram.",
      headers: ["Segmen", "Fokus Pertanyaan Lapangan", "Tujuan Riset"],
      rows: [
        ["Penyewa Kampus", "Bagaimana alur Anda mencari mobil pickup terakhir kali, dan kendala apa yang terjadi saat barang dimuat atau saat driver tiba?", "Menggali gap kapasitas bak dan ketepatan waktu."],
        ["Penyewa Kampus", "Apakah Anda pernah memesan lebih dari satu unit atau diminta ongkos tambahan di luar harga aplikasi? Bagaimana penyelesaiannya?", "Mengidentifikasi bug Multi-Order dan pungutan liar."],
        ["Mitra Driver", "Bagaimana potongan komisi dan biaya operasional (BBM/setoran) memengaruhi penerimaan order dalam/luar kota saat ini?", "Mengukur kebutuhan transparansi net 22% sebelum ambil order."],
        ["Mitra Driver", "Bagaimana prosedur bila akun terkena laporan atau order fiktif? Hambatan apa yang paling memberatkan?", "Memetakan kebutuhan Banding Online berbukti di HP."],
      ],
    },
    {
      id: "lampiran-b",
      title: "Lampiran B — Log Data Wawancara & Status Dokumentasi Foto Narasumber",
      description: "Kejujuran rekam bukti penelitian primer Kelompok 4 hingga tahap perencanaan.",
      headers: ["Narasumber / Sesi", "Status Data & Audio", "Hasil Pilah Dokumentasi Foto (Full vs Preview)"],
      rows: [
        ["Inggrid Donatan Putong (Psikologi S1)", "Rekaman `Responden 1.mp3` (6:11) & sintesis terdokumentasi di Bab 3.1", "FOTO FULL TERLAMPIR (`Foto Bukti Mhs Psikolog Inggrid.jpeg`). Crop terpisah dikecualikan karena berisi foto Hafidz."],
        ["Muhammad Dani Firmansyah (Teknik Elektro '25)", "Rekaman `Responden 2.mp3` (5:43) — isu dimensi 2/3 Dek & +20rb di Bab 3.1", "FOTO FULL TERLAMPIR (`Foto Mhs Bukti Lain Muatin.jpeg`)."],
        ["Hafiz (PTI '24 · Proker Camping Ground)", "Rekaman `Responden 3.mp3` (8:20) — skenario 2 pickup & notif tercampur", "FOTO FULL TERLAMPIR (`Foto Bukti Mhs Hafiz.jpeg`)."],
        ["Pak Rendy (Mitra Pickup Malang)", "Rekaman `New Recording 5` (10:01) & `New Recording 6` (1:20)", "PREVIEW / PROFIL TERLAMPIR (`Pak Rendy.jpeg`); foto full kelompok belum diambil terpisah."],
      ],
    },
    {
      id: "lampiran-c",
      title: "Lampiran C — Aturan Logika & Skenario Simulasi Konsisten (Low-Fi -> Hi-Fi)",
      description: "Daftar aturan sistem yang diterapkan seragam pada seluruh layar prototipe agar pengujian tidak bias angka acak.",
      headers: ["Parameter Aturan", "Nilai Simulasi Resmi", "Implikasi pada Antarmuka & User Flow"],
      rows: [
        ["Rute & Jarak Baku", "Kampus UM Gerbang 3 -> Camping Ground Batu (14,2 km)", "Konsisten tampil di input 01, peta D01, & tracker 04a."],
        ["Profil Muatan Uji", "Kasur double ×1 + Kardus ×3 + Kursi ×6", "Memicu 2 Dek berstatus [Kurang] dan 3 Dek berstatus [Muat ✓] secara deterministik."],
        ["Kalkulasi Tarif Penyewa", "Armada Rp98.000 + Helper Rp20.000 + Terpal Rp5.000 = Rp123.000", "Angka akhir terkunci sebelum Checkout 4-tahap & menjadi dasar proteksi +Rp20rb."],
        ["Kalkulasi Bersih Mitra (-22%)", "Rp123.000 − Potongan 22% (Rp27.060) = Terima Rp95.940", "Dihitung otomatis di Beranda Mitra (06 / D06) beserta estimasi bersih pasca BBM ±Rp70.940."],
      ],
    },
    {
      id: "lampiran-d",
      title: "Lampiran D — Instrumen Kuesioner SUS Bahasa Indonesia & Lembar Observasi Kosong (Siap Uji)",
      description: "Diadaptasi dari Brooke (1996) & Sauro-Lewis (2016) Bab 8; belum diisi hasil pengguna karena proyek masih di tahap perencanaan.",
      headers: ["No", "Pernyataan Instrumen Evaluasi (Skala 1 Sangat Tidak Setuju – 5 Sangat Setuju)", "Polaritas & Status"],
      rows: [
        ["1", "Saya rasa saya akan sering menggunakan sistem Muatin ini apabila tersedia.", "Item (+) · Rumus (x − 1) · Belum Diuji"],
        ["2", "Saya merasa antarmuka Muatin ini terlalu rumit tanpa alasan yang jelas.", "Item (−) · Rumus (5 − x) · Belum Diuji"],
        ["3", "Saya merasa alur pemesanan dan pelacakan pickup di Muatin mudah digunakan.", "Item (+) · Rumus (x − 1) · Belum Diuji"],
        ["4", "Saya membutuhkan bantuan orang teknis/fasilitator untuk memakai fitur Muatin.", "Item (− / Learnable) · Rumus (5 − x) · Belum Diuji"],
        ["5", "Berbagai fungsi di Muatin (pilih bak, rincian harga, multi-order) terintegrasi dengan baik.", "Item (+) · Rumus (x − 1) · Belum Diuji"],
        ["6–10", "Item 6–10 (inkonsistensi, kecepatan belajar orang lain, kerumitan, percaya diri, perlu belajar banyak hal)", "Lengkapi saat pengujian n >= 5..12 selesai; target skor Mean SUS >= 68.0"],
      ],
    },
  ],
};
