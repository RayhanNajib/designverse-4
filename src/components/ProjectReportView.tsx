"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Figma,
  GitBranch,
  GraduationCap,
  Layers,
  LayoutGrid,
  Monitor,
  Palette,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Users,
} from "lucide-react";
import type { CaseStudyReport } from "@/data/reportTypes";
import { withBasePath } from "@/lib/paths";
import { MipaConnectLogo, MuatinLogo } from "./Logos";
import { FadeInSection } from "./MotionPrimitives";

const CHAPTER_NAV = [
  { id: "bab-1", num: "Bab 1", label: "Overview" },
  { id: "bab-2", num: "Bab 2", label: "Background" },
  { id: "bab-3", num: "Bab 3", label: "Research" },
  { id: "bab-4", num: "Bab 4", label: "Solution" },
  { id: "bab-5", num: "Bab 5", label: "Testing" },
  { id: "penutup", num: "Penutup", label: "Impact" },
];

type GalleryFilter = "Semua" | "Design System" | "Sitemap & Wireframe" | "Mobile (390×844)" | "Desktop Full HD";

export function ProjectReportView({ report }: { report: CaseStudyReport }) {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [simulatedToast, setSimulatedToast] = useState<string | null>(null);
  const [galleryFilter, setGalleryFilter] = useState<GalleryFilter>("Semua");
  const shouldReduceMotion = useReducedMotion();

  const isIndustri = report.theme === "industri";
  const accentBadge = isIndustri
    ? "border-orange-200 bg-orange-50 text-orange-800"
    : "border-emerald-200 bg-emerald-50 text-emerald-900";
  const accentText = isIndustri ? "text-orange-700" : "text-[#0B6E4F]";
  const accentBtn = isIndustri
    ? "bg-orange-700 hover:bg-orange-800 text-white"
    : "bg-[#0B6E4F] hover:bg-[#062E22] text-white";
  const accentBorder = isIndustri ? "border-orange-300" : "border-emerald-300";

  const activeStage =
    report.bab4Solution.interactiveStages[activeStageIdx] ?? report.bab4Solution.interactiveStages[0];

  const handleSimulate = () => {
    setSimulatedToast(activeStage.feedbackToast);
  };

  const filteredGallery = (report.mockupGallery ?? []).filter(
    (item) => galleryFilter === "Semua" || item.category === galleryFilter
  );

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
            {report.slug === "muatin" ? <MuatinLogo /> : <MipaConnectLogo />}
            <span className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${accentBadge}`}>
              {report.domainLabel}
            </span>
          </div>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Laporan UCD {report.name}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{report.tagline}</p>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">{report.heroSummary}</p>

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
                  <span>Jalankan Portal Web Full HD (1920px)</span>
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
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{report.bab1Overview.summary}</p>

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
              Background (Konteks Masalah &amp; Ringkasan Empathize-Define)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{report.bab2Background.contextParagraph}</p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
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
              Research (Data Collection, Persona, Affinity, POV, HMW &amp; RQ)
            </h2>

            <h3 className="mt-6 text-base font-bold text-slate-900">
              3.1 Data Collection Primer (Wawancara Responden Nyata) &amp; Sekunder
            </h3>
            <div className="mt-3 grid gap-4 lg:grid-cols-2">
              {report.bab3Research.primaryCollection.map((res) => (
                <div key={res.respondent} className="rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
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
              <p className="font-mono text-[11px] font-semibold text-slate-500">Data Sekunder (Observasi Eksisting)</p>
              <ul className="mt-2 space-y-1.5">
                {report.bab3Research.secondaryCollection.map((sec) => (
                  <li key={sec} className="text-xs leading-relaxed text-slate-700">
                    • {sec}
                  </li>
                ))}
              </ul>
            </div>

            {/* Personas if available */}
            {report.personas && report.personas.length > 0 && (
              <>
                <h3 className="mt-7 text-base font-bold text-slate-900">
                  {isIndustri ? "3.1b User Personas (Customer & Mitra Driver)" : "3.1b User Personas (Termasuk Validasi Tendik Proto)"}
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
                            <img
                              src={withBasePath(per.avatar)}
                              alt={per.name}
                              className="h-11 w-11 shrink-0 rounded-full border border-stone-200 object-cover object-top"
                            />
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

            <h3 className="mt-7 text-base font-bold text-slate-900">
              3.2 Analisis: Interview → Affinity Diagram → Observasi → Hasil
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
            <p className="mt-4 rounded-2xl border border-stone-200 bg-white p-4 text-xs leading-relaxed text-slate-700">
              <strong className="font-semibold text-slate-900">Hasil Sintesis Observasi: </strong>
              {report.bab3Research.observationOutcome}
            </p>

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

            {/* Traceability Matrix */}
            {report.traceabilityMatrix && report.traceabilityMatrix.length > 0 && (
              <>
                <h3 className="mt-7 text-base font-bold text-slate-900">
                  {isIndustri
                    ? "3.4 Matriks Keterlacakan Masalah Lapangan → Fitur Solusi (M1–M8 → F1–F8)"
                    : "3.4 Matriks Keterlacakan Masalah Lapangan → Fitur Solusi (P1–P10 → F0–F10)"}
                </h3>
                <div className="mt-3 overflow-x-auto rounded-2xl border border-stone-200">
                  <table className="w-full min-w-[680px] text-left text-xs">
                    <thead className={isIndustri ? "bg-[#0B1424] text-orange-100" : "bg-[#062E22] text-emerald-100"}>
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
          </section>
        </FadeInSection>

        {/* BAB 4 · SOLUTION */}
        <FadeInSection>
          <section id="bab-4" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>BAB 4</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Solution (Sitemap, User Flow Look-Back, Design System &amp; Mockup Multi-Device)
            </h2>

            {/* 4.1 Sitemap */}
            <h3 className="mt-6 text-base font-bold text-slate-900">4.1 Sitemap Hierarki Aplikasi</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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

            {/* 4.2 User Flow with Look-Back */}
            <h3 className="mt-8 flex items-center gap-2 text-base font-bold text-slate-900">
              <GitBranch className={`h-4 w-4 ${accentText}`} />
              <span>4.2 User Flow (Start · Auth · Decision · Interaction + Wajib Look-Back)</span>
            </h3>
            <div className="mt-3 space-y-3">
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

            {/* 4.3 Design System */}
            <h3 className="mt-8 flex items-center gap-2 text-base font-bold text-slate-900">
              <Palette className={`h-4 w-4 ${accentText}`} />
              <span>4.3 Design System (Token Primer/Sekunder, WCAG &amp; Flow Button -&gt; Outcome)</span>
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

            {/* Button Flow -> Validation -> End Goal Showcase */}
            {report.buttonFlowOutcomes && report.buttonFlowOutcomes.length > 0 && (
              <div className="mt-6 rounded-2xl border border-stone-200 bg-[#FAF9F6] p-5">
                <h4 className="text-sm font-bold text-slate-900">
                  Pemetaan Flow Tombol → Validasi Sistem → Tujuan Akhir &amp; Contoh Hasil Nyata
                </h4>
                <p className="mt-1 text-xs text-slate-600">
                  Setiap tombol utama pada layar Figma {report.name} terpetakan jelas menuju layar hasil akhirnya:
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
                      <div className={`flex items-center gap-3 rounded-xl border p-2 md:col-span-4 ${isIndustri ? "border-orange-200 bg-orange-50/70" : "border-emerald-200 bg-emerald-50/70"}`}>
                        <img
                          src={withBasePath(fl.previewImage)}
                          alt={fl.endGoal}
                          className="h-14 w-16 shrink-0 rounded-lg border border-stone-200 object-cover object-top"
                        />
                        <div>
                          <p className={`font-mono text-[10px] font-bold ${isIndustri ? "text-orange-900" : "text-emerald-900"}`}>END GOAL</p>
                          <p className="text-[11px] font-semibold leading-snug text-slate-900">{fl.endGoal}</p>
                        </div>
                      </div>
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

            {/* 4.4 Low-Fi & Interactive Simulation */}
            <h3 className="mt-8 text-base font-bold text-slate-900">
              4.4 Low-Fi Wireframe, Galeri Mockup Hi-Fi (Mobile &amp; Desktop Full HD) &amp; Simulasi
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

            {/* Filterable Figma Visual Mockup Gallery (if available) */}
            {report.mockupGallery && report.mockupGallery.length > 0 && (
              <div className="mt-6 rounded-3xl border border-stone-200 bg-[#FAF9F6] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
                  <div className="flex items-center gap-2">
                    <LayoutGrid className={`h-4 w-4 ${accentText}`} />
                    <h4 className="text-sm font-bold text-slate-900">
                      Galeri Hasil Asli Figma ({filteredGallery.length} Tangkapan Layar)
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["Semua", "Design System", "Sitemap & Wireframe", "Mobile (390×844)", "Desktop Full HD"] as GalleryFilter[]).map(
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

                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredGallery.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-stone-100 bg-stone-50">
                        <img
                          src={withBasePath(item.image)}
                          alt={item.title}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <span className={`font-mono text-[10px] font-bold ${accentText}`}>{item.specTag}</span>
                        <h5 className="mt-1 text-xs font-bold text-slate-900">{item.title}</h5>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{item.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Explicit Figma Prototype Links directly below Mockup (per Struktur Laporan New.docx) */}
                {(report.figmaUrl || report.figmaDesktopProtoUrl || report.figmaDesignUrl) && (
                  <div
                    className={`mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
                      isIndustri ? "border-orange-200 bg-orange-50/70" : "border-emerald-200 bg-emerald-50/70"
                    }`}
                  >
                    <div>
                      <p className={`font-mono text-[11px] font-bold ${isIndustri ? "text-orange-900" : "text-emerald-900"}`}>
                        LINK PROTOTYPE LANGSUNG KE FIGMA (SESUAI BAB 4 LAPORAN)
                      </p>
                      <p className="mt-0.5 text-xs text-slate-700">
                        Uji langsung alur interaktif Mobile iPhone 14 (390×844) dan Portal Website Full HD (1920×1080).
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
                          <span>Play Mobile Proto</span>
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
                          <span>Play Web 1920px Proto</span>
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

        {/* BAB 5 · TESTING & ITERASI */}
        <FadeInSection>
          <section id="bab-5" className="scroll-mt-36 rounded-3xl border border-stone-200 bg-white p-6 sm:p-8">
            <p className={`font-mono text-xs font-semibold ${accentText}`}>BAB 5</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              Testing &amp; Iterasi Visual (Before → After)
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{report.bab5Testing.evaluationApproach}</p>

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
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Kesimpulan &amp; Future Impact</h2>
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
