import type { Metadata } from "next";
import { ProjectReportView } from "@/components/ProjectReportView";
import { MIPA_CONNECT_REPORT } from "@/data/mipaConnect";

export const metadata: Metadata = {
  title: "MIPA Connect (Tema Pendidikan) | Laporan UCD Kelompok 4",
  description:
    "Laporan lengkap User-Centered Design (Bab 1-5 & Penutup) portal akademik FMIPA MIPA Connect — jadwal satu pintu, tracking surat, kuota dospem, Locked Exam & tiket fasilitas tendik.",
};

export default function MipaConnectProjectPage() {
  return <ProjectReportView report={MIPA_CONNECT_REPORT} />;
}
