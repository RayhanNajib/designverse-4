import React from "react";
import Link from "next/link";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { COURSE_META } from "@/data/team";
import { StudioMark } from "./Logos";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-start gap-3">
          <StudioMark className="mt-0.5 h-8 w-8 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {COURSE_META.studioBrand} · {COURSE_META.groupName}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              {COURSE_META.course} · {COURSE_META.university}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">
              Dosen Pengampu: <span className="font-medium text-slate-700">{COURSE_META.lecturer}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-slate-600">
          <Link
            href="/projects/muatin"
            className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 transition-colors hover:border-orange-300 hover:text-orange-800"
          >
            Laporan Muatin
          </Link>
          <Link
            href="/projects/mipa-connect"
            className="rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 transition-colors hover:border-teal-300 hover:text-teal-800"
          >
            Laporan MIPA Connect
          </Link>
          <a
            href={COURSE_META.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-[#FAF9F6] px-3 py-2 transition-colors hover:border-slate-400 hover:text-slate-900"
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>GitHub Repo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
