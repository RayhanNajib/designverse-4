import type { Metadata } from "next";
import { ProjectReportView } from "@/components/ProjectReportView";
import { MUATIN_REPORT } from "@/data/muatin";

export const metadata: Metadata = {
  title: "Muatin (Tema Industri) | Laporan UCD Kelompok 4",
  description:
    "Laporan lengkap User-Centered Design (Bab 1-5 & Penutup) aplikasi Muatin — layanan angkutan pickup dengan tawar tarif wajar, multi-order tracker, dan banding foto.",
};

export default function MuatinProjectPage() {
  return <ProjectReportView report={MUATIN_REPORT} />;
}
