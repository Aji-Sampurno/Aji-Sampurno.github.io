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
  email: string;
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

/**
 * Ubah data di bawah ini untuk menyesuaikan informasi pribadi Anda.
 * Edit the data below to customize your personal information.
 */
export const profile: ProfileData = {
  name: 'Nama Anda',
  brand: 'namaanda.',
  email: 'halo@example.com',
  location: {
    id: 'Indonesia',
    en: 'Indonesia',
  },
  availability: {
    active: true,
    label: {
      id: 'Tersedia untuk proyek baru',
      en: 'Available for new projects',
    },
  },
  headline: {
    id: 'Merancang & membangun produk digital yang cepat, rapi, dan bermakna.',
    en: 'Designing & building digital products that are fast, clean, and meaningful.',
  },
  bio: {
    id: 'Saya seorang kreator dan pengembang web yang berfokus pada antarmuka minimalis, performa tinggi, serta pengalaman pengguna yang jelas dan mudah digunakan.',
    en: 'I am a web creator and developer focused on minimalist interfaces, high performance, and clear, thoughtful user experiences.',
  },
  aboutParagraphs: {
    id: [
      'Saya menikmati proses mengubah ide kompleks menjadi antarmuka dan sistem yang sederhana serta mudah dirawat. Dari perancangan arsitektur hingga detail tipografi, setiap keputusan dibuat dengan tujuan yang jelas.',
      'Di luar pekerjaan utama, saya aktif bereksperimen dengan teknologi web modern, berkontribusi pada proyek sumber terbuka, serta mendokumentasikan hasil eksplorasi saya.',
    ],
    en: [
      'I enjoy turning complex ideas into simple, maintainable interfaces and systems. From architecture decisions down to typography details, every choice is made with clear intent.',
      'Outside of my main work, I actively experiment with modern web technologies, contribute to open-source projects, and document my explorations.',
    ],
  },
  skillGroups: [
    {
      title: { id: 'Pengembangan Web', en: 'Web Development' },
      items: ['TypeScript', 'Astro', 'React', 'HTML & CSS Modern', 'Node.js'],
    },
    {
      title: { id: 'Desain & UI', en: 'Design & UI' },
      items: ['UI/UX Design', 'Design Systems', 'Prototyping', 'Aksesibilitas (a11y)'],
    },
    {
      title: { id: 'Alur Kerja & Alat', en: 'Workflow & Tools' },
      items: ['Git & GitHub', 'GitHub Actions', 'Figma', 'Optimasi Performa'],
    },
  ],
  experience: [
    {
      period: '2024 — Sekarang',
      role: {
        id: 'Frontend Engineer & Product Designer',
        en: 'Frontend Engineer & Product Designer',
      },
      organization: 'Studio Independen',
      summary: {
        id: 'Merancang dan mengembangkan aplikasi web serta sistem desain untuk berbagai klien rintisan dan organisasi.',
        en: 'Designing and developing web applications and design systems for startups and organizations.',
      },
    },
    {
      period: '2022 — 2024',
      role: {
        id: 'Web Developer',
        en: 'Web Developer',
      },
      organization: 'Perusahaan Teknologi',
      summary: {
        id: 'Membangun antarmuka dashboard analitik, meningkatkan kecepatan muat halaman hingga 45%, dan merapikan komponen UI.',
        en: 'Built analytics dashboard interfaces, improved page load performance by 45%, and standardized UI components.',
      },
    },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/username' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/username' },
    { label: 'X / Twitter', href: 'https://x.com/username' },
  ],
};
