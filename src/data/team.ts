export interface TeamMember {
  id: string;
  nim: string;
  name: string;
  shortName: string;
  role: string;
  focus: string;
  portrait: string;
  accentBg: string;
  githubHandle?: string;
}

export const COURSE_META = {
  groupName: "Kelompok 4",
  studioBrand: "DesignVerse-4",
  course: "Desain UI/UX · S1 Pendidikan Teknik Informatika",
  university: "Universitas Negeri Malang",
  lecturer: "Shofiyah Al Idrus, S.Pd., M.Pd.",
  planningScopeBadge: "Ruang Lingkup: Perencanaan UCD & Prototipe Hi-Fi Siap Uji",
  email: "kelompok4.uiux@um.ac.id",
  repoUrl: "https://github.com/RayhanNajib/designverse-4",
  figmaMuatinUrl:
    "https://www.figma.com/proto/27vPMqE2WHDmyAxaqYftL6/MUATIN?page-id=136%3A2&node-id=138-2&starting-point-node-id=138%3A2",
  figmaMuatinDesignUrl:
    "https://www.figma.com/design/27vPMqE2WHDmyAxaqYftL6/MUATIN",
  figmaMuatinDesktopProtoUrl:
    "https://www.figma.com/proto/27vPMqE2WHDmyAxaqYftL6/MUATIN?page-id=262%3A486&node-id=262-487&starting-point-node-id=262%3A487&scaling=scale-down&content-scaling=fixed&device-frame=false",
  figmaMipaDesignUrl:
    "https://www.figma.com/design/bUTR72oJgJ6G7YmZ3qM2dd",
  figmaMipaMobileProtoUrl:
    "https://www.figma.com/proto/bUTR72oJgJ6G7YmZ3qM2dd?page-id=1%3A9&node-id=43-155&starting-point-node-id=43%3A155",
  figmaMipaDesktopProtoUrl:
    "https://www.figma.com/proto/bUTR72oJgJ6G7YmZ3qM2dd?page-id=91%3A983&node-id=91-984&starting-point-node-id=91%3A984&scaling=scale-down&content-scaling=fixed&device-frame=false",
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "najib",
    nim: "NIM. 240533600012",
    name: "MUHAMMAD RAYHAN NAJIB",
    shortName: "Rayhan Najib",
    role: "Lead Frontend & Architecture",
    focus:
      "Arsitektur Next.js, wawancara responden Fisika FMIPA (Rauli), penyusunan user flow look-back, dan prototipe interaktif dual-platform.",
    portrait: "/images/portrait-najib.jpg",
    accentBg: "#FFF7ED",
  },
  {
    id: "lisa",
    nim: "NIM. 240533607743",
    name: "LISA RUKMANA NUR INDRIANA",
    shortName: "Lisa Rukmana",
    role: "Lead UX Researcher",
    focus:
      "Wawancara responden logistik & FMIPA (Arkan), sintesis Affinity Diagram, penyusunan Point of View (POV), How Might We, & Research Question.",
    portrait: "/images/portrait-lisa.jpg",
    accentBg: "#F0FDFA",
  },
  {
    id: "hafidz",
    nim: "NIM. 240533600789",
    name: "HAFIDZ QANDIS FITRAROBI",
    shortName: "Hafidz Qandis",
    role: "Interaction & System Architect",
    focus:
      "Perancangan sitemap hierarkis, arsitektur state error & cache Multi-Order, serta alur pelacakan disposisi surat dan ruang laboratorium.",
    portrait: "/images/portrait-hafidz.jpg",
    accentBg: "#EFF6FF",
  },
  {
    id: "fahmi",
    nim: "NIM. 240533603388",
    name: "MUHAMMAD ALI FAHMI",
    shortName: "Ali Fahmi",
    role: "UI Designer & Design System",
    focus:
      "Penyusunan Design Tokens Primer/Sekunder/Semantik, audit kontras WCAG 2.1/2.2, wireframe safe-area iPhone 14 (48pt), serta rencana uji usability.",
    portrait: "/images/portrait-fahmi.jpg",
    accentBg: "#FEF3C7",
  },
];

export const PORTFOLIO_INSPIRATIONS = [
  {
    name: "Standar Laporan Bu Shofi",
    pattern: "Sistematika Bab 1–5 + Penutup, Design System Primer/Sekunder, & User Flow Look-Back",
  },
  {
    name: "Benchmark ICE9 UM",
    pattern: "Kejujuran batas data & rencana uji, keterlacakan riset-fitur, token eksplisit, & lampiran siap pakai",
  },
  {
    name: "Enterprise UX Skills",
    pattern: "figma-design-skill & ui-ux-pro-max: kontrak Flow Button -> End Goal & audit kontras WCAG",
  },
];
