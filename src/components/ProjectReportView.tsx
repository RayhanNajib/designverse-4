"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  GraduationCap,
  Layers,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import type { CaseStudyReport } from "@/data/reportTypes";
import { MipaConnectPlaceholderLogo, MuatinLogo } from "./Logos";
import { FadeInSection } from "./MotionPrimitives";

const CHAPTER_NAV = [
  { id: "bab-1", num: "Bab 1", label: "Overview" },
  { id: "bab-2", num: "Bab 2", label: "Background" },
  { id: "bab-3", num: "Bab 3", label: "Research" },
  { id: "bab-4", num: "Bab 4", label: "Solution" },
  { id: "bab-5", num: "Bab 5", label: "Testing" },
  { id: "penutup", num: "Penutup", label: "Impact" },
];

export function ProjectReportView({ report }: { report: CaseStudyReport }) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [simulatedToast, setSimulatedToast] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const isIndustri = report.theme === "industri";
  const accentBadge = isIndustri
    ? "border-orange-200 bg-orange-50 text-orange-800"
    : "border-teal-200 bg-teal-50 text-teal-800";
  const accentText = isIndustri ? "text-orange-700" : "text-teal-700";
  const accentBtn = isIndustri
    ? "bg-orange-700 hover:bg-orange-800 text-white"
    : "bg-teal-700 hover:bg-teal-800 text-white";
  const accentBorder = isIndustri ? "border-orange-300" : "border-teal-300";

  const activeStage = report.bab4Solution.interactiveStages[activeStageIdx] ?? report.bab4Solution.interactiveStages[0];

  const handleSimulate = () => {
    setSimulatedToast(activeStage.feedbackToast);
  };

  return (
    <div className="editorial-grid min-h-screen pb-20">
      {/* Sticky Sub-header Report Chapters */}
      <div className="sticky top-[72px] z-40 border-b border-stone-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-stone-100 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Beranda</span>
          </Link>

          <nav aria-label="Navigasi Bab Laporan" className="flex flex-wrap items-center justify-end gap-1">
            {CHAPTER_NAV.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                className="shrink-0 rounded-lg px-2 py-1.5 font-mono text-[11px] font-medium text-slate-600 transition-colors hover:bg-stone-100 hover:text-slate-900 sm:px-2.5"
              >
                <span className="font-bold text-slate-800">{ch.num}</span>
                <span className="hidden lg:inline"> · {ch.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* HERO REPORT HEADER */}
      <header className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xs sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {report.logoReady ? <MuatinLogo /> : <MipaConnectPlaceholderLogo />}
            <span className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${accentBadge}`}>
              {report.domainLabel}
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Laporan UCD {report.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">
            {report.tagline}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">
            {report.heroSummary}
          </p>

          <div className="mt-6 grid gap-3 border-t border-stone-100 pt-6 sm:grid-cols-3">
            <div className="rounded-2xl bg-[#FAF9F6] p-4">
              <span className={`font-mono text-[11px] font-semibold ${accentText}`}>Durasi Pengerjaan</span>
              <p className="mt-1 text-sm font-semibold text-slate-900">{report.bab1Overview.duration}</p>
            </div>
            <div className="rounded-2xl bg-[#FAF9F6] p-4">
              <span className={`font-mono text-[11px] font-semibold ${accentText}`}>Target Perangkat</span>
              <p className="mt-1 text-sm font-semibold text-slate-900">{report.bab1Overview.targetDevice}</p>
            </div>
            <div className="rounded-2xl bg-[#FAF9F6] p-4">
              <span className={`font-mono text-[11px] font-semibold ${accentText}`}>Status Prototipe</span>
              <p className="mt-1 text-xs font-medium leading-relaxed text-slate-700">{report.figmaNote}</p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-10 max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* BAB 1 · PROJECT OVERVIEW */}
        <FadeInSection>
          <section id="bab-1" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>BAB 1</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Project Overview</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {report.bab1Overview.summary}
            </p>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Users className={`h-4 w-4 ${accentText}`} />
                  <span>Pembagian Peran Tim Kelompok 4</span>
                </h3>
                <ul className="mt-4 space-y-3">
                  {report.bab1Overview.teamRoles.map((item) => (
                    <li key={item.member} className="rounded-xl bg-white p-3 ring-1 ring-stone-200/80">
                      <p className="text-xs font-bold text-slate-900">{item.member}</p>
                      <p className="mt-0.5 text-xs text-slate-600">{item.responsibility}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <Layers className={`h-4 w-4 ${accentText}`} />
                  <span>Tools Relevan yang Digunakan</span>
                </h3>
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
              Background (Konteks Masalah & Ringkasan Empathize-Define)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {report.bab2Background.contextParagraph}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {report.bab2Background.painHighlights.map((pain) => (
                <div
                  key={pain}
                  className="flex items-start gap-2.5 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4"
                >
                  <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${isIndustri ? "bg-orange-600" : "bg-teal-600"}`} />
                  <p className="text-xs leading-relaxed text-slate-700">{pain}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
              <p className="font-mono text-[11px] font-semibold text-slate-500">
                Ringkasan Riset Awal (Empathize + Define)
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">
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
              Research (Data Collection, Affinity, POV, HMW & RQ)
            </h2>

            {/* 3.1 Data Collection */}
            <h3 className="mt-6 text-base font-bold text-slate-900">
              3.1 Data Collection Primer (Wawancara Responden Nyata) & Sekunder
            </h3>
            <div className="mt-3 grid gap-4 lg:grid-cols-2">
              {report.bab3Research.primaryCollection.map((res) => (
                <div
                  key={res.respondent}
                  className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{res.respondent}</h4>
                      <p className="text-xs text-slate-500">{res.background}</p>
                    </div>
                    <span className="rounded-md bg-white px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-600 ring-1 ring-stone-200">
                      {res.interviewer}
                    </span>
                  </div>
                  <ul className="mt-3 space-y-2">
                    {res.keyFindings.map((finding) => (
                      <li key={finding} className="text-xs leading-relaxed text-slate-700">
                        • {finding}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
              <p className="font-mono text-[11px] font-semibold text-slate-500">
                Data Sekunder (Observasi Eksisting)
              </p>
              <ul className="mt-2 space-y-1.5">
                {report.bab3Research.secondaryCollection.map((sec) => (
                  <li key={sec} className="text-xs leading-relaxed text-slate-700">
                    • {sec}
                  </li>
                ))}
              </ul>
            </div>

            {/* 3.2 Analisis */}
            <h3 className="mt-7 text-base font-bold text-slate-900">
              3.2 Analisis: Interview → Affinity Diagram → Observasi → Hasil
            </h3>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              {report.bab3Research.affinityClusters.map((cluster) => (
                <div
                  key={cluster.cluster}
                  className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4"
                >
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
            <p className="mt-4 rounded-2xl border border-stone-200 bg-white p-4 text-xs leading-relaxed text-slate-700">
              <strong className="font-semibold text-slate-900">Hasil Sintesis Observasi: </strong>
              {report.bab3Research.observationOutcome}
            </p>

            {/* 3.3 Define */}
            <h3 className="mt-7 text-base font-bold text-slate-900">
              3.3 Define: POV → How Might We (HMW) → Research Question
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
          </section>
        </FadeInSection>

        {/* BAB 4 · SOLUTION */}
        <FadeInSection>
          <section id="bab-4" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>BAB 4</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Solution (Sitemap, User Flow Look-Back, Design System Primer/Sekunder & Mockup)
            </h2>

            {/* 4.1 Sitemap */}
            <h3 className="mt-6 text-base font-bold text-slate-900">4.1 Sitemap Hierarki Aplikasi</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {report.bab4Solution.sitemap.map((branch) => (
                <div
                  key={branch.section}
                  className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4"
                >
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

            {/* 4.2 User Flow with Look-Back */}
            <h3 className="mt-8 flex items-center gap-2 text-base font-bold text-slate-900">
              <GitBranch className={`h-4 w-4 ${accentText}`} />
              <span>4.2 User Flow (Start · Auth · Decision · Interaction + Wajib Look-Back)</span>
            </h3>
            <div className="mt-3 space-y-3">
              {report.bab4Solution.userFlow.map((step) => (
                <div
                  key={step.id}
                  className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4"
                >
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

            {/* 4.3 Design System */}
            <h3 className="mt-8 flex items-center gap-2 text-base font-bold text-slate-900">
              <Palette className={`h-4 w-4 ${accentText}`} />
              <span>4.3 Design System (Peran Primer vs Sekunder Warna & Tombol)</span>
            </h3>
            <div className="mt-3 grid gap-4 md:grid-cols-2">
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

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {report.bab4Solution.designSystem.buttons.map((btn) => (
                <div
                  key={btn.variant}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4"
                >
                  <div>
                    <span className={`font-mono text-[11px] font-bold ${accentText}`}>
                      {btn.variant}
                    </span>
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

            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {report.bab4Solution.designSystem.typography.map((tp) => (
                <div key={tp.role} className="rounded-xl border border-stone-200 bg-[#FAF9F6] p-3.5">
                  <p className="font-mono text-[11px] font-semibold text-slate-500">{tp.role}</p>
                  <p className="mt-0.5 text-xs font-bold text-slate-900">{tp.font}</p>
                  <p className="mt-1 text-xs text-slate-600">{tp.spec}</p>
                </div>
              ))}
            </div>

            {/* 4.4 Low-Fi & Interactive Simulation */}
            <h3 className="mt-8 text-base font-bold text-slate-900">
              4.4 Low-Fi Wireframe & Simulasi Interaktif 4 Tahap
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
                    className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 ring-1 ring-stone-200 hover:text-orange-700"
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
                      className={`h-full rounded-full ${isIndustri ? "bg-orange-600" : "bg-teal-600"}`}
                      initial={false}
                      animate={{
                        width: `${((activeStageIdx + 1) / report.bab4Solution.interactiveStages.length) * 100}%`,
                      }}
                      transition={shouldReduceMotion ? { duration: 0 } : { type: "spring", stiffness: 220, damping: 24 }}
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

        {/* BAB 5 · TESTING & ITERASI */}
        <FadeInSection>
          <section id="bab-5" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>BAB 5</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Testing & Iterasi Visual (Before → After)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {report.bab5Testing.evaluationApproach}
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {report.bab5Testing.readinessFindings.map((item) => (
                <div key={item.aspect} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <ShieldCheck className={`h-4 w-4 ${accentText}`} />
                    <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${accentBadge}`}>
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xs font-bold text-slate-900">{item.aspect}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.result}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              {report.bab5Testing.iterations.map((it) => (
                <div key={it.title} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                  <h3 className="text-sm font-bold text-slate-900">{it.title}</h3>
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
                    <strong className="font-semibold text-slate-800">Alasan Iterasi: </strong>
                    {it.rationale}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </FadeInSection>

        {/* PENUTUP · FUTURE IMPACT */}
        <FadeInSection>
          <section id="penutup" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>PENUTUP</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Kesimpulan & Future Impact
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {report.penutup.conclusion}
            </p>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {report.penutup.futureImpacts.map((imp) => (
                <div key={imp.horizon} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                  <span className={`font-mono text-[11px] font-semibold ${accentText}`}>
                    {imp.horizon}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">{imp.outcome}</p>
                  <p className="mt-3 inline-block rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 ring-1 ring-stone-200">
                    Terikat Fitur: {imp.tiedFeature}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-5">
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
