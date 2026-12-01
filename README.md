# DesignVerse-4 · Portofolio & Laporan UCD Kelompok 4

Portofolio resmi dan dokumentasi laporan metodologi **User-Centered Design (UCD)** Kelompok 4 Program Studi Pendidikan Teknik Informatika, Universitas Negeri Malang (Dosen Pengampu: **Shofiyah Al Idrus, M.Kom.**).

Dibangun menggunakan arsitektur **Next.js (App Router, TypeScript, Tailwind CSS v4, Framer Motion, Lucide Icons)** dengan mode statis (`output: 'export'`) dan **Light Theme** sesuai standar presentasi kelas.

## Daftar Studi Kasus (`Bab 1 - Bab 5 + Penutup`)
1. **Muatin (`/projects/muatin`) — Tema Industri**
   - Layanan angkutan pickup pintu-ke-pintu dengan fitur tawar harga batas wajar, foto & ukuran kapasitas bak, isolasi pelacakan Multi-Order, fallback error pencarian driver (retry + cache lokal), serta mekanisme tolak & banding biaya ekstra.
   - Tautan Figma: https://www.figma.com/design/27vPMqE2WHDmyAxaqYftL6
2. **MIPA Connect (`/projects/mipa-connect`) — Tema Pendidikan**
   - Portal akademik & layanan mahasiswa FMIPA satu pintu (jadwal H-1 terpusat, pelacak disposisi surat & auto-sync pejabat aktif, kuota dosen pembimbing, mode Locked Exam + PhET, dan tiket laporan fasilitas langsung ke tendik). *Desain logo resmi menyusul.*

## Struktur Folder
- `src/app/` — Halaman App Router (`/`, `/projects/muatin`, `/projects/mipa-connect`, serta `icon.svg`)
- `src/components/` — Komponen modular (`Navbar` 3 menu, `HomeShowcase`, `ProjectReportView`, `Logos`, `MotionPrimitives`, `Footer`)
- `src/data/` — Data riset & laporan terstruktur berdasarkan wawancara responden nyata (`team.ts`, `muatin.ts`, `mipaConnect.ts`)
- `public/images/` — Foto profil studio anggota tim Kelompok 4
- `.github/workflows/deploy.yml` — Workflow build & deploy otomatis ke GitHub Pages

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

Untuk build ekspor statis GitHub Pages:
```bash
NEXT_PUBLIC_BASE_PATH=/designverse-4 npm run build
```
