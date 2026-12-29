import type { Lang } from '../utils/paths';

export const ui = {
  id: {
    siteTitleSuffix: 'Portofolio',
    nav: {
      work: 'Hasil Kerja',
      about: 'Tentang',
      contact: 'Kontak',
      switchLang: 'Ganti ke Bahasa Inggris',
      toggleTheme: 'Ubah tema terang/gelap',
      menu: 'Menu',
    },
    hero: {
      viewWork: 'Lihat Hasil Kerja',
      contactMe: 'Hubungi Saya',
    },
    work: {
      eyebrow: 'Portofolio Pilihan',
      heading: 'Hasil Kerja',
      subheading: 'Kumpulan proyek pilihan yang pernah saya rancang dan bangun.',
      allCategories: 'Semua',
      viewDetail: 'Lihat Detail',
      liveDemo: 'Demo',
      visitLink: 'Kunjungi',
      sourceCode: 'Kode',
      empty: 'Belum ada proyek pada kategori ini.',
    },
    projectDetail: {
      backToWork: 'Kembali ke Hasil Kerja',
      platform: 'Platform / Media',
      role: 'Peran',
      category: 'Kategori',
      overview: 'Ringkasan Karya',
      highlights: 'Pencapaian & Detail Utama',
      techStack: 'Alat & Tag',
      visitSite: 'Lihat Karya / Situs',
      viewSource: 'Lihat di GitHub',
      moreProjects: 'Proyek Lainnya',
    },
    about: {
      eyebrow: 'Tentang Saya',
      heading: 'Latar Belakang & Keahlian',
      skillsHeading: 'Keahlian Utama',
      experienceHeading: 'Pengalaman',
      educationHeading: 'Pendidikan',
    },
    contact: {
      eyebrow: 'Mari Berkolaborasi',
      heading: 'Punya proyek atau ide menarik?',
      subheading:
        'Saya terbuka untuk kolaborasi, pekerjaan lepas, maupun diskusi seputar pengembangan produk digital.',
      sendEmail: 'Kirim Email',
      copyEmail: 'Salin Email',
      copied: 'Tersalin!',
    },
    footer: {
      rights: 'Seluruh hak cipta dilindungi.',
      builtWith: 'Dibangun dengan Astro & di-host di GitHub Pages.',
    },
  },
  en: {
    siteTitleSuffix: 'Portfolio',
    nav: {
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      switchLang: 'Switch to Indonesian',
      toggleTheme: 'Toggle light/dark theme',
      menu: 'Menu',
    },
    hero: {
      viewWork: 'View Selected Work',
      contactMe: 'Get in Touch',
    },
    work: {
      eyebrow: 'Selected Portfolio',
      heading: 'Selected Work',
      subheading: 'A curated collection of projects I have designed and built.',
      allCategories: 'All',
      viewDetail: 'Case Study',
      liveDemo: 'Live',
      visitLink: 'Visit',
      sourceCode: 'Code',
      empty: 'No projects found in this category.',
    },
    projectDetail: {
      backToWork: 'Back to Selected Work',
      platform: 'Platform / Medium',
      role: 'Role',
      category: 'Category',
      overview: 'Overview',
      highlights: 'Key Highlights',
      techStack: 'Tools & Tags',
      visitSite: 'View Work / Site',
      viewSource: 'View on GitHub',
      moreProjects: 'More Projects',
    },
    about: {
      eyebrow: 'About Me',
      heading: 'Background & Capabilities',
      skillsHeading: 'Core Skills',
      experienceHeading: 'Experience',
      educationHeading: 'Education',
    },
    contact: {
      eyebrow: 'Get in Touch',
      heading: 'Have a project or idea in mind?',
      subheading:
        'I am open to collaborations, freelance opportunities, or a friendly chat about building digital products.',
      sendEmail: 'Send Email',
      copyEmail: 'Copy Email',
      copied: 'Copied!',
    },
    footer: {
      rights: 'All rights reserved.',
      builtWith: 'Built with Astro & hosted on GitHub Pages.',
    },
  },
} as const;

export function getTranslations(lang: Lang) {
  return ui[lang];
}
