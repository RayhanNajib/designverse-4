"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Expand,
  FileText,
  FolderGit2,
  GitBranch,
  GraduationCap,
  Layers,
  Mail,
  Monitor,
  Palette,
  Smartphone,
  Sparkles,
  Truck,
} from "lucide-react";
import { COURSE_META, PORTFOLIO_INSPIRATIONS, TEAM_MEMBERS } from "@/data/team";
import { MUATIN_REPORT } from "@/data/muatin";
import { MIPA_CONNECT_REPORT } from "@/data/mipaConnect";
import { withBasePath } from "@/lib/paths";
import { FadeInSection, InteractiveCardShell } from "./MotionPrimitives";
import { MipaConnectLogo, MuatinLogo } from "./Logos";
import { MacBookMockup } from "./DeviceMockups";
import { ImageLightbox, type LightboxImageItem } from "./ImageLightbox";

const REPORT_CHAPTERS = [
  { num: "Bab 1", title: "Project Overview", desc: "Ringkasan Empathize–Prototype, peta fase (Testing berstatus Rencana), durasi, role, tools." },
  { num: "Bab 2", title: "Background", desc: "Akar masalah lapangan, tabel realitas pengguna sebelum sistem, & rumusan masalah desain." },
  { num: "Bab 3", title: "Research & Batasan", desc: "Wawancara primer + status bukti foto, Competitive Analysis, Affinity, POV/HMW/RQ, & Limitasi Data." },
  { num: "Bab 4", title: "Solution & Tokens", desc: "Scope Restraint, Sitemap & User Flow Visual, Design Tokens (Primitive->Semantic), Low-Fi, & Mockup." },
  { num: "Bab 5", title: "Audit & Rencana Uji", desc: "Sebatas Perencanaan: Validasi internal Figma & protokol Usability Test Plan siap eksekusi." },
  { num: "Penutup–D", title: "Impact, Pustaka & Lampiran", desc: "Dampak bertahap, referensi APA 7, Interview Guide, log foto menyusul, & instrumen SUS kosong." },
];

type ArchTab = "riset" | "flow" | "tokens" | "lowfi";

const ARCH_TAB_LABELS: { id: ArchTab; label: string }[] = [
  { id: "riset", label: "01 · Riset & Keterlacakan" },
  { id: "flow", label: "02 · Sitemap & User Flow" },
  { id: "tokens", label: "03 · Design Tokens & WCAG" },
  { id: "lowfi", label: "04 · Wireframe & Low-Fi" },
];

const ARCH_PREVIEW_ITEMS: Record<
  "muatin" | "mipa",
  Record<ArchTab, { label: string; title: string; subtitle: string; image: string; specTag: string }>
> = {
  muatin: {
    riset: {
      label: "01 · Riset & Persona",
      title: "Muatin — Riset Lapangan (Pak Rendy, Inggrid, Hafiz) & Persona",
      subtitle: "Konsultasi Ibu Shofi, Competitive Analysis vs eksisting, POV/HMW, serta Persona Customer & Mitra Driver.",
      image: "/images/muatin/01_riset_ucd.png",
      specTag: "Muatin · Page 01",
    },
    flow: {
      label: "02 · Sitemap & User Flow",
      title: "Muatin — Sitemap 5 Tab & User Flow Formal Ber-Look-Back",
      subtitle: "Hierarki 5 tab + flowchart Oval Start/End, Decision < >, serta pemulihan error pencarian driver 05c.",
      image: "/images/muatin/02_sitemap_userflow.png",
      specTag: "Muatin · Page 02",
    },
    tokens: {
      label: "03 · Design Tokens & WCAG",
      title: "Muatin — 24 Color Variables Terakota & Audit Kontras WCAG AA/AAA",
      subtitle: "Skala warna terakota #B14612, slate #0B1424, token status, & tabel rasio kontras terverifikasi.",
      image: "/images/muatin/03_color_foundation.png",
      specTag: "Muatin · Page 03",
    },
    lowfi: {
      label: "04 · Wireframe & Low-Fi",
      title: "Muatin — Wireframe Grayscale iPhone 14 Beranotasi (704×844)",
      subtitle: "Kerangka skeleton rute, daftar muatan Kasur/Kardus/Kursi, & anotasi safe-area sebelum pewarnaan.",
      image: "/images/muatin/05_lowfi_mobile.png",
      specTag: "Muatin · Page 05",
    },
  },
  mipa: {
    riset: {
      label: "01 · Riset & Keterlacakan",
      title: "MIPA Connect — Riset Rauli, Arkan, Pak Cahyo & Bu Ratih + Matriks",
      subtitle: "Sintesis lengkap mahasiswa & staf/kepala lab FMIPA UM, traceability P1–P10 -> F0–F10, & Persona.",
      image: "/images/mipa/01_riset_ucd.png",
      specTag: "MIPA Connect · Page 01",
    },
    flow: {
      label: "02 · Sitemap & User Flow",
      title: "MIPA Connect — Sitemap 5 Tab & User Flow 4 Jalur Look-Back",
      subtitle: "Flowchart lengkap bersimbol baku mencakup LB-1 Login, LB-2 Rotasi Wadek, LB-3 Dospem, & LB-4 Ruang.",
      image: "/images/mipa/02_sitemap_userflow.png",
      specTag: "MIPA Connect · Page 02",
    },
    tokens: {
      label: "03 · Design Tokens & WCAG",
      title: "MIPA Connect — 30 Variables Herbarium Obsidian × Alabaster & WCAG",
      subtitle: "Token dua lapis terikat penuh, 3 elevasi bayangan, dan 12 pasangan uji kontras (plus larangan kuning/putih).",
      image: "/images/mipa/03_b2_tokens_wcag.png",
      specTag: "MIPA Connect · Page 03",
    },
    lowfi: {
      label: "04 · Wireframe & Low-Fi",
      title: "MIPA Connect — Wireframe Library Grayscale (17 Komponen)",
      subtitle: "Kit monokrom fokus ring 2dp, slot error look-back, Dropzone foto proyektor, & segel Hexa-Prism.",
      image: "/images/mipa/04_wireframe_lib.png",
      specTag: "MIPA Connect · Page 04",
    },
  },
};

function ArchImageStage({
  projectKey,
  projectLabel,
  item,
  allProjectItems,
  activeIdx,
  accentBadgeClass,
  accentTextClass,
  onOpenLightbox,
  onSelectTab,
}: {
  projectKey: "muatin" | "mipa";
  projectLabel: string;
  item: { label: string; title: string; subtitle: string; image: string; specTag: string };
  allProjectItems: { tab: ArchTab; item: { label: string; title: string; subtitle: string; image: string; specTag: string } }[];
  activeIdx: number;
  accentBadgeClass: string;
  accentTextClass: string;
  onOpenLightbox: (startIdx: number) => void;
  onSelectTab: (tab: ArchTab) => void;
}) {
  const [loadedSrc, setLoadedSrc] = useState<string>("");
  const imgRef = useRef<HTMLImageElement>(null);
  const imgSrc = withBasePath(item.image);
  const isLoaded = loadedSrc === imgSrc;

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoadedSrc(imgSrc);
    }
  }, [imgSrc]);

  return (
    <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-stone-200 bg-white p-3.5 sm:p-5">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2 pb-3">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${accentBadgeClass}`}>
                {projectLabel}
              </span>
              <span className={`font-mono text-[11px] font-bold ${accentTextClass}`}>{item.specTag}</span>
            </div>
            <h4 className="mt-1.5 text-sm font-bold text-slate-900 sm:text-base">{item.title}</h4>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLightbox(activeIdx)}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-stone-300 bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-stone-100"
          >
            <Expand className="h-3.5 w-3.5" />
            <span>Zoom</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onOpenLightbox(activeIdx)}
          className="group relative block w-full overflow-hidden rounded-xl border border-stone-200 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-orange-600"
        >
          {!isLoaded && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-stone-100/75 backdrop-blur-[1px]">
              <span className="rounded-lg bg-white/95 px-3 py-1.5 font-mono text-[11px] font-semibold text-slate-700 shadow-xs">
                Memuat papan {item.specTag}...
              </span>
            </div>
          )}
          <img
            ref={imgRef}
            key={`${projectKey}-${imgSrc}`}
            src={imgSrc}
            alt={item.title}
            loading="eager"
            onLoad={() => setLoadedSrc(imgSrc)}
            onError={() => setLoadedSrc(imgSrc)}
            className="mx-auto max-h-[460px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </button>
      </div>

      {/* Quick 4-board thumbnail switcher strip */}
      <div className="mt-3 grid grid-cols-4 gap-2 border-t border-stone-100 pt-3">
        {allProjectItems.map(({ tab, item: thumb }, i) => {
          const active = i === activeIdx;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => onSelectTab(tab)}
              className={`group rounded-lg border p-1.5 text-left transition-all ${
                active
                  ? projectKey === "muatin"
                    ? "border-orange-500 bg-orange-50/70"
                    : "border-emerald-600 bg-emerald-50/70"
                  : "border-stone-200 bg-[#FAF9F6] hover:border-stone-300"
              }`}
            >
              <img
                src={withBasePath(thumb.image)}
                alt={thumb.label}
                className="h-12 w-full rounded bg-white object-contain"
              />
              <span className="mt-1 block truncate font-mono text-[10px] font-semibold text-slate-700">
                {thumb.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function HomeShowcase() {
  const [activeMemberIdx, setActiveMemberIdx] = useState(0);
  const [previewProject, setPreviewProject] = useState<"muatin" | "mipa">("muatin");
  const [previewStageIdx, setPreviewStageIdx] = useState(0);
  const [archProject, setArchProject] = useState<"both" | "muatin" | "mipa">("both");
  const [archTab, setArchTab] = useState<ArchTab>("flow");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [lightboxList, setLightboxList] = useState<LightboxImageItem[]>([]);

  useEffect(() => {
    const allPaths = [
      ...Object.values(ARCH_PREVIEW_ITEMS.muatin).map((x) => x.image),
      ...Object.values(ARCH_PREVIEW_ITEMS.mipa).map((x) => x.image),
    ];
    allPaths.forEach((p) => {
      const pre = new window.Image();
      pre.src = withBasePath(p);
    });
  }, []);

  const shouldReduceMotion = useReducedMotion();

  const activeMember = TEAM_MEMBERS[activeMemberIdx];
  const currentDemoStages =
    previewProject === "muatin"
      ? MUATIN_REPORT.bab4Solution.interactiveStages
      : MIPA_CONNECT_REPORT.bab4Solution.interactiveStages;
  const currentStage = currentDemoStages[previewStageIdx] ?? currentDemoStages[0];

  const activeTabIdx = ARCH_TAB_LABELS.findIndex((x) => x.id === archTab);

  const openHomeLightbox = (items: LightboxImageItem[], startIndex: number) => {
    setLightboxList(items);
    setLightboxIdx(startIndex);
  };

  const muatinCardPreviews: LightboxImageItem[] = [
    {
      image: "/images/muatin/09_d00_hero_web.png",
      title: "Muatin · Portal Website Full HD (1920×1080)",
      subtitle: "Hero Gateway bertema Terakota dengan Logo Resmi M + Kotak Muatan (#B14612) dan bilah pesan cepat.",
      specTag: "Desktop Full HD",
    },
    {
      image: "/images/muatin/09_m02_pilih_armada.png",
      title: "Muatin · Mobile Pilih Armada 3 Dek [Muat ✓] (390×844)",
      subtitle: "Rekomendasi terurut 2 Dek [Kurang], 3 Dek [Muat ✓ Rp98rb] dengan foto unit bak & dimensi nyata.",
      specTag: "Mobile iPhone 14",
    },
    {
      image: "/images/muatin/02_sitemap_userflow.png",
      title: "Muatin · Sitemap 5 Tab & User Flow Formal",
      subtitle: "Peta halaman terpadu berserta jalur Decision < > dan Look-Back dari 05c kembali ke 01/02.",
      specTag: "Arsitektur UCD",
    },
  ];

  const mipaCardPreviews: LightboxImageItem[] = [
    {
      image: "/images/mipa/09_d00_hero_web.png",
      title: "MIPA Connect · Website Gateway Full HD (1920×1080)",
      subtitle: "Split Bento Observatory dengan foto Gedung Sains FMIPA UM, Jadwal Besok Live, & Stempel QR TTE.",
      specTag: "Desktop Full HD",
    },
    {
      image: "/images/mipa/09_m01_bento_home.png",
      title: "MIPA Connect · Mobile Bento Beranda & Jadwal H-1 (390×844)",
      subtitle: "Tipografi legibel >=14px bebas mikroteks dengan kartu Hero Obsidian dan 4 layanan cepat.",
      specTag: "Mobile iPhone 14",
    },
    {
      image: "/images/mipa/02_sitemap_userflow.png",
      title: "MIPA Connect · Sitemap 5 Tab & User Flow 4 Look-Back",
      subtitle: "Flowchart lengkap mencakup Auto-Sync rotasi Wadek (LB-2), Kuota Dospem 5/5 (LB-3), & Ruang B21 (LB-4).",
      specTag: "Arsitektur UCD",
    },
  ];

  return (
    <div className="editorial-grid min-h-screen">
      <ImageLightbox
        items={lightboxList}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />

      {/* HERO SECTION */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs"
            >
              <span className="h-2 w-2 rounded-full bg-orange-600" />
              <span>{COURSE_META.course}</span>
              <span className="text-stone-300">·</span>
              <span className="text-slate-500">{COURSE_META.university}</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.12]"
            >
              Merancang Sistem Digital yang{" "}
              <span className="bg-gradient-to-r from-orange-700 via-orange-600 to-teal-700 bg-clip-text text-transparent">
                Jelas, Terlacak, &amp; Manusiawi.
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              Portofolio dan dokumentasi perencanaan lengkap metodologi{" "}
              <strong className="font-semibold text-slate-900">User-Centered Design (UCD)</strong>{" "}
              Kelompok 4 di bawah bimbingan{" "}
              <strong className="font-semibold text-slate-900">{COURSE_META.lecturer}</strong> Memuat dua studi kasus riil bertema{" "}
              <span className="font-semibold text-orange-800">Industri (Muatin)</span> dan{" "}
              <span className="font-semibold text-teal-800">Pendidikan (MIPA Connect)</span> lengkap mulai riset primer hingga desain sistem &amp; rencana uji.
            </motion.p>

            {/* Transparent Planning Status Strip */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50/90 px-3.5 py-2 text-xs font-semibold text-amber-950"
            >
              <ClipboardCheck className="h-4 w-4 shrink-0 text-amber-700" />
              <span>{COURSE_META.planningScopeBadge} (Uji Lapangan Terjadwal di Bab 5.2)</span>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-orange-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-orange-800"
              >
                <span>Buka 2 Laporan &amp; Preview</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#architecture-preview"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:border-slate-400 hover:bg-stone-50"
              >
                <GitBranch className="h-4 w-4 text-orange-700" />
                <span>Preview Sitemap, Flow &amp; Token</span>
              </a>
            </motion.div>

            {/* Attribution / Alignment Strip */}
            <div className="mt-9 border-t border-stone-200/80 pt-5">
              <p className="font-mono text-[11px] font-semibold tracking-wide text-slate-500">
                Pola Portofolio Next.js · Selaras Standar Akademik &amp; Industri
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {PORTFOLIO_INSPIRATIONS.map((ref) => (
                  <span
                    key={ref.name}
                    title={ref.pattern}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white/90 px-2.5 py-1 text-xs text-slate-600"
                  >
                    <Sparkles className="h-3 w-3 text-orange-600" />
                    <span className="font-medium text-slate-800">{ref.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT HERO: INTERACTIVE PORTRAIT SPOTLIGHT CARD */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white p-5 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)] sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-4">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-orange-700">
                    SPOTLIGHT TIM KELOMPOK 4
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    4 Peneliti &amp; Perancang UCD
                  </p>
                </div>
                <span className="rounded-full bg-stone-100 px-3 py-1 font-mono text-[11px] font-medium text-slate-700">
                  {activeMemberIdx + 1} / {TEAM_MEMBERS.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMember.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.24 }}
                  className="mt-5"
                >
                  <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
                    <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-stone-200 bg-[#F5F3EE] shadow-xs sm:h-32 sm:w-32">
                      <img
                        src={withBasePath(activeMember.portrait)}
                        alt={`Foto profil ${activeMember.name}`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="text-center sm:text-left">
                      <span className="inline-block rounded-md bg-stone-100 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700">
                        {activeMember.nim}
                      </span>
                      <h2 className="mt-1.5 text-base font-bold leading-snug text-slate-900">
                        {activeMember.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-orange-700">
                        {activeMember.role}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">
                        {activeMember.focus}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Avatar Switcher Bar */}
              <div className="mt-6 grid grid-cols-4 gap-2 border-t border-stone-100 pt-4">
                {TEAM_MEMBERS.map((member, idx) => {
                  const selected = idx === activeMemberIdx;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setActiveMemberIdx(idx)}
                      className={`group flex flex-col items-center gap-1.5 rounded-xl border p-2 text-center transition-all ${
                        selected
                          ? "border-orange-600 bg-orange-50/70 shadow-xs"
                          : "border-stone-200 bg-[#FAF9F6] hover:border-stone-300"
                      }`}
                    >
                      <div className="h-11 w-11 overflow-hidden rounded-full border border-stone-200 bg-[#F5F3EE]">
                        <img
                          src={withBasePath(member.portrait)}
                          alt={member.shortName}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span
                        className={`line-clamp-1 text-[11px] font-semibold ${
                          selected ? "text-orange-900" : "text-slate-700"
                        }`}
                      >
                        {member.shortName.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 01: WORK (2 LARGE SHOWCASE CASE STUDIES + ARCHITECTURE PREVIEW + SIMULATION) */}
      <section id="work" className="scroll-mt-24 border-t border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold text-orange-700">
                  01. Work &amp; Planning Reports
                </p>
                <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Dua Proyek UCD dengan Laporan Lengkap &amp; Pratinjau Besar
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-600">
                Seluruh perencanaan tampil terbuka mengikuti kaidah{" "}
                <strong className="font-semibold text-slate-900">Bab 1–5 + Penutup, Pustaka &amp; Lampiran</strong>; klik gambar mana pun untuk membuka resolusi penuh.
              </p>
            </div>
          </FadeInSection>

          {/* Two Main Project Cards with Enlarged Clickable Previews */}
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* PROJECT 1: MUATIN (INDUSTRI) */}
            <InteractiveCardShell className="flex min-w-0 flex-col justify-between rounded-3xl border border-stone-200 bg-[#FAF9F6] p-5 shadow-xs transition-colors hover:border-orange-300 sm:p-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <MuatinLogo />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800">
                    <Truck className="h-3.5 w-3.5" />
                    Tema Industri
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600">
                  {MUATIN_REPORT.heroSummary}
                </p>

                {/* Full MacBook Pro 16:9 Preview + Quick Mobile & Flowchart Switchers */}
                <div className="mt-5 rounded-2xl border border-stone-200 bg-white p-3.5 sm:p-4">
                  <MacBookMockup
                    src="/images/muatin/09_d00_hero_web.png"
                    alt="Portal Web Full HD Muatin dalam Mockup MacBook"
                    chromeUrl="muatin.id/portal · Full HD 1920×1080"
                    badgeText="MacBook · Desktop 1920×1080"
                    onClick={() => openHomeLightbox(muatinCardPreviews, 0)}
                    priority
                  />

                  <div className="mt-3.5 grid grid-cols-1 gap-2.5 border-t border-stone-100 pt-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => openHomeLightbox(muatinCardPreviews, 1)}
                      className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-2 text-left transition-colors hover:border-orange-300 hover:bg-orange-50/40"
                    >
                      <img
                        src={withBasePath("/images/muatin/09_m02_pilih_armada.png")}
                        alt="Mobile Muatin iPhone 14"
                        className="h-11 w-6 shrink-0 rounded border border-stone-300 bg-white object-cover object-top"
                      />
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-orange-700">
                          <Smartphone className="h-3 w-3" /> Mobile 390px
                        </span>
                        <p className="truncate text-[11px] font-semibold text-slate-800">
                          iPhone 14 · 3 Dek
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => openHomeLightbox(muatinCardPreviews, 2)}
                      className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-2 text-left transition-colors hover:border-orange-300 hover:bg-orange-50/40"
                    >
                      <img
                        src={withBasePath("/images/muatin/02_sitemap_userflow.png")}
                        alt="Sitemap & User Flow Muatin"
                        className="h-11 w-14 shrink-0 rounded border border-stone-300 bg-white object-cover"
                      />
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-orange-700">
                          <GitBranch className="h-3 w-3" /> Flowchart
                        </span>
                        <p className="truncate text-[11px] font-semibold text-slate-800">
                          Sitemap &amp; Look-Back
                        </p>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-stone-200 bg-white p-3">
                    <span className="font-mono text-[11px] font-semibold text-orange-700">
                      Responden &amp; Mitra
                    </span>
                    <p className="mt-1 font-medium text-slate-800">
                      Inggrid, Dani, Hafiz &amp; Pak Rendy (Malang)
                    </p>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-white p-3">
                    <span className="font-mono text-[11px] font-semibold text-orange-700">
                      Status Perencanaan
                    </span>
                    <p className="mt-1 font-medium text-slate-800">
                      24 Token WCAG · 29 Mob + 8 Web (Belum Uji User)
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Logo M + Kotak Muatan", "24 Token WCAG AA", "Sitemap & Look-Back", "Test Plan Bab 5.2"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 ring-1 ring-stone-200"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-stone-200/80 pt-5">
                <Link
                  href="/projects/muatin"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-orange-800 sm:flex-none"
                >
                  <FileText className="h-4 w-4" />
                  <span>Buka Laporan Lengkap</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={COURSE_META.figmaMuatinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-orange-500 hover:text-orange-800"
                >
                  <span>Prototipe Mobile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={COURSE_META.figmaMuatinDesktopProtoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-orange-500 hover:text-orange-800"
                >
                  <Monitor className="h-3.5 w-3.5 text-orange-700" />
                  <span>Play MacBook Proto</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </InteractiveCardShell>

            {/* PROJECT 2: MIPA CONNECT (PENDIDIKAN) */}
            <InteractiveCardShell className="flex min-w-0 flex-col justify-between rounded-3xl border border-stone-200 bg-[#FAF9F6] p-5 shadow-xs transition-colors hover:border-emerald-300 sm:p-8">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <MipaConnectLogo />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-900">
                    <GraduationCap className="h-3.5 w-3.5" />
                    Tema Pendidikan
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600">
                  {MIPA_CONNECT_REPORT.heroSummary}
                </p>

                {/* Full MacBook Pro 16:9 Preview + Quick Mobile & Flowchart Switchers */}
                <div className="mt-5 rounded-2xl border border-stone-200 bg-white p-3.5 sm:p-4">
                  <MacBookMockup
                    src="/images/mipa/09_d00_hero_web.png"
                    alt="Portal Web Full HD MIPA Connect dalam Mockup MacBook"
                    chromeUrl="mipaconnect.fmipa.um.ac.id · Full HD 1920×1080"
                    badgeText="MacBook · Desktop 1920×1080"
                    onClick={() => openHomeLightbox(mipaCardPreviews, 0)}
                    priority
                  />

                  <div className="mt-3.5 grid grid-cols-1 gap-2.5 border-t border-stone-100 pt-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => openHomeLightbox(mipaCardPreviews, 1)}
                      className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-2 text-left transition-colors hover:border-emerald-400 hover:bg-emerald-50/40"
                    >
                      <img
                        src={withBasePath("/images/mipa/09_m01_bento_home.png")}
                        alt="Mobile MIPA Connect iPhone 14"
                        className="h-11 w-6 shrink-0 rounded border border-stone-300 bg-white object-cover object-top"
                      />
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-800">
                          <Smartphone className="h-3 w-3" /> Mobile 390px
                        </span>
                        <p className="truncate text-[11px] font-semibold text-slate-800">
                          iPhone 14 · Bento H-1
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => openHomeLightbox(mipaCardPreviews, 2)}
                      className="flex items-center gap-2.5 rounded-xl border border-stone-200 bg-[#FAF9F6] p-2 text-left transition-colors hover:border-emerald-400 hover:bg-emerald-50/40"
                    >
                      <img
                        src={withBasePath("/images/mipa/02_sitemap_userflow.png")}
                        alt="Sitemap & User Flow MIPA Connect"
                        className="h-11 w-14 shrink-0 rounded border border-stone-300 bg-white object-cover"
                      />
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold text-emerald-800">
                          <GitBranch className="h-3 w-3" /> Flowchart
                        </span>
                        <p className="truncate text-[11px] font-semibold text-slate-800">
                          4 Jalur Look-Back
                        </p>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-stone-200 bg-white p-3">
                    <span className="font-mono text-[11px] font-semibold text-emerald-800">
                      Responden FMIPA
                    </span>
                    <p className="mt-1 font-medium text-slate-800">
                      Rauli, Arkan, 3 Mhs Math, Dr. Cahyo &amp; Ibu Ratih
                    </p>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-white p-3">
                    <span className="font-mono text-[11px] font-semibold text-emerald-800">
                      Status Perencanaan
                    </span>
                    <p className="mt-1 font-medium text-slate-800">
                      30 Token WCAG · 29 Mob + 8 Web (Belum Uji User)
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Hexa-Prism Logo", "30 Token WCAG 2.1", "Sitemap & LB-1..LB-4", "Test Plan Bab 5.2"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 ring-1 ring-stone-200"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-stone-200/80 pt-5">
                <Link
                  href="/projects/mipa-connect"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0B6E4F] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#062E22] sm:flex-none"
                >
                  <FileText className="h-4 w-4" />
                  <span>Buka Laporan Lengkap</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={COURSE_META.figmaMipaMobileProtoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-900"
                >
                  <span>Prototipe Mobile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={COURSE_META.figmaMipaDesktopProtoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-900"
                >
                  <Monitor className="h-3.5 w-3.5 text-emerald-800" />
                  <span>Play MacBook Proto</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </InteractiveCardShell>
          </div>

          {/* NEW: DIRECT ARCHITECTURE & PLANNING BOARD PREVIEW (Riset, Sitemap, User Flow, Tokens, Low-Fi) */}
          <FadeInSection delay={0.08} className="mt-12">
            <div
              id="architecture-preview"
              className="scroll-mt-24 rounded-3xl border border-stone-200 bg-[#FAF9F6] p-5 sm:p-8"
            >
              <div className="flex flex-col gap-4 border-b border-stone-200 pb-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-orange-700">
                    <Palette className="h-3.5 w-3.5" />
                    <span>Pratinjau Perencanaan Langsung · Klik untuk Zoom Resolusi Penuh</span>
                  </div>
                  <h3 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
                    Tampilan Riset, Sitemap, User Flow, Design Tokens &amp; Low-Fi
                  </h3>
                </div>
                <div className="inline-flex flex-wrap rounded-xl border border-stone-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setArchProject("both")}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                      archProject === "both"
                        ? "bg-slate-900 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Keduanya (Muatin &amp; MIPA)
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchProject("muatin")}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                      archProject === "muatin"
                        ? "bg-orange-700 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Muatin (Industri)
                  </button>
                  <button
                    type="button"
                    onClick={() => setArchProject("mipa")}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all ${
                      archProject === "mipa"
                        ? "bg-[#0B6E4F] text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    MIPA Connect (Pendidikan)
                  </button>
                </div>
              </div>

              {/* Tab Selectors for Architecture Artifacts */}
              <div className="mt-5 flex flex-wrap gap-2">
                {ARCH_TAB_LABELS.map((tabObj) => {
                  const active = archTab === tabObj.id;
                  return (
                    <button
                      key={tabObj.id}
                      type="button"
                      onClick={() => setArchTab(tabObj.id)}
                      className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition-all ${
                        active
                          ? archProject === "muatin"
                            ? "bg-orange-700 text-white shadow-xs"
                            : archProject === "mipa"
                              ? "bg-[#0B6E4F] text-white shadow-xs"
                              : "bg-slate-900 text-white shadow-xs"
                          : "border border-stone-200 bg-white text-slate-700 hover:bg-stone-50"
                      }`}
                    >
                      {tabObj.label}
                    </button>
                  );
                })}
              </div>

              {/* Dual Side-by-Side or Focused Stage */}
              <div className={`mt-5 grid gap-5 ${archProject === "both" ? "lg:grid-cols-2" : "grid-cols-1"}`}>
                {(archProject === "both" || archProject === "muatin") && (
                  <ArchImageStage
                    projectKey="muatin"
                    projectLabel="Muatin · Industri"
                    item={ARCH_PREVIEW_ITEMS.muatin[archTab]}
                    allProjectItems={ARCH_TAB_LABELS.map((t) => ({
                      tab: t.id,
                      item: ARCH_PREVIEW_ITEMS.muatin[t.id],
                    }))}
                    activeIdx={activeTabIdx}
                    accentBadgeClass="border border-orange-200 bg-orange-50 text-orange-800"
                    accentTextClass="text-orange-700"
                    onOpenLightbox={(idx) =>
                      openHomeLightbox(
                        ARCH_TAB_LABELS.map((k) => ({
                          image: ARCH_PREVIEW_ITEMS.muatin[k.id].image,
                          title: ARCH_PREVIEW_ITEMS.muatin[k.id].title,
                          subtitle: ARCH_PREVIEW_ITEMS.muatin[k.id].subtitle,
                          specTag: ARCH_PREVIEW_ITEMS.muatin[k.id].specTag,
                        })),
                        idx
                      )
                    }
                    onSelectTab={setArchTab}
                  />
                )}
                {(archProject === "both" || archProject === "mipa") && (
                  <ArchImageStage
                    projectKey="mipa"
                    projectLabel="MIPA Connect · Pendidikan"
                    item={ARCH_PREVIEW_ITEMS.mipa[archTab]}
                    allProjectItems={ARCH_TAB_LABELS.map((t) => ({
                      tab: t.id,
                      item: ARCH_PREVIEW_ITEMS.mipa[t.id],
                    }))}
                    activeIdx={activeTabIdx}
                    accentBadgeClass="border border-emerald-200 bg-emerald-50 text-emerald-900"
                    accentTextClass="text-emerald-800"
                    onOpenLightbox={(idx) =>
                      openHomeLightbox(
                        ARCH_TAB_LABELS.map((k) => ({
                          image: ARCH_PREVIEW_ITEMS.mipa[k.id].image,
                          title: ARCH_PREVIEW_ITEMS.mipa[k.id].title,
                          subtitle: ARCH_PREVIEW_ITEMS.mipa[k.id].subtitle,
                          specTag: ARCH_PREVIEW_ITEMS.mipa[k.id].specTag,
                        })),
                        idx
                      )
                    }
                    onSelectTab={setArchTab}
                  />
                )}
              </div>
            </div>
          </FadeInSection>

          {/* Interactive Micro-Preview Sandbox */}
          <FadeInSection delay={0.12} className="mt-12">
            <div className="rounded-3xl border border-stone-200 bg-[#FAF9F6] p-5 sm:p-8">
              <div className="flex flex-col gap-4 border-b border-stone-200 pb-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <span className="font-mono text-xs font-semibold text-slate-500">
                    Pratinjau Alur Interaktif
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    Simulasi 4 Tahap Solusi Kedua Proyek
                  </h3>
                </div>
                <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewProject("muatin");
                      setPreviewStageIdx(0);
                    }}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                      previewProject === "muatin"
                        ? "bg-orange-700 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Muatin (Industri)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewProject("mipa");
                      setPreviewStageIdx(0);
                    }}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                      previewProject === "mipa"
                        ? "bg-teal-700 text-white shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    MIPA Connect (Pendidikan)
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col gap-2 lg:col-span-5">
                  {currentDemoStages.map((stage, idx) => {
                    const active = idx === previewStageIdx;
                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setPreviewStageIdx(idx)}
                        className={`flex items-start justify-between rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? previewProject === "muatin"
                              ? "border-orange-400 bg-white shadow-xs"
                              : "border-teal-400 bg-white shadow-xs"
                            : "border-stone-200 bg-white/60 hover:bg-white"
                        }`}
                      >
                        <div>
                          <span
                            className={`font-mono text-[11px] font-semibold ${
                              previewProject === "muatin" ? "text-orange-700" : "text-teal-700"
                            }`}
                          >
                            {stage.stageLabel}
                          </span>
                          <p className="mt-0.5 text-sm font-bold text-slate-900">{stage.title}</p>
                        </div>
                        <CheckCircle2
                          className={`mt-1 h-4 w-4 shrink-0 ${
                            active
                              ? previewProject === "muatin"
                                ? "text-orange-600"
                                : "text-teal-600"
                              : "text-stone-300"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="lg:col-span-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${previewProject}-${currentStage.id}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="flex h-full flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 sm:p-6"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-slate-500">
                            {currentStage.stageLabel}
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              previewProject === "muatin"
                                ? "bg-orange-50 text-orange-800"
                                : "bg-teal-50 text-teal-800"
                            }`}
                          >
                            {currentStage.highlightBadge}
                          </span>
                        </div>
                        <h4 className="mt-2 text-lg font-bold text-slate-900">
                          {currentStage.title}
                        </h4>
                        <p className="mt-1.5 text-sm text-slate-600">{currentStage.subtitle}</p>

                        <div className="mt-5 space-y-2.5">
                          {currentStage.fields.map((field) => (
                            <div
                              key={field.label}
                              className="rounded-xl border border-stone-200/80 bg-[#FAF9F6] px-4 py-3"
                            >
                              <p className="font-mono text-[11px] font-medium text-slate-500">
                                {field.label}
                              </p>
                              <p className="mt-0.5 text-sm font-semibold text-slate-900">
                                {field.value}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
                        <p className="text-xs text-slate-500">{currentStage.feedbackToast}</p>
                        <Link
                          href={previewProject === "muatin" ? "/projects/muatin" : "/projects/mipa-connect"}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white transition-colors ${
                            previewProject === "muatin"
                              ? "bg-orange-700 hover:bg-orange-800"
                              : "bg-teal-700 hover:bg-teal-800"
                          }`}
                        >
                          <span>Lihat Lengkap di Laporan</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* SECTION 02: ABOUT (TIM KELOMPOK 4 WITH PORTRAITS + UCD REPORT STRUCTURE) */}
      <section id="about" className="scroll-mt-24 border-t border-stone-200 bg-[#FAF9F6] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold text-orange-700">
                  02. About Team &amp; UCD Framework
                </p>
                <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Tim Riset &amp; Sistematika Laporan Perencanaan UCD
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-600">
                Keempat anggota Kelompok 4 terlibat aktif mulai dari wawancara langsung di lapangan hingga perancangan Figma &amp; laporan terstruktur.
              </p>
            </div>
          </FadeInSection>

          {/* Team Member Portrait Cards */}
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member, index) => (
              <FadeInSection key={member.id} delay={index * 0.06}>
                <InteractiveCardShell className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs transition-colors hover:border-orange-300">
                  <div className="relative aspect-square w-full overflow-hidden border-b border-stone-100 bg-[#F5F3EE]">
                    <img
                      src={withBasePath(member.portrait)}
                      alt={`Foto profil ${member.name}`}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-800 shadow-xs backdrop-blur-xs">
                      {member.nim}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-sm font-bold leading-snug text-slate-900">{member.name}</h3>
                    <p className="mt-1 text-xs font-semibold text-orange-700">{member.role}</p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-600">{member.focus}</p>
                  </div>
                </InteractiveCardShell>
              </FadeInSection>
            ))}
          </div>

          <p className="mt-4 text-center text-xs text-slate-500">
            Foto resmi berjas almamater Universitas Negeri Malang untuk seluruh anggota Kelompok 4.
          </p>

          {/* Metodologi Laporan UCD Grid */}
          <FadeInSection delay={0.12} className="mt-14">
            <div className="rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-700">
                    <Layers className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
                      Sistematika Laporan Web Mengikuti Standar Dosen Pengampu
                    </h3>
                    <p className="text-xs text-slate-500">
                      Mengacu Struktur Laporan UCD Ibu Shofiyah (Bab 1–5 + Penutup, Pustaka APA 7, &amp; Lampiran A–D) dalam ruang lingkup Perencanaan
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-slate-700">
                  <Compass className="h-3.5 w-3.5 text-orange-700" />
                  Planning &amp; Light UI Compliance
                </span>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {REPORT_CHAPTERS.map((chap) => (
                  <div
                    key={chap.num}
                    className="rounded-2xl border border-stone-200/90 bg-[#FAF9F6] p-4"
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-orange-700" />
                      <span className="font-mono text-xs font-bold text-orange-700">{chap.num}</span>
                    </div>
                    <h4 className="mt-1.5 text-sm font-bold text-slate-900">{chap.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{chap.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* SECTION 03: CONTACT */}
      <section id="contact" className="scroll-mt-24 border-t border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="rounded-3xl border border-stone-200 bg-[#FAF9F6] p-8 text-center shadow-xs sm:p-12">
              <p className="font-mono text-xs font-semibold text-orange-700">03. Contact &amp; Review</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Diskusi Riset &amp; Evaluasi Perencanaan Kelompok 4
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                Terbuka untuk masukan dari Ibu{" "}
                <strong className="font-semibold text-slate-900">{COURSE_META.lecturer}</strong>, dosen penguji, maupun rekan mahasiswa terkait perencanaan{" "}
                <strong>Muatin</strong> dan <strong>MIPA Connect</strong>.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${COURSE_META.email}`}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-slate-800"
                >
                  <Mail className="h-4 w-4" />
                  <span>{COURSE_META.email}</span>
                </a>
                <a
                  href={COURSE_META.figmaMuatinDesignUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-orange-400 hover:text-orange-800"
                >
                  <span>Buka Figma Muatin</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={COURSE_META.figmaMipaDesignUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-600 hover:text-emerald-900"
                >
                  <span>Buka Figma MIPA Connect</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={COURSE_META.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400"
                >
                  <FolderGit2 className="h-4 w-4" />
                  <span>Source Code Next.js</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}
