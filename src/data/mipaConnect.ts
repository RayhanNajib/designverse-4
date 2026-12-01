import type { CaseStudyReport } from "./reportTypes";

export const MIPA_CONNECT_REPORT: CaseStudyReport = {
  slug: "mipa-connect",
  name: "MIPA Connect",
  tagline: "Portal Akademik & Layanan Mahasiswa FMIPA Terpadu Satu Pintu, Pelacakan Surat, & Ujian Terkunci",
  domainLabel: "Tema Pendidikan · Portal Akademik Kampus",
  theme: "pendidikan",
  logoReady: false,
  accentHex: "#0F766E",
  accentLightHex: "#F0FDFA",
  accentTextClass: "text-teal-700",
  figmaNote: "Prototipe & desain logo resmi MIPA Connect menyusul setelah pengesahan arsitektur UI/UX laporan bersama Dosen Pengampu.",
  heroSummary:
    "MIPA Connect menggantikan sistem informasi FMIPA yang terpecah (jadwal H-1 mendadak di WA, link IG tersebar, website terpotong di layar HP) menjadi satu portal responsif untuk jadwal real-time, tracking surat buntu, kuota dosen pembimbing, laboratorium simulasi, hingga pengaduan fasilitas langsung ke tendik.",
  bab1Overview: {
    summary:
      "MIPA Connect adalah perancangan portal akademik terpadu berbasis User-Centered Design (UCD) yang ditujukan khusus bagi mahasiswa lintas prodi Fakultas Matematika dan Ilmu Pengetahuan Alam (FMIPA). Seluruh fitur berakar langsung pada wawancara mendalam mahasiswa Fisika dan Bioteknologi mengenai jadwal ujian mendadak, alur surat menyurat yang tidak terlacak, keterbatasan tampilan mobile website fakultas saat ini, serta kekhawatiran kecurangan ujian dan rusaknya fasilitas ruang kuliah/lab.",
    duration: "6 Minggu (Riset Lapangan & Perumusan Arsitektur Sistem)",
    targetDevice: "Mobile-First Responsive Web & Portal Mahasiswa (360px HP -> 1280px Desktop)",
    tools: [
      { name: "Wawancara Mendalam (Fisika & Bioteknologi)", purpose: "Penggalian pain points nyata pengurusan surat, peminjaman ruang, kuliah & ujian" },
      { name: "Next.js + Tailwind CSS", purpose: "Dokumentasi laporan interaktif & simulasi 4 modul layanan FMIPA" },
      { name: "Figma (Tahap Penyusunan Wireframe & Logo Menyusul)", purpose: "Penyusunan sitemap & komponen desain sebelum pengunci logo final" },
    ],
    teamRoles: [
      { member: "Muhammad Rayhan Najib", responsibility: "Pewawancara responden Fisika (Rauli), sintesis modul Locked Exam & PhET, arsitektur web" },
      { member: "Lisa Rukmana Nur Indriana", responsibility: "Pewawancara Bioteknologi (Arkan), perumusan POV, HMW & klasifikasi kebutuhan surat" },
      { member: "Hafidz Qandis Fitrarobi", responsibility: "Perancangan timeline pelacakan surat & look-back revisi pejabat/ruang laboratorium" },
      { member: "Muhammad Ali Fahmi", responsibility: "Pewawancara Bioteknologi (Arkan), audit tampilan mobile website FMIPA & Design System teal-indigo" },
    ],
  },
  bab2Background: {
    contextParagraph:
      "Mahasiswa FMIPA menghadapi fragmentasi layanan akademik harian yang menguras waktu serta menimbulkan kepastian rendah. Informasi jadwal perkuliahan dan ujian sering baru disebar pada H-3 hingga H-1 dan berubah mendadak melalui grup WhatsApp. Di sisi administrasi, proses surat-menyurat daring tidak memberikan visibilitas posisi berkas, sementara website FMIPA eksisting mengalami gangguan tata letak pada layar ponsel (menu menutupi layar, teks terlalu kecil, dan tabel harus digeser kanan-kiri).",
    painHighlights: [
      "Perubahan jadwal & info tersebar di WhatsApp, Instagram, serta tautan eksternal tanpa notifikasi terpusat.",
      "Pengajuan surat daring hanya berstatus 'diproses' tanpa jejak meja pejabat aktif, ditambah ketidaktahuan pergantian pejabat dekanat yang memaksa mahasiswa membuat ulang surat dari awal.",
      "Website FMIPA sulit dioperasikan via ponsel; pinjam ruang & lab masih manual lewat Google Form + email tunggu.",
      "Ketiadaan kuota transparan dosen pembimbing membuat mahasiswa mendaftar acak, sementara ujian kertas rawan kecurangan dan alat praktikum/fasilitas ruang (colokan mati, proyektor bocor warna, Wi-Fi pincang) tidak langsung sampai ke tendik.",
    ],
    empathizeDefineDigest:
      "Mengacu pada temuan Empathize & Define dari mahasiswa Fisika dan Bioteknologi FMIPA, prioritas utama solusi adalah portal mobile-first satu pintu dengan timeline pelacakan disposisi surat yang jelas (termasuk auto-update nama pejabat penandatangan), kalender perubahan jadwal terverifikasi, antrean kuota dosen pembimbing, mode ujian terkunci, serta tiket laporan fasilitas yang langsung diteruskan ke tenaga kependidikan.",
  },
  bab3Research: {
    primaryCollection: [
      {
        respondent: "Rauli",
        background: "Mahasiswa Fisika FMIPA · Angkatan 2025",
        interviewer: "Muhammad Rayhan Najib",
        keyFindings: [
          "Informasi jadwal dan ujian kerap dibagikan mendadak (H-3 lalu berubah H-1 lewat grup WhatsApp), serta informasi kampus terpecah di IG, WA, dan bermacam tautan.",
          "Website sulit dibuka lewat HP karena tampilan terpotong, butuh geser kanan-kiri, dan memiliki sidebar yang merepotkan.",
          "Surat online hanya menampilkan status 'diproses' tanpa mapping tahap seperti surat offline; peminjaman ruang dan lab masih mengandalkan G-Form plus konfirmasi email manual.",
          "Info pembagian dosen pembimbing sering bersifat 'kabar burung' (kuota 5 tetapi pendaftar 11 orang lalu dilempar acak).",
          "Materi dan tugas terpencar serta simulasi PhET terpisah; ujian berbasis kertas terasa rawan menyontek sehingga membutuhkan mode Locked Exam; fasilitas ruang (colokan mati, Wi-Fi tak merata, proyektor bocor ungu/kuning, kursi rusak, serta ralat alat praktikum Fisika Modern/Kuantum 18-20%) butuh pelaporan tepat sasaran.",
        ],
      },
      {
        respondent: "Arkan",
        background: "Mahasiswa Bioteknologi FMIPA · Angkatan 2024 (Durasi 12:49)",
        interviewer: "Muhammad Ali Fahmi, Hafidz Qandis, & Lisa Rukmana",
        keyFindings: [
          "Mengurus surat RAP masih mengandalkan proses fisik atau Google Docs menuju Wakil Dekan dengan kepastian selesai yang lambat dan tidak terlacak.",
          "Saat membuka website FMIPA di ponsel, ukuran font terlalu kecil dan panel opsi menu menutupi layar — dinilai 'kurang profesional untuk tampilan mobile'.",
          "Mengalami kasus pergantian pejabat (dari dosen A ke dosen B) tanpa pembaruan info sistem sehingga berkas surat harus dibuat ulang dari awal.",
          "Peminjaman ruang kegiatan lambat, ruang kelas tertentu terasa panas tanpa AC, dan penyaluran aspirasi lewat EMF/DMF prodi terasa belum langsung tersampaikan ke tendik pelaksana.",
          "Berharap portal akademik baru punya tampilan modern, unik, responsif di HP, dan tidak monoton.",
        ],
      },
    ],
    secondaryCollection: [
      "Audit langsung antarmuka website FMIPA pada viewport smartphone (ditemukan masalah keterpotongan horizontal, font mikroteks, serta overlay navigasi yang menutupi area isi).",
      "Inventarisasi dokumen prosedur pengajuan surat Wakil Dekan, Google Form peminjaman laboratorium, dan alur distribusi simulasi PhET pada pembelajaran sains.",
    ],
    affinityClusters: [
      {
        cluster: "1. Sentralisasi Jadwal, Tugas & Simulasi Lab (Anti-Terpecah)",
        frequencyTag: "Keresahan Harian",
        points: [
          "Feed pengumuman resmi Satu Pintu dengan riwayat perubahan jadwal H-3/H-1 real-time.",
          "Materi kuliah, deadline tugas, dan integrasi simulasi PhET dalam satu ruang kelas digital.",
        ],
      },
      {
        cluster: "2. Transparansi Surat, Pejabat Aktif, Ruang & Kuota Dospem",
        frequencyTag: "Bottleneck Administrasi",
        points: [
          "Timeline disposisi surat menyerupai resi (Draft -> Staf Prodi -> Wakil Dekan Aktif -> Terbit PDF) + auto-sinkron pejabat terbaru agar tidak salah nama pejabat.",
          "Kalender ketersediaan ruang & lab terotomasi tanpa G-Form berulang, plus bar sisa kuota dosen pembimbing real-time.",
        ],
      },
      {
        cluster: "3. Tata Letak Mobile Bersih, Locked Exam & Tiket Fasilitas",
        frequencyTag: "Kualitas Akademik & UX",
        points: [
          "Antarmuka responsif bebas horizontal scroll & menu tumpang-tindih di layar ponsel.",
          "Mode Locked Exam anti keluar tab saat ujian serta formulir foto kerusakan ruang (proyektor, AC, colokan, alat praktikum) yang langsung masuk antrean tendik.",
        ],
      },
    ],
    observationOutcome:
      "Dari seluruh narasumber (Fisika '25 dan Bioteknologi '24), masalah inti bukanlah ketiadaan aturan kampus, melainkan informasi dan status layanan yang buta di mata mahasiswa—mulai dari status surat yang membeku di kata 'diproses', nama pejabat penandatangan yang diam-diam berganti, kuota dosen tanpa angka pasti, hingga website kampus yang patah saat diakses dari genggaman HP.",
    povHmwList: [
      {
        userPersona: "Mahasiswa FMIPA lintas prodi (Rauli - Fisika '25 & Arkan - Biotek '24)",
        need: "Mendapat jadwal & info akademik dari satu sumber responsif di HP, mengetahui posisi pasti disposisi surat beserta nama pejabat aktifnya, serta kuota pembimbing yang adil.",
        insight: "Mahasiswa terpaksa mengecek WA, IG, dan G-Form berlapis hingga mengulang pembuatan surat fisik ketika terjadi pergantian pejabat.",
        hmw: "Bagaimana kita menyatukan jadwal mendadak, tracking surat setransparan pelacakan paket, kuota pembimbing, dan pelaporan fasilitas ke dalam satu portal mobile-first FMIPA?",
        researchQuestion: "Mekanisme status dan navigasi mobile seperti apa yang membuat mahasiswa percaya bahwa berkas surat, peminjaman ruang, dan pengaduan fasilitasnya benar-benar diproses?",
      },
    ],
  },
  bab4Solution: {
    sitemap: [
      {
        section: "00 · Autentikasi SSO & Peran Kampus",
        route: "/sso -> /dashboard",
        children: ["Login NIM / SSO Kampus", "Switch Profil: Mahasiswa / Dosen / Tendik FMIPA"],
      },
      {
        section: "01 · Beranda Satu Pintu & Jadwal Real-Time",
        route: "/beranda",
        children: ["Banner Revisi Jadwal H-1 Terverifikasi", "Agregator Tugas, Materi & Lab PhET", "Mode Locked Exam (Anti-Switch Tab)"],
      },
      {
        section: "02 · Layanan Surat, Pejabat & Peminjaman Ruang",
        route: "/layanan-administrasi",
        children: ["Wizard Surat Otomatis (Pejabat Wakil Dekan Auto-Sync)", "Tracker Resi Disposisi Surat Real-Time", "Kalender Ketersediaan Ruang & Lab (Tanpa G-Form)"],
      },
      {
        section: "03 · Bimbingan & Kuota Dosen Pembimbing",
        route: "/dospem",
        children: ["Kartu Keahlian Dosen + Kuota Tersisa (mis. 3/5 slot)", "Konfirmasi Persetujuan Resmi (Anti Kabar Burung)"],
      },
      {
        section: "04 · Lapor Fasilitas & Aspirasi Langsung Tendik",
        route: "/fasilitas",
        children: ["Lapor Foto Alat Lab / Proyektor / AC / Colokan", "Status Tindak Lanjut Tendik Prodi & Fakultas"],
      },
    ],
    userFlow: [
      {
        id: "MC-1",
        kind: "Start",
        label: "Akses Portal MIPA Connect via Smartphone",
        detail: "Halaman otomatis menyesuaikan lebar 360px-430px tanpa horizontal overflow atau menu menutupi teks.",
      },
      {
        id: "MC-2",
        kind: "Auth",
        label: "Masuk SSO Mahasiswa / Staf FMIPA",
        detail: "Identitas prodi (Fisika/Bioteknologi/Matematika/Kimia) & angkatan termuat otomatis.",
      },
      {
        id: "MC-3",
        kind: "Page",
        label: "Dashboard Jadwal & Pilihan Layanan",
        detail: "Pengguna memantau notifikasi perubahan jadwal H-1 atau masuk ke wizard Pengajuan Surat / Peminjaman Ruang.",
      },
      {
        id: "MC-4",
        kind: "Interaction",
        label: "Wizard Surat + Auto-Sync Nama Pejabat Aktif",
        detail: "Sistem mengisi template surat RAP/izin dengan nama Wakil Dekan/Pejabat yang sedang menjabat saat pengajuan dikirim.",
      },
      {
        id: "MC-5",
        kind: "Decision",
        label: "Berkas Lengkap & Pejabat Sesuai?",
        detail: "Pemeriksaan kelengkapan lampiran oleh staf administrasi prodi secara daring.",
        lookBackTo: "Look-Back Wajib: Apabila ada syarat kurang atau terjadi pergantian pejabat mendadak, berkas otomatis dikembalikan dengan catatan perbaikan ke langkah Edit Draf tanpa perlu mengetik ulang dari nol.",
      },
      {
        id: "MC-6",
        kind: "Decision",
        label: "Pilih Dosen Pembimbing: Kuota Masih Tersedia?",
        detail: "Sistem memeriksa kuota real-time (maks 5 mahasiswa per dosen) sebelum pendaftaran dikunci.",
        lookBackTo: "Look-Back Wajib: Jika kuota penuh (5/5), sistem mencegah penumpukan 11 pendaftar dan memandu balik mahasiswa memilih dosen pembimbing lain yang berstatus Terbuka.",
      },
      {
        id: "MC-7",
        kind: "End",
        label: "Surat Terbit PDF / Ruang Terjadwal / Tiket Tendik Terkirim",
        detail: "Mahasiswa menerima dokumen bertanda tangan digital, jadwal terkonfirmasi, atau nomor antrean perbaikan fasilitas.",
      },
    ],
    designSystem: {
      typography: [
        { role: "Heading Akademik", font: "Plus Jakarta Sans (Bold 700)", spec: "22px - 28px · Jelas pada layar smartphone tanpa zoom manual." },
        { role: "Paragraf & Deskripsi Surat", font: "Plus Jakarta Sans (Regular/Medium)", spec: "14px - 16px · Mengakhiri keluhan font kekecilan pada web FMIPA eksisting." },
        { role: "Kode Tiket, Kuota & Timer Ujian", font: "JetBrains Mono", spec: "13px - 16px tabular-nums untuk kuota dosen (e.g. 3/5) & hitung mundur Locked Exam." },
      ],
      colors: [
        {
          token: "--mipa-primary",
          name: "Teal Sains & Akademik",
          hex: "#0F766E",
          tier: "Primary",
          usage: "Warna identitas MIPA Connect yang melambangkan ketelitian sains dan ketenangan fokus; dipakai untuk tombol aksi utama (Ajukan Surat, Kunci Pilihan Dospem, Mulai Locked Exam) serta langkah aktif pada tracker.",
        },
        {
          token: "--mipa-secondary",
          name: "Indigo Kampus & Slate Lembut",
          hex: "#1D4ED8 / #1E293B",
          tier: "Secondary",
          usage: "Membantu pemisahan konteks antar-modul akademik (simulasi PhET, arsip PDF, dan tombol aksi sekunder seperti Unduh Draf atau Filter Prodi) tanpa berbenturan dengan aksi utama.",
        },
        {
          token: "--mipa-surface",
          name: "Putih Bersih Kertas Kampus",
          hex: "#FAF9F6 / #FFFFFF",
          tier: "Surface",
          usage: "Wajib tema terang demi keterbacaan materi kuliah, jadwal ujian, dan formulir panjang di ruang kelas maupun lab.",
        },
        {
          token: "--mipa-semantic",
          name: "Amber Peringatan Jadwal & Merah Kunci Ujian",
          hex: "#D97706 / #B91C1C",
          tier: "Semantic",
          usage: "Highlight otomatis untuk perubahan jadwal H-1 dan indikator mode ujian terkunci (anti pindah tab).",
        },
      ],
      buttons: [
        {
          variant: "Primary Button",
          appearance: "Fill Solid Teal #0F766E, Teks Putih #FFFFFF, Radius 12px, Tinggi min. 46px",
          role: "Mendorong aksi komitmen mahasiswa pada setiap alur (Ajukan Surat RAP, Booking Ruang Lab, Kirim Tiket Fasilitas ke Tendik).",
          exampleLabel: "Ajukan Surat & Lacak",
        },
        {
          variant: "Secondary Button",
          appearance: "Latar Putih / Slate Tipis #F1F5F9, Border #CBD5E1, Teks #0F172A, Tinggi min. 44px",
          role: "Opsi pelengkap seperti Pratinjau PDF Surat, Buka Simulasi PhET, atau Simpan Jadwal ke Kalender HP.",
          exampleLabel: "Pratinjau Dokumen",
        },
        {
          variant: "Ghost / Utility Button",
          appearance: "Teks ber-ikon #0F766E / #475569",
          role: "Filter cepat prodi (Fisika / Bioteknologi) dan pembuka riwayat perubahan pejabat/jadwal.",
          exampleLabel: "Lihat Riwayat Perubahan",
        },
      ],
    },
    lowFiWireframes: [
      {
        screen: "01 · Mobile-First Dashboard & Jadwal H-1",
        stage: "Modul Informasi Terpadu",
        structureNotes: [
          "Kartu pengumuman mendadak (H-3 / H-1) diprioritaskan di lipatan atas tanpa perlu cek 3 grup WA.",
          "Navigasi bawah rapi bebas menu menutupi layar HP.",
        ],
      },
      {
        screen: "02 · Pelacak Disposisi Surat & Pejabat Aktif",
        stage: "Modul Administrasi",
        structureNotes: [
          "Stepper 4 langkah bergaya resi paket menggantikan teks statis 'diproses'.",
          "Tag pejabat aktif saat ini terisi otomatis agar surat RAP tak dibuat ulang.",
        ],
      },
      {
        screen: "03 · Kuota Dospem & Locked Exam / PhET",
        stage: "Modul Pembelajaran & Ujian",
        structureNotes: [
          "Bar progres kuota transparan (terisi x/5) mencegah antrean meledak diam-diam.",
          "Kartu kelas menyatukan materi, deadline tugas, embed PhET, serta tombol Locked Exam.",
        ],
      },
      {
        screen: "04 · Tiket Kerusakan Fasilitas Langsung ke Tendik",
        stage: "Modul Pengaduan Kampus",
        structureNotes: [
          "Form cepat 30 detik: pilih gedung/ruang -> kategori (Proyektor/Colokan/AC/Alat Lab) -> lampirkan foto.",
          "Routing langsung ke akun tendik dengan status real-time Diterima / Dalam Perbaikan.",
        ],
      },
    ],
    interactiveStages: [
      {
        id: "jadwal",
        stageLabel: "Modul 1 · Jadwal H-1",
        title: "Pusat Info Satu Pintu & Mobile-First",
        subtitle: "Menggantikan sebaran informasi terpecah antara WA, IG, dan web terpotong di ponsel menjadi linimasa resmi yang responsif.",
        highlightBadge: "Bebas Scroll Kanan-Kiri di HP",
        fields: [
          { label: "Revisi Jadwal H-1", value: "Fisika Kuantum pindah Ruang SPA 304 -> Gedung O3.201 (Terverifikasi)" },
          { label: "Tugas & Materi", value: "Modul Praktikum + Tautan Simulasi PhET Gelombang Terpasang Rapi" },
          { label: "Tampilan Mobile", value: "Layout 1 Kolom 360px Tanpa Menu Menutup Layar" },
        ],
        actionLabel: "Aktifkan Pengingat Jadwal",
        feedbackToast: "Notifikasi perubahan H-1 sinkron. Tidak perlu lagi memantau pesan tertimbun di grup WA.",
      },
      {
        id: "surat",
        stageLabel: "Modul 2 · Lacak Surat & Ruang",
        title: "Tracking Disposisi Surat + Sinkron Pejabat Aktif",
        subtitle: "Status 'diproses' yang buntu diubah menjadi timeline transparan; pergantian Wakil Dekan terdeteksi otomatis sebelum berkas dicetak.",
        highlightBadge: "Pejabat Penandatangan Auto-Sync",
        fields: [
          { label: "Dokumen Aktif", value: "Surat RAP Kegiatan Bioteknologi · Ref #FMIPA-884" },
          { label: "Posisi Berkas Saat Ini", value: "Tahap 3/4: Meja Wakil Dekan I (Nama Pejabat Terbaru Terisi Otomatis)" },
          { label: "Peminjaman Lab", value: "Lab Optik Dasar · Disetujui Tanpa Google Form Berulang" },
        ],
        actionLabel: "Unduh Bukti Pengajuan PDF",
        feedbackToast: "Jejak disposisi & nama pejabat aktif terverifikasi — bebas risiko ketik ulang surat!",
      },
      {
        id: "akademik",
        stageLabel: "Modul 3 · Dospem & Ujian",
        title: "Kuota Dosen Transparan & Mode Locked Exam",
        subtitle: "Menghilangkan kabar burung kuota pembimbing dan menjaga integritas ujian daring mahasiswa FMIPA.",
        highlightBadge: "Kuota Real-Time & Anti Pindah Tab",
        fields: [
          { label: "Kuota Dospem Fisika", value: "Dr. Ahmad · Tersedia 2 dari 5 Kuota Bimbingan (Resmi & Adil)" },
          { label: "Mode Ujian Tersedia", value: "Locked Exam Aktif: Kunci Navigasi Keluar / Anti Buka Browser Lain" },
          { label: "Integrasi Praktikum", value: "Panel PhET Interaktif & Kalkulator Ralat Pengukuran Terintegrasi" },
        ],
        actionLabel: "Simulasikan Locked Exam",
        feedbackToast: "Sesi ujian terkunci aman & slot bimbingan 3/5 tercatat transparan.",
      },
      {
        id: "fasilitas",
        stageLabel: "Modul 4 · Lapor Tendik",
        title: "Tiket Fasilitas Kuliah & Alat Lab ke Tendik",
        subtitle: "Aspirasi ruang panas tanpa AC, colokan mati, proyektor bocor ungu/kuning, hingga alat praktikum ralat tinggi tersampaikan langsung ke tendik.",
        highlightBadge: "Langsung Masuk Antrean Tendik",
        fields: [
          { label: "Lokasi Laporan", value: "Gedung O3 Ruang 204 & Lab Fisika Modern" },
          { label: "Kendala Dilaporkan", value: "Proyektor bocor warna kuning + Stopkontak baris belakang mati" },
          { label: "Status Tendik", value: "Tiket #TDK-119 Diterima Teknisi · Estimasi Cek Hari Ini" },
        ],
        actionLabel: "Kirim Laporan ke Tendik",
        feedbackToast: "Laporan foto fasilitas tercatat di dasbor tendik tanpa perantara birokrasi berbelit!",
      },
    ],
  },
  bab5Testing: {
    evaluationApproach:
      "Validasi MIPA Connect berjalan melalui audit rancangan terhadap seluruh temuan wawancara mahasiswa Fisika ('25) dan Bioteknologi ('24) sembari menunggu penyelesaian desain logo resmi serta finalisasi frame prototipe interaktif.",
    readinessFindings: [
      { aspect: "Keselarasan Solusi dengan Temuan Rauli & Arkan", result: "8/8 masalah inti (jadwal H-1, HP terpotong, surat buntu, pejabat baru, pinjam ruang, kuota dospem, ujian/PhET, fasilitas) terjawab langsung", status: "Terpetakan 100%" },
      { aspect: "Kesiapan Tata Letak Mobile-First", result: "Grid tunggal 360px+ memastikan tidak ada menu menutupi layar seperti website FMIPA eksisting", status: "Lolos Audit UI" },
      { aspect: "Logo Resmi & Prototipe Figma", result: "Sedang dalam antrean pengerjaan menyusul pengesahan arsitektur sistem laporan", status: "Logo Menyusul" },
    ],
    iterations: [
      {
        title: "Iterasi 1 · Menghapus Status Tunggal 'Diproses' pada Layanan Surat",
        before: "Pada sistem kampus saat ini, mahasiswa hanya melihat teks 'diproses' tanpa tahu suratnya berada di prodi, tata usaha, atau meja Wakil Dekan mana.",
        after: "Menambahkan timeline 4 titik layaknya resi pengiriman lengkap dengan badge nama pejabat penandatangan yang tersinkronisasi otomatis saat ada rotasi jabatan.",
        rationale: "Menjawab langsung kesaksian Arkan yang harus mengulang surat akibat pergantian pejabat tidak diumumkan dan keluhan Rauli atas kaburnya jejak surat daring.",
      },
      {
        title: "Iterasi 2 · Perombakan Navigasi HP Tanpa Overlay Tertutup",
        before: "Website FMIPA sebelumnya memaksa geser kanan-kiri di ponsel, ukuran teks mikroskopis, serta menu pilihan menutupi seluruh layar.",
        after: "Menyusun arsitektur kartu bertingkat dengan ukuran body minimal 14px-16px, tombol tinggi >= 44px, serta drawer navigasi ringkas.",
        rationale: "Memenuhi standar ergonomis mobile sesuai masukan responden agar portal terasa modern dan profesional.",
      },
      {
        title: "Iterasi 3 · Penyatuan Kanal Laporan Fasilitas & Bimbingan Terbuka",
        before: "Keluhan ruang panas, proyektor rusak, alat lab ralat besar, maupun perebutan kuota dospem tersebar lewat obrolan informal atau menyumbat lewat organisasi mahasiswa.",
        after: "Hadirnya modul kuota dosen berbatas keras serta tiket pelaporan berbasis foto langsung menuju antrean kerja tendik FMIPA.",
        rationale: "Memotong rantai birokrasi keluhan agar ruang perkuliahan dan peralatan laboratorium sains tetap layak pakai.",
      },
    ],
  },
  penutup: {
    conclusion:
      "MIPA Connect merancang ulang cara mahasiswa FMIPA mengakses kehidupan akademiknya: tidak lagi mengejar kabar burung jadwal dan tanda tangan surat di berbagai platform, melainkan menikmati satu portal ringan berpusat pada transparansi proses dan kesiapan mobile.",
    futureImpacts: [
      {
        horizon: "Efisiensi Administrasi Mahasiswa & Dekanat",
        outcome: "Penurunan pemborosan kertas dan waktu cetak ulang surat saat terjadi rotasi pejabat, serta hilangnya antrean tanya-tanya manual status berkas.",
        tiedFeature: "Pelacak Disposisi Surat & Auto-Sync Pejabat Aktif",
      },
      {
        horizon: "Mutu Pembelajaran Sains & Pemeliharaan Sarana",
        outcome: "Praktikum lebih tertata dengan tautan PhET terpusat, integritas ujian terjaga melalui Locked Exam, serta kerusakan ruang/alat lab ditangani lebih cepat oleh tendik.",
        tiedFeature: "Hub Materi-PhET, Locked Exam, & Tiket Fasilitas Langsung Tendik",
      },
    ],
  },
};
