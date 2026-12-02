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
    "https://www.figma.com/proto/27vPMqE2WHDmyAxaqYftL6/MUATIN?page-id=136%3A2&node-id=215-457&starting-point-node-id=215%3A457",
  figmaNote:
    "Prototipe Lengkap 9 Halaman (Logo Resmi Muatin, 24 Color Variables WCAG AA, 29 Mobile iPhone 14 390×844 & 8 Portal Web Full HD 1920×1080 · 297 Reaksi Interaktif) aktif di Figma.",
  heroSummary:
    "Muatin menyelesaikan kekacauan pemesanan angkutan barang mahasiswa, UMKM, & panitia acara kampus: mulai dari driver telat malam, permintaan tambahan ongkos Rp20.000+ di lokasi, notifikasi Multi-Order tertukar, ketiadaan foto armada & kapasitas bak, hingga perlindungan mitra driver (potongan 22% transparan & Banding Online 4-tahap) di HP (390×844) dan Desktop Full HD (1920×1080).",
  personas: [
    {
      roleTag: "PERSONA A · CUSTOMER PRIMER",
      name: "Nadia Putri (21 th · Pindahan & Panitia Event)",
      profile: "Sintesis Inggrid (Psikologi) & Hafiz (PTI '24) · Rute Kampus UM Gerbang 3 -> Batu.",
      painSummary:
        "Khawatir sopir membatalkan order karena barang (Kasur double ×1, Kardus ×3, Kursi ×6) tidak muat di bak pickup, menagih tambahan Rp20.000 di luar kesepakatan, atau mencampur notifikasi ketika memesan 2 unit pickup sekaligus.",
      goal:
        "Mengetahui ukuran armada yang pasti muat lewat foto bak + dimensi nyata, mengunci tarif final Rp123.000 (QRIS), dan memantau Order 1 & Order 2 pada tab terpisah.",
      avatar: "/images/portrait-lisa.jpg",
    },
    {
      roleTag: "PERSONA B · MITRA DRIVER PRIMER",
      name: "Sulistyo (34 th · Mitra Pickup 3 Dek H-1234-AB)",
      profile: "Sintesis Pak Rendy (Driver Malang) · Beroperasi area Blimbing & Jl. Veteran Malang.",
      painSummary:
        "Terbebani potongan aplikasi 22% yang tidak transparan di awal, order fiktif atau pooling bermuatan tak sesuai yang merusak rating, serta kewajiban banding pembekuan akun (#4471 & #4486) tatap muka ke Surabaya.",
      goal:
        "Melihat rincian bersih transparan (Rp123.000 - potongan 22% Rp27.060 = terima Rp95.940; estimasi bersih pasca BBM ±Rp70.940) serta mengajukan Banding Online 4-tahap berbukti rekaman/chat.",
      avatar: "/images/portrait-hafidz.jpg",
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
      systemFlow: "Validasi rute Kampus UM Gerbang 3 -> Batu & muatan (Kasur×1, Kardus×3, Kursi×6) lalu analisis kapasitas 0.8s (01b).",
      endGoal: "Rekomendasi terurut 2 Dek [Kurang], Pickup 3 Dek [Muat ✓ Rp98rb], & Engkel Box berfoto unit.",
      previewImage: "/images/muatin/09_m02_pilih_armada.png",
      routeTrace: "01 -> 01b -> 02 / D02",
    },
    {
      id: "FLOW 02",
      buttonLabel: "Konfirmasi Pesanan (Rp123rb)",
      variant: "Obsidian",
      systemFlow: "Rincian terbuka (98rb+20rb+5rb QRIS) + animasi Checkout 4-Tahap (03a..03d): Validasi -> Kunci Tarif -> Dispatch -> Centang.",
      endGoal: "Tarif Rp123.000 terkunci digital permanen dan siap dipantau pada tracker aktif.",
      previewImage: "/images/muatin/09_m03d_checkout_ok.png",
      routeTrace: "03 -> 03a..03d -> D03",
    },
    {
      id: "FLOW 03",
      buttonLabel: "Tolak Biaya Tambahan (+20rb)",
      variant: "Warning",
      systemFlow: "Banner merah memblokir pungutan tunai liar di lokasi saat memantau Order 1 & 2 terpisah serta membuka Chat CS (09).",
      endGoal: "Order #1 (Sulistyo) & Order #2 tetap terisolasi dengan tarif kesepakatan awal terlindungi.",
      previewImage: "/images/muatin/09_d04_multiorder_web.png",
      routeTrace: "04a/04b -> 09 -> 10e / D04",
    },
    {
      id: "FLOW 04",
      buttonLabel: "Cari Lagi / Cache Lokal",
      variant: "Info",
      systemFlow: "Saat timeout driver (05a Idle), sistem mencoba radius lebih luas 1.3s (05b) atau memuat Cache Cadangan ±6,8 km (05c).",
      endGoal: "Data cadangan & alamat jemput tetap tersimpan aman (Look-Back aman ke 01 tanpa ketik ulang).",
      previewImage: "/images/muatin/09_d05_error_web.png",
      routeTrace: "05a -> 05b -> 05c / D05",
    },
    {
      id: "FLOW 05",
      buttonLabel: "Ambil Order / Ajukan Banding",
      variant: "LookBack",
      systemFlow: "Mitra memeriksa net Rp95.940 pasca potongan 22% di 06, atau mengirim bukti rekaman/chat #4471/#4486 di Akun & Banding (08).",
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
      id: "mu-ds-color",
      category: "Design System",
      title: "03 · Fondasi 24 Color Variables & Aturan Oranye v2",
      subtitle: "Skala Terakota (orange-050..orange-pressed), ink slate gelap, serta token semantik tanpa warna lepas.",
      image: "/images/muatin/03_color_foundation.png",
      specTag: "Page 03 · Tokens",
    },
    {
      id: "mu-ds-wcag",
      category: "Design System",
      title: "03 · Tabel Audit Kontras WCAG 2.x (14 Pasangan Lolos)",
      subtitle: "Seluruh pasangan teks & tombol (18.42:1 ink, 5.59:1 orange-900, 5.65:1 danger) terverifikasi AA/AAA.",
      image: "/images/muatin/03_tabel_kontras.png",
      specTag: "Page 03 · WCAG AA",
    },
    {
      id: "mu-ds-type",
      category: "Design System",
      title: "03 · Tipografi Inter, Hirarki Tombol & Grid iPhone 14",
      subtitle: "CTA Primer #B14612 48pt (1 per layar), Sekunder netral, Bahaya (Tolak), dan Safe-Area Notch 48pt.",
      image: "/images/muatin/03_typo_tombol_logo.png",
      specTag: "Page 03 · Hierarchy",
    },
    {
      id: "mu-sw-riset",
      category: "Sitemap & Wireframe",
      title: "01 · Riset Lapangan (Pak Rendy, Inggrid, Hafiz) & Persona",
      subtitle: "Catatan konsultasi Ibu Shofi, Competitive Analysis vs kompetitor, POV/HMW, serta Persona Customer & Driver.",
      image: "/images/muatin/01_riset_ucd.png",
      specTag: "Page 01 · Empathize-Define",
    },
    {
      id: "mu-sw-flow",
      category: "Sitemap & Wireframe",
      title: "02 · Sitemap 5 Tab BottomNav & User Flow Look-Back",
      subtitle: "Peta hierarki 5 tab + flowchart standar (Oval Start/End, Decision < >, dan jalur Look-Back recovery).",
      image: "/images/muatin/02_sitemap_userflow.png",
      specTag: "Page 02 · Architecture",
    },
    {
      id: "mu-sw-lowfi",
      category: "Sitemap & Wireframe",
      title: "05 · Low-Fi Grayscale 704×844 & Anotasi iPhone 14",
      subtitle: "Struktur skeleton Input Rute, muatan Kasur/Kardus/Kursi, & rekomendasi awal Pickup 3 Dek.",
      image: "/images/muatin/05_lowfi_mobile.png",
      specTag: "Page 05 · Low-Fi",
    },
    {
      id: "mu-mob-ready",
      category: "Mobile (390×844)",
      title: "00c · Splash Identitas Asli Muatin (iPhone 14 Ready)",
      subtitle: "Logo mark kotak muatan + huruf M, slogan 'Kirim yang penting, tanpa rumit', bebas merek lama.",
      image: "/images/muatin/09_m00c_ready.png",
      specTag: "Mobile 390×844",
    },
    {
      id: "mu-mob-pickup",
      category: "Mobile (390×844)",
      title: "01 · Pesan Pickup (Input Rute, Barang & Jadwal)",
      subtitle: "Safe-area notch 48pt rapi, tag muatan (Kasur×1, Kardus×3, Kursi×6), & pemicu simulasi error driver.",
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
      title: "D02 · Komparasi 3 Armada Bak Berfoto (Grid 3 Kolom)",
      subtitle: "Membandingkan 2 Dek (Agak Sempit), 3 Dek (Muat Sempurna ✓), dan Engkel Box secara berdampingan.",
      image: "/images/muatin/09_d02_armada_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "mu-web-d04",
      category: "Desktop Full HD",
      title: "D04 · Monitor Multi-Order Terisolasi & Blokir +Rp20rb",
      subtitle: "Sidebar pemisah Order 1 (Sulistyo N 8412 AB) & Order 2 dengan peta live dan tombol Tolak merah.",
      image: "/images/muatin/09_d04_multiorder_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "mu-web-d06",
      category: "Desktop Full HD",
      title: "D06 · Beranda Mitra Driver & Kalkulasi Net Pasca Potongan 22%",
      subtitle: "Memperlihatkan nilai dibayar pelanggan Rp123.000, potongan 22% -Rp27.060, terima Rp95.940, & est. BBM.",
      image: "/images/muatin/09_d06_mitra_web.png",
      specTag: "Desktop 1920×1080",
    },
    {
      id: "mu-web-d07",
      category: "Desktop Full HD",
      title: "D07 · Bayar QRIS & Pusat Banding Mitra Desktop",
      subtitle: "Integrasi status tagihan digital serta pengajuan banding online 4 langkah bagi mitra terdampak.",
      image: "/images/muatin/09_d07_banding_web.png",
      specTag: "Desktop 1920×1080",
    },
  ],
  bab1Overview: {
    summary:
      "Muatin adalah platform digital pemesanan pickup & mobil barang berbasis User-Centered Design (UCD) untuk pelanggan umum maupun mitra pengemudi lokal. Siklus perancangan lengkap berjalan mulai Empathize (wawancara penyewa pickup kampus & mitra driver Pak Rendy di Malang), Define (Affinity Diagram, Persona Customer & Mitra, Competitive Analysis, POV, HMW, RQ), Ideate & Architecture (Sitemap 5 tab, User Flow ber-Look-Back, Wireframe Kit grayscale, Low-Fi beranotasi HP & Desktop Full HD), Prototype Hi-Fi (24 Color Variables WCAG AA, 29 Mobile iPhone 14 390×844 & 8 Portal Website Full HD 1920×1080 dengan 297 reaksi interaktif), hingga Testing & Iterasi teknis (perbaikan safe-area notch 48pt, rebrand total bebas merek eksisting, serta fallback error driver).",
    duration: "8 Minggu (Perkuliahan UI/UX Semester Berjalan)",
    targetDevice:
      "Dual-Platform Terintegrasi: Mobile iOS (iPhone 14 · 390×844 · Safe-Area >= 48pt) & Website Full HD (1920×1080 Auto-Layout)",
    tools: [
      {
        name: "Figma Design System & Prototyping",
        purpose:
          "24 Color Variables WCAG AA, Wireframe Kit Grayscale, 29 Mobile iPhone 14 + 8 Website Full HD screens, & 297 reaksi prototype",
      },
      {
        name: "Next.js + Tailwind + Framer Motion",
        purpose: "Dokumentasi laporan web statis, galeri Figma 4 kategori, & widget simulasi alur 4 tahap",
      },
      {
        name: "Wawancara Lapangan & Konsultasi Dosen",
        purpose: "Transkrip penyewa (Inggrid & Hafiz), mitra driver (Pak Rendy Malang), & review Ibu Shofi",
      },
    ],
    teamRoles: [
      { member: "Muhammad Rayhan Najib", responsibility: "Arsitektur web Next.js, perumusan User Flow look-back & komponen simulasi" },
      { member: "Lisa Rukmana Nur Indriana", responsibility: "Wawancara pengguna, Affinity Diagram, POV & HMW" },
      { member: "Hafidz Qandis Fitrarobi", responsibility: "Sitemap sistem Multi-Order, state pencarian driver & alur Banding" },
      { member: "Muhammad Ali Fahmi", responsibility: "Design System Primer/Sekunder, tata letak safe-area iPhone 14 & iterasi UI" },
    ],
  },
  bab2Background: {
    contextParagraph:
      "Mahasiswa, UKM, dan panitia kegiatan di lingkungan Universitas Negeri Malang rutin menyewa mobil pickup untuk mengangkut drum alat musik, meja, perlengkapan camping ground, dan properti dekorasi. Saat ini mereka terjebak pada dua opsi yang sama-sama rapuh: mencari kontak driver lewat WhatsApp kenalan/rektorat tanpa kepastian jadwal, atau memakai aplikasi logistik instan yang mengalami ketimpangan informasi di lapangan.",
    painHighlights: [
      "Pesanan 2 armada sekaligus menyebabkan notifikasi & lokasi driver 1 dan 2 tercampur.",
      "Pengemudi datang terlambat hingga malam (19.30-20.00 WIB) dan meminta tambahan biaya Rp20.000+ di lokasi karena tidak ada kesepakatan harga dan panduan kapasitas barang sejak awal.",
      "Pengguna kesulitan membayangkan apakah drum, meja, atau kardus muat ke bak armada karena tidak ada foto kendaraan maupun estimasi muatan.",
    ],
    empathizeDefineDigest:
      "Berangkat dari temuan Empathize (2 responden penyewa langsung) dan Define (POV & HMW), kebutuhan utama pengguna adalah platform pickup dengan transparansi harga negosiasi berbatas wajar, identifikasi armada berfoto serta kapasitas jelas, pemisahan tracker Multi-Order yang tidak tertukar, dan mekanisme resolusi sengketa saat driver meminta ongkos tambahan sepihak.",
  },
  bab3Research: {
    primaryCollection: [
      {
        respondent: "Inggrid Donatan Putong",
        background: "Mahasiswa Psikologi S1 · Penyewa Pickup Kegiatan Kampus",
        interviewer: "Tim Riset Kelompok 4 (Responden 1)",
        keyFindings: [
          "Menyewa mobil pickup untuk mengangkut peralatan kegiatan seperti drum, meja, dan dekorasi panggung.",
          "Selama ini memesan sopir melalui nomor WhatsApp kenalan/rektorat tanpa jaminan sistem pelacakan.",
          "Menyepakati harga di awal chat untuk mencegah cekcok di lokasi muat; berharap adanya layanan pickup bermitra yang jauh lebih terkelola dan transparan.",
        ],
      },
      {
        respondent: "Hafiz",
        background: "Mahasiswa PTI '24 · Panitia Proker di Camping Ground",
        interviewer: "Tim Riset Kelompok 4 (Responden 3)",
        keyFindings: [
          "Memesan 2 unit pickup Lalamove sekaligus sekitar pukul 17.30 WIB untuk membawa barang proker.",
          "Pickup 1 berjalan ramah dan sesuai tarif, namun pickup 2 datang sangat terlambat malam (19.30-20.00 WIB), bersikap emosi di lokasi, dan meminta tambahan charge >Rp20.000.",
          "Notifikasi dan tracking order 2 tercampur masuk ke thread driver 1; berharap ada fitur tawar harga dengan batas rekomendasi (ala InDrive), foto asli kendaraan, serta panduan kapasitas muatan.",
        ],
      },
      {
        respondent: "Pak Rendy",
        background: "Mitra Driver Pickup Lokal · Area Operasional Malang",
        interviewer: "Riset Primer Lapangan Sisi Mitra Driver",
        keyFindings: [
          "Menanggung potongan aplikasi berat 22% per order dengan kewajiban saldo top-up sebelum bisa mengambil pesanan.",
          "Order luar kota sering rugi: misalnya Malang -> Surabaya Rp250rb harus menanggung BBM Rp200rb serta setoran unit Rp100-120rb/hari.",
          "Marak order pooling murah untuk muatan berat pindahan kos serta order fiktif yang merusak rating akun; pengajuan banding pembekuan akun hanya dilayani tatap muka ke Surabaya.",
        ],
      },
    ],
    secondaryCollection: [
      "Konsultasi Dosen Pengampu (Ibu Shofiyah Al Idrus, M.Kom.): perluas segmen ke seluruh kebutuhan angkutan besar umum, hilangkan argo liar di luar aplikasi, terapkan deal harga dua sisi berbatas wajar, & rebrand total bebas merek kompetitor.",
      "Observasi komparatif alur pemesanan angkutan barang instan eksisting (ketiadaan rekomendasi ukuran bak, kartu Order 1 vs 2 tercampur, & audit safe-area notch iPhone 14 >= 48pt).",
    ],
    affinityClusters: [
      {
        cluster: "1. Kepastian Harga & Anti-Pungutan Tambahan",
        frequencyTag: "Prioritas Kritis",
        points: [
          "Negosiasi harga transparan dengan batas bawah/atas rekomendasi sebelum pickup berangkat.",
          "Tolak & Laporkan Banding otomatis apabila mitra meminta ongkos tambahan di luar kesepakatan aplikasi.",
        ],
      },
      {
        cluster: "2. Visual Armada & Kalkulator Kelayakan Muat",
        frequencyTag: "Usability Gap",
        points: [
          "Foto asli bak pickup/van beserta dimensi panjang x lebar dan daya angkut dalam kg.",
          "Label kecocokan barang konkret (misalnya: set drum, meja lipat, 12 dus barang proker).",
        ],
      },
      {
        cluster: "3. Isolasi Tracking Multi-Order & Pemulihan Error",
        frequencyTag: "Keandalan Sistem",
        points: [
          "Kartu Order #1 dan Order #2 terpisah total lengkap dengan plat nomor dan chat masing-masing sopir.",
          "Penanganan error pencarian driver dengan opsi Coba Lagi atau Simpan Draf Offline (cache lokal) agar alamat tidak hilang.",
        ],
      },
    ],
    observationOutcome:
      "Hasil sintesis riset membuktikan bahwa ketidakpercayaan penyewa angkutan bukan berasal dari lamanya waktu tunggu semata, melainkan absennya kejelasan kapasitas bak, kaburnya komponen biaya sebelum berangkat, serta bercampurnya status saat memesan lebih dari satu armada.",
    povHmwList: [
      {
        userPersona: "Panitia proker & penyewa pickup kampus (Hafiz & Inggrid)",
        need: "Mendapat kejelasan kapasitas armada, kepastian harga sejak awal, dan pemisahan tracking jika memesan lebih dari satu mobil sekaligus.",
        insight: "Sopir sering menaikkan tarif mendadak dan notifikasi order ganda tercampur sehingga koordinasi di lapangan ricuh.",
        hmw: "Bagaimana kita membantu penyewa memastikan muatan cocok dengan armada dan mengunci kesepakatan harga transparan sebelum driver tiba?",
        researchQuestion: "Elemen informasi apa pada kartu armada dan rincian tarif yang paling efektif mencegah perselisihan harga di titik penjemputan?",
      },
    ],
  },
  bab4Solution: {
    sitemap: [
      {
        section: "00 · Onboarding & Autentikasi",
        route: "/splash -> /login",
        children: ["Splash Identitas Muatin", "Masuk / Verifikasi Nomor HP", "Switch Peran: Penyewa <-> Mitra Driver"],
      },
      {
        section: "01 · Pesan Pickup (Tahap Input)",
        route: "/pesan-pickup",
        children: ["Pin Titik Jemput & Tujuan", "Checklist Barang & Rekomendasi Armada", "Pilih Jadwal: Sekarang / Terjadwal"],
      },
      {
        section: "02 · Pilih Armada & Tawar (Pengolahan)",
        route: "/pilih-armada -> /rincian-tarif",
        children: ["Kartu Pickup / Blind Van berfoto & dimensi", "Toggle Tawar Tarif Berbatas Wajar", "Rincian Biaya Terbuka + Bayar QRIS/Tunai"],
      },
      {
        section: "03 · Order Saya & Error Recovery (Output Terurut)",
        route: "/order-saya",
        children: ["Tab Terpisah: Order #1 & Order #2", "Error Pencarian Driver (Coba Lagi / Cache Lokal)", "Beranda Mitra Driver"],
      },
      {
        section: "04 · Bukti, Chat & Banding",
        route: "/akun-banding",
        children: ["Chat Terisolasi per Driver & CS", "Upload Bukti Foto Muat/Selesai", "Banner Tolak Ongkos Tambahan -> Ajukan Banding"],
      },
    ],
    userFlow: [
      {
        id: "UF-1",
        kind: "Start",
        label: "Buka Aplikasi Muatin",
        detail: "Splash singkat lalu verifikasi sesi akun penyewa.",
      },
      {
        id: "UF-2",
        kind: "Auth",
        label: "Login OTP Nomor HP",
        detail: "Verifikasi identitas agar riwayat pesan, cache rute, dan pengajuan banding valid.",
      },
      {
        id: "UF-3",
        kind: "Page",
        label: "Tahap 1: Pesan Pickup (Input)",
        detail: "Isi alamat jemput/tujuan serta deskripsi barang (drum, meja, kardus) untuk kalkulasi armada.",
      },
      {
        id: "UF-4",
        kind: "Decision",
        label: "Pilih Armada & Tawar Tarif?",
        detail: "Penyewa bisa menerima tarif standar atau mengaktifkan toggle Tawar Tarif dalam batas wajar.",
        lookBackTo: "Look-Back: Jika armada penuh atau barang melebihi batas kg bak, sistem mengarahkan kembali ke halaman Pilih Armada dengan rekomendasi tipe lebih besar.",
      },
      {
        id: "UF-5",
        kind: "Decision",
        label: "Driver Ditemukan dalam 45 Detik?",
        detail: "Pencocokan driver mitra berdasarkan radius dan rating kedisiplinan waktu.",
        lookBackTo: "Look-Back Wajib: Apabila timeout/offline -> Tampil layar Error Pencarian Driver dengan 2 pilihan aman: 'Cari Ulang (Retry)' kembali ke pencarian atau 'Simpan Rute ke Cache Lokal' kembali ke Pesan Pickup tanpa mengetik ulang.",
      },
      {
        id: "UF-6",
        kind: "Interaction",
        label: "Multi-Order Tracker & Tolak Biaya Ilegal",
        detail: "Pantau Order #1 dan Order #2 pada kartu terpisah; klik 'Tolak Biaya Tambahan' memicu formulir Banding instan ke CS.",
      },
      {
        id: "UF-7",
        kind: "End",
        label: "Serah Terima Foto & Selesai",
        detail: "Foto bukti bongkar muat tersimpan dan status order selesai permanen.",
      },
    ],
    designSystem: {
      typography: [
        { role: "Heading & Display", font: "Plus Jakarta Sans (Bold 700)", spec: "24px - 28px · Tracking rapat -0.02em untuk keterbacaan instan di bawah sinar matahari." },
        { role: "Body & Form Input", font: "Plus Jakarta Sans (Regular/Medium)", spec: "14px - 16px · Line-height 1.55 demi keterbacaan alamat rute panjang." },
        { role: "Tarif, Jarak & Plat Nomor", font: "JetBrains Mono / Tabular Figures", spec: "13px - 18px tabular-nums agar angka Rp000.000 tidak bergeser saat simulasi tawar tarif." },
      ],
      colors: [
        {
          token: "orange-900 · #B14612",
          name: "Terakota Aksi (Primary CTA Figma)",
          hex: "#B14612",
          tier: "Primary",
          usage: "Satu CTA utama 48pt per layar dengan rasio kontras AA 5.59:1 pada teks putih; dilengkapi state hover (#A33F0F) & pressed (#8A3410).",
        },
        {
          token: "ink · #0B1424 & ink-secondary · #1F2D45",
          name: "Slate Gelap Arsitektural",
          hex: "#0B1424",
          tier: "Secondary",
          usage: "Pasangan sekunder berwibawa untuk tipografi judul (18.42:1), tombol Sekunder/Lihat iPhone 14, serta kontrol penyeimbang agar oranye tidak melelahkan.",
        },
        {
          token: "surface · #FFFFFF & surface-alt · #F4F5F7",
          name: "Kanvas Terang & Abu Lembut",
          hex: "#FFFFFF / #F4F5F7",
          tier: "Surface",
          usage: "Memastikan keterbacaan tinggi di luar ruangan saat bongkar muat siang hari dalam skala 24 variabel warna terkunci.",
        },
        {
          token: "danger / warning / info / success",
          name: "Merah Banding, Amber & Azure Sistem",
          hex: "#B42318 / #B45309 / #1D4ED8",
          tier: "Semantic",
          usage: "Penanda terverifikasi AA untuk Tolak Biaya Tambahan (#B42318, 5.65:1), Peringatan Muatan (#A84C08), Pencarian Driver (#1D4ED8), & Harga Terkunci (#047857).",
        },
      ],
      buttons: [
        {
          variant: "Primary Button",
          appearance: "Fill Solid Terakota #B14612, Teks Putih #FFFFFF, Radius 12px, Tinggi >= 48pt",
          role: "Satu aksi konfirmasi terpenting pada tiap layar (contoh: Lihat Armada yang Muat, Konfirmasi Pesanan, Ambil Order, Ajukan Banding).",
          exampleLabel: "Lihat Armada yang Muat",
        },
        {
          variant: "Secondary Button",
          appearance: "Latar Terang #FFFFFF / #F4F5F7, Border #D8D8D8, Teks #0B1424, Tinggi >= 44pt",
          role: "Aksi pendamping non-destruktif tanpa menyalip tombol utama (contoh: Ajukan Harga Sendiri, Hubungi CS, Simpan Rute).",
          exampleLabel: "Ajukan Harga Sendiri",
        },
        {
          variant: "Ghost / Utility Button",
          appearance: "Banner Bahaya #B42318 / Teks Aksi #8A3410 (8.14:1)",
          role: "Penolakan pungutan tambahan ilegal (+Rp20.000), simulasi area tanpa driver, dan akses Chat Driver & CS (Bottom Sheet 09).",
          exampleLabel: "Tolak Biaya Tambahan",
        },
      ],
    },
    lowFiWireframes: [
      {
        screen: "01 · Pesan Pickup (Low-Fi Skeleton)",
        stage: "Tahap Input",
        structureNotes: [
          "Safe-area atas 48px bersih dari notch iPhone 14 + Progress Bar Langkah 1/4.",
          "Kartu input rute bertumpuk: Titik Jemput -> Titik Tujuan -> Tambah Perhentian.",
          "Pilihan tag cepat isi barang + toggle jadwal penjemputan.",
        ],
      },
      {
        screen: "02 · Pilih Armada & Tawar (Low-Fi)",
        stage: "Tahap Pengolahan",
        structureNotes: [
          "Thumbnail foto bak terbuka, ukuran PxL, kapasitas kg, serta label cocok barang.",
          "Accordion Rincian Tarif + OfferToggle rentang tawar tarif aman.",
          "Footer melekat berisi estimasi total harga dan Primary Button.",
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
          "Galeri foto barang terpasang & status pembayaran digital.",
          "Banner Tolak Tambahan Ongkos yang langsung membuka bottom-sheet CS.",
        ],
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
          { label: "Lokasi Jemput", value: "Gedung Sasana Krida UM, Malang" },
          { label: "Tujuan", value: "Camping Ground Coban Rondo, Batu" },
          { label: "Daftar Muatan", value: "1x Set Drum, 3x Meja Lipat, 8x Dus Proker" },
        ],
        actionLabel: "Cek Rekomendasi Armada",
        feedbackToast: "Rute & daftar muatan tersimpan di cache lokal. Melanjutkan ke pemilihan armada...",
      },
      {
        id: "process",
        stageLabel: "Tahap 2 · Pengolahan",
        title: "Pilih Bak Pickup & Kunci Tarif Tawar",
        subtitle: "Foto bak + ukuran tertera jelas. Penawaran tarif dibatasi pada koridor harga adil agar driver tidak menolak atau memalak.",
        highlightBadge: "Batas Wajar Rp110rb - Rp135rb",
        fields: [
          { label: "Armada Dipilih", value: "Pickup Bak Terbuka · 2.3m x 1.5m · Maks 800 kg" },
          { label: "Tarif Standar", value: "Rp135.000 (Sudah Termasuk Tol/Parkir Awal)" },
          { label: "Tawaran Kamu", value: "Rp120.000 · Status: Tinggi Peluang Diterima" },
        ],
        actionLabel: "Kunci Harga & Cari 2 Driver",
        feedbackToast: "Tarif Rp120.000 terkunci digital. Mencari 2 unit pickup secara paralel...",
      },
      {
        id: "output",
        stageLabel: "Tahap 3 · Output Terurut",
        title: "Isolasi Order #1 & Order #2 (+Pemulihan Error)",
        subtitle: "Mencegah bug Lalamove yang mencampur notifikasi order kedua ke driver pertama; masing-masing order punya peta & chat tersendiri.",
        highlightBadge: "2 Order Terisolasi Rapi",
        fields: [
          { label: "Tab Order #1", value: "Pak Hendra (N 8412 AB) · Tiba dalam 6 mnt · Chat Aktif" },
          { label: "Tab Order #2", value: "Mas Yoga (N 8905 ED) · Tiba dalam 9 mnt · Chat Aktif" },
          { label: "Fallback Jaringan", value: "Draf & Rute Ter-cache Aman jika Pencarian Timeout" },
        ],
        actionLabel: "Simulasikan Driver Minta Tambahan",
        feedbackToast: "Tab Order #2 tetap terisolasi. Fitur Tolak Ongkos Ekstra siap melindungi tarif awal.",
      },
      {
        id: "proof",
        stageLabel: "Tahap 4 · Bukti",
        title: "Foto Serah Terima & Tolak Biaya Tambahan",
        subtitle: "Apabila driver menagih ongkos ekstra di luar kesepakatan, penyewa cukup menekan Tolak Biaya Tambahan dan melampirkan chat/foto untuk eskalasi ke CS.",
        highlightBadge: "Bukti & Banding Terverifikasi",
        fields: [
          { label: "Foto Muat Awal", value: "3 Foto Terunggah Pukul 17:38 WIB (Barang Lengkap)" },
          { label: "Proteksi Tarif", value: "Rp120.000 Final (Tagihan Ekstra +Rp20rb Diblokir)" },
          { label: "Jalur Eskalasi", value: "Tiket Banding #MT-402 Terkirim ke CS Prioritas" },
        ],
        actionLabel: "Selesaikan Order & Simpan Bukti",
        feedbackToast: "Order #MT-402 selesai dengan bukti foto utuh dan tarif awal terlindungi!",
      },
    ],
  },
  bab5Testing: {
    evaluationApproach:
      "Evaluasi dilakukan secara komprehensif melalui inspeksi struktural & visual langsung terhadap 9 halaman Figma (`27vPMqE2WHDmyAxaqYftL6`): validasi 29 frame Mobile iPhone 14 (390×844) dan 8 Portal Website Full HD (1920×1080), pengecekan 24 variabel warna WCAG 2.x, serta pengujian alur 297 reaksi prototipe interaktif.",
    readinessFindings: [
      {
        aspect: "Safe-Area Notch (iPhone 14) & Portal Web Full HD",
        result: "Top Safe-Area >= 48pt bersih di 29 frame Mobile, ditambah 8 layar Portal Website 1920×1080 responsif.",
        status: "29 Mobile + 8 Web",
      },
      {
        aspect: "Keterikatan Token WCAG & Interaksi Prototype",
        result: "24 Color Variables terkunci tanpa warna lepas (14 pasangan lolos WCAG AA/AAA) & 297 reaksi interaktif aktif.",
        status: "297 Reaksi Valid",
      },
      {
        aspect: "Pemisahan Multi-Order (#1 vs #2) & Banding Mitra",
        result: "Tab Order 1 & 2 terisolasi penuh, net potongan 22% transparan, serta Banding Online 4-tahap tanpa ke Surabaya.",
        status: "8/8 Masalah Terpetakan",
      },
    ],
    iterations: [
      {
        title: "Iterasi 1 · Tabrakan Notch iPhone 14 pada AppBar",
        before: "Pada draf awal, ikon Pesan Pickup dan Langkah 1/4 menempel terlalu atas (y ~16px) sehingga terpotong lengkungan notch iPhone 14 saat preview prototipe.",
        after: "Seluruh frame Hi-Fi dan Low-Fi diperbarui memakai bantalan top safe-area >= 48px (76px header container) sehingga judul, tombol kembali, dan indikator progress terbaca penuh tanpa terpotong.",
        rationale: "Disampaikan langsung pada review visual layar iPhone 14 (2026-11-30) agar pengalaman sentuh area atas tidak terblokir hardware notch.",
      },
      {
        title: "Iterasi 2 · Rebranding Bebas Plagiasi & Identitas Baru",
        before: "Nama dan aset wireframe awal masih mengandung referensi merek 'Lalamove' pada beberapa judul halaman dan komponen teks.",
        after: "Rebranding menyeluruh menjadi 'Muatin' beserta logo baru, tata nama halaman terurut (Input -> Pengolahan -> Output Terurut -> Bukti), dan mikro-animasi proses checkout truk.",
        rationale: "Menjaga orisinalitas karya akademis Kelompok 4 dengan identitas logistik mahasiswa yang khas dan profesional.",
      },
      {
        title: "Iterasi 3 · Jalur Pemulihan Saat Gagal Cari Driver",
        before: "Alur awal hanya berujung pada teks 'Driver tidak ditemukan' tanpa menyimpan alamat jemput/tujuan yang sudah panjang diketik.",
        after: "Ditambahkan layar Error Pencarian Driver 3-status (Idle / Retrying / Cache Lokal) agar pengguna langsung bisa mengulang pencarian atau menyimpan rute.",
        rationale: "Mencegah rasa frustrasi responden ketika memesan saat jam sibuk atau sinyal area camping ground melemah.",
      },
    ],
  },
  penutup: {
    conclusion:
      "Muatin membuktikan bahwa penerapan siklus UCD secara disiplin mampu mentransformasi keluhan nyata di lapangan (tarif liar, salah paham muatan, dan notifikasi order ganda tertukar) menjadi alur 4 tahap yang tenang, terprediksi, dan aman secara finansial bagi mahasiswa serta UMKM.",
    futureImpacts: [
      {
        horizon: "Jangka Pendek (Lingkungan Kampus)",
        outcome: "Kepanitiaan organisasi mahasiswa tidak lagi bergantung pada nomor WhatsApp perorangan karena tarif, ukuran bak, dan ketepatan waktu kedatangan tercatat transparan.",
        tiedFeature: "Kalkulator Kecocokan Muatan & Tawar Tarif Berbatas Wajar",
      },
      {
        horizon: "Jangka Menengah (Skala Kota Malang)",
        outcome: "Pengemudi pickup lokal memperoleh penghasilan terstruktur tanpa perang harga tidak sehat sekaligus meminimalkan perselisihan bongkar muat dengan penyewa.",
        tiedFeature: "Multi-Order Tracker Terisolasi & Bukti Foto Banding Terarsip",
      },
    ],
  },
};
