import type { LocalizedText } from './profile';

export type ProjectCategory = 'web' | 'design' | 'opensource';

export interface ProjectItem {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  description: {
    id: string[];
    en: string[];
  };
  category: ProjectCategory;
  categoryLabel: LocalizedText;
  year: string;
  role: LocalizedText;
  tags: string[];
  highlights: {
    id: string[];
    en: string[];
  };
  /** Optional local image path under /public, e.g. '/images/project-1.png' */
  image?: string;
  /** Accent gradient used when no custom image is provided */
  accent: [string, string];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

/**
 * Daftar hasil kerja / portofolio Anda.
 * Tambahkan atau ubah item di array ini untuk menampilkan proyek Anda.
 */
export const projects: ProjectItem[] = [
  {
    slug: 'kiminara-dashboard',
    title: {
      id: 'Dashboard Analitik Real-Time',
      en: 'Real-Time Analytics Dashboard',
    },
    summary: {
      id: 'Antarmuka pemantauan metrik operasional yang ringan dengan visualisasi data interaktif dan mode gelap.',
      en: 'Lightweight operational metrics dashboard featuring interactive data visualizations and dark mode.',
    },
    description: {
      id: [
        'Proyek ini dirancang untuk membantu tim produk memantau metrik harian tanpa tampilan yang rumit. Fokus utama adalah kejelasan hierarki informasi, waktu muat cepat, dan kenyamanan penggunaan di desktop maupun perangkat bergerak.',
        'Arsitektur komponen dibuat modular agar mudah dikembangkan untuk metrik baru di masa mendatang.',
      ],
      en: [
        'This project was designed to help product teams monitor daily metrics without visual clutter. The main focus was clear information hierarchy, fast load times, and responsive usability across desktop and mobile.',
        'The component architecture was built modularly so new metrics and views can be added effortlessly.',
      ],
    },
    category: 'web',
    categoryLabel: { id: 'Aplikasi Web', en: 'Web App' },
    year: '2026',
    role: { id: 'Lead Frontend & UI Designer', en: 'Lead Frontend & UI Designer' },
    tags: ['TypeScript', 'Astro', 'CSS Grid', 'REST API'],
    highlights: {
      id: [
        'Skor Lighthouse 99/100 pada performa dan aksesibilitas.',
        'Sistem komponen reusable dengan dukungan tema terang dan gelap.',
        'Filter data instan dengan latensi render di bawah 50ms.',
      ],
      en: [
        'Achieved 99/100 Lighthouse scores across performance and accessibility.',
        'Reusable component system with full light and dark theme support.',
        'Instant client-side filtering with sub-50ms render latency.',
      ],
    },
    accent: ['#2563eb', '#06b6d4'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/username/analytics-dashboard',
    featured: true,
  },
  {
    slug: 'minimal-design-system',
    title: {
      id: 'Sistem Desain Minimalis',
      en: 'Minimalist Design System',
    },
    summary: {
      id: 'Pustaka token warna, tipografi, dan komponen UI lintas proyek untuk menjaga konsistensi visual.',
      en: 'A cross-project library of color tokens, typography scales, and UI components for visual consistency.',
    },
    description: {
      id: [
        'Dibangun untuk menyatukan bahasa desain di beberapa produk internal. Sistem ini mencakup panduan kontras warna WCAG AA, skala spasi yang konsisten, serta dokumentasi interaktif.',
        'Mempercepat proses implementasi antarmuka dari desain ke kode secara signifikan.',
      ],
      en: [
        'Created to unify the design language across multiple internal products. It includes WCAG AA color contrast guidelines, consistent spacing scales, and interactive documentation.',
        'Significantly reduced handoff friction from design mockups to production code.',
      ],
    },
    category: 'design',
    categoryLabel: { id: 'Desain UI', en: 'UI Design' },
    year: '2025',
    role: { id: 'Product Designer', en: 'Product Designer' },
    tags: ['Figma', 'Design Tokens', 'Accessibility', 'Documentation'],
    highlights: {
      id: [
        'Lebih dari 40 komponen siap pakai dengan variasi state lengkap.',
        'Token CSS otomatis yang sinkron antara Figma dan kode produksi.',
        'Memangkas waktu pembuatan halaman baru hingga 40%.',
      ],
      en: [
        'Over 40 ready-to-use components with complete interactive states.',
        'Automated CSS tokens synchronized between Figma and production code.',
        'Cut new page implementation time by 40%.',
      ],
    },
    accent: ['#7c3aed', '#ec4899'],
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    slug: 'static-notes-cli',
    title: {
      id: 'Static Notes CLI',
      en: 'Static Notes CLI',
    },
    summary: {
      id: 'Alat baris perintah sumber terbuka untuk mengubah catatan Markdown menjadi situs dokumentasi statis.',
      en: 'Open-source command-line tool that converts Markdown notes into a fast static documentation site.',
    },
    description: {
      id: [
        'Static Notes CLI membantu penulis dan pengembang memublikasikan catatan Markdown ke GitHub Pages hanya dengan satu perintah. Tanpa konfigurasi berbelit, langsung mendukung pencarian lokal dan penyorotan sintaks.',
      ],
      en: [
        'Static Notes CLI helps writers and developers publish Markdown notes to GitHub Pages in a single command. Zero complex configuration, with built-in local search and syntax highlighting.',
      ],
    },
    category: 'opensource',
    categoryLabel: { id: 'Open Source', en: 'Open Source' },
    year: '2025',
    role: { id: 'Creator & Maintainer', en: 'Creator & Maintainer' },
    tags: ['Node.js', 'TypeScript', 'Markdown', 'GitHub Actions'],
    highlights: {
      id: [
        'Ukuran bundel hasil build sangat kecil tanpa ketergantungan berat.',
        'Dilengkapi template workflow GitHub Actions siap pakai.',
        'Mendukung pencarian teks penuh di sisi klien secara otomatis.',
      ],
      en: [
        'Tiny static build output with minimal runtime footprint.',
        'Ships with a ready-to-use GitHub Actions deployment template.',
        'Automatic client-side full-text search index generation.',
      ],
    },
    accent: ['#059669', '#14b8a6'],
    repoUrl: 'https://github.com/username/static-notes-cli',
    featured: true,
  },
  {
    slug: 'studio-landing-page',
    title: {
      id: 'Situs Web Studio Kreatif',
      en: 'Creative Studio Website',
    },
    summary: {
      id: 'Website profil studio kreatif dwibahasa dengan fokus pada tipografi editorial dan animasi halus.',
      en: 'Bilingual creative studio website focused on editorial typography and subtle micro-interactions.',
    },
    description: {
      id: [
        'Situs web ini dirancang untuk menonjolkan karya visual klien dengan ruang kosong yang lapang dan navigasi yang intuitif. Dibangun secara statis agar dapat di-host dengan biaya nol dan kecepatan maksimal.',
      ],
      en: [
        'Designed to let client visual work breathe with generous whitespace and intuitive navigation. Built statically for zero hosting overhead and instant page transitions.',
      ],
    },
    category: 'web',
    categoryLabel: { id: 'Aplikasi Web', en: 'Web App' },
    year: '2024',
    role: { id: 'Web Developer', en: 'Web Developer' },
    tags: ['Astro', 'i18n', 'SEO', 'Responsive'],
    highlights: {
      id: [
        'Dukungan penuh dwibahasa (Indonesia & Inggris) dengan SEO optimal.',
        'Animasi CSS murni yang menghormati preferensi reduced-motion.',
        'Waktu muat awal di bawah 0.5 detik pada jaringan seluler.',
      ],
      en: [
        'Full bilingual (Indonesian & English) support with clean SEO metadata.',
        'Pure CSS transitions respecting prefers-reduced-motion.',
        'Sub-0.5s initial load time on mobile networks.',
      ],
    },
    accent: ['#ea580c', '#f59e0b'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com/username/studio-website',
    featured: true,
  },
];

export const categories: { id: ProjectCategory; label: LocalizedText }[] = [
  { id: 'web', label: { id: 'Aplikasi Web', en: 'Web App' } },
  { id: 'design', label: { id: 'Desain UI', en: 'UI Design' } },
  { id: 'opensource', label: { id: 'Open Source', en: 'Open Source' } },
];
