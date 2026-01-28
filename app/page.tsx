"use client";

import Image from "next/image";
import { useState } from "react";

// Types for projects
interface WebProject {
  id: number;
  title: string;
  year: string;
  description: string;
  tech: string[];
  framework: string;
  database: string;
}

interface MobileProject {
  id: number;
  title: string;
  year: string;
  description: string;
  tech: string[];
  framework: string;
  platform: string;
}

// Portfolio project data extracted from your portfolio documents
const webProjects: WebProject[] = [
  {
    id: 1,
    title: "Gadaiku Admin",
    year: "Current",
    description: "Merancang dan memimpin tim teknis pada proses digitalisasi layanan gadai konvensional ke platform digital. Membangun sistem administrasi (CMS) menggunakan Laravel 12 dan React untuk manajemen layanan gadai.",
    tech: ["PHP", "Javascript", "Typescript"],
    framework: "Laravel, React",
    database: "PostgreSQL",
  },
  {
    id: 2,
    title: "Sosio Apps Admin",
    year: "2024",
    description: "Membangun dan mengelola infrastruktur backend menggunakan Laravel 10 untuk mendukung ekosistem SOSIO. Mengintegrasikan arsitektur microservices dengan Python (Flask) untuk analisis sentimen dan layanan Golang untuk klasifikasi pesan.",
    tech: ["PHP", "Go", "Python"],
    framework: "Laravel, Flask",
    database: "MySQL",
  },
  {
    id: 3,
    title: "HRMS (Human Capital System)",
    year: "2023",
    description: "Aplikasi perangkat lunak yang membantu organisasi mengelola semua fungsi HR mulai dari perekrutan dan orientasi hingga pensiun. Termasuk fitur penggajian karyawan beserta perhitungan PPh 21.",
    tech: ["PHP", "Laravel"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 4,
    title: "Pincetar",
    year: "2023",
    description: "Sistem yang digunakan di BPR Jatim atau Bank UMKM Jatim untuk mengelola data pengajuan pinjaman dari nasabah. Termasuk proses perhitungan skor dan approval untuk setiap pengajuan.",
    tech: ["PHP", "Laravel"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 5,
    title: "Datawarehouse (DWH)",
    year: "2023",
    description: "Sistem turunan dari Pincetar untuk mengelola pengajuan kredit KKB (Kredit Kendaraan Bermotor). Terdapat fitur asuransi dengan alur registrasi, pengajuan klaim, pembayaran premi hingga pembatalan.",
    tech: ["PHP", "Laravel"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 6,
    title: "Sistem Akuntansi",
    year: "2023",
    description: "Sistem akuntansi untuk mengelola, mencatat, dan melaporkan transaksi keuangan perusahaan. Fitur utama termasuk penulisan jurnal untuk Kas, Bank, dan Memorial serta fitur General Ledger dan laporan keuangan.",
    tech: ["Python", "Django"],
    framework: "Django",
    database: "MySQL",
  },
  {
    id: 7,
    title: "IPM (Indeks Pembangunan Manusia)",
    year: "2021",
    description: "Sistem untuk mengukur capaian pembangunan manusia berdasarkan kualitas hidup. Digunakan oleh Pemprov Jatim untuk mempermudah pendataan serta perhitungan nilai IPM.",
    tech: ["PHP", "Laravel"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 8,
    title: "Si Pantau Balita Backoffice",
    year: "2021",
    description: "Sistem untuk memantau pertumbuhan balita. Memudahkan karyawan puskesmas melakukan monitoring data yang telah diinputkan melalui sistem berbasis mobile.",
    tech: ["PHP", "Laravel"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 9,
    title: "Backoffice Pengajuan Pinjaman",
    year: "2020",
    description: "Admin panel berbasis website untuk mengelola data-data pengajuan pinjaman dari calon nasabah.",
    tech: ["PHP", "Laravel"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 10,
    title: "POS Apotek",
    year: "2019",
    description: "Sistem Point of Sale untuk apotek yang berada di Kabupaten Bondowoso Provinsi Jawa Timur. Memberikan kemudahan untuk apoteker dalam manajemen stok obat dan transaksi.",
    tech: ["PHP", "CodeIgniter 3"],
    framework: "CodeIgniter 3",
    database: "MySQL",
  },
  {
    id: 11,
    title: "Tapelabu",
    year: "2019",
    description: "Aplikasi berbasis website yang berfungsi sebagai pengingat/reminder ibu hamil untuk meminum obat. Pengingat dikirimkan ke masing-masing pasien menggunakan Whatsapp secara otomatis.",
    tech: ["PHP", "Laravel", "Node.js"],
    framework: "Laravel",
    database: "MySQL",
  },
];

const mobileProjects: MobileProject[] = [
  {
    id: 1,
    title: "Sosio Apps",
    year: "2024",
    description: "Mengembangkan dan mengoptimalkan aplikasi mobile SOSIO untuk manajemen stakeholder yang efisien. Bertanggung jawab dalam implementasi fitur Komunikasi dan Site Tension untuk monitoring aktivitas secara real-time.",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "iOS & Android",
  },
  {
    id: 2,
    title: "Go-Shuttle",
    year: "2022",
    description: "Aplikasi yang memudahkan pengguna untuk melakukan pemesanan tiket travel. Aplikasi ini digunakan oleh perusahaan Go-Shuttle yang terletak di Kota Bandung.",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "iOS & Android",
  },
  {
    id: 3,
    title: "SI GABAN BPBD Bondowoso",
    year: "2021",
    description: "Aplikasi mitigasi kebencanaan yang fokus pada platform mobile. Masyarakat dapat mendapatkan informasi mengenai kebencanaan dan melaporkan kejadian bencana alam kepada BPBD Bondowoso.",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "Google Play",
  },
  {
    id: 4,
    title: "Finandly",
    year: "2021",
    description: "Aplikasi mobile untuk setiap individu melakukan mencatatan keuangan pribadi. Juga terdapat fitur untuk mencapai target/goals dari tiap individu dan artikel tentang ekonomi.",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "iOS & Android",
  },
  {
    id: 5,
    title: "Si Pantau Balita",
    year: "2021",
    description: "Sistem android untuk masyarakat melakukan pengecekan status gizi pada balita. Menggunakan metode perhitungan forward chaining untuk melakukan proses pendeteksian status gizi.",
    tech: ["Java", "Android"],
    framework: "Native Java",
    platform: "Android",
  },
  {
    id: 6,
    title: "Pengajuan Kredit BPR",
    year: "2020",
    description: "Aplikasi yang memudahkan nasabah dari Bank UMKM Jatim yang ingin melakukan pengajuan kredit secara online. Yaitu dengan hanya menggunakan sebuah handphone pengguna sudah bisa melakukan pinjaman.",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "iOS & Android",
  },
  {
    id: 7,
    title: "Gianesia",
    year: "2020",
    description: "Aplikasi untuk membantu kita melakukan meditasi. Di dalam aplikasi ini terdapat audio pendukung untuk pengguna yang ingin bermeditasi tapi sulit untuk melakukannya.",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "iOS & Android",
  },
  {
    id: 8,
    title: "BCD19",
    year: "2020",
    description: "Aplikasi Android yang berfungsi sebagai penyedia informasi terbaru tentang Covid yang berada di Kabupaten Bondowoso. Digunakan oleh DINKES Bondowoso untuk update mengenai data covid19.",
    tech: ["Java", "Android"],
    framework: "Native Java",
    platform: "Android",
  },
  {
    id: 9,
    title: "Griya Child",
    year: "2020",
    description: "Aplikasi untuk mendeteksi tumbuh kembang anak yang disertai dengan stimulasi dan intervensi. Aplikasi ini berguna untuk mengecek status gizi anak dan melihat riwayat tumbuh kembang anak.",
    tech: ["Java", "Android"],
    framework: "Native Java",
    platform: "Google Play",
  },
];

// Project Detail Dialog Component
function ProjectDialog({
  project,
  type,
  isOpen,
  onClose,
}: {
  project: WebProject | MobileProject | null;
  type: "web" | "mobile";
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen || !project) return null;

  const isWeb = type === "web";
  const webProject = project as WebProject;
  const mobileProject = project as MobileProject;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Dialog */}
      <div
        className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header gradient */}
        <div
          className={`h-2 ${
            isWeb
              ? "bg-gradient-to-r from-[#c2410c] to-orange-400"
              : "bg-gradient-to-r from-blue-500 to-cyan-400"
          }`}
        />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors z-10"
        >
          <span className="material-icons-outlined text-stone-600">close</span>
        </button>

        {/* Content */}
        <div className="p-8 overflow-y-auto max-h-[calc(90vh-8px)]">
          {/* Title and Year */}
          <div className="flex items-start gap-4 mb-6">
            <div
              className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                isWeb
                  ? "bg-orange-100 text-[#c2410c]"
                  : "bg-blue-100 text-blue-600"
              }`}
            >
              <span className="material-icons-outlined text-2xl">
                {isWeb ? "dns" : "smartphone"}
              </span>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-stone-900">
                {project.title}
              </h2>
              <span
                className={`inline-block mt-2 text-sm font-semibold px-3 py-1 rounded-full ${
                  isWeb
                    ? "bg-orange-50 text-[#c2410c]"
                    : "bg-blue-50 text-blue-600"
                }`}
              >
                {project.year}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-2">
              Description
            </h3>
            <p className="text-stone-700 text-lg leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Technical Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-stone-50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-2">
                Framework
              </h3>
              <p className="text-stone-900 font-medium">{project.framework}</p>
            </div>
            <div className="bg-stone-50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-2">
                {isWeb ? "Database" : "Platform"}
              </h3>
              <p className="text-stone-900 font-medium">
                {isWeb ? webProject.database : mobileProject.platform}
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-3">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, idx) => (
                <span
                  key={idx}
                  className={`px-4 py-2 rounded-lg font-medium ${
                    isWeb
                      ? "bg-orange-50 text-[#c2410c]"
                      : "bg-blue-50 text-blue-600"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Gallery Preview Dialog Component
function GalleryDialog({
  currentPage,
  isOpen,
  onClose,
  onPrev,
  onNext,
  onGoToPage,
}: {
  currentPage: number | null;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onGoToPage: (page: number) => void;
}) {
  if (!isOpen || currentPage === null) return null;

  const totalPages = 12;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* Dialog Container */}
      <div
        className="relative max-w-5xl w-full max-h-[95vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
              <span className="text-white font-medium">
                Page {currentPage} <span className="text-white/60">of {totalPages}</span>
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 flex items-center justify-center transition-colors border border-white/20"
          >
            <span className="material-icons-outlined text-white text-2xl">close</span>
          </button>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 flex items-center justify-center transition-all border border-white/20 group"
        >
          <span className="material-icons-outlined text-white text-3xl group-hover:-translate-x-1 transition-transform">
            chevron_left
          </span>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 flex items-center justify-center transition-all border border-white/20 group"
        >
          <span className="material-icons-outlined text-white text-3xl group-hover:translate-x-1 transition-transform">
            chevron_right
          </span>
        </button>

        {/* Image */}
        <div className="relative w-full flex items-center justify-center overflow-hidden rounded-2xl shadow-2xl">
          <Image
            alt={`Portfolio Page ${currentPage}`}
            src={`/portfolio/new-portfolio-id_page-${String(currentPage).padStart(4, "0")}.webp`}
            width={800}
            height={1131}
            className="max-h-[85vh] w-auto object-contain rounded-2xl"
            priority
          />
        </div>

        {/* Thumbnail Navigation */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
          <div className="flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
              <button
                key={num}
                onClick={(e) => {
                  e.stopPropagation();
                  onGoToPage(num);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  num === currentPage
                    ? "bg-white w-6"
                    : "bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<
    WebProject | MobileProject | null
  >(null);
  const [projectType, setProjectType] = useState<"web" | "mobile">("web");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Gallery state
  const [galleryPage, setGalleryPage] = useState<number | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const openProjectDialog = (
    project: WebProject | MobileProject,
    type: "web" | "mobile"
  ) => {
    setSelectedProject(project);
    setProjectType(type);
    setIsDialogOpen(true);
  };

  const closeProjectDialog = () => {
    setIsDialogOpen(false);
    setSelectedProject(null);
  };

  // Gallery handlers
  const openGallery = (page: number) => {
    setGalleryPage(page);
    setIsGalleryOpen(true);
  };

  const closeGallery = () => {
    setIsGalleryOpen(false);
    setGalleryPage(null);
  };

  const prevGalleryPage = () => {
    if (galleryPage !== null) {
      setGalleryPage(galleryPage === 1 ? 12 : galleryPage - 1);
    }
  };

  const nextGalleryPage = () => {
    if (galleryPage !== null) {
      setGalleryPage(galleryPage === 12 ? 1 : galleryPage + 1);
    }
  };

  return (
    <div className="bg-[#fff7ed] text-stone-800 antialiased">
      {/* Project Detail Dialog */}
      <ProjectDialog
        project={selectedProject}
        type={projectType}
        isOpen={isDialogOpen}
        onClose={closeProjectDialog}
      />

      {/* Gallery Preview Dialog */}
      <GalleryDialog
        currentPage={galleryPage}
        isOpen={isGalleryOpen}
        onClose={closeGallery}
        onPrev={prevGalleryPage}
        onNext={nextGalleryPage}
        onGoToPage={(page) => setGalleryPage(page)}
      />

      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-stone-700 to-stone-900">
                M<span className="text-[#c2410c]"> Khalil </span>Z
              </span>
            </div>
            <div className="hidden md:flex space-x-8 items-center">
              <a
                className="text-stone-600 hover:text-[#c2410c] font-medium transition-colors"
                href="#skills"
              >
                Skills
              </a>
              <a
                className="text-stone-600 hover:text-[#c2410c] font-medium transition-colors"
                href="#web-projects"
              >
                Web Projects
              </a>
              <a
                className="text-stone-600 hover:text-[#c2410c] font-medium transition-colors"
                href="#mobile-projects"
              >
                Mobile Projects
              </a>
              <a
                className="text-stone-600 hover:text-[#c2410c] font-medium transition-colors"
                href="#about"
              >
                About
              </a>
              <a
                className="px-4 py-2 rounded-full bg-[#c2410c] text-white font-medium hover:bg-orange-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                href="#contact"
              >
                Contact Me
              </a>
            </div>
            <div className="md:hidden flex items-center">
              <button className="text-stone-600 hover:text-[#c2410c] focus:outline-none">
                <span className="material-icons-outlined text-2xl">menu</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <header className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#fdba74]/30 rounded-full blur-3xl"></div>
          <div className="absolute top-40 -left-20 w-72 h-72 bg-orange-200/40 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-orange-100/50 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
          <div className="mb-8 relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#c2410c] to-[#fdba74] rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <Image
                alt="Profile Picture"
                className="w-full h-full object-cover"
                src="/profil.webp"
                width={160}
                height={160}
                priority
              />
            </div>
          </div>
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-sm font-medium text-stone-600 mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
            Available for freelance projects
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-center">
            <span className="block text-stone-900">Backend &amp; Mobile</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c2410c] to-orange-500">
              Developer
            </span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-stone-600 text-center">
            I architect scalable backends with{" "}
            <span className="text-stone-900 font-semibold">Laravel</span> and
            build native mobile experiences using{" "}
            <span className="text-stone-900 font-semibold">Flutter</span>.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <a
              className="px-8 py-3.5 rounded-lg bg-[#c2410c] text-white font-bold text-lg hover:bg-orange-700 transition-all shadow-lg shadow-orange-500/30"
              href="#web-projects"
            >
              View My Work
            </a>
            <a
              className="px-8 py-3.5 rounded-lg bg-white border border-stone-200 text-stone-700 font-bold text-lg hover:bg-orange-50 transition-all"
              href="#contact"
            >
              Contact Me
            </a>
          </div>
        </div>
      </header>

      {/* Skills Section */}
      <section
        className="py-20 bg-white border-y border-orange-100"
        id="skills"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-stone-900">
              Technical Expertise
            </h2>
            <p className="mt-4 text-stone-600">
              Core technologies I use to build robust solutions.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {/* Laravel */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-red-100 flex items-center justify-center mb-4 text-red-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">dns</span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Laravel</h3>
              <p className="text-sm text-stone-600">
                Expert in building RESTful APIs, Eloquent ORM, and scalable PHP
                backends. 11+ projects delivered.
              </p>
            </div>
            {/* Django */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-emerald-100 flex items-center justify-center mb-4 text-emerald-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  terminal
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Django</h3>
              <p className="text-sm text-stone-600">
                Python-based development with MVT architecture and Django ORM for complex
                accounting systems.
              </p>
            </div>
            {/* Native Java */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-orange-100 flex items-center justify-center mb-4 text-orange-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  android
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">
                Native Java
              </h3>
              <p className="text-sm text-stone-600">
                Deep knowledge of Android SDK with 3+ apps published including
                Griya Child on Google Play.
              </p>
            </div>
            {/* Flutter */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-blue-100 flex items-center justify-center mb-4 text-blue-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  smartphone
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Flutter</h3>
              <p className="text-sm text-stone-600">
                Cross-platform mobile apps with beautiful UIs. 6+ Flutter apps
                including Sosio Apps and Go-Shuttle.
              </p>
            </div>
            {/* MySQL */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-sky-100 flex items-center justify-center mb-4 text-sky-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  storage
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">MySQL</h3>
              <p className="text-sm text-stone-600">
                Relational database management with query optimization, indexing,
                and data modeling expertise.
              </p>
            </div>
            {/* PostgreSQL */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-indigo-100 flex items-center justify-center mb-4 text-indigo-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  table_chart
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">PostgreSQL</h3>
              <p className="text-sm text-stone-600">
                Advanced PostgreSQL features including JSON support, complex queries,
                and high-performance databases.
              </p>
            </div>
            {/* Web Deployment */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-teal-100 flex items-center justify-center mb-4 text-teal-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  cloud_upload
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Web Deployment</h3>
              <p className="text-sm text-stone-600">
                Server configuration, CI/CD pipelines, and deployment to VPS,
                shared hosting, and cloud platforms.
              </p>
            </div>
            {/* Docker */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-cyan-100 flex items-center justify-center mb-4 text-cyan-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  inventory_2
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Docker</h3>
              <p className="text-sm text-stone-600">
                Basic containerization with Docker and Docker Compose for
                development and deployment environments.
              </p>
            </div>
            {/* Play Store Deployment */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-green-100 flex items-center justify-center mb-4 text-green-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  shop
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">Play Store</h3>
              <p className="text-sm text-stone-600">
                Android app publishing including signing, listing optimization,
                and release management on Google Play.
              </p>
            </div>
            {/* App Store Deployment */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center mb-4 text-gray-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  apple
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">App Store</h3>
              <p className="text-sm text-stone-600">
                iOS app submission process including App Store Connect, TestFlight,
                and App Review guidelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Web Projects Section */}
      <section className="py-20 bg-[#fff7ed]" id="web-projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-stone-900">
                Web Projects
              </h2>
              <p className="mt-2 text-stone-600">
                Backend systems & admin panels built with Laravel, Django, and more.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-stone-500">
              <span className="material-icons-outlined text-lg">view_list</span>
              {webProjects.length} Projects
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {webProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => openProjectDialog(project, "web")}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-orange-100 cursor-pointer hover:-translate-y-1"
              >
                <div className="relative h-3 bg-gradient-to-r from-[#c2410c] to-orange-400"></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-stone-900 group-hover:text-[#c2410c] transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-semibold px-2 py-1 bg-orange-50 text-[#c2410c] rounded">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-stone-600 text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="border-t border-orange-100 pt-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-stone-500">
                        <span className="material-icons-outlined text-sm">code</span>
                        <span className="font-medium">{project.framework}</span>
                      </div>
                      <span className="text-xs text-[#c2410c] font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        View Details
                        <span className="material-icons-outlined text-sm">arrow_forward</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-medium text-stone-500 mt-3">
                      {project.tech.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-orange-50 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Projects Section */}
      <section className="py-20 bg-white border-y border-orange-100" id="mobile-projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-stone-900">
                Mobile Projects
              </h2>
              <p className="mt-2 text-stone-600">
                Cross-platform & native mobile apps built with Flutter and Java.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-stone-500">
              <span className="material-icons-outlined text-lg">smartphone</span>
              {mobileProjects.length} Apps
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mobileProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => openProjectDialog(project, "mobile")}
                className="bg-orange-50/50 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-orange-100 cursor-pointer hover:-translate-y-1"
              >
                <div className="relative h-3 bg-gradient-to-r from-blue-500 to-cyan-400"></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-stone-900 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-semibold px-2 py-1 bg-blue-50 text-blue-600 rounded">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-stone-600 text-sm mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="border-t border-orange-100 pt-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-stone-500">
                        <span className="material-icons-outlined text-sm">phone_android</span>
                        <span className="font-medium">{project.platform}</span>
                      </div>
                      <span className="text-xs text-blue-600 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        View Details
                        <span className="material-icons-outlined text-sm">arrow_forward</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-medium text-stone-500 mt-3">
                      {project.tech.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-blue-50 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Gallery Section */}
      <section className="py-24 bg-gradient-to-b from-[#fff7ed] via-orange-50 to-[#fff7ed] relative overflow-hidden" id="portfolio-gallery">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-orange-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#fdba74]/20 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-100/40 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-sm border border-orange-200 text-sm font-medium text-[#c2410c] mb-4 shadow-sm">
              <span className="material-icons-outlined text-lg mr-2">photo_library</span>
              Complete Documentation
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-stone-900 mb-4">
              Portfolio <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c2410c] to-orange-500">Gallery</span>
            </h2>
            <p className="mt-4 text-lg text-stone-600 max-w-2xl mx-auto">
              Browse through my detailed project documentation showcasing the complete journey from concept to deployment.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
              <div
                key={num}
                onClick={() => openGallery(num)}
                className="group relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    alt={`Portfolio Page ${num}`}
                    src={`/portfolio/new-portfolio-id_page-${String(num).padStart(4, "0")}.webp`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                    {/* View Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 delay-100 border border-white/30">
                        <span className="material-icons-outlined text-white text-2xl">zoom_in</span>
                      </div>
                    </div>
                    {/* Page Info */}
                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-white/70 text-xs uppercase tracking-wider">Documentation</span>
                          <p className="text-white font-semibold text-lg">Page {num}</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                          <span className="material-icons-outlined text-white text-sm">arrow_forward</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Card Footer */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#c2410c] to-orange-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <p className="text-stone-500 mb-4">Want to see more of my work?</p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-orange-200 text-[#c2410c] font-semibold hover:bg-[#c2410c] hover:text-white hover:border-[#c2410c] transition-all duration-300 shadow-sm hover:shadow-lg"
            >
              <span className="material-icons-outlined text-lg">mail</span>
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white border-y border-orange-100" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div className="relative mb-10 lg:mb-0">
              <div className="aspect-w-4 aspect-h-3 rounded-2xl overflow-hidden bg-stone-200 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                <Image
                  alt="Developer Workspace"
                  className="object-cover w-full h-full"
                  src="/versatility.webp"
                  width={600}
                  height={450}
                />
              </div>
              <div className="absolute -z-10 top-4 -right-4 w-full h-full rounded-2xl border-2 border-[#c2410c]/30"></div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-stone-900 mb-6">
                Versatility is my Superpower
              </h2>
              <div className="space-y-4 text-stone-600 text-lg">
                <p>
                  My journey began with diving into <strong className="text-[#c2410c]">Native Java</strong>, which shaped my deep understanding of mobile application performance. As technology evolved, I focused my expertise on backend architecture, with a primary specialization in the PHP ecosystem <strong className="text-[#c2410c]">(Laravel)</strong>.
                </p>
                <p>
                  However, I am not just a single-language developer. I have the technical flexibility (polyglot) to adapt to using <strong className="text-[#c2410c]">Django</strong>, <strong className="text-[#c2410c]">Node.js</strong>, or <strong className="text-[#c2410c]">Golang</strong> as needed for each project. Now, I bridge that robust backend logic with <strong className="text-[#c2410c]">Flutter</strong>, creating seamless and responsive cross-platform applications. In addition, I sometimes use <strong className="text-[#c2410c]">React</strong> as the front end.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-[#c2410c]">
                  <span className="block text-2xl font-bold text-stone-900">
                    5+
                  </span>
                  <span className="text-sm text-stone-500">
                    Years Experience
                  </span>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-stone-500">
                  <span className="block text-2xl font-bold text-stone-900">
                    20+
                  </span>
                  <span className="text-sm text-stone-500">
                    Projects Delivered
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        className="py-24 bg-[#fff7ed] relative overflow-hidden"
        id="contact"
      >
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[800px] h-[800px] bg-[#c2410c]/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold text-stone-900 mb-6">
            Let&apos;s Build Something Amazing
          </h2>
          <p className="text-xl text-stone-600 mb-10 max-w-2xl mx-auto">
            I&apos;m currently open to new opportunities. Whether you have a
            question or just want to say hi, I&apos;ll try my best to get back
            to you!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <a
              className="inline-flex justify-center items-center px-8 py-4 rounded-lg bg-[#c2410c] text-white font-bold text-lg hover:bg-orange-700 transition-all shadow-lg hover:shadow-orange-500/40"
              href="mailto:mkhalil26122000@gmail.com"
            >
              <span className="material-icons-outlined mr-2">email</span>
              Send an Email
            </a>
          </div>
          <div className="border-t border-stone-200 pt-10">
            <p className="text-sm text-stone-500 mb-6">CONNECT WITH ME</p>
            <div className="flex justify-center gap-6">
              <a
                className="text-stone-400 hover:text-[#c2410c] transition-colors"
                href="http://github.com/oong26"
                target="_blank"
              >
                <span className="sr-only">GitHub</span>
                <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    fillRule="evenodd"
                  ></path>
                </svg>
              </a>
              <a
                className="text-stone-400 hover:text-blue-500 transition-colors"
                href="https://www.linkedin.com/in/muhammad-khalil-zhillullah-527a03172"
                target="_blank"
              >
                <span className="sr-only">LinkedIn</span>
                <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    clipRule="evenodd"
                    d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
                    fillRule="evenodd"
                  ></path>
                </svg>
              </a>
              <a
                className="text-stone-400 hover:text-pink-500 transition-colors"
                href="https://www.instagram.com/ongsky.26"
                target="_blank"
              >
                <span className="sr-only">Instagram</span>
                <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-orange-50 py-8 border-t border-orange-200">
        <div className="max-w-7xl mx-auto px-4 text-center text-stone-500 text-sm">
          <p>© 2026 Developer Portfolio - Muhammad Khalil Zhillullah</p>
        </div>
      </footer>
    </div>
  );
}
