"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FileText,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  Sparkles,
  Truck,
} from "lucide-react";
import { COURSE_META, PORTFOLIO_INSPIRATIONS, TEAM_MEMBERS } from "@/data/team";
import { MUATIN_REPORT } from "@/data/muatin";
import { MIPA_CONNECT_REPORT } from "@/data/mipaConnect";
import { withBasePath } from "@/lib/paths";
import { FadeInSection, InteractiveCardShell } from "./MotionPrimitives";
import { MipaConnectLogo, MuatinLogo } from "./Logos";

const REPORT_CHAPTERS = [
  { num: "Bab 1", title: "Project Overview", desc: "Ringkasan Empathize-Testing, durasi, role, tools relevan." },
  { num: "Bab 2", title: "Background", desc: "Akar masalah & ringkasan Empathize + Define." },
  { num: "Bab 3", title: "Research", desc: "Data primer/sekunder, Affinity, Observasi, POV, HMW & RQ." },
  { num: "Bab 4", title: "Solution", desc: "Sitemap, User Flow + Look-Back, Design System Primer/Sekunder, Low-Fi." },
  { num: "Bab 5", title: "Testing & Iterasi", desc: "Validasi alur tugas & perbaikan visual Before-After." },
  { num: "Penutup", title: "Future Impact", desc: "Dampak jangka pendek & menengah berbasis fitur." },
];

export function HomeShowcase() {
  const [activeMemberIdx, setActiveMemberIdx] = useState(0);
  const [previewProject, setPreviewProject] = useState<"muatin" | "mipa">("muatin");
  const [previewStageIdx, setPreviewStageIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const activeMember = TEAM_MEMBERS[activeMemberIdx];
  const currentDemoStages =
    previewProject === "muatin"
      ? MUATIN_REPORT.bab4Solution.interactiveStages
      : MIPA_CONNECT_REPORT.bab4Solution.interactiveStages;
  const currentStage = currentDemoStages[previewStageIdx] ?? currentDemoStages[0];

  return (
    <div className="editorial-grid min-h-screen">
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
                Jelas, Terlacak, & Manusiawi.
              </span>
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              Portofolio dan dokumentasi laporan terstruktur metodologi{" "}
              <strong className="font-semibold text-slate-900">User-Centered Design (UCD)</strong>{" "}
              Kelompok 4 di bawah bimbingan{" "}
              <strong className="font-semibold text-slate-900">{COURSE_META.lecturer}</strong>. Memuat dua studi kasus riil bertema{" "}
              <span className="font-semibold text-orange-800">Industri (Muatin)</span> dan{" "}
              <span className="font-semibold text-teal-800">Pendidikan (MIPA Connect)</span>.
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-orange-700 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-orange-800"
              >
                <span>Buka 2 Studi Kasus UCD</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#about"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-all hover:border-slate-400 hover:bg-stone-50"
              >
                <span>Profil Tim & Riset</span>
              </a>
            </motion.div>

            {/* Inspiration attribution strip */}
            <div className="mt-9 border-t border-stone-200/80 pt-5">
              <p className="font-mono text-[11px] font-semibold tracking-wide text-slate-500">
                Pola Portofolio Next.js · Referensi Evavic44/portfolio-ideas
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
                    4 Peneliti & Perancang UCD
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

      {/* SECTION 01: WORK (2 CASE STUDIES + INTERACTIVE MINI EXPLORER) */}
      <section id="work" className="scroll-mt-24 border-t border-stone-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold text-orange-700">
                  01. Work & Case Study Reports
                </p>
                <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Dua Proyek UCD Terstruktur Seperti Laporan
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-600">
                Setiap proyek disusun lengkap mengikuti sistematika{" "}
                <strong className="font-semibold text-slate-900">Bab 1 - Bab 5 & Penutup</strong> untuk memudahkan review desain sekaligus pembacaan laporan kuliah.
              </p>
            </div>
          </FadeInSection>

          {/* Two Main Cards */}
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* PROJECT 1: MUATIN (INDUSTRI) */}
            <InteractiveCardShell className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-[#FAF9F6] p-6 shadow-xs transition-colors hover:border-orange-300 sm:p-8">
              <div>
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

                <div className="mt-5 overflow-hidden rounded-2xl border border-stone-200 bg-white p-2">
                  <div className="grid grid-cols-2 gap-2">
                    <img
                      src={withBasePath("/images/muatin/09_d00_hero_web.png")}
                      alt="Portal Web Full HD Muatin"
                      className="h-28 w-full rounded-xl object-cover object-top"
                    />
                    <img
                      src={withBasePath("/images/muatin/09_m02_pilih_armada.png")}
                      alt="Mobile Pilih Armada 3 Dek Muatin"
                      className="h-28 w-full rounded-xl object-cover object-top"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-stone-200 bg-white p-3">
                    <span className="font-mono text-[11px] font-semibold text-orange-700">
                      Responden &amp; Mitra
                    </span>
                    <p className="mt-1 font-medium text-slate-800">
                      Inggrid, Hafiz &amp; Pak Rendy (Malang)
                    </p>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-white p-3">
                    <span className="font-mono text-[11px] font-semibold text-orange-700">
                      Arsitektur Figma
                    </span>
                    <p className="mt-1 font-medium text-slate-800">
                      29 Mobile + 8 Desktop Full HD · 297 Reaksi
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Notch Safe-Area 48pt", "24 Token WCAG AA", "Flow Button -> Goal", "Multi-Order & Banding"].map(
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
                  <span>Buka Laporan</span>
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
                  <span>Portal Web 1920px</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </InteractiveCardShell>

            {/* PROJECT 2: MIPA CONNECT (PENDIDIKAN) */}
            <InteractiveCardShell className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-[#FAF9F6] p-6 shadow-xs transition-colors hover:border-emerald-300 sm:p-8">
              <div>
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

                <div className="mt-5 overflow-hidden rounded-2xl border border-stone-200 bg-white p-2">
                  <div className="grid grid-cols-2 gap-2">
                    <img
                      src={withBasePath("/images/mipa/09_d00_hero_web.png")}
                      alt="Portal Web Full HD MIPA Connect"
                      className="h-28 w-full rounded-xl object-cover object-top"
                    />
                    <img
                      src={withBasePath("/images/mipa/09_m01_bento_home.png")}
                      alt="Mobile Bento Beranda MIPA Connect"
                      className="h-28 w-full rounded-xl object-cover object-top"
                    />
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-stone-200 bg-white p-3">
                    <span className="font-mono text-[11px] font-semibold text-emerald-800">
                      Responden FMIPA
                    </span>
                    <p className="mt-1 font-medium text-slate-800">
                      Rauli (Fisika &apos;25) &amp; Arkan (Biotek &apos;24)
                    </p>
                  </div>
                  <div className="rounded-xl border border-stone-200 bg-white p-3">
                    <span className="font-mono text-[11px] font-semibold text-emerald-800">
                      Arsitektur v2
                    </span>
                    <p className="mt-1 font-medium text-slate-800">
                      29 Mobile + 8 Desktop Full HD · 237 Reaksi
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {["Hexa-Prism Logo", "30 Token WCAG", "Flow Button -> Goal", "4 Jalur Look-Back"].map(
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
                  <span>Buka Laporan</span>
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
                  <span>Portal Web 1920px</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </InteractiveCardShell>
          </div>

          {/* Interactive Micro-Preview Sandbox */}
          <FadeInSection delay={0.1} className="mt-12">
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
                  02. About Team & UCD Framework
                </p>
                <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Tim Riset & Struktur Penulisan Laporan
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-600">
                Keempat anggota Kelompok 4 terlibat aktif mulai dari wawancara langsung di lapangan hingga iterasi arsitektur Next.js & Figma.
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
            Catatan: Foto profil studio tersimpan di <code className="rounded bg-stone-200/70 px-1.5 py-0.5 font-mono text-[11px]">public/images/</code> — siap diganti kapan saja dengan pasfoto asli masing-masing anggota.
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
                      Mengacu pada Struktur Laporan UCD (Bab 1 hingga Penutup) dengan Design System Primer/Sekunder & User Flow Look-Back
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-slate-700">
                  <Compass className="h-3.5 w-3.5 text-orange-700" />
                  Light UI Compliance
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
              <p className="font-mono text-xs font-semibold text-orange-700">03. Contact & Review</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Diskusi Riset & Evaluasi Prototipe Kelompok 4
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
                Terbuka untuk masukan dari Ibu{" "}
                <strong className="font-semibold text-slate-900">{COURSE_META.lecturer}</strong>, dosen penguji, maupun rekan mahasiswa terkait laporan{" "}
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
