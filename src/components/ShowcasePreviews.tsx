"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Expand,
  GitBranch,
  Layers,
  Monitor,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { withBasePath } from "@/lib/paths";
import { MacBookMockup } from "./DeviceMockups";
import type { LightboxImageItem } from "./ImageLightbox";

interface GoldenProjectStageProps {
  project: "muatin" | "mipa";
  onOpenLightbox: (startIndex: number) => void;
}

/**
 * Golden Ratio (φ ≈ 1.618) product visual stage featuring the approved branded showcase poster
 * (Web Desktop + iPhone 14 composition with live metrics) and instant MacBook Pro Full HD switch,
 * paired with a clean 3-item Blueprint Inspection Rail (Desktop / Mobile / Flowchart).
 */
export function GoldenProjectStage({ project, onOpenLightbox }: GoldenProjectStageProps) {
  const [viewMode, setViewMode] = useState<"golden" | "macbook">("golden");
  const isMuatin = project === "muatin";

  const coverSrc = isMuatin
    ? "/images/muatin/00_showcase_cover.jpg"
    : "/images/mipa/00_showcase_cover.jpg";
  const desktopSrc = isMuatin ? "/images/muatin/09_d00_hero_web.png" : "/images/mipa/09_d00_hero_web.png";
  const mobileSrc = isMuatin ? "/images/muatin/09_m02_pilih_armada.png" : "/images/mipa/09_m01_bento_home.png";
  const flowchartSrc = isMuatin ? "/images/muatin/02_sitemap_userflow.png" : "/images/mipa/02_sitemap_userflow.png";

  return (
    <div className="min-w-0 rounded-[26px] border border-stone-200/90 bg-white p-3.5 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.18)] sm:p-5">
      {/* Stage Top Mode Bar */}
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={`inline-flex h-6 shrink-0 items-center whitespace-nowrap rounded-md px-2 font-mono text-[10px] font-bold tracking-wider ${
              isMuatin ? "bg-orange-50 text-orange-900" : "bg-emerald-50 text-emerald-900"
            }`}
          >
            φ 1.618 STAGE
          </span>
          <span className="truncate font-mono text-[11px] font-medium text-slate-500">
            {isMuatin
              ? "muatin.id · Klik gambar untuk zoom penuh"
              : "mipaconnect.fmipa.um.ac.id · Klik gambar untuk zoom"}
          </span>
        </div>

        <div className="inline-flex rounded-xl border border-stone-200 bg-[#FAF9F6] p-0.5">
          <button
            type="button"
            onClick={() => setViewMode("golden")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
              viewMode === "golden"
                ? isMuatin
                  ? "bg-[#B14612] text-white shadow-xs"
                  : "bg-[#062E22] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Compass className="h-3 w-3" />
            <span>Cover Utama</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("macbook")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-all ${
              viewMode === "macbook"
                ? isMuatin
                  ? "bg-[#B14612] text-white shadow-xs"
                  : "bg-[#062E22] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            <Monitor className="h-3 w-3" />
            <span>MacBook Web</span>
          </button>
        </div>
      </div>

      {/* Main Visual Area: Unobstructed 16:9 Approved Branded Poster OR Full HD MacBook */}
      {viewMode === "golden" ? (
        <button
          type="button"
          onClick={() => onOpenLightbox(0)}
          className={`group relative block w-full overflow-hidden rounded-2xl border border-stone-200/80 text-left shadow-sm transition-all hover:shadow-md ${
            isMuatin
              ? "bg-[#111927] hover:border-orange-300"
              : "bg-[#06281C] hover:border-emerald-300"
          }`}
        >
          <div className="relative aspect-video w-full overflow-hidden">
            <img
              src={withBasePath(coverSrc)}
              alt={
                isMuatin
                  ? "Cover Resmi Muatin · Kirim yang Penting Tanpa Rumit (Web + Mobile)"
                  : "Cover Resmi MIPA Connect · Ekosistem Sains & Layanan Satu Pintu FMIPA UM"
              }
              loading="eager"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
            />
            <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-slate-950/70 px-2.5 py-1 font-mono text-[10px] font-semibold text-white/90 opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
              <Expand className="h-3 w-3" /> Zoom Cover
            </span>
          </div>
        </button>
      ) : (
        <MacBookMockup
          src={desktopSrc}
          alt={`Portal Web Full HD ${isMuatin ? "Muatin" : "MIPA Connect"} dalam Mockup MacBook`}
          chromeUrl={
            isMuatin
              ? "muatin.id/portal · Full HD 1920×1080"
              : "mipaconnect.fmipa.um.ac.id · Full HD 1920×1080"
          }
          badgeText="MacBook · Desktop 1920×1080"
          onClick={() => onOpenLightbox(1)}
          priority
        />
      )}

      {/* 3-Column Quick Blueprint Inspection Rail: Desktop 1920px + Mobile 390px + Sitemap */}
      <div className="mt-3.5 grid grid-cols-1 gap-2.5 border-t border-stone-100 pt-3 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onOpenLightbox(1)}
          className={`flex items-center gap-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-2 text-left transition-colors ${
            isMuatin
              ? "hover:border-orange-300 hover:bg-orange-50/40"
              : "hover:border-emerald-400 hover:bg-emerald-50/40"
          }`}
        >
          <img
            src={withBasePath(desktopSrc)}
            alt={`Desktop Full HD ${isMuatin ? "Muatin" : "MIPA Connect"}`}
            loading="eager"
            className="h-10 w-14 shrink-0 rounded border border-stone-300 bg-white object-cover object-top"
          />
          <div className="min-w-0">
            <span
              className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold ${
                isMuatin ? "text-orange-700" : "text-emerald-800"
              }`}
            >
              <Monitor className="h-3 w-3" /> Web 1920px
            </span>
            <p className="truncate text-[11px] font-semibold text-slate-800">
              {isMuatin ? "Portal Gateway" : "Bento Portal"}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenLightbox(2)}
          className={`flex items-center gap-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-2 text-left transition-colors ${
            isMuatin
              ? "hover:border-orange-300 hover:bg-orange-50/40"
              : "hover:border-emerald-400 hover:bg-emerald-50/40"
          }`}
        >
          <img
            src={withBasePath(mobileSrc)}
            alt={`Mobile ${isMuatin ? "Muatin" : "MIPA Connect"} 390px`}
            loading="eager"
            className="h-10 w-6 shrink-0 rounded border border-stone-300 bg-white object-cover object-top"
          />
          <div className="min-w-0">
            <span
              className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold ${
                isMuatin ? "text-orange-700" : "text-emerald-800"
              }`}
            >
              <Smartphone className="h-3 w-3" /> Mobile 390px
            </span>
            <p className="truncate text-[11px] font-semibold text-slate-800">
              {isMuatin ? "iPhone · 3 Dek" : "iPhone · H-1"}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onOpenLightbox(3)}
          className={`flex items-center gap-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-2 text-left transition-colors ${
            isMuatin
              ? "hover:border-orange-300 hover:bg-orange-50/40"
              : "hover:border-emerald-400 hover:bg-emerald-50/40"
          }`}
        >
          <img
            src={withBasePath(flowchartSrc)}
            alt={`Sitemap & User Flow ${isMuatin ? "Muatin" : "MIPA Connect"}`}
            loading="eager"
            className="h-10 w-14 shrink-0 rounded border border-stone-300 bg-white object-cover"
          />
          <div className="min-w-0">
            <span
              className={`inline-flex items-center gap-1 font-mono text-[10px] font-bold ${
                isMuatin ? "text-orange-700" : "text-emerald-800"
              }`}
            >
              <GitBranch className="h-3 w-3" /> Flowchart
            </span>
            <p className="truncate text-[11px] font-semibold text-slate-800">
              {isMuatin ? "Look-Back 05c" : "4 Look-Back"}
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}

interface WorkbenchScenario {
  id: string;
  persona: string;
  title: string;
  screenCode: string;
  screenImage: string;
  screenTitle: string;
  beforePain: string;
  afterRule: string;
  lookBackTag: string;
  specs: { label: string; value: string }[];
}

const MUATIN_WORKBENCH: WorkbenchScenario[] = [
  {
    id: "m-armada",
    persona: "Inggrid & Dani (Penyewa Kos / Panitia UM)",
    title: "Validasi Dimensi Bak 3 Dek & Kunci Tarif Escrow",
    screenCode: "F1 -> F2 · Screen D02 / M02",
    screenImage: "/images/muatin/09_d02_armada_web.png",
    screenTitle: "Muatin · Matriks Bak & Harga Terkunci",
    beforePain:
      "Aplikasi lama tidak mencantumkan foto serta ukuran cm bak, membuat armada 2 Dek datang kekecilan untuk kasur & 6 kursi lalu pesanan batal.",
    afterRule:
      "Muatin membandingkan isi barang secara real-time: Bak 2 Dek ditandai [Kurang] dan Bak 3 Dek (300×150×160 cm) ditandai [Muat ✓] dengan tarif total Rp123.000 dikunci sebelum pesan.",
    lookBackTag: "Pre-Order Volume Check · Zero Surprises",
    specs: [
      { label: "Status Armada", value: "2 Dek [Kurang] -> 3 Dek [Muat ✓]" },
      { label: "Total QRIS Terkunci", value: "Rp98rb + Helper + Terpal = Rp123rb" },
    ],
  },
  {
    id: "m-multiorder",
    persona: "Hafiz (Multi-Pickup & Proteksi Pungli)",
    title: "Isolasi 2 Pickup Sekaligus & Blokir +Rp20rb Tunai",
    screenCode: "F3 · Screen D04 / M04a",
    screenImage: "/images/muatin/09_d04_multiorder_web.png",
    screenTitle: "Muatin · Isolasi Tab Multi-Order & Tolak Pungli",
    beforePain:
      "Saat memesan 2 pickup bersamaan, chat dan notifikasi tercampur antar driver; salah satu driver meminta tambahan +Rp20.000 tunai setiba di tujuan.",
    afterRule:
      "Tab Order #1 (Sulistyo H-1234-AB) & Order #2 diisolasi penuh. Tombol merah 'Tolak Tambahan Tunai' langsung mengunci bukti ke CS sehingga pungutan luar = Rp0.",
    lookBackTag: "LB-2 · Nota Escrow PDF & Eskalasi CS",
    specs: [
      { label: "Pemisahan Tab", value: "Order #1 ETA 08:26 | Order #2 Terpisah" },
      { label: "Tambahan Tunai Luar", value: "Ditolak Sistem (Rp0 Dibayar Luar)" },
    ],
  },
  {
    id: "m-error",
    persona: "Error Handling 17:30 WIB (Area Tanpa Driver)",
    title: "Auto-Retry 1,3 Detik + Cache Tanpa Hilangkan Draf",
    screenCode: "05a -> 05c · Look-Back LB-1",
    screenImage: "/images/muatin/09_d05_error_web.png",
    screenTitle: "Muatin · Layar Pemulihan Timeout & Expand Radius 12 km",
    beforePain:
      "Setelah menunggu 15 detik di jam sibuk tanpa hasil, formulir alamat dan daftar barang penyewa terhapus sehingga harus mengetik ulang dari awal.",
    afterRule:
      "Mesin melakukan Auto-Retry +1,3s ke radius 12 km sambil memuat armada terdekat dari Cache (±6,8 km) dan menyediakan tombol Ubah Rute yang menjaga draf tetap 100% utuh.",
    lookBackTag: "LB-1 · Form Preserved -> Balik 01/02 Utuh",
    specs: [
      { label: "Tindakan Sistem", value: "Expand Radius 12 km + Cache ±6,8 km" },
      { label: "Kelengkapan Draf", value: "Alamat, Barang & Terpal Utuh 100%" },
    ],
  },
  {
    id: "m-mitra",
    persona: "Pak Rendy (Mitra Driver Pickup Malang)",
    title: "Kalkulator Hak Bersih -22% & Banding Online 4-Tahap",
    screenCode: "06 -> 07 · Screen D07",
    screenImage: "/images/muatin/09_d07_banding_web.png",
    screenTitle: "Muatin · Pusat Banding Online Lokal Malang (<=24 Jam)",
    beforePain:
      "Mitra menerima order Malang–Surabaya dengan potongan komisi 22% yang baru terasa setelah selesai, serta dipaksa ke kantor fisik Surabaya hanya untuk ajukan banding sanksi.",
    afterRule:
      "Kartu tugas membuka rincian hak bersih (Rp95.940 pasca -22%) sebelum ambil order; sengketa #4471/#4486 diselesaikan lewat unggah bukti chat 4-tahap lokal dalam <=24 jam.",
    lookBackTag: "Fairness Loop · Banding Lokal <= 24 Jam",
    specs: [
      { label: "Kalkulator Mitra", value: "Bersih Rp95.940 (−22%) · Sisa BBM ±Rp70,9rb" },
      { label: "Jalur Banding", value: "4-Tahap Online Tanpa ke Surabaya" },
    ],
  },
];

const MIPA_WORKBENCH: WorkbenchScenario[] = [
  {
    id: "mp-phet",
    persona: "Rauli (Mahasiswa Fisika FMIPA UM)",
    title: "Hub Jadwal H-1 & Komparasi Ralat Lab ±18% vs PhET",
    screenCode: "F1 + F5 · Screen D05 / M06",
    screenImage: "/images/mipa/09_d05_phet_web.png",
    screenTitle: "MIPA Connect · Laboratorium PhET & Mode Locked Exam",
    beforePain:
      "Perubahan jadwal ruang H-1 menyebar lewat tangkapan layar grup WhatsApp yang mudah tenggelam; mahasiswa praktikum kesulitan mencocokkan ralat alat lab ±18% dengan kurva PhET.",
    afterRule:
      "Portal Beranda menampilkan ticker Jadwal H-1 B21-104 terverifikasi, overlay kurva PhET λ 532 nm terhadap ralat alat ±18,4%, plus mode Locked Exam anti-pindah tab dengan auto-save 5 detik.",
    lookBackTag: "Single Source H-1 · Integrity Exam Mode",
    specs: [
      { label: "Kalibrasi Optik PhET", value: "λ 532 nm · Ralat Alat ±18,4% Terpetakan" },
      { label: "Pengaman Ujian", value: "0 Switch Tab · Auto-Save 5s · Timer Live" },
    ],
  },
  {
    id: "mp-surat",
    persona: "Arkan (Biologi '24 · Layanan Persuratan)",
    title: "Auto-Sync Pejabat Plt. Wadek I & Resi Disposisi #084",
    screenCode: "F2 · Screen D02 / M04c",
    screenImage: "/images/mipa/09_d02_surat_web.png",
    screenTitle: "MIPA Connect · Disposisi 4-Tahap & Auto-Sync Pejabat",
    beforePain:
      "Pengajuan surat RAP membeku ketika dosen penandatangan berganti menjadi Plt. Wadek I tanpa pemberitahuan posisi berkas, sehingga mahasiswa terpaksa membuat surat ulang.",
    afterRule:
      "Sistem me-routing otomatis disposisi dari Kosek Ibu Ratih menuju Plt. Wadek I dengan nomor resi #FMIPA-2026-084; revisi kolom via LB-2 tidak menghapus file Proposal_K4.pdf.",
    lookBackTag: "LB-2 · Auto-Sync Wadek & Lampiran Utuh",
    specs: [
      { label: "Jalur Disposisi", value: "Mahasiswa -> Ibu Ratih ✓ -> Plt. Wadek I ↻" },
      { label: "Perlindungan Revisi", value: "Proposal_K4.pdf Utuh 100% Saat Edit" },
    ],
  },
  {
    id: "mp-dospem",
    persona: "3 Mahasiswa Matematika Angkatan '25",
    title: "Re-Route Kuota Dospem 5/5 -> Dr. Cahyo 3/5 & Photo-to-PDF",
    screenCode: "F4 + Tugas · Screen D04 / M05c",
    screenImage: "/images/mipa/09_d04_dospem_web.png",
    screenTitle: "MIPA Connect · Rekomender Kuota Serumpun & Unggah Mat '25",
    beforePain:
      "11 mahasiswa mendaftar ke dosen dengan kuota 5 sehingga 6 tertolak buntu; mahasiswa Matematika '25 juga kesulitan memindai lembar jawaban tulis tangan ke PDF sebelum deadline.",
    afterRule:
      "Ketika kuota 5/5 penuh, aturan Look-Back LB-3 langsung merekomendasikan dosen serumpun berketersediaan (Dr. Cahyo / Dr. Arif 3/5) tanpa mengetik ulang topik skripsi + Scan Photo-to-PDF 300 DPI.",
    lookBackTag: "LB-3 · Slot Serumpun Rekomender (0 Buntu)",
    specs: [
      { label: "Pengalihan Kuota", value: "Penuh 5/5 -> Dr. Cahyo (3/5 Terbuka)" },
      { label: "Tugas Matematika '25", value: "Konverter Foto -> PDF 300 DPI Otomatis" },
    ],
  },
  {
    id: "mp-tendik",
    persona: "Dr. Cahyo (Kepala Lab) & Ibu Ratih (Kosek Tendik)",
    title: "Console Aduan Foto Proyektor Ungu & SLA < 2 Jam",
    screenCode: "F6 -> Console · Screen D07",
    screenImage: "/images/mipa/09_d07_tendik_web.png",
    screenTitle: "MIPA Connect · Console Tendik Ibu Ratih & Kalibrasi Lab",
    beforePain:
      "Laporan proyektor bocor ungu di kelas B21-102 serta kebutuhan kalibrasi alat laboratorium B22 terhambat birokrasi berjenjang tanpa estimasi waktu teknisi.",
    afterRule:
      "Tiket berfoto masuk langsung ke Console Tendik Ibu Ratih dengan target SLA <2 jam (real-time 1,8j) sambil meneruskan status kalibrasi instrumen B22 ke Kepala Lab Dr. Cahyo.",
    lookBackTag: "LB-4 · Tiket Foto Kelas -> Teknisi + Lab",
    specs: [
      { label: "Tiket Ruang B21-102", value: "Foto Proyektor Ungu -> Teknisi OTW (14 mnt)" },
      { label: "Otoritas Verifikasi", value: "Ibu Ratih (Kosek) & Dr. Cahyo (Lab B22)" },
    ],
  },
];

interface DesignSystemWorkbenchProps {
  onOpenZoom: (item: LightboxImageItem) => void;
}

/**
 * Original Kelley-inspired Kelompok 4 Golden Ratio (1fr : 1.618fr) Engineering Workbench:
 * Connects live user-research scenarios directly to actual Figma high-fidelity screens,
 * Before/After problem transformations, and Look-Back state rules.
 */
export function DesignSystemWorkbench({ onOpenZoom }: DesignSystemWorkbenchProps) {
  const [project, setProject] = useState<"muatin" | "mipa">("muatin");
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const isMuatin = project === "muatin";
  const scenarios = isMuatin ? MUATIN_WORKBENCH : MIPA_WORKBENCH;
  const active = scenarios[scenarioIdx] ?? scenarios[0];

  return (
    <div className="overflow-hidden rounded-[28px] border border-stone-200 bg-[#FAF9F6] p-5 shadow-xs sm:p-8">
      {/* Header Bar */}
      <div className="flex flex-col gap-4 border-b border-stone-200 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-slate-600">
            <Layers className={`h-3.5 w-3.5 ${isMuatin ? "text-[#B14612]" : "text-[#062E22]"}`} />
            <span>WORKBENCH SISTEM KELOMPOK 4 · PROPORSI φ 1 : 1.618</span>
          </div>
          <h3 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Inspektor Alur Riset, Layar Figma &amp; Aturan Look-Back
          </h3>
        </div>

        <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1">
          <button
            type="button"
            onClick={() => {
              setProject("muatin");
              setScenarioIdx(0);
            }}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition-all ${
              isMuatin ? "bg-[#B14612] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Muatin (Industri)
          </button>
          <button
            type="button"
            onClick={() => {
              setProject("mipa");
              setScenarioIdx(0);
            }}
            className={`rounded-lg px-4 py-2 text-xs font-bold transition-all ${
              !isMuatin ? "bg-[#062E22] text-white shadow-xs" : "text-slate-600 hover:text-slate-900"
            }`}
          >
            MIPA Connect (Pendidikan)
          </button>
        </div>
      </div>

      {/* Golden Ratio Asymmetric Split: Left 38.2% (1fr) Control Scenarios -> Right 61.8% (1.618fr) Visual Figma Inspector */}
      <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-[1fr_1.618fr]">
        {/* LEFT 38.2%: SCENARIO SELECTOR LIST */}
        <div className="flex min-w-0 flex-col justify-between gap-3">
          <div className="space-y-2.5">
            {scenarios.map((sc, idx) => {
              const selected = idx === scenarioIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setScenarioIdx(idx)}
                  className={`w-full rounded-2xl border p-4 text-left transition-all ${
                    selected
                      ? isMuatin
                        ? "border-[#B14612] bg-white shadow-sm ring-1 ring-[#B14612]/25"
                        : "border-[#062E22] bg-white shadow-sm ring-1 ring-[#062E22]/25"
                      : "border-stone-200 bg-white/65 hover:border-stone-300 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10.5px] font-bold ${
                        selected
                          ? isMuatin
                            ? "text-[#B14612]"
                            : "text-[#062E22]"
                          : "text-slate-500"
                      }`}
                    >
                      {sc.screenCode}
                    </span>
                    <span className="rounded-md bg-stone-100 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-slate-600">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold leading-snug text-slate-900">{sc.title}</p>
                  <p className="mt-1 text-xs text-slate-500">{sc.persona}</p>
                </button>
              );
            })}
          </div>

          <Link
            href={isMuatin ? "/projects/muatin" : "/projects/mipa-connect"}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white transition-colors ${
              isMuatin ? "bg-[#B14612] hover:bg-[#8E350B]" : "bg-[#062E22] hover:bg-[#0B4A37]"
            }`}
          >
            <span>Buka Dokumentasi Penuh {isMuatin ? "Muatin" : "MIPA Connect"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* RIGHT 61.8% (GOLDEN MAJOR): LIVE FIGMA SCREEN + BEFORE/AFTER RESOLUTION */}
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5"
            >
              {/* Actual Matching Figma Screen Preview */}
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-600">
                    <ShieldCheck
                      className={`h-3.5 w-3.5 ${isMuatin ? "text-[#B14612]" : "text-[#062E22]"}`}
                    />
                    {active.lookBackTag}
                  </span>
                  <span className="font-mono text-[10.5px] font-medium text-slate-500">
                    Klik gambar untuk resolusi penuh
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenZoom({
                      image: active.screenImage,
                      title: active.screenTitle,
                      subtitle: active.afterRule,
                      specTag: active.screenCode,
                    })
                  }
                  className="group relative block w-full overflow-hidden rounded-xl border border-stone-200 bg-[#0F172A] text-left"
                >
                  <div className="relative aspect-[16/9] w-full">
                    <img
                      src={withBasePath(active.screenImage)}
                      alt={active.screenTitle}
                      loading="eager"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-lg bg-slate-950/85 px-2.5 py-1 font-mono text-[10px] font-semibold text-white shadow-sm backdrop-blur-xs">
                      <Expand className="h-3 w-3" /> Inspect Figma Screen
                    </span>
                  </div>
                </button>

                {/* Before -> After Resolution Matrix */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-rose-200/80 bg-rose-50/45 p-3.5">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-800">
                      Sebelum UCD (Temuan Lapangan)
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {active.beforePain}
                    </p>
                  </div>
                  <div
                    className={`rounded-xl border p-3.5 ${
                      isMuatin
                        ? "border-orange-200/90 bg-orange-50/45"
                        : "border-emerald-200/90 bg-emerald-50/45"
                    }`}
                  >
                    <p
                      className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                        isMuatin ? "text-[#B14612]" : "text-[#062E22]"
                      }`}
                    >
                      Keputusan Desain Kelompok 4
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                      {active.afterRule}
                    </p>
                  </div>
                </div>
              </div>

              {/* Verification Metrics Strip */}
              <div className="mt-4 grid gap-2.5 border-t border-stone-100 pt-3.5 sm:grid-cols-2">
                {active.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-stone-200/80 bg-[#FAF9F6] px-3.5 py-2.5"
                  >
                    <p className="font-mono text-[10px] font-medium text-slate-500">{spec.label}</p>
                    <p className="mt-0.5 text-xs font-bold text-slate-900">{spec.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
