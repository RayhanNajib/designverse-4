import type { CaseStudyReport } from "./reportTypes";

export const MUATIN_REPORT: CaseStudyReport = {
  slug: "muatin",
  name: "Muatin",
  tagline:
    "Platform digital transportasi dan logistik angkutan barang besar berbasis armada pick-up yang menghubungkan penyewa dengan pengemudi mitra lokal secara transparan, fleksibel, dan terjamin.",
  domainLabel: "Tema Industri · Logistik & Angkutan Pickup",
  theme: "industri",
  logoReady: true,
  accentHex: "#C2410C",
  accentLightHex: "#FFF7ED",
  accentTextClass: "text-orange-700",
  figmaUrl:
    "https://www.figma.com/proto/27vPMqE2WHDmyAxaqYftL6/MUATIN?node-id=136-2&scaling=scale-down",
  figmaNote: "Prototipe Interaktif iPhone 14 (Aman Notch 48px, Multi-Order Tracker, Tawar Tarif, & Banding Foto) tersedia di Figma.",
  heroSummary:
    "Muatin menyelesaikan kekacauan pesan angkutan barang mahasiswa dan panitia acara kampus: mulai dari driver telat malam, tarif mendadak naik saat muat, notifikasi order ganda tertukar, hingga ketiadaan foto armada & panduan kapasitas barang.",
  bab1Overview: {
    summary:
      "Muatin adalah aplikasi mobile pemesanan pickup & mobil barang berbasis User-Centered Design (UCD). Proses perancangan berjalan utuh mulai dari tahap Empathize (wawancara penyewa pickup kampus), Define (Affinity Diagram, POV, HMW, Research Question), Ideate & Prototype (Sitemap, User Flow ber-loop, Low-Fi wireframe, Design System Primer/Sekunder, dan Hi-Fi iPhone 14 interaktif di Figma), hingga Testing & Iterasi teknis (perbaikan safe-area notch 48px serta jalur fallback error driver).",
    duration: "8 Minggu (Perkuliahan UI/UX Semester Berjalan)",
    targetDevice: "Mobile iOS (iPhone 14 Frame · 390 x 844 px · Top Safe-Area >= 48px)",
    tools: [
      { name: "Figma", purpose: "Design System, Low-Fi Wireframe, Hi-Fi Mockup & Prototipe Interaktif" },
      { name: "Next.js + Tailwind + Framer Motion", purpose: "Dokumentasi laporan web statis & widget simulasi alur 4 tahap" },
      { name: "Rekaman Wawancara Lapangan", purpose: "Transkrip & sintesis keluhan nyata pengguna pickup & Lalamove" },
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
    ],
    secondaryCollection: [
      "Observasi komparatif alur pemesanan angkutan barang instan eksisting (multi-stop routing, pencocokan driver otomatis tanpa batas negosiasi transparan, serta ketiadaan kartu pemisah Order 1 vs Order 2 pada tab pelacakan aktif).",
      "Audit ergonomis viewport iPhone 14 (top notch overlap pada AppBar sebelum penyesuaian jarak aman >= 48px).",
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
          token: "--brand-primary",
          name: "Terakota Industri (Burnt Orange)",
          hex: "#C2410C",
          tier: "Primary",
          usage: "Identitas utama Muatin sekaligus pembeda dari kompetitor oranye terang; memicu atensi pada tombol utama konfirmasi pesan, ikon rute aktif, dan lencana status Muatin.",
        },
        {
          token: "--brand-secondary",
          name: "Slate Gelap Arsitektural",
          hex: "#0F172A",
          tier: "Secondary",
          usage: "Menjadi pasangan sekunder netral berwibawa untuk tipografi judul, tombol sekunder alternatif (seperti Simpan Cache / Lihat Rincian), serta bingkai penyeimbang agar oranye tidak terasa melelahkan.",
        },
        {
          token: "--surface-canvas",
          name: "Kertas Hangat (Warm Gallery Light)",
          hex: "#FAF9F6",
          tier: "Surface",
          usage: "Menggantikan latar gelap sepenuhnya (aturan UI Terang) agar konten mudah terbaca di luar ruangan saat proses bongkar muat siang hari.",
        },
        {
          token: "--semantic-alert",
          name: "Merah Banding & Amber Muatan",
          hex: "#B91C1C / #D97706",
          tier: "Semantic",
          usage: "Penanda khusus untuk penolakan biaya tambahan ilegal dan peringatan batas beban bak kendaraan.",
        },
      ],
      buttons: [
        {
          variant: "Primary Button",
          appearance: "Fill Solid Terakota #C2410C, Teks Putih #FFFFFF, Radius 12px, Tinggi min. 48px",
          role: "Satu aksi konfirmasi terpenting pada tiap layar (contoh: Konfirmasi Pesan Pickup, Kunci Tarif Tawar, Kirim Banding).",
          exampleLabel: "Pesan Pickup Sekarang",
        },
        {
          variant: "Secondary Button",
          appearance: "Latar Terang #FFFFFF / #F1F5F9, Border Slate #CBD5E1, Teks #0F172A, Tinggi min. 44px",
          role: "Aksi pendamping non-destruktif tanpa menyalip tombol utama (contoh: Simpan Draf ke Cache Lokal, Tambah Stop, Bandingkan Armada).",
          exampleLabel: "Simpan Rute ke Cache",
        },
        {
          variant: "Ghost / Utility Button",
          appearance: "Tanpa latar solid, aksen teks #C2410C atau #475569 saat hover",
          role: "Navigasi balik (Kembali ke Ubah Rute), pembuka detail rincian biaya (CostAccordion), dan pemicu chat cepat.",
          exampleLabel: "Lihat Rincian Tarif",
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
      "Evaluasi desain berfokus pada verifikasi alur tugas utama (UCD Usability Walkthrough & Visual/Ergonomic Inspection pada perangkat target iPhone 14 dan smartphone Android mahasiswa). Setiap temuan cacat antarmuka dirombak melalui iterasi terukur.",
    readinessFindings: [
      { aspect: "Kejelasan Safe-Area Atas (iPhone 14 Notch)", result: "Lolos setelah diturunkan ke jarak aman >= 48px pada seluruh 18+ frame", status: "Terverifikasi" },
      { aspect: "Pemisahan Multi-Order (#1 vs #2)", result: "Kartu ber-tab terisolasi menghilangkan risiko salah kirim chat ke driver", status: "Terverifikasi" },
      { aspect: "Kontras UI Terang Luar Ruangan", result: "Latar #FAF9F6 & teks #0F172A memberikan rasio kontras tinggi untuk pemakaian siang hari", status: "Terverifikasi" },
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
