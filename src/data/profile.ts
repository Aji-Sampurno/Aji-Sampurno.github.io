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

export interface EducationItem {
  period: string;
  degree: LocalizedText;
  institution: string;
  summary?: LocalizedText;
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
  avatarLight: string;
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
  education: EducationItem[];
  socials: SocialLink[];
}

export const profile: ProfileData = {
  name: 'Aji Sampurno',
  handle: '@Aji-Sampurno',
  brand: 'Aji Sampurno',
  avatar: '/images/avatar-cutout.png',
  avatarLight: '/images/avatar-cutout-light.png',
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
      'Saya seorang pengembang web dan aplikasi mobile yang berpengalaman membangun produk digital secara menyeluruh—mulai dari perancangan antarmuka, arsitektur sistem, pengembangan backend dan frontend, hingga proses rilis ke produksi maupun Google Play Store.',
      'Di sisi pekerjaan profesional, saya terbiasa menangani platform bisnis yang menuntut keandalan dan tampilan modern, seperti portal agensi properti (GooProper) serta ekosistem e-commerce fashion dan tekstil multi-domain (Java Batik Gallery, Angela Tan, dan Java Tekstil).',
      'Di luar pekerjaan klien, saya membangun berbagai karya independen di bawah KiminaraTech—seperti platform undangan digital Kenara dan aplikasi Android (Keuanganku & Dzikir)—dengan prinsip kode yang terstruktur, performa ringan, serta pengalaman pengguna yang sederhana namun bermakna.',
    ],
    en: [
      'I am a web and mobile developer experienced in delivering digital products end-to-end—from interface design and system architecture to frontend/backend engineering, production deployment, and Google Play Store publishing.',
      'In my client work, I build business platforms that require both reliability and refined presentation, including a modern real estate platform (GooProper) and a multi-domain fashion & textile e-commerce ecosystem (Java Batik Gallery, Angela Tan, and Java Tekstil).',
      'Outside of client engagements, I create independent products under KiminaraTech—including the Kenara digital invitation platform and Android applications (Keuanganku & Dzikir)—guided by clean code, lightweight performance, and thoughtful usability.',
    ],
  },
  skillGroups: [
    {
      title: { id: 'Pengembangan Web', en: 'Web Development' },
      items: ['Astro', 'PHP', 'Laravel', 'REST API', 'E-Commerce', 'Responsive UI', 'SEO & Performa'],
    },
    {
      title: { id: 'Mobile & Bahasa Pemrograman', en: 'Mobile & Languages' },
      items: ['Flutter', 'Kotlin', 'Swift', 'C++', 'Python', 'Android SDK', 'Mobile UI/UX'],
    },
    {
      title: { id: 'Alur Kerja & Deployment', en: 'Workflow & Deployment' },
      items: ['Git & GitHub', 'GitHub Actions (CI/CD)', 'GitHub Pages', 'Google Play Console', 'Multi-Subdomain'],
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
  education: [],
  socials: [
    { label: 'GitHub', href: 'https://github.com/Aji-Sampurno' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/aji-sampurno-892632385' },
    { label: 'Google Play', href: 'https://play.google.com/store/apps/dev?id=8269117967193992781' },
  ],
};
