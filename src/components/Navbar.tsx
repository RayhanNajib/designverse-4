"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { StudioMark } from "./Logos";

const NAV_ITEMS = [
  { num: "01.", label: "Work", href: "/#work" },
  { num: "02.", label: "Arsitektur", href: "/#architecture-preview" },
  { num: "03.", label: "About", href: "/#about" },
  { num: "04.", label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/90 bg-[#FAF9F6]/90 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex shrink-0 items-center gap-3 rounded-xl py-1.5 pr-2 transition-colors hover:bg-stone-100/80"
        >
          <StudioMark className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105" />
          <div className="leading-tight">
            <span className="block font-mono text-sm font-bold tracking-tight text-slate-900">
              KELOMPOK_4
            </span>
            <span className="block text-[11px] font-medium text-slate-500">
              DesignVerse UCD Portfolio
            </span>
          </div>
        </Link>

        <nav aria-label="Navigasi Utama Portofolio" className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-xs font-medium text-slate-700 transition-all hover:bg-orange-50 hover:text-orange-800"
                >
                  <span className="font-semibold text-orange-700">{item.num}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-1.5 border-l border-stone-200 pl-3 md:flex">
            <Link
              href="/projects/muatin"
              className="inline-flex min-h-[38px] items-center rounded-lg border border-orange-200 bg-orange-50/70 px-3 py-1.5 text-xs font-semibold text-orange-900 transition-colors hover:bg-orange-100"
            >
              Muatin
            </Link>
            <Link
              href="/projects/mipa-connect"
              className="inline-flex min-h-[38px] items-center rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
            >
              MIPA Connect
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-stone-300 bg-white text-slate-800 transition-colors hover:bg-stone-100 lg:hidden"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {open && (
        <div className="border-t border-stone-200 bg-white px-4 py-3 lg:hidden">
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center gap-2 rounded-xl px-3 py-2 font-mono text-sm font-medium text-slate-800 transition-colors hover:bg-orange-50 hover:text-orange-800"
                >
                  <span className="font-semibold text-orange-700">{item.num}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
            <li className="mt-1 grid grid-cols-2 gap-2 border-t border-stone-100 pt-2">
              <Link
                href="/projects/muatin"
                onClick={() => setOpen(false)}
                className="flex min-h-[42px] items-center justify-center rounded-xl bg-orange-700 px-3 py-2 text-xs font-semibold text-white"
              >
                Laporan Muatin
              </Link>
              <Link
                href="/projects/mipa-connect"
                onClick={() => setOpen(false)}
                className="flex min-h-[42px] items-center justify-center rounded-xl bg-[#0B6E4F] px-3 py-2 text-xs font-semibold text-white"
              >
                Laporan MIPA
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
