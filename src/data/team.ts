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
  course: "Desain UI/UX · Pendidikan Teknik Informatika",
  university: "Universitas Negeri Malang",
  lecturer: "Shofiyah Al Idrus, M.Kom.",
  email: "kelompok4.uiux@um.ac.id",
  repoUrl: "https://github.com/RayhanNajib/designverse-4",
  figmaMuatinUrl:
    "https://www.figma.com/proto/27vPMqE2WHDmyAxaqYftL6/MUATIN?page-id=136%3A2&node-id=138-2&starting-point-node-id=138%3A2",
  figmaMuatinDesignUrl:
    "https://www.figma.com/design/27vPMqE2WHDmyAxaqYftL6/MUATIN",
  figmaMuatinDesktopProtoUrl:
    "https://www.figma.com/proto/27vPMqE2WHDmyAxaqYftL6/MUATIN?page-id=136%3A2&node-id=215-457&starting-point-node-id=215%3A457",
  figmaMipaDesignUrl:
    "https://www.figma.com/design/bUTR72oJgJ6G7YmZ3qM2dd",
  figmaMipaMobileProtoUrl:
    "https://www.figma.com/proto/bUTR72oJgJ6G7YmZ3qM2dd?page-id=1%3A9&node-id=43-155&starting-point-node-id=43%3A155",
  figmaMipaDesktopProtoUrl:
    "https://www.figma.com/proto/bUTR72oJgJ6G7YmZ3qM2dd?page-id=1%3A9&node-id=44-800&starting-point-node-id=44%3A800",
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "najib",
    nim: "NIM. 240533600012",
    name: "MUHAMMAD RAYHAN NAJIB",
    shortName: "Rayhan Najib",
    role: "Lead Frontend & Algoritma",
    focus:
      "Arsitektur Next.js, wawancara responden Fisika FMIPA (Rauli), penyusunan user flow dual-loop, dan pengkodean simulasi interaktif.",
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
      "Wawancara responden logistik & FMIPA (Arkan), sintesis Affinity Diagram, penyusunan Point of View (POV), dan rumusan How Might We.",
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
      "Perancangan sitemap hierarkis, struktur state error & cache pemesanan pickup, serta alur pelacakan disposisi surat dan ruang laboratorium.",
    portrait: "/images/portrait-hafidz.jpg",
    accentBg: "#EFF6FF",
  },
  {
    id: "fahmi",
    nim: "NIM. 240533603388",
    name: "MUHAMMAD ALI FAHMI",
    shortName: "Ali Fahmi",
    role: "UI Designer & Usability Tester",
    focus:
      "Penyusunan Design System (Primer vs Sekunder), wireframe iPhone 14 dengan safe-area notch 48px, serta audit iterasi Before-After.",
    portrait: "/images/portrait-fahmi.svg",
    accentBg: "#FEF3C7",
  },
];

export const PORTFOLIO_INSPIRATIONS = [
  {
    name: "Victor Eke",
    pattern: "Bento grid terstruktur, tipografi editorial kontras tinggi, hierarki proyek rapi",
  },
  {
    name: "Usman Sabuwala",
    pattern: "Koreografi scroll Framer Motion responsif & kartu interaktif modern",
  },
  {
    name: "Braydon Coyer",
    pattern: "Garis grid arsitektural halus, narasi studi kasus berbab, profil human-centric",
  },
];
