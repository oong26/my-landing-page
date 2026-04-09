"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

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
    description: "Projects.web.1.description",
    tech: ["PHP", "Javascript", "Typescript"],
    framework: "Laravel, React",
    database: "PostgreSQL",
  },
  {
    id: 2,
    title: "Sosio Apps Admin",
    year: "2024",
    description: "Projects.web.2.description",
    tech: ["PHP", "Go", "Python"],
    framework: "Laravel, Flask",
    database: "MySQL",
  },
  {
    id: 3,
    title: "HRMS (Human Capital System)",
    year: "2023",
    description: "Projects.web.3.description",
    tech: ["PHP", "Laravel", "Javascript", "jQuery"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 4,
    title: "Pincetar",
    year: "2023",
    description: "Projects.web.4.description",
    tech: ["PHP", "Laravel", "Javascript", "jQuery"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 5,
    title: "Datawarehouse (DWH)",
    year: "2023",
    description: "Projects.web.5.description",
    tech: ["PHP", "Laravel", "Javascript", "jQuery"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 6,
    title: "Sistem Akuntansi",
    year: "2023",
    description: "Projects.web.6.description",
    tech: ["Python", "Django", "Javascript", "jQuery"],
    framework: "Django",
    database: "MySQL",
  },
  {
    id: 7,
    title: "IPM (Indeks Pembangunan Manusia)",
    year: "2021",
    description: "Projects.web.7.description",
    tech: ["PHP", "Laravel", "Javascript", "jQuery"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 8,
    title: "ERP",
    year: "2021",
    description: "Projects.web.8.description",
    tech: ["PHP", "Laravel", "Javascript", "jQuery"],
    framework: "Laravel",
    database: "PostgreSQL",
  },
  {
    id: 9,
    title: "Si Pantau Balita Backoffice",
    year: "2021",
    description: "Projects.web.9.description",
    tech: ["PHP", "Laravel", "Javascript", "jQuery"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 10,
    title: "Backoffice Pengajuan Pinjaman",
    year: "2020",
    description: "Projects.web.10.description",
    tech: ["PHP", "Laravel", "Javascript", "jQuery"],
    framework: "Laravel",
    database: "MySQL",
  },
  {
    id: 11,
    title: "POS Apotek",
    year: "2019",
    description: "Projects.web.11.description",
    tech: ["PHP", "CodeIgniter 3", "Javascript", "jQuery"],
    framework: "CodeIgniter 3",
    database: "MySQL",
  },
  {
    id: 12,
    title: "Tapelabu",
    year: "2019",
    description: "Projects.web.12.description",
    tech: ["PHP", "Laravel", "Node.js", "Javascript", "jQuery"],
    framework: "Laravel",
    database: "MySQL",
  },
];

const mobileProjects: MobileProject[] = [
  {
    id: 1,
    title: "Sosio Apps",
    year: "2024",
    description: "Projects.mobile.1.description",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "iOS & Android",
  },
  {
    id: 2,
    title: "Go-Shuttle",
    year: "2022",
    description: "Projects.mobile.2.description",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "iOS & Android",
  },
  {
    id: 3,
    title: "SI GABAN BPBD Bondowoso",
    year: "2021",
    description: "Projects.mobile.3.description",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "Google Play",
  },
  {
    id: 4,
    title: "Finandly",
    year: "2021",
    description: "Projects.mobile.4.description",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "iOS & Android",
  },
  {
    id: 5,
    title: "Si Pantau Balita",
    year: "2021",
    description: "Projects.mobile.5.description",
    tech: ["Java", "Android"],
    framework: "Native Java",
    platform: "Android",
  },
  {
    id: 6,
    title: "Pengajuan Kredit BPR",
    year: "2020",
    description: "Projects.mobile.6.description",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "iOS & Android",
  },
  {
    id: 7,
    title: "Gianesia",
    year: "2020",
    description: "Projects.mobile.7.description",
    tech: ["Dart", "Flutter"],
    framework: "Flutter",
    platform: "iOS & Android",
  },
  {
    id: 8,
    title: "BCD19",
    year: "2020",
    description: "Projects.mobile.8.description",
    tech: ["Java", "Android"],
    framework: "Native Java",
    platform: "Android",
  },
  {
    id: 9,
    title: "Griya Child",
    year: "2020",
    description: "Projects.mobile.9.description",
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
  const t = useTranslations('Common');
  const tProjects = useTranslations();
  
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
              {t('description')}
            </h3>
            <p className="text-stone-700 text-lg leading-relaxed">
              {tProjects(project.description)}
            </p>
          </div>

          {/* Technical Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-stone-50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-2">
                {t('framework')}
              </h3>
              <p className="text-stone-900 font-medium">{project.framework}</p>
            </div>
            <div className="bg-stone-50 rounded-xl p-4">
              <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-2">
                {isWeb ? t('database') : t('platform')}
              </h3>
              <p className="text-stone-900 font-medium">
                {isWeb ? webProject.database : mobileProject.platform}
              </p>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-3">
              {t('techStack')}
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
  const t = useTranslations('GalleryDialog');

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
                {t('pageOf', { current: currentPage, total: totalPages })}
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
  const t = useTranslations();
  const tNav = useTranslations('Navigation');
  const tHero = useTranslations('Hero');
  const tSkills = useTranslations('Skills');
  const tWeb = useTranslations('WebProjectsSection');
  const tMobile = useTranslations('MobileProjectsSection');
  const tGallery = useTranslations('PortfolioGallery');
  const tAbout = useTranslations('About');
  const tContact = useTranslations('Contact');
  const tFooter = useTranslations('Footer');
  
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
                {tNav('skills')}
              </a>
              <a
                className="text-stone-600 hover:text-[#c2410c] font-medium transition-colors"
                href="#web-projects"
              >
                {tNav('webProjects')}
              </a>
              <a
                className="text-stone-600 hover:text-[#c2410c] font-medium transition-colors"
                href="#mobile-projects"
              >
                {tNav('mobileProjects')}
              </a>
              <a
                className="text-stone-600 hover:text-[#c2410c] font-medium transition-colors"
                href="#about"
              >
                {tNav('about')}
              </a>
              <a
                className="px-4 py-2 rounded-full bg-[#c2410c] text-white font-medium hover:bg-orange-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                href="#contact"
              >
                {tNav('contact')}
              </a>
              {/* Language Switcher */}
              <div className="flex items-center space-x-2 border-l border-stone-200 pl-4 ml-2">
                <Link href="/" locale="en" className="text-sm font-medium hover:text-[#c2410c] transition-colors">EN</Link>
                <span className="text-stone-300">|</span>
                <Link href="/" locale="id" className="text-sm font-medium hover:text-[#c2410c] transition-colors">ID</Link>
              </div>
            </div>
            <div className="md:hidden flex items-center gap-4">
              <div className="flex items-center space-x-2">
                <Link href="/" locale="en" className="text-sm font-medium hover:text-[#c2410c] transition-colors">EN</Link>
                <span className="text-stone-300">|</span>
                <Link href="/" locale="id" className="text-sm font-medium hover:text-[#c2410c] transition-colors">ID</Link>
              </div>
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
            {tHero('available')}
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-center">
            <span className="block text-stone-900">{tHero('rolePrefix')}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c2410c] to-orange-500">
              {tHero('roleSuffix')}
            </span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-stone-600 text-center"
             dangerouslySetInnerHTML={{
               __html: tHero.raw('description')
                 .replace('<strongLaravel>', '<span class="text-stone-900 font-semibold">')
                 .replace('</strongLaravel>', '</span>')
                 .replace('<strongFlutter>', '<span class="text-stone-900 font-semibold">')
                 .replace('</strongFlutter>', '</span>')
             }}
          />
          <div className="mt-10 flex justify-center gap-4">
            <a
              className="px-8 py-3.5 rounded-lg bg-[#c2410c] text-white font-bold text-lg hover:bg-orange-700 transition-all shadow-lg shadow-orange-500/30"
              href="#web-projects"
            >
              {tHero('viewWork')}
            </a>
            <a
              className="px-8 py-3.5 rounded-lg bg-white border border-stone-200 text-stone-700 font-bold text-lg hover:bg-orange-50 transition-all"
              href="#contact"
            >
              {tHero('contactMe')}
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
              {tSkills('title')}
            </h2>
            <p className="mt-4 text-stone-600">
              {tSkills('subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {/* Laravel */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-red-100 flex items-center justify-center mb-4 text-red-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">dns</span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">{tSkills('laravel.title')}</h3>
              <p className="text-sm text-stone-600">
                {tSkills('laravel.desc')}
              </p>
            </div>
            {/* Django */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-emerald-100 flex items-center justify-center mb-4 text-emerald-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  terminal
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">{tSkills('django.title')}</h3>
              <p className="text-sm text-stone-600">
                {tSkills('django.desc')}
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
                {tSkills('nativeJava.title')}
              </h3>
              <p className="text-sm text-stone-600">
                {tSkills('nativeJava.desc')}
              </p>
            </div>
            {/* Flutter */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-blue-100 flex items-center justify-center mb-4 text-blue-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  smartphone
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">{tSkills('flutter.title')}</h3>
              <p className="text-sm text-stone-600">
                {tSkills('flutter.desc')}
              </p>
            </div>
            {/* MySQL */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-sky-100 flex items-center justify-center mb-4 text-sky-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  storage
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">{tSkills('mysql.title')}</h3>
              <p className="text-sm text-stone-600">
                 {tSkills('mysql.desc')}
              </p>
            </div>
            {/* PostgreSQL */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-indigo-100 flex items-center justify-center mb-4 text-indigo-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  table_chart
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">{tSkills('postgresql.title')}</h3>
              <p className="text-sm text-stone-600">
                 {tSkills('postgresql.desc')}
              </p>
            </div>
            {/* Web Deployment */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-teal-100 flex items-center justify-center mb-4 text-teal-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  cloud_upload
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">{tSkills('webDeployment.title')}</h3>
              <p className="text-sm text-stone-600">
                 {tSkills('webDeployment.desc')}
              </p>
            </div>
            {/* Docker */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-cyan-100 flex items-center justify-center mb-4 text-cyan-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  inventory_2
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">{tSkills('docker.title')}</h3>
              <p className="text-sm text-stone-600">
                 {tSkills('docker.desc')}
              </p>
            </div>
            {/* Play Store Deployment */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-green-100 flex items-center justify-center mb-4 text-green-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  shop
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">{tSkills('playStore.title')}</h3>
              <p className="text-sm text-stone-600">
                 {tSkills('playStore.desc')}
              </p>
            </div>
            {/* App Store Deployment */}
            <div className="group p-6 bg-orange-50/50 rounded-xl border border-orange-100 hover:border-[#c2410c] transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/5">
              <div className="w-14 h-14 rounded-lg bg-gray-100 flex items-center justify-center mb-4 text-gray-600 group-hover:scale-110 transition-transform">
                <span className="material-icons-outlined text-3xl">
                  apple
                </span>
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-2">{tSkills('appStore.title')}</h3>
              <p className="text-sm text-stone-600">
                 {tSkills('appStore.desc')}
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
                {tWeb('title')}
              </h2>
              <p className="mt-2 text-stone-600">
                {tWeb('subtitle')}
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-stone-500">
              <span className="material-icons-outlined text-lg">view_list</span>
              {tWeb('projectsCount', { count: webProjects.length })}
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
                    {t(project.description)}
                  </p>
                  <div className="border-t border-orange-100 pt-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-stone-500">
                        <span className="material-icons-outlined text-sm">code</span>
                        <span className="font-medium">{project.framework}</span>
                      </div>
                      <span className="text-xs text-[#c2410c] font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        {t('Common.viewDetails')}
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
                {tMobile('title')}
              </h2>
              <p className="mt-2 text-stone-600">
                {tMobile('subtitle')}
              </p>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-stone-500">
              <span className="material-icons-outlined text-lg">smartphone</span>
              {tMobile('appsCount', { count: mobileProjects.length })}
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
                    {t(project.description)}
                  </p>
                  <div className="border-t border-orange-100 pt-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-stone-500">
                        <span className="material-icons-outlined text-sm">phone_android</span>
                        <span className="font-medium">{project.platform}</span>
                      </div>
                      <span className="text-xs text-blue-600 font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                        {t('Common.viewDetails')}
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
              {tGallery('badge')}
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-stone-900 mb-4">
              {tGallery('titlePrefix')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c2410c] to-orange-500">{tGallery('titleSuffix')}</span>
            </h2>
            <p className="mt-4 text-lg text-stone-600 max-w-2xl mx-auto">
              {tGallery('description')}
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
                          <span className="text-white/70 text-xs uppercase tracking-wider">{tGallery('documentation')}</span>
                          <p className="text-white font-semibold text-lg">{tGallery('page', { num })}</p>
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
            <p className="text-stone-500 mb-4">{tGallery('wantMore')}</p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-orange-200 text-[#c2410c] font-semibold hover:bg-[#c2410c] hover:text-white hover:border-[#c2410c] transition-all duration-300 shadow-sm hover:shadow-lg"
            >
              <span className="material-icons-outlined text-lg">mail</span>
              {tGallery('getInTouch')}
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
                {tAbout('title')}
              </h2>
              <div className="space-y-4 text-stone-600 text-lg">
                <p>
                  {tAbout.rich('p1', {
                    strongJava: (chunks) => <strong className="text-[#c2410c]">{chunks}</strong>,
                    strongLaravel: (chunks) => <strong className="text-[#c2410c]">{chunks}</strong>
                  })}
                </p>
                <p>
                  {tAbout.rich('p2', {
                    strongDjango: (chunks) => <strong className="text-[#c2410c]">{chunks}</strong>,
                    strongNode: (chunks) => <strong className="text-[#c2410c]">{chunks}</strong>,
                    strongGolang: (chunks) => <strong className="text-[#c2410c]">{chunks}</strong>,
                    strongFlutter: (chunks) => <strong className="text-[#c2410c]">{chunks}</strong>,
                    strongReact: (chunks) => <strong className="text-[#c2410c]">{chunks}</strong>
                  })}
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-[#c2410c]">
                  <span className="block text-2xl font-bold text-stone-900">
                    {tAbout('yearsExp')}
                  </span>
                  <span className="text-sm text-stone-500">
                    {tAbout('yearsExpLabel')}
                  </span>
                </div>
                <div className="p-4 bg-orange-50 rounded-lg border-l-4 border-stone-500">
                  <span className="block text-2xl font-bold text-stone-900">
                    {tAbout('projectsDelivered')}
                  </span>
                  <span className="text-sm text-stone-500">
                    {tAbout('projectsDeliveredLabel')}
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
            {tContact('title')}
          </h2>
          <p className="text-xl text-stone-600 mb-10 max-w-2xl mx-auto">
            {tContact('description')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <a
              className="inline-flex justify-center items-center px-8 py-4 rounded-lg bg-[#c2410c] text-white font-bold text-lg hover:bg-orange-700 transition-all shadow-lg hover:shadow-orange-500/40"
              href="mailto:mkhalil26122000@gmail.com"
            >
              <span className="material-icons-outlined mr-2">email</span>
              {tContact('sendEmail')}
            </a>
          </div>
          <div className="border-t border-stone-200 pt-10">
            <p className="text-sm text-stone-500 mb-6">{tContact('connect')}</p>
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
          <p>{tFooter('copyright')}</p>
        </div>
      </footer>
    </div>
  );
}
