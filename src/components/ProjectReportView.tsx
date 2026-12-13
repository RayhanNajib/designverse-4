"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  Archive,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Ban,
  BookMarked,
  Camera,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Expand,
  ExternalLink,
  Figma,
  FileSpreadsheet,
  GitBranch,
  GraduationCap,
  Layers,
  LayoutGrid,
  Monitor,
  Palette,
  Quote,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import type { CaseStudyReport, FigureVisual } from "@/data/reportTypes";
import { TEAM_MEMBERS } from "@/data/team";
import { withBasePath } from "@/lib/paths";
import { MipaConnectLogo, MuatinLogo } from "./Logos";
import { FadeInSection } from "./MotionPrimitives";
import { IPhoneMockup, MacBookMockup } from "./DeviceMockups";
import { ImageLightbox, type LightboxImageItem } from "./ImageLightbox";

const CHAPTER_NAV = [
  { id: "bab-1", num: "1 · Overview" },
  { id: "bab-2", num: "2 · Background" },
  { id: "bab-3", num: "3 · Research" },
  { id: "bab-4", num: "4 · Solution" },
  { id: "bab-5", num: "5 · Rencana Uji" },
  { id: "penutup", num: "Future Impact" },
  { id: "pustaka", num: "Pustaka" },
  { id: "lampiran", num: "Lampiran" },
];

type GalleryFilter = "Semua" | "Design System" | "Sitemap & Wireframe" | "Mobile (390×844)" | "Desktop Full HD";

export function ProjectReportView({ report }: { report: CaseStudyReport }) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeDesktopIdx, setActiveDesktopIdx] = useState(0);
  const [simulatedToast, setSimulatedToast] = useState<string | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>("Semua");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const desktopGalleryItems = useMemo(
    () => (report.mockupGallery ?? []).filter((g) => g.category === "Desktop Full HD"),
    [report.mockupGallery]
  );
  const activeDesktopScreen = desktopGalleryItems[activeDesktopIdx] ?? desktopGalleryItems[0];

  const isIndustri = report.theme === "industri";
  const accentBadge = isIndustri
    ? "border-orange-200 bg-orange-50 text-orange-900"
    : "border-emerald-200 bg-emerald-50 text-emerald-900";
  const accentText = isIndustri ? "text-orange-700" : "text-[#0B6E4F]";
  const accentBtn = isIndustri
    ? "bg-orange-700 hover:bg-orange-800 text-white"
    : "bg-[#0B6E4F] hover:bg-[#062E22] text-white";
  const accentBorder = isIndustri ? "border-orange-300" : "border-emerald-300";
  const tableHeadClass = isIndustri ? "bg-[#0B1424] text-orange-100" : "bg-[#062E22] text-emerald-100";

  const activeStage =
    report.bab4Solution.interactiveStages[activeStageIdx] ?? report.bab4Solution.interactiveStages[0];

  const handleSimulate = () => {
    setSimulatedToast(activeStage.feedbackToast);
  };

  const filteredGallery = (report.mockupGallery ?? []).filter(
    (item) => galleryFilter === "Semua" || item.category === galleryFilter
  );

  // Master ordered list of all images on this report page for seamless Lightbox Next/Prev navigation
  const allLightboxItems: LightboxImageItem[] = useMemo(() => {
    const map = new Map<string, LightboxImageItem>();
    const pushItem = (item: LightboxImageItem) => {
      if (!map.has(item.image)) map.set(item.image, item);
    };

    const cf = report.metadata.coverFigure;
    pushItem({ image: cf.image, title: `${cf.figureNumber} — ${cf.title}`, subtitle: cf.caption, specTag: cf.specTag });

    const rb = report.bab3Research.researchBoardFigure;
    pushItem({ image: rb.image, title: `${rb.figureNumber} — ${rb.title}`, subtitle: rb.caption, specTag: rb.specTag });

    const af = report.bab4Solution.architectureFigure;
    pushItem({ image: af.image, title: `${af.figureNumber} — ${af.title}`, subtitle: af.caption, specTag: af.specTag });

    for (const fig of report.bab4Solution.designSystem.boardFigures) {
      pushItem({ image: fig.image, title: `${fig.figureNumber} — ${fig.title}`, subtitle: fig.caption, specTag: fig.specTag });
    }
    for (const fig of report.bab4Solution.wireframeFigures) {
      pushItem({ image: fig.image, title: `${fig.figureNumber} — ${fig.title}`, subtitle: fig.caption, specTag: fig.specTag });
    }
    for (const g of report.mockupGallery ?? []) {
      pushItem({ image: g.image, title: g.title, subtitle: g.subtitle, specTag: g.specTag });
    }
    for (const fl of report.buttonFlowOutcomes ?? []) {
      pushItem({
        image: fl.previewImage,
        title: `${fl.id} · ${fl.buttonLabel} -> ${fl.endGoal}`,
        subtitle: fl.systemFlow,
        specTag: `Rute ${fl.routeTrace}`,
      });
    }
    for (const res of report.bab3Research.primaryCollection) {
      if (res.photoFull) {
        pushItem({
          image: res.photoFull,
          title: `Bukti Wawancara (Foto Full) — ${res.respondent}`,
          subtitle: res.photoFullCaption ?? `${res.background} · Pewawancara: ${res.interviewer}`,
          specTag: "Foto Full · Dokumentasi Primer",
        });
      }
      if (res.photoPortrait) {
        pushItem({
          image: res.photoPortrait,
          title: `Profil / Preview Narasumber — ${res.respondent}`,
          subtitle: res.photoPortraitCaption ?? res.background,
          specTag: "Preview / Profil Narasumber",
        });
      }
    }
    return Array.from(map.values());
  }, [report]);

  const openLightboxBySrc = (imagePath: string) => {
    const idx = allLightboxItems.findIndex((i) => i.image === imagePath);
    if (idx !== -1) setLightboxIdx(idx);
  };

  const renderClickableFigure = (fig: FigureVisual, tall = false) => (
    <figure className="overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF9F6] p-3 sm:p-4">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${accentBadge}`}>
            {fig.figureNumber}
          </span>
          <span className="font-mono text-[11px] font-medium text-slate-500">{fig.specTag}</span>
        </div>
        <button
          type="button"
          onClick={() => openLightboxBySrc(fig.image)}
          className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 transition-colors hover:border-slate-400"
        >
          <Expand className="h-3 w-3" />
          <span>Perbesar Penuh</span>
        </button>
      </div>
      <button
        type="button"
        onClick={() => openLightboxBySrc(fig.image)}
        className="group relative block w-full overflow-hidden rounded-xl border border-stone-200 bg-white focus:outline-none focus:ring-2 focus:ring-orange-600"
      >
        <img
          src={withBasePath(fig.image)}
          alt={fig.title}
          className={`mx-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.01] ${
            tall ? "max-h-[640px]" : "max-h-[520px]"
          }`}
        />
      </button>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-600">
        <strong className="font-semibold text-slate-900">{fig.title}:</strong> {fig.caption}
      </figcaption>
    </figure>
  );

  return (
    <div className="editorial-grid min-h-screen pb-20">
      <ImageLightbox
        items={allLightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />

      {/* Sticky Sub-header Report Chapters */}
      <div className="sticky top-[72px] z-40 border-b border-stone-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-700 transition-colors hover:bg-stone-100 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Beranda</span>
          </Link>

          <nav aria-label="Navigasi Bab Laporan" className="flex flex-wrap items-center justify-end gap-1">
            {CHAPTER_NAV.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="shrink-0 rounded-lg px-2 py-1 font-mono text-[11px] font-semibold text-slate-700 transition-colors hover:bg-stone-100 hover:text-slate-950"
              >
                {ch.num}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* HERO REPORT HEADER + METADATA TABLE + READING GUIDE */}
      <header className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {report.slug === "muatin" ? <MuatinLogo /> : <MipaConnectLogo />}
            <span className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${accentBadge}`}>
              {report.domainLabel}
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Laporan Perencanaan UCD — {report.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{report.tagline}</p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">{report.heroSummary}</p>

          {/* Explicit Planning Status Callout */}
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50/85 p-4 text-xs leading-relaxed text-amber-950">
            <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wide text-amber-900">
                Status Pengerjaan Proyek (Transparansi Batas Ruang Lingkup)
              </p>
              <p className="mt-0.5 font-medium">{report.metadata.executionStatus}</p>
            </div>
          </div>

          {/* Direct Figma Prototype & Canvas Access Strip */}
          {(report.figmaUrl || report.figmaDesktopProtoUrl || report.figmaDesignUrl) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {report.figmaUrl && (
                <a
                  href={report.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold shadow-xs transition-all ${accentBtn}`}
                >
                  <Smartphone className="h-4 w-4" />
                  <span>Jalankan Prototipe Mobile (Figma)</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {report.figmaDesktopProtoUrl && (
                <a
                  href={report.figmaDesktopProtoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors ${
                    isIndustri ? "bg-[#0B1424] hover:bg-slate-800" : "bg-[#062E22] hover:bg-slate-900"
                  }`}
                >
                  <Monitor className={`h-4 w-4 ${isIndustri ? "text-orange-300" : "text-emerald-300"}`} />
                  <span>Jalankan Web Proto (MacBook 1920px)</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {report.figmaDesignUrl && (
                <a
                  href={report.figmaDesignUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:border-slate-400"
                >
                  <Figma className="h-4 w-4" />
                  <span>Buka Kanvas Design File (9 Halaman)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Academic Metadata Grid (aligned with ICE9 & UM standards) */}
          <div className="mt-7 grid gap-3 border-t border-stone-100 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl bg-[#FAF9F6] p-4">
              <span className={`font-mono text-[10px] font-semibold uppercase ${accentText}`}>Mata Kuliah &amp; Prodi</span>
              <p className="mt-1 text-xs font-bold text-slate-900">{report.metadata.course}</p>
              <p className="mt-0.5 text-[11px] text-slate-600">{report.metadata.program}</p>
            </div>
            <div className="rounded-2xl bg-[#FAF9F6] p-4">
              <span className={`font-mono text-[10px] font-semibold uppercase ${accentText}`}>Dosen Pengampu</span>
              <p className="mt-1 text-xs font-bold text-slate-900">{report.metadata.lecturer}</p>
              <p className="mt-0.5 text-[11px] text-slate-600">Pedoman Struktur UCD Bab 1–5</p>
            </div>
            <div className="rounded-2xl bg-[#FAF9F6] p-4">
              <span className={`font-mono text-[10px] font-semibold uppercase ${accentText}`}>Periode &amp; Perangkat</span>
              <p className="mt-1 text-xs font-bold text-slate-900">{report.metadata.period}</p>
              <p className="mt-0.5 text-[11px] text-slate-600">Mobile 390×844 &amp; Web 1920×1080</p>
            </div>
            <div className="rounded-2xl bg-[#FAF9F6] p-4">
              <span className={`font-mono text-[10px] font-semibold uppercase ${accentText}`}>Status Prototipe</span>
              <p className="mt-1 text-[11px] font-medium leading-relaxed text-slate-700">{report.figmaNote}</p>
            </div>
          </div>

          {/* Reading Guide Box */}
          <div className="mt-5 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
            <p className={`font-mono text-[11px] font-bold ${accentText}`}>Cara Membaca Laporan Ini</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-700">{report.metadata.readingGuide}</p>
          </div>

          {/* Large Hero Cover Figure rendered inside Full 16:9 MacBook Pro Mockup */}
          <figure className="mt-6 rounded-3xl border border-stone-200 bg-[#FAF9F6] p-4 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-bold ${accentBadge}`}>
                  {report.metadata.coverFigure.figureNumber}
                </span>
                <span className="font-mono text-[11px] font-medium text-slate-500">
                  {report.metadata.coverFigure.specTag} · MacBook Pro 16&quot; Preview
                </span>
              </div>
              <button
                type="button"
                onClick={() => openLightboxBySrc(report.metadata.coverFigure.image)}
                className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 transition-colors hover:border-slate-400"
              >
                <Expand className="h-3 w-3" />
                <span>Perbesar Penuh</span>
              </button>
            </div>
            <div className="mx-auto max-w-4xl">
              <MacBookMockup
                src={report.metadata.coverFigure.image}
                alt={report.metadata.coverFigure.title}
                chromeUrl={
                  isIndustri ? "muatin.id/portal · Full HD 1920×1080" : "mipaconnect.fmipa.um.ac.id · Full HD 1920×1080"
                }
                badgeText="MacBook · Portal Desktop 1920×1080"
                onClick={() => openLightboxBySrc(report.metadata.coverFigure.image)}
                priority
              />
            </div>
            <figcaption className="mt-4 text-center text-xs leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-900">{report.metadata.coverFigure.title}:</strong>{" "}
              {report.metadata.coverFigure.caption}
            </figcaption>
          </figure>
        </div>
      </header>

      <div className="mx-auto mt-10 max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* BAB 1 · PROJECT OVERVIEW */}
        <FadeInSection>
          <section id="bab-1" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>BAB 1</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Project Overview</h2>

            <h3 className="mt-5 text-base font-bold text-slate-900">1.1 Gambaran Umum Produk &amp; Fitur Inti</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{report.bab1Overview.summary}</p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {report.bab1Overview.coreFeatures.map((feat) => (
                <div key={feat.code} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
                  <span className={`font-mono text-[11px] font-bold ${accentText}`}>{feat.code}</span>
                  <h4 className="mt-0.5 text-sm font-bold text-slate-900">{feat.name}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{feat.desc}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-7 text-base font-bold text-slate-900">
              1.2 Peta Perjalanan Fase UCD (Membedakan Selesai Perencanaan vs Rencana Uji)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full min-w-[560px] md:min-w-0 text-left text-xs">
                <thead className={tableHeadClass}>
                  <tr>
                    <th className="px-4 py-3 font-mono font-bold">Fase Siklus</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 font-semibold">Luaran Konkret yang Dihasilkan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {report.bab1Overview.phaseJourney.map((row) => (
                    <tr key={row.phase} className="hover:bg-[#FAF9F6]">
                      <td className="px-4 py-3 font-mono font-bold text-slate-900">{row.phase}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                            row.status.includes("Rencana")
                              ? "border border-amber-300 bg-amber-50 text-amber-900"
                              : "border border-emerald-200 bg-emerald-50 text-emerald-900"
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 leading-relaxed text-slate-700">{row.output}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-7 text-base font-bold text-slate-900">1.3 Pembagian Role Tim &amp; 1.4 Tools Relevan</h3>
            <div className="mt-3 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Users className={`h-4 w-4 ${accentText}`} />
                  <span>Pembagian Peran Tim Kelompok 4</span>
                </h4>
                <ul className="mt-4 space-y-3">
                  {report.bab1Overview.teamRoles.map((item) => {
                    const matchedMember = TEAM_MEMBERS.find(
                      (m) =>
                        (item.memberId && m.id === item.memberId) ||
                        item.member.toLowerCase().includes(m.shortName.toLowerCase().split(" ")[0]) ||
                        m.name.toLowerCase() === item.member.toLowerCase()
                    );
                    return (
                      <li
                        key={item.member}
                        className="flex items-start gap-3 rounded-xl bg-white p-3 ring-1 ring-stone-200/80"
                      >
                        {matchedMember && (
                          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-stone-200 bg-[#F5F3EE]">
                            <img
                              src={withBasePath(matchedMember.portrait)}
                              alt={`Foto ${item.member}`}
                              className="h-full w-full object-cover object-top"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="text-xs font-bold text-slate-900">{item.member}</p>
                            {matchedMember && (
                              <span className="rounded bg-stone-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-600">
                                {matchedMember.nim}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{item.responsibility}</p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Layers className={`h-4 w-4 ${accentText}`} />
                  <span>Tools Relevan yang Digunakan</span>
                </h4>
                <ul className="mt-4 space-y-3">
                  {report.bab1Overview.tools.map((tool) => (
                    <li key={tool.name} className="rounded-xl bg-white p-3 ring-1 ring-stone-200/80">
                      <p className={`font-mono text-xs font-bold ${accentText}`}>{tool.name}</p>
                      <p className="mt-0.5 text-xs text-slate-600">{tool.purpose}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* BAB 2 · BACKGROUND */}
        <FadeInSection>
          <section id="bab-2" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>BAB 2</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Background (Akar Masalah, Dampak Pengguna &amp; Rumusan Masalah Desain)
            </h2>

            <h3 className="mt-5 text-base font-bold text-slate-900">2.1 Latar Belakang Masalah Lapangan</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{report.bab2Background.contextParagraph}</p>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {report.bab2Background.painHighlights.map((pain) => (
                <div key={pain} className="flex items-start gap-2.5 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
                  <span
                    className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                      isIndustri ? "bg-orange-600" : "bg-[#0B6E4F]"
                    }`}
                  />
                  <p className="text-xs leading-relaxed text-slate-700">{pain}</p>
                </div>
              ))}
            </div>

            <h3 className="mt-6 text-base font-bold text-slate-900">2.2 Kondisi Nyata Pengguna Sebelum Perancangan</h3>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full min-w-[560px] md:min-w-0 text-left text-xs">
                <thead className={tableHeadClass}>
                  <tr>
                    <th className="px-4 py-3 font-semibold">Kelompok Pengguna</th>
                    <th className="px-4 py-3 font-semibold">Kebiasaan / Kondisi Awal</th>
                    <th className="px-4 py-3 font-semibold">Dampak &amp; Celah Kegagalan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {report.bab2Background.userRealityTable.map((row) => (
                    <tr key={row.actor} className="hover:bg-[#FAF9F6]">
                      <td className="px-4 py-3 font-bold text-slate-900">{row.actor}</td>
                      <td className="px-4 py-3 leading-relaxed text-slate-700">{row.situationBefore}</td>
                      <td className="px-4 py-3 leading-relaxed text-slate-800">{row.impactGap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-6 text-base font-bold text-slate-900">2.3 Rumusan Masalah Desain &amp; Ringkasan Empathize–Define</h3>
            <div className={`mt-3 rounded-2xl border p-5 ${isIndustri ? "border-orange-200 bg-orange-50/60" : "border-emerald-200 bg-emerald-50/60"}`}>
              <span className={`font-mono text-[11px] font-bold uppercase ${accentText}`}>Rumusan Masalah Desain</span>
              <p className="mt-1.5 text-sm font-semibold leading-relaxed text-slate-900">
                {report.bab2Background.designProblemStatement}
              </p>
            </div>

            <div className="mt-4 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
              <p className="font-mono text-[11px] font-semibold text-slate-500">
                Intisari Empathize + Define (Tanpa Memasukkan Data Testing)
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {report.bab2Background.empathizeDefineDigest}
              </p>
            </div>
          </section>
        </FadeInSection>

        {/* BAB 3 · RESEARCH */}
        <FadeInSection>
          <section id="bab-3" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>BAB 3</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Research (Data Primer, Competitive Analysis, Persona, Affinity, POV/HMW/RQ &amp; Batasan)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{report.bab3Research.researchApproach}</p>

            {/* 3.1 Primary & Photo Transparency */}
            <h3 className="mt-6 text-base font-bold text-slate-900">
              3.1 Data Collection Primer (Wawancara Responden Nyata) &amp; Sekunder
            </h3>
            <div className="mt-3 grid gap-4 lg:grid-cols-2">
              {report.bab3Research.primaryCollection.map((res) => (
                <div key={res.respondent} className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{res.respondent}</h4>
                        <p className="text-xs text-slate-500">{res.background}</p>
                      </div>
                      <span className="rounded-md bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-600 ring-1 ring-stone-200">
                        {res.interviewer}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] text-slate-500">{res.methodAndDuration}</p>

                    <blockquote className="mt-3 flex gap-2 rounded-xl border border-stone-200 bg-white p-3 text-xs italic leading-relaxed text-slate-700">
                      <Quote className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${accentText}`} />
                      <span>&ldquo;{res.verbatimQuote}&rdquo;</span>
                    </blockquote>

                    <ul className="mt-3 space-y-2">
                      {res.keyFindings.map((finding) => (
                        <li key={finding} className="text-xs leading-relaxed text-slate-700">
                          • {finding}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Verified Interview Photos (Full Proof vs Preview/Profile) or Honest Placeholder */}
                  {(res.photoFull || res.photoPortrait) ? (
                    <div className="mt-4 space-y-2 border-t border-stone-200/80 pt-3">
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {res.photoFull && (
                          <button
                            type="button"
                            onClick={() => openLightboxBySrc(res.photoFull!)}
                            className="group relative overflow-hidden rounded-xl border border-stone-200 bg-white text-left focus:outline-none focus:ring-2 focus:ring-orange-600"
                          >
                            <img
                              src={withBasePath(res.photoFull)}
                              alt={`Foto penuh wawancara ${res.respondent}`}
                              className="h-32 w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                            />
                            <span className="absolute left-2 top-2 rounded-md bg-slate-900/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-white">
                              Foto Full Bukti
                            </span>
                            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-white/90 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-slate-800 shadow-xs">
                              <Expand className="h-2.5 w-2.5" /> Zoom
                            </span>
                          </button>
                        )}
                        {res.photoPortrait && (
                          <button
                            type="button"
                            onClick={() => openLightboxBySrc(res.photoPortrait!)}
                            className="group relative overflow-hidden rounded-xl border border-stone-200 bg-white text-left focus:outline-none focus:ring-2 focus:ring-orange-600"
                          >
                            <img
                              src={withBasePath(res.photoPortrait)}
                              alt={`Profil narasumber ${res.respondent}`}
                              className="h-32 w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                            />
                            <span className="absolute left-2 top-2 rounded-md bg-teal-900/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-white">
                              Preview / Profil
                            </span>
                            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-md bg-white/90 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-slate-800 shadow-xs">
                              <Expand className="h-2.5 w-2.5" /> Zoom
                            </span>
                          </button>
                        )}
                      </div>
                      <p className="text-[11px] leading-relaxed text-slate-600">{res.photoStatusNote}</p>
                    </div>
                  ) : (
                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-dashed border-stone-300 bg-white/80 px-3 py-2 text-[11px] text-slate-600">
                      <Camera className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{res.photoStatusNote}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
              <p className="font-mono text-[11px] font-semibold text-slate-500">Data Sekunder (Observasi Sistem &amp; Konsultasi)</p>
              <ul className="mt-2 space-y-1.5">
                {report.bab3Research.secondaryCollection.map((sec) => (
                  <li key={sec} className="text-xs leading-relaxed text-slate-700">
                    • {sec}
                  </li>
                ))}
              </ul>
            </div>

            {/* 3.2 Competitive Analysis */}
            <h3 className="mt-7 text-base font-bold text-slate-900">
              3.2 Competitive Analysis (Komparasi Layanan Eksisting vs Diferensiasi Desain)
            </h3>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full min-w-[560px] md:min-w-0 text-left text-xs">
                <thead className={tableHeadClass}>
                  <tr>
                    <th className="px-4 py-3 font-semibold">Platform / Kanal Pembanding</th>
                    <th className="px-4 py-3 font-semibold">Kelebihan Eksisting</th>
                    <th className="px-4 py-3 font-semibold">Celah Kritis (Pain Points)</th>
                    <th className="px-4 py-3 font-semibold">Diferensiasi Solusi {report.name}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {report.bab3Research.competitiveAnalysis.map((comp) => (
                    <tr key={comp.platform} className="hover:bg-[#FAF9F6]">
                      <td className="px-4 py-3 font-bold text-slate-900">{comp.platform}</td>
                      <td className="px-4 py-3 leading-relaxed text-slate-700">{comp.strength}</td>
                      <td className="px-4 py-3 leading-relaxed text-rose-900">{comp.criticalGap}</td>
                      <td className="px-4 py-3 font-medium leading-relaxed text-slate-900">{comp.ourDifferentiation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Personas */}
            {report.personas && report.personas.length > 0 && (
              <>
                <h3 className="mt-7 text-base font-bold text-slate-900">
                  {isIndustri ? "3.2b User Personas (Customer & Mitra Driver)" : "3.2b User Personas (Mahasiswa, Kosek & Kepala Lab FMIPA)"}
                </h3>
                <div className={`mt-3 grid gap-4 ${report.personas.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
                  {report.personas.map((per) => (
                    <div key={per.name} className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
                      <div>
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                            per.roleTag.includes("PROTO")
                              ? "border border-amber-300 bg-amber-50 text-amber-900"
                              : accentBadge
                          }`}
                        >
                          {per.roleTag}
                        </span>
                        <div className="mt-3 flex items-center gap-3">
                          {per.avatar ? (
                            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-stone-200 bg-white">
                              <img
                                src={withBasePath(per.avatar)}
                                alt={`Avatar ${per.name}`}
                                className="h-full w-full object-cover object-top"
                              />
                            </div>
                          ) : (
                            <div
                              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-bold ${accentBadge}`}
                            >
                              {per.name
                                .split(" ")
                                .filter((w) => /^[A-Z]/.test(w))
                                .slice(0, 2)
                                .map((w) => w[0])
                                .join("")}
                            </div>
                          )}
                          <div>
                            <h4 className="text-sm font-bold leading-snug text-slate-900">{per.name}</h4>
                            <p className="text-[11px] text-slate-500">{per.profile}</p>
                          </div>
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-slate-700">
                          <strong>Frustrasi:</strong> {per.painSummary}
                        </p>
                      </div>
                      <p className={`mt-3 rounded-xl bg-white p-2.5 text-xs font-medium ring-1 ring-stone-200/80 ${isIndustri ? "text-orange-950" : "text-emerald-900"}`}>
                        <strong>Tujuan:</strong> {per.goal}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* 3.3 Affinity + Observation */}
            <h3 className="mt-7 text-base font-bold text-slate-900">
              3.3 Analisis: Affinity Diagram → Observasi Lapangan → Hasil Sintesis
            </h3>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              {report.bab3Research.affinityClusters.map((cluster) => (
                <div key={cluster.cluster} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
                  <span className={`inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${accentBadge}`}>
                    {cluster.frequencyTag}
                  </span>
                  <h4 className="mt-2 text-sm font-bold text-slate-900">{cluster.cluster}</h4>
                  <ul className="mt-2.5 space-y-2">
                    {cluster.points.map((pt) => (
                      <li key={pt} className="text-xs leading-relaxed text-slate-600">
                        • {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-5">
              <p className={`font-mono text-[11px] font-bold ${accentText}`}>Temuan Observasi Kunci &amp; Hasil Sintesis</p>
              <ul className="mt-2 space-y-1.5">
                {report.bab3Research.observationInsights.map((ins) => (
                  <li key={ins} className="text-xs leading-relaxed text-slate-700">
                    • {ins}
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-stone-100 pt-3 text-xs leading-relaxed text-slate-800">
                <strong className="font-semibold text-slate-900">Kesimpulan Riset: </strong>
                {report.bab3Research.observationOutcome}
              </p>
            </div>

            {/* 3.4 POV -> HMW -> RQ */}
            <h3 className="mt-7 text-base font-bold text-slate-900">
              3.4 Define: POV Statement → How Might We (HMW) → Research Question
            </h3>
            <div className="mt-3 space-y-4">
              {report.bab3Research.povHmwList.map((row) => (
                <div
                  key={row.userPersona}
                  className="grid gap-3 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5 md:grid-cols-2"
                >
                  <div>
                    <span className={`font-mono text-[11px] font-semibold ${accentText}`}>Point of View (POV)</span>
                    <p className="mt-1 text-xs font-bold text-slate-900">User: {row.userPersona}</p>
                    <p className="mt-1.5 text-xs text-slate-700">
                      <strong>Need:</strong> {row.need}
                    </p>
                    <p className="mt-1.5 text-xs text-slate-700">
                      <strong>Insight:</strong> {row.insight}
                    </p>
                  </div>
                  <div className="space-y-3 border-t border-stone-200 pt-3 md:border-l md:border-t-0 md:pl-4 md:pt-0">
                    <div>
                      <span className={`font-mono text-[11px] font-semibold ${accentText}`}>How Might We (HMW)</span>
                      <p className="mt-1 text-xs font-medium leading-relaxed text-slate-800">{row.hmw}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-semibold text-slate-500">Research Question</span>
                      <p className="mt-1 text-xs leading-relaxed text-slate-700">{row.researchQuestion}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Traceability Matrix */}
            {report.traceabilityMatrix && report.traceabilityMatrix.length > 0 && (
              <>
                <h3 className="mt-7 text-base font-bold text-slate-900">
                  {isIndustri
                    ? "3.4b Matriks Keterlacakan Masalah Lapangan -> Fitur Solusi (M1–M8 -> F1–F8)"
                    : "3.4b Matriks Keterlacakan Masalah Lapangan -> Fitur Solusi (P1–P10 -> F0–F10)"}
                </h3>
                <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200">
                  <table className="w-full min-w-[560px] md:min-w-0 text-left text-xs">
                    <thead className={tableHeadClass}>
                      <tr>
                        <th className="px-4 py-3 font-mono font-bold">ID</th>
                        <th className="px-4 py-3 font-semibold">Masalah Riil Pengguna</th>
                        <th className="px-4 py-3 font-semibold">Sumber</th>
                        <th className="px-4 py-3 font-mono font-bold">Fitur</th>
                        <th className="px-4 py-3 font-semibold">Mekanisme Solusi &amp; Look-Back</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 bg-white">
                      {report.traceabilityMatrix.map((tr) => (
                        <tr key={tr.problemId} className="hover:bg-[#FAF9F6]">
                          <td className="px-4 py-2.5 font-mono font-bold text-slate-900">{tr.problemId}</td>
                          <td className="px-4 py-2.5 text-slate-700">{tr.problemSummary}</td>
                          <td className="px-4 py-2.5 font-medium text-slate-500">{tr.source}</td>
                          <td className={`px-4 py-2.5 font-mono font-bold ${accentText}`}>{tr.featureId}</td>
                          <td className="px-4 py-2.5 text-slate-800">{tr.solutionMechanism}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* 3.5 Data Limitations (Epistemic Honesty like ICE9) */}
            <h3 className="mt-7 text-base font-bold text-slate-900">
              3.5 Keterbatasan Data &amp; Asumsi Riset
            </h3>
            <div className="mt-3 rounded-2xl border border-amber-300 bg-amber-50/75 p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-900">
                <AlertTriangle className="h-4 w-4 text-amber-700" />
                <span>CATATAN TRANSPARANSI BATASAN DATA</span>
              </div>
              <ul className="mt-2.5 space-y-2">
                {report.bab3Research.dataLimitations.map((lim) => (
                  <li key={lim} className="text-xs leading-relaxed text-amber-950">
                    • {lim}
                  </li>
                ))}
              </ul>
            </div>

            {/* Full-Width Research Board Figure */}
            <div className="mt-7">{renderClickableFigure(report.bab3Research.researchBoardFigure, true)}</div>
          </section>
        </FadeInSection>

        {/* BAB 4 · SOLUTION */}
        <FadeInSection>
          <section id="bab-4" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>BAB 4</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Solution (Scope Restraint, Sitemap Visual, User Flow Look-Back, Design Tokens &amp; Mockup)
            </h2>

            {/* 4.1 Scope Exclusions ("Hal yang Sengaja Tidak Dibuat") */}
            <h3 className="mt-6 flex items-center gap-2 text-base font-bold text-slate-900">
              <Ban className={`h-4 w-4 ${accentText}`} />
              <span>4.1 Hal yang Sengaja Tidak Dibuat (Disiplin Ruang Lingkup)</span>
            </h3>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full min-w-[560px] md:min-w-0 text-left text-xs">
                <thead className={tableHeadClass}>
                  <tr>
                    <th className="px-4 py-3 font-semibold">Fitur / Opsi yang Sengaja Ditolak</th>
                    <th className="px-4 py-3 font-semibold">Alasan Keputusan Desain UCD</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {report.bab4Solution.scopeExclusions.map((ex) => (
                    <tr key={ex.excludedFeature} className="hover:bg-[#FAF9F6]">
                      <td className="px-4 py-3 font-bold text-slate-900">{ex.excludedFeature}</td>
                      <td className="px-4 py-3 leading-relaxed text-slate-700">{ex.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 4.2 Sitemap + User Flow Visual + Cards */}
            <h3 className="mt-8 flex items-center gap-2 text-base font-bold text-slate-900">
              <GitBranch className={`h-4 w-4 ${accentText}`} />
              <span>4.2 Arsitektur Sitemap &amp; User Flow Formal (Standar Flowchart + Look-Back)</span>
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Di bawah ini ditampilkan langsung lembar visual lengkap <strong>Sitemap &amp; User Flow {report.name}</strong> dari Figma Page 02 dalam ukuran penuh (klik untuk memperbesar), diikuti rincian setiap cabang halaman dan aturan Look-Back.
            </p>

            <div className="mt-4">{renderClickableFigure(report.bab4Solution.architectureFigure, true)}</div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {report.bab4Solution.sitemap.map((branch) => (
                <div key={branch.section} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
                  <p className={`font-mono text-[11px] font-semibold ${accentText}`}>{branch.route}</p>
                  <h4 className="mt-1 text-sm font-bold text-slate-900">{branch.section}</h4>
                  <ul className="mt-2.5 space-y-1.5">
                    {branch.children.map((child) => (
                      <li key={child} className="text-xs text-slate-600">
                        ↳ {child}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-3">
              {report.bab4Solution.userFlow.map((step) => (
                <div key={step.id} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-slate-900 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                      {step.id}
                    </span>
                    <span className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${accentBadge}`}>
                      {step.kind}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{step.label}</h4>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{step.detail}</p>
                  {step.lookBackTo && (
                    <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-950">
                      <RotateCcw className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                      <span>{step.lookBackTo}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* 4.3 Design System & Explicit Multi-Tier Token Table */}
            <h3 className="mt-9 flex items-center gap-2 text-base font-bold text-slate-900">
              <Palette className={`h-4 w-4 ${accentText}`} />
              <span>4.3 Design System &amp; Spesifikasi Design Tokens ({report.bab4Solution.designSystem.conceptName})</span>
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {report.bab4Solution.designSystem.conceptRationale}
            </p>

            {/* Explicit Multi-Tier Token Table (5 balanced columns fit cleanly without horizontal clipping) */}
            <div className="mt-4 overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full min-w-[560px] md:min-w-0 text-left text-xs">
                <thead className={tableHeadClass}>
                  <tr>
                    <th className="px-3.5 py-3 font-semibold">Kategori Token</th>
                    <th className="px-3.5 py-3 font-mono font-bold">Primitive -&gt; Semantic Token</th>
                    <th className="px-3.5 py-3 font-semibold">Dipakai pada Komponen</th>
                    <th className="px-3.5 py-3 font-mono font-semibold">Nilai Eksak</th>
                    <th className="px-3.5 py-3 font-semibold">Standar WCAG / Ergonomi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {report.bab4Solution.designSystem.tokenSpecs.map((tk) => (
                    <tr key={`${tk.primitiveToken}-${tk.semanticToken}`} className="hover:bg-[#FAF9F6]">
                      <td className="px-3.5 py-2.5 font-semibold text-slate-900">{tk.group}</td>
                      <td className="px-3.5 py-2.5 font-mono text-[11px]">
                        <span className="block text-slate-500">{tk.primitiveToken}</span>
                        <span className={`mt-0.5 block font-bold break-all ${accentText}`}>
                          -&gt; {tk.semanticToken}
                        </span>
                      </td>
                      <td className="px-3.5 py-2.5 text-slate-700">{tk.componentUsage}</td>
                      <td className="px-3.5 py-2.5 font-mono text-[11px] text-slate-800">{tk.valueSpec}</td>
                      <td className="px-3.5 py-2.5 text-slate-700">{tk.wcagOrRule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Swatches Summary */}
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {report.bab4Solution.designSystem.colors.map((swatch) => (
                <div
                  key={swatch.token}
                  className="flex items-start gap-3.5 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4"
                >
                  <div
                    className="h-12 w-12 shrink-0 rounded-xl border border-stone-300 shadow-xs"
                    style={{ backgroundColor: swatch.hex.split(" / ")[0] }}
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-slate-800 ring-1 ring-stone-200">
                        {swatch.tier} Color
                      </span>
                      <span className="font-mono text-xs text-slate-500">{swatch.hex}</span>
                    </div>
                    <h4 className="mt-1 text-sm font-bold text-slate-900">{swatch.name}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{swatch.usage}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Non-Color Differentiation Table (WCAG 2.2 Compliance) */}
            <div className="mt-4 overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full min-w-[540px] md:min-w-0 text-left text-xs">
                <thead className={tableHeadClass}>
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Status Antarmuka</th>
                    <th className="px-4 py-2.5 font-mono font-semibold">Pasangan Warna</th>
                    <th className="px-4 py-2.5 font-semibold">Pembeda Non-Warna Wajib (WCAG — Bukan Warna Saja)</th>
                    <th className="px-4 py-2.5 font-semibold">Lokasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {report.bab4Solution.designSystem.nonColorCues.map((nc) => (
                    <tr key={nc.state} className="hover:bg-[#FAF9F6]">
                      <td className="px-4 py-2.5 font-bold text-slate-900">{nc.state}</td>
                      <td className="px-4 py-2.5 font-mono text-[11px] text-slate-600">{nc.colorPair}</td>
                      <td className="px-4 py-2.5 font-medium text-slate-800">{nc.nonColorMarker}</td>
                      <td className="px-4 py-2.5 text-slate-500">{nc.whereUsed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {report.wcagMetrics && report.wcagMetrics.length > 0 && (
              <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {report.wcagMetrics.map((m) => (
                  <div
                    key={m.pair}
                    className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs ${
                      m.status.includes("FAIL")
                        ? "border-rose-200 bg-rose-50 text-rose-900"
                        : "border-emerald-200 bg-emerald-50/60 text-slate-800"
                    }`}
                  >
                    <span className="font-medium">{m.pair}</span>
                    <span className="ml-2 shrink-0 rounded-md bg-white px-2 py-0.5 font-mono text-[10px] font-bold ring-1 ring-black/5">
                      {m.ratio} · {m.status}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {report.bab4Solution.designSystem.buttons.map((btn) => (
                <div
                  key={btn.variant}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4"
                >
                  <div>
                    <span className={`font-mono text-[11px] font-bold ${accentText}`}>{btn.variant}</span>
                    <p className="mt-1 text-xs font-medium text-slate-800">{btn.appearance}</p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{btn.role}</p>
                  </div>
                  <div className="mt-4 pt-2">
                    <span
                      className={`inline-block rounded-xl px-3.5 py-2 text-xs font-semibold ${
                        btn.variant === "Primary Button"
                          ? accentBtn
                          : btn.variant === "Secondary Button"
                          ? "border border-stone-300 bg-white text-slate-900"
                          : `${accentText} bg-transparent px-1`
                      }`}
                    >
                      {btn.exampleLabel}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Large Design System Visual Boards from Figma Page 03 */}
            <div className="mt-6 grid gap-5 lg:grid-cols-2">
              {report.bab4Solution.designSystem.boardFigures.map((fig) => (
                <div key={fig.figureNumber}>{renderClickableFigure(fig)}</div>
              ))}
            </div>

            {/* Button Flow -> Validation -> End Goal Showcase */}
            {report.buttonFlowOutcomes && report.buttonFlowOutcomes.length > 0 && (
              <div className="mt-6 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                <h4 className="text-sm font-bold text-slate-900">
                  Pemetaan Flow Tombol -&gt; Validasi Sistem -&gt; Tujuan Akhir &amp; Pratinjau Gambar
                </h4>
                <p className="mt-1 text-xs text-slate-600">
                  Klik gambar hasil akhir di sebelah kanan untuk memperbesar pratinjau resolusi penuh:
                </p>
                <div className="mt-4 space-y-3">
                  {report.buttonFlowOutcomes.map((fl) => (
                    <div
                      key={fl.id}
                      className="grid items-center gap-3 rounded-2xl border border-stone-200 bg-white p-3.5 md:grid-cols-12"
                    >
                      <div className="md:col-span-3">
                        <span className="font-mono text-[10px] font-bold text-slate-500">{fl.id} · Rute {fl.routeTrace}</span>
                        <div className={`mt-1.5 rounded-xl px-3 py-2 text-center text-xs font-bold text-white ${isIndustri ? "bg-[#B14612]" : "bg-[#062E22]"}`}>
                          {fl.buttonLabel}
                        </div>
                      </div>
                      <div className="md:col-span-5">
                        <p className={`font-mono text-[10px] font-semibold ${accentText}`}>MEKANISME VALIDASI</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-700">{fl.systemFlow}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => openLightboxBySrc(fl.previewImage)}
                        className={`group flex items-center gap-3 rounded-xl border p-2 text-left transition-all md:col-span-4 ${
                          isIndustri
                            ? "border-orange-200 bg-orange-50/70 hover:border-orange-400"
                            : "border-emerald-200 bg-emerald-50/70 hover:border-emerald-400"
                        }`}
                      >
                        <img
                          src={withBasePath(fl.previewImage)}
                          alt={fl.endGoal}
                          className="h-20 w-24 shrink-0 rounded-lg border border-stone-200 bg-white object-contain p-0.5 transition-transform group-hover:scale-105"
                        />
                        <div>
                          <p className={`flex items-center gap-1 font-mono text-[10px] font-bold ${isIndustri ? "text-orange-900" : "text-emerald-900"}`}>
                            <span>END GOAL</span>
                            <Expand className="h-2.5 w-2.5" />
                          </p>
                          <p className="text-[11px] font-semibold leading-snug text-slate-900">{fl.endGoal}</p>
                        </div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {report.bab4Solution.designSystem.typography.map((tp) => (
                <div key={tp.role} className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-3.5">
                  <p className="font-mono text-[11px] font-semibold text-slate-500">{tp.role}</p>
                  <p className="mt-0.5 text-xs font-bold text-slate-900">{tp.font}</p>
                  <p className="mt-1 text-xs text-slate-600">{tp.spec}</p>
                </div>
              ))}
            </div>

            {/* 4.4 Low-Fi & Large Enlarged Gallery Mockups */}
            <h3 className="mt-8 text-base font-bold text-slate-900">
              4.4 Low-Fi Wireframe, Galeri Mockup Hi-Fi Resolusi Besar (Mobile &amp; Full HD) &amp; Simulasi
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {report.bab4Solution.lowFiWireframes.map((wf) => (
                <div key={wf.screen} className="rounded-2xl border border-dashed border-stone-300 bg-[#FAF9F6] p-4">
                  <span className={`font-mono text-[10px] font-semibold ${accentText}`}>{wf.stage}</span>
                  <h4 className="mt-1 text-sm font-bold text-slate-900">{wf.screen}</h4>
                  <ul className="mt-2 space-y-1">
                    {wf.structureNotes.map((note) => (
                      <li key={note} className="text-xs text-slate-600">
                        - {note}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              {report.bab4Solution.wireframeFigures.map((wfFig) => (
                <div key={wfFig.figureNumber} className={report.bab4Solution.wireframeFigures.length === 1 ? "lg:col-span-2" : ""}>
                  {renderClickableFigure(wfFig)}
                </div>
              ))}
            </div>

            {/* Enlarged Filterable Figma Visual Mockup Gallery (2-col spacious grid + Lightbox) */}
            {report.mockupGallery && report.mockupGallery.length > 0 && (
              <div className="mt-7 rounded-3xl border border-stone-200 bg-[#FAF9F6] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
                  <div className="flex items-center gap-2">
                    <LayoutGrid className={`h-4 w-4 ${accentText}`} />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        Galeri Besar Artefak &amp; Mockup Figma ({filteredGallery.length} Layar · Klik untuk Zoom 100%)
                      </h4>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["Semua", "Sitemap & Wireframe", "Design System", "Mobile (390×844)", "Desktop Full HD"] as GalleryFilter[]).map(
                      (tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setGalleryFilter(tab)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                            galleryFilter === tab
                              ? accentBtn
                              : "border border-stone-200 bg-white text-slate-700 hover:bg-stone-50"
                          }`}
                        >
                          {tab}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="mt-5 grid gap-5 lg:grid-cols-2">
                  {filteredGallery.map((item) => {
                    const isMobileShot = item.category === "Mobile (390×844)";
                    const isDesktopShot = item.category === "Desktop Full HD";
                    return (
                      <div
                        key={item.id}
                        className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs transition-all hover:border-stone-300"
                      >
                        {isDesktopShot ? (
                          <div className="border-b border-stone-100 bg-stone-50/70 p-3.5 sm:p-4">
                            <MacBookMockup
                              src={item.image}
                              alt={item.title}
                              chromeUrl={
                                isIndustri ? "muatin.id · 1920×1080" : "mipaconnect.fmipa.um.ac.id · 1920×1080"
                              }
                              badgeText="MacBook · 1920×1080"
                              onClick={() => openLightboxBySrc(item.image)}
                            />
                          </div>
                        ) : isMobileShot ? (
                          <div className="flex items-center justify-center border-b border-stone-100 bg-stone-50/70 p-4">
                            <IPhoneMockup
                              src={item.image}
                              alt={item.title}
                              badgeText="iPhone 14 · Zoom"
                              onClick={() => openLightboxBySrc(item.image)}
                            />
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openLightboxBySrc(item.image)}
                            className="group relative w-full overflow-hidden border-b border-stone-100 bg-stone-50 p-3 focus:outline-none focus:ring-2 focus:ring-orange-600"
                          >
                            <img
                              src={withBasePath(item.image)}
                              alt={item.title}
                              className="mx-auto max-h-[380px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
                            />
                            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2.5 py-1 font-mono text-[10px] font-semibold text-white opacity-90 shadow-xs transition-opacity group-hover:opacity-100">
                              <Expand className="h-3 w-3" /> Zoom
                            </span>
                          </button>
                        )}
                        <div className="flex flex-1 flex-col p-4">
                          <span className={`font-mono text-[10px] font-bold ${accentText}`}>{item.specTag}</span>
                          <h5 className="mt-1 text-sm font-bold text-slate-900">{item.title}</h5>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.subtitle}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Full Interactive MacBook Web Prototype Previewer (D00-D07 Full 16:9 Viewport) */}
                {activeDesktopScreen && (
                  <div className="mt-7 rounded-2xl border border-stone-200 bg-white p-4 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-4">
                      <div>
                        <span className={`font-mono text-[11px] font-bold ${accentText}`}>
                          PREVIEW INTERAKTIF DESKTOP FULL HD · MACBOOK PRO 16&quot; ({desktopGalleryItems.length} LAYAR)
                        </span>
                        <h4 className="mt-0.5 text-base font-bold text-slate-900">{activeDesktopScreen.title}</h4>
                        <p className="mt-0.5 text-xs text-slate-600">{activeDesktopScreen.subtitle}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setActiveDesktopIdx((i) => (i - 1 + desktopGalleryItems.length) % desktopGalleryItems.length)
                          }
                          aria-label="Layar desktop sebelumnya"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-300 bg-[#FAF9F6] text-slate-700 hover:bg-stone-100"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="font-mono text-xs font-semibold text-slate-700">
                          {activeDesktopIdx + 1} / {desktopGalleryItems.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveDesktopIdx((i) => (i + 1) % desktopGalleryItems.length)}
                          aria-label="Layar desktop berikutnya"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-stone-300 bg-[#FAF9F6] text-slate-700 hover:bg-stone-100"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {desktopGalleryItems.map((scr, idx) => (
                        <button
                          key={scr.id}
                          type="button"
                          onClick={() => setActiveDesktopIdx(idx)}
                          className={`rounded-lg px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                            idx === activeDesktopIdx
                              ? accentBtn
                              : "border border-stone-200 bg-[#FAF9F6] text-slate-700 hover:bg-stone-100"
                          }`}
                        >
                          {scr.title.split(" · ")[0]}
                        </button>
                      ))}
                    </div>

                    <div className="mt-5 mx-auto max-w-4xl">
                      <MacBookMockup
                        src={activeDesktopScreen.image}
                        alt={activeDesktopScreen.title}
                        chromeUrl={`${isIndustri ? "muatin.id" : "mipaconnect.fmipa.um.ac.id"}/${activeDesktopScreen.title.split(" · ")[0].toLowerCase()} · Full HD 1920×1080`}
                        badgeText="MacBook Pro 16&quot; · Bebas Terpotong"
                        onClick={() => openLightboxBySrc(activeDesktopScreen.image)}
                      />
                    </div>
                  </div>
                )}

                {/* Explicit Figma Prototype Links directly below Mockup */}
                {(report.figmaUrl || report.figmaDesktopProtoUrl || report.figmaDesignUrl) && (
                  <div
                    className={`mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
                      isIndustri ? "border-orange-200 bg-orange-50/70" : "border-emerald-200 bg-emerald-50/70"
                    }`}
                  >
                    <div>
                      <p className={`font-mono text-[11px] font-bold ${isIndustri ? "text-orange-900" : "text-emerald-900"}`}>
                        LINK PROTOTYPE LANGSUNG KE FIGMA (MOBILE IPHONE 14 &amp; DESKTOP MACBOOK FULL HD TERPISAH)
                      </p>
                      <p className="mt-0.5 text-xs text-slate-700">
                        Jalankan prototipe iPhone 14 (Page 09) atau Portal Web Full HD tanpa potongan bezel HP (Page 10 Figma).
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {report.figmaUrl && (
                        <a
                          href={report.figmaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${accentBtn}`}
                        >
                          <Smartphone className="h-3.5 w-3.5" />
                          <span>Play Mobile Proto (iPhone 14)</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {report.figmaDesktopProtoUrl && (
                        <a
                          href={report.figmaDesktopProtoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white ${
                            isIndustri ? "bg-[#0B1424] hover:bg-slate-800" : "bg-[#062E22] hover:bg-slate-900"
                          }`}
                        >
                          <Monitor className={`h-3.5 w-3.5 ${isIndustri ? "text-orange-300" : "text-emerald-300"}`} />
                          <span>Play Web MacBook Proto (1920px)</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {report.figmaDesignUrl && (
                        <a
                          href={report.figmaDesignUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-slate-400"
                        >
                          <Figma className="h-3.5 w-3.5" />
                          <span>Figma Canvas</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Interactive Simulation Panel */}
            <div className={`mt-6 rounded-3xl border ${accentBorder} bg-[#FAF9F6] p-5 sm:p-6`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className={`h-4 w-4 ${accentText}`} />
                  <h4 className="text-sm font-bold text-slate-900">
                    Uji Simulasi Alur Solusi {report.name}
                  </h4>
                </div>
                {report.figmaUrl && (
                  <a
                    href={report.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 ring-1 ring-stone-200 ${
                      isIndustri ? "hover:text-orange-800" : "hover:text-emerald-800"
                    }`}
                  >
                    <span>Buka Prototipe Figma Asli</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="mt-4">
                <div className="mb-3 flex items-center gap-3">
                  <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-stone-200">
                    <motion.div
                      className={`h-full rounded-full ${isIndustri ? "bg-orange-600" : "bg-[#0B6E4F]"}`}
                      initial={false}
                      animate={{
                        width: `${((activeStageIdx + 1) / report.bab4Solution.interactiveStages.length) * 100}%`,
                      }}
                      transition={
                        shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 24 }
                      }
                    />
                  </div>
                  <motion.span
                    key={activeStageIdx}
                    initial={shouldReduceMotion ? false : { scale: 0.85, x: -4 }}
                    animate={{ scale: 1, x: 0 }}
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${accentBadge}`}
                  >
                    {isIndustri ? <Truck className="h-3.5 w-3.5" /> : <GraduationCap className="h-3.5 w-3.5" />}
                  </motion.span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {report.bab4Solution.interactiveStages.map((stg, idx) => (
                    <button
                      key={stg.id}
                      type="button"
                      onClick={() => {
                        setActiveStageIdx(idx);
                        setSimulatedToast(null);
                      }}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                        idx === activeStageIdx
                          ? accentBtn
                          : "border border-stone-200 bg-white text-slate-700 hover:bg-stone-50"
                      }`}
                    >
                      {stg.stageLabel}
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="mt-4 rounded-2xl border border-stone-200 bg-white p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h5 className="text-base font-bold text-slate-900">{activeStage.title}</h5>
                    <span className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${accentBadge}`}>
                      {activeStage.highlightBadge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{activeStage.subtitle}</p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {activeStage.fields.map((fld) => (
                      <div key={fld.label} className="rounded-xl bg-[#FAF9F6] p-3 ring-1 ring-stone-200/70">
                        <p className="font-mono text-[10px] font-semibold text-slate-500">{fld.label}</p>
                        <p className="mt-1 text-xs font-semibold text-slate-900">{fld.value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSimulate}
                      className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold shadow-xs transition-all ${accentBtn}`}
                    >
                      <span>{activeStage.actionLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    {simulatedToast && (
                      <span className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-900 ring-1 ring-emerald-200">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                        <span>{simulatedToast}</span>
                      </span>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        </FadeInSection>

        {/* BAB 5 · PLANNING-ONLY AUDIT & USABILITY TEST PLAN */}
        <FadeInSection>
          <section id="bab-5" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>BAB 5</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Audit Internal Prototipe &amp; Rencana Pengujian Usability (*Planning Only*)
            </h2>

            {/* Honest Status Notice */}
            <div className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-5">
              <p className="font-mono text-xs font-bold text-amber-900">{report.bab5Testing.planningStatusHeadline}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-amber-950">{report.bab5Testing.planningStatusNote}</p>
            </div>

            <h3 className="mt-6 text-base font-bold text-slate-900">
              5.1 Validasi Internal Tim &amp; Iterasi Perencanaan Desain Figma (`Before -&gt; After`)
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{report.bab5Testing.evaluationApproach}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {report.bab5Testing.readinessFindings.map((item) => (
                <div key={item.aspect} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <ShieldCheck className={`h-4 w-4 ${accentText}`} />
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                        item.status.includes("RENCANA")
                          ? "border border-amber-300 bg-amber-50 text-amber-900"
                          : accentBadge
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <h4 className="mt-2 text-xs font-bold text-slate-900">{item.aspect}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.result}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-4">
              {report.bab5Testing.iterations.map((it) => (
                <div key={it.title} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                  <h4 className="text-sm font-bold text-slate-900">{it.title}</h4>
                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
                      <span className="font-mono text-[10px] font-bold text-rose-700">BEFORE</span>
                      <p className="mt-1 text-xs leading-relaxed text-slate-800">{it.before}</p>
                    </div>
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5">
                      <span className="font-mono text-[10px] font-bold text-emerald-700">AFTER</span>
                      <p className="mt-1 text-xs leading-relaxed text-slate-800">{it.after}</p>
                    </div>
                  </div>
                  <p className="mt-2.5 text-xs text-slate-600">
                    <strong className="font-semibold text-slate-800">Dasar Iterasi Internal: </strong>
                    {it.rationale}
                  </p>
                </div>
              ))}
            </div>

            {/* 5.2 Complete Planned Usability Test Protocol (Bu Shofi + Sauro-Lewis) */}
            <h3 className="mt-8 flex items-center gap-2 text-base font-bold text-slate-900">
              <FileSpreadsheet className={`h-4 w-4 ${accentText}`} />
              <span>5.2 Rencana Pengujian Usability Lapangan (Belum Dijalankan — Protokol Siap Eksekusi)</span>
            </h3>

            <div className="mt-3 grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                <p className={`font-mono text-[11px] font-bold ${accentText}`}>Tujuan Pengujian (Behavioral Focus)</p>
                <ul className="mt-2.5 space-y-2">
                  {report.bab5Testing.testPlan.objectives.map((obj) => (
                    <li key={obj} className="text-xs leading-relaxed text-slate-700">
                      • {obj}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                <p className={`font-mono text-[11px] font-bold ${accentText}`}>Kriteria Peserta &amp; Aturan Fasilitator</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-800">
                  {report.bab5Testing.testPlan.participantStrategy}
                </p>
                <ul className="mt-3 space-y-1.5 border-t border-stone-200 pt-2.5">
                  {report.bab5Testing.testPlan.thinkAloudRules.map((rl) => (
                    <li key={rl} className="text-xs leading-relaxed text-slate-600">
                      - {rl}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Task vs Scenario Table */}
            <h4 className="mt-6 text-sm font-bold text-slate-900">
              Matriks Skenario Uji Terencana (Pemisahan Task Peneliti vs Scenario Bebas Jargon UI)
            </h4>
            <div className="mt-2 overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full min-w-[580px] md:min-w-0 text-left text-xs">
                <thead className={tableHeadClass}>
                  <tr>
                    <th className="px-4 py-3 font-mono font-bold">Kode</th>
                    <th className="px-4 py-3 font-semibold">Internal Task (Catatan Peneliti)</th>
                    <th className="px-4 py-3 font-semibold">Scenario Dibacakan ke Peserta (Bebas Label UI)</th>
                    <th className="px-4 py-3 font-semibold">Kriteria Keberhasilan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {report.bab5Testing.testPlan.taskScenarios.map((ts) => (
                    <tr key={ts.id} className="hover:bg-[#FAF9F6]">
                      <td className="px-4 py-3 font-mono font-bold text-slate-900">{ts.id}</td>
                      <td className="px-4 py-3 text-slate-700">{ts.internalTask}</td>
                      <td className="px-4 py-3 italic leading-relaxed text-slate-800">&ldquo;{ts.userScenarioNoBias}&rdquo;</td>
                      <td className="px-4 py-3 font-medium text-slate-900">{ts.targetOutcome}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Planned Metrics & Statistical Methods */}
            <h4 className="mt-6 text-sm font-bold text-slate-900">
              Metrik Evaluasi Terencana (ISO 9241-11 &amp; Statistik Sauro &amp; Lewis, 2016)
            </h4>
            <div className="mt-2 overflow-x-auto rounded-2xl border border-stone-200">
              <table className="w-full min-w-[580px] md:min-w-0 text-left text-xs">
                <thead className={tableHeadClass}>
                  <tr>
                    <th className="px-4 py-3 font-semibold">Pilar ISO</th>
                    <th className="px-4 py-3 font-semibold">Metrik</th>
                    <th className="px-4 py-3 font-semibold">Instrumen</th>
                    <th className="px-4 py-3 font-semibold">Target Benchmark</th>
                    <th className="px-4 py-3 font-semibold">Metode Uji Statistik Terencana</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 bg-white">
                  {report.bab5Testing.testPlan.plannedMetrics.map((mt) => (
                    <tr key={mt.metricName} className="hover:bg-[#FAF9F6]">
                      <td className={`px-4 py-3 font-mono font-bold ${accentText}`}>{mt.isoPillar}</td>
                      <td className="px-4 py-3 font-bold text-slate-900">{mt.metricName}</td>
                      <td className="px-4 py-3 text-slate-700">{mt.instrument}</td>
                      <td className="px-4 py-3 font-medium text-slate-800">{mt.targetBenchmark}</td>
                      <td className="px-4 py-3 text-slate-700">{mt.statisticalPlan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Severity Protocol */}
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {report.bab5Testing.testPlan.severityProtocol.map((sev) => (
                <div key={sev.level} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
                  <span className={`font-mono text-[11px] font-bold ${accentText}`}>{sev.level}</span>
                  <p className="mt-0.5 text-xs font-bold text-slate-900">{sev.nielsenScale}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{sev.actionRule}</p>
                </div>
              ))}
            </div>
          </section>
        </FadeInSection>

        {/* PENUTUP · FUTURE IMPACT */}
        <FadeInSection>
          <section id="penutup" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>PENUTUP</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Kesimpulan, Future Impact &amp; Batasan Nyata</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{report.penutup.conclusion}</p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {report.penutup.futureImpacts.map((imp) => (
                <div key={imp.horizon} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                  <span className={`font-mono text-[11px] font-semibold ${accentText}`}>{imp.horizon}</span>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">{imp.outcome}</p>
                  <p className="mt-3 inline-block rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 ring-1 ring-stone-200">
                    Terikat Fitur: {imp.tiedFeature}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                <h3 className="text-sm font-bold text-slate-900">Langkah Lanjutan Setelah Perencanaan</h3>
                <ul className="mt-2.5 space-y-1.5">
                  {report.penutup.nextSteps.map((ns) => (
                    <li key={ns} className="text-xs leading-relaxed text-slate-700">
                      • {ns}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                <h3 className="text-sm font-bold text-slate-900">Batasan Implementasi di Dunia Nyata</h3>
                <ul className="mt-2.5 space-y-1.5">
                  {report.penutup.realWorldBoundaries.map((rb) => (
                    <li key={rb} className="text-xs leading-relaxed text-slate-700">
                      • {rb}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* DAFTAR PUSTAKA (APA 7) */}
        <FadeInSection>
          <section id="pustaka" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <BookMarked className={`h-4 w-4 ${accentText}`} />
              <p className={`font-mono text-xs font-semibold ${accentText}`}>REFERENSI AKADEMIK</p>
            </div>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Daftar Pustaka (Gaya APA 7)</h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-xs leading-relaxed text-slate-700">
              {report.references.map((ref) => (
                <li key={ref}>{ref}</li>
              ))}
            </ol>
          </section>
        </FadeInSection>

        {/* LAMPIRAN A–D */}
        <FadeInSection>
          <section id="lampiran" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <Archive className={`h-4 w-4 ${accentText}`} />
              <p className={`font-mono text-xs font-semibold ${accentText}`}>LAMPIRAN INSTRUMEN</p>
            </div>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Lampiran A–D (Panduan Wawancara, Status Bukti, Aturan Logika, &amp; Lembar Uji Kosong)
            </h2>

            <div className="mt-6 space-y-6">
              {report.appendices.map((app) => (
                <div key={app.id} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                  <h3 className="text-sm font-bold text-slate-900">{app.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{app.description}</p>
                  <div className="mt-3 overflow-x-auto rounded-xl border border-stone-200">
                    <table className="w-full min-w-[540px] md:min-w-0 text-left text-xs">
                      <thead className={tableHeadClass}>
                        <tr>
                          {app.headers.map((h) => (
                            <th key={h} className="px-3.5 py-2.5 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-200 bg-white">
                        {app.rows.map((r, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#FAF9F6]">
                            {r.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-2.5 leading-relaxed ${
                                  cIdx === 0 ? "font-semibold text-slate-900" : "text-slate-700"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali ke Portofolio Kelompok 4</span>
              </Link>
              <Link
                href={report.slug === "muatin" ? "/projects/mipa-connect" : "/projects/muatin"}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold ${accentBtn}`}
              >
                <span>
                  Buka Laporan {report.slug === "muatin" ? "MIPA Connect (Pendidikan)" : "Muatin (Industri)"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>
        </FadeInSection>
      </div>
    </div>
  );
}
