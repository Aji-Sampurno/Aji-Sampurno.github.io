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
  handle: string;
  brand: string;
  avatar: string;
  role: LocalizedText;
  email?: string;
  location: LocalizedText;
  availability: {
    active: boolean;
    label: LocalizedText;
  };
  greeting: LocalizedText;
  headline: LocalizedText;
  bio: LocalizedText;
  quickStats: {
    value: string;
    label: LocalizedText;
  }[];
  floatingLanguages: {
    name: string;
    color: string;
  }[];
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
  handle: '@Aji-Sampurno',
  brand: 'Aji Sampurno',
  avatar: '/images/avatar-cutout.png',
  role: {
    id: 'Web & Android Developer',
    en: 'Web & Android Developer',
  },
  location: {
    id: 'Indonesia',
    en: 'Indonesia',
  },
  availability: {
    active: false,
    label: {
      id: 'Tersedia untuk proyek & kolaborasi',
      en: 'Available for projects & collaboration',
    },
  },
  greeting: {
    id: 'Halo, saya',
    en: "Hi, I'm",
  },
  headline: {
    id: 'Web & Android Developer',
    en: 'Web & Android Developer',
  },
  bio: {
    id: 'Saya membangun situs web bisnis, platform e-commerce, serta aplikasi Android independen di bawah KiminaraTech — dengan fokus pada tampilan rapi, kecepatan, dan kemudahan penggunaan.',
    en: 'I build business websites, e-commerce platforms, and independent Android apps under KiminaraTech — focused on clean design, speed, and great usability.',
  },
  quickStats: [
    {
      value: '6+',
      label: { id: 'Karya & Proyek', en: 'Works & Projects' },
    },
    {
      value: 'Web & App',
      label: { id: 'Fokus Utama', en: 'Core Focus' },
    },
    {
      value: 'KiminaraTech',
      label: { id: 'Indie Dev', en: 'Indie Dev' },
    },
  ],
  floatingLanguages: [
    { name: 'Flutter', color: '#54c5f8' },
    { name: 'Kotlin', color: '#7f52ff' },
    { name: 'Swift', color: '#f05138' },
    { name: 'C++', color: '#659ad2' },
    { name: 'Python', color: '#ffd43b' },
    { name: 'Astro', color: '#ff5d01' },
    { name: 'PHP', color: '#8993be' },
    { name: 'Laravel', color: '#ff2d20' },
  ],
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
      items: ['Astro', 'PHP', 'Laravel', 'Responsive UI', 'E-Commerce'],
    },
    {
      title: { id: 'Mobile & Bahasa Pemrograman', en: 'Mobile & Languages' },
      items: ['Flutter', 'Kotlin', 'Swift', 'C++', 'Python'],
    },
    {
      title: { id: 'Alur Kerja & Deployment', en: 'Workflow & Deployment' },
      items: ['Git & GitHub', 'GitHub Pages', 'Google Play Publishing', 'CI/CD'],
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
