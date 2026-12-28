export interface LocalizedText {
  id: string;
  en: string;
}

export interface ExperienceItem {
  period: string;
  role: LocalizedText;
  organization: string;
  summary: LocalizedText;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ProfileData {
  name: string;
  brand: string;
  email?: string;
  location: LocalizedText;
  availability: {
    active: boolean;
    label: LocalizedText;
  };
  headline: LocalizedText;
  bio: LocalizedText;
  aboutParagraphs: {
    id: string[];
    en: string[];
  };
  skillGroups: {
    title: LocalizedText;
    items: string[];
  }[];
  experience: ExperienceItem[];
  socials: SocialLink[];
}

export const profile: ProfileData = {
  name: 'Aji Sampurno',
  brand: 'aji.',
  location: {
    id: 'Indonesia',
    en: 'Indonesia',
  },
  availability: {
    active: true,
    label: {
      id: 'Terbuka untuk kolaborasi & proyek baru',
      en: 'Open to collaborations & new projects',
    },
  },
  headline: {
    id: 'Aji Sampurno — Membangun produk web & aplikasi mobile yang rapi, cepat, dan bermanfaat.',
    en: 'Aji Sampurno — Building web products & mobile apps that are clean, fast, and purposeful.',
  },
  bio: {
    id: 'Pengembang web dan aplikasi Android yang berfokus pada pengembangan platform bisnis, e-commerce, serta karya digital independen.',
    en: 'Web and Android application developer focused on building business platforms, e-commerce sites, and independent digital products.',
  },
  aboutParagraphs: {
    id: [
      'Saya mengembangkan berbagai situs web bisnis, platform properti, e-commerce fashion & tekstil, hingga aplikasi Android yang dipublikasikan di Google Play Store.',
      'Fokus utama saya adalah menghadirkan antarmuka yang bersih, performa yang ringan, serta arsitektur yang mudah dikembangkan mengikuti kebutuhan bisnis dan pengguna.',
    ],
    en: [
      'I build business websites, property platforms, fashion & textile e-commerce storefronts, as well as Android applications published on the Google Play Store.',
      'My main focus is delivering clean interfaces, lightweight performance, and maintainable architectures tailored to real business and user needs.',
    ],
  },
  skillGroups: [
    {
      title: { id: 'Pengembangan Web', en: 'Web Development' },
      items: ['Web Application', 'E-Commerce', 'Responsive UI', 'Astro / Modern Web', 'SEO & Performa'],
    },
    {
      title: { id: 'Pengembangan Mobile', en: 'Mobile Development' },
      items: ['Android Apps', 'Google Play Publishing', 'UI/UX Mobile'],
    },
    {
      title: { id: 'Alur Kerja & Deployment', en: 'Workflow & Deployment' },
      items: ['Git & GitHub', 'GitHub Pages', 'CI/CD', 'Multi-subdomain Architecture'],
    },
  ],
  experience: [
    {
      period: 'Karya Independen',
      role: {
        id: 'Creator & Mobile/Web Developer',
        en: 'Creator & Mobile/Web Developer',
      },
      organization: 'Kenara & Google Play Store',
      summary: {
        id: 'Mengembangkan proyek web independen (kenara.web.id) serta merilis berbagai aplikasi Android melalui akun developer di Google Play Store.',
        en: 'Developing independent web projects (kenara.web.id) and publishing Android applications on the Google Play Store.',
      },
    },
    {
      period: 'Pekerjaan Web',
      role: {
        id: 'Web Developer',
        en: 'Web Developer',
      },
      organization: 'Java Batik Gallery Ecosystem',
      summary: {
        id: 'Mengembangkan dan mengelola beberapa situs dalam ekosistem Java Batik Gallery, termasuk katalog utama, brand fashion Angela Tan, dan divisi tekstil.',
        en: 'Developed and maintained multiple sites across the Java Batik Gallery ecosystem, including the flagship store, Angela Tan fashion line, and textile portal.',
      },
    },
    {
      period: 'Pekerjaan Web',
      role: {
        id: 'Web Developer',
        en: 'Web Developer',
      },
      organization: 'GooProper',
      summary: {
        id: 'Berkontribusi dalam pengembangan platform digital agensi properti GooProper untuk layanan jual, beli, dan sewa properti secara modern.',
        en: 'Contributed to building the GooProper digital real estate platform for modern property buying, selling, and rentals.',
      },
    },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/Aji-Sampurno' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aji-sampurno-892632385' },
    { label: 'Google Play', href: 'https://play.google.com/store/apps/dev?id=8269117967193992781' },
  ],
};
