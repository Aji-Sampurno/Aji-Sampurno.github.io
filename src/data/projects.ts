import type { LocalizedText } from './profile';

export type ProjectCategory = 'karya' | 'pekerjaan';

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

export const projects: ProjectItem[] = [
  {
    slug: 'kenara',
    title: {
      id: 'Kenara',
      en: 'Kenara',
    },
    summary: {
      id: 'Karya web independen yang dikembangkan dan dipublikasikan di kenara.web.id.',
      en: 'Independent web project designed, built, and published at kenara.web.id.',
    },
    description: {
      id: [
        'Kenara merupakan salah satu karya digital independen saya yang dibangun dengan pendekatan antarmuka yang bersih, cepat, dan mudah diakses di berbagai perangkat.',
      ],
      en: [
        'Kenara is one of my independent digital works built with a clean, fast interface that works seamlessly across devices.',
      ],
    },
    category: 'karya',
    categoryLabel: { id: 'Karya', en: 'Personal Work' },
    year: 'Web',
    role: { id: 'Creator & Developer', en: 'Creator & Developer' },
    tags: ['Web', 'Independent Project', 'kenara.web.id'],
    highlights: {
      id: [
        'Dirancang dan dibangun secara mandiri dari konsep hingga publikasi.',
        'Fokus pada kecepatan akses dan pengalaman pengguna yang sederhana.',
      ],
      en: [
        'Designed and built independently from concept to production launch.',
        'Focused on fast loading speed and a clean user experience.',
      ],
    },
    image: '/images/projects/kenara.svg',
    accent: ['#2563eb', '#06b6d4'],
    liveUrl: 'https://kenara.web.id',
    featured: true,
  },
  {
    slug: 'google-play-apps',
    title: {
      id: 'Aplikasi Android (Google Play)',
      en: 'Android Apps (Google Play)',
    },
    summary: {
      id: 'Kumpulan aplikasi Android karya pribadi yang dipublikasikan secara resmi di Google Play Store.',
      en: 'Collection of independent Android applications officially published on the Google Play Store.',
    },
    description: {
      id: [
        'Melalui halaman developer di Google Play Store, saya merilis dan memelihara aplikasi-aplikasi Android yang dirancang untuk membantu kebutuhan pengguna sehari-hari secara praktis.',
      ],
      en: [
        'Through my Google Play Store developer profile, I publish and maintain Android applications crafted to solve practical everyday user needs.',
      ],
    },
    category: 'karya',
    categoryLabel: { id: 'Karya', en: 'Personal Work' },
    year: 'Android',
    role: { id: 'Android Developer', en: 'Android Developer' },
    tags: ['Android', 'Mobile App', 'Google Play'],
    highlights: {
      id: [
        'Tersedia langsung untuk diunduh melalui Google Play Store.',
        'Pembaruan berkelanjutan mengikuti standar terbaru platform Android.',
      ],
      en: [
        'Available directly for download on the Google Play Store.',
        'Continuously maintained following modern Android platform standards.',
      ],
    },
    image: '/images/projects/google-play-apps.svg',
    accent: ['#059669', '#10b981'],
    liveUrl: 'https://play.google.com/store/apps/dev?id=8269117967193992781',
    featured: true,
  },
  {
    slug: 'gooproper',
    title: {
      id: 'GooProper',
      en: 'GooProper',
    },
    summary: {
      id: 'Platform digital agensi properti modern di Indonesia untuk layanan jual, beli, dan sewa properti.',
      en: 'Modern Indonesian digital real estate agency platform for buying, selling, and renting properties.',
    },
    description: {
      id: [
        'GooProper adalah platform properti berbasis teknologi yang menghubungkan pencari properti dengan beragam pilihan rumah, apartemen, tanah, ruko, hingga villa bersama jaringan agen profesional.',
        'Dirancang agar pencarian properti terasa cepat, informatif, dan responsif baik di desktop maupun perangkat mobile.',
      ],
      en: [
        'GooProper is a technology-driven real estate platform connecting property seekers with houses, apartments, land, commercial spaces, and villas alongside professional agents.',
        'Built to make property discovery fast, clear, and responsive across both desktop and mobile devices.',
      ],
    },
    category: 'pekerjaan',
    categoryLabel: { id: 'Pekerjaan', en: 'Client Work' },
    year: 'Web',
    role: { id: 'Web Developer', en: 'Web Developer' },
    tags: ['Real Estate', 'Web Platform', 'Responsive'],
    highlights: {
      id: [
        'Katalog listing properti terstruktur (jual, beli, dan sewa).',
        'Integrasi informasi agen dan pencarian properti yang mudah digunakan.',
      ],
      en: [
        'Structured property listing catalog for buying, selling, and renting.',
        'User-friendly property search and professional agent integration.',
      ],
    },
    image: '/images/projects/gooproper.svg',
    accent: ['#0284c7', '#38bdf8'],
    liveUrl: 'https://gooproper.com',
    featured: true,
  },
  {
    slug: 'java-batik-gallery',
    title: {
      id: 'Java Batik Gallery',
      en: 'Java Batik Gallery',
    },
    summary: {
      id: 'Situs utama galeri batik Indonesia yang memadukan warisan batik Jawa dengan desain gaya hidup modern.',
      en: 'Flagship Indonesian batik gallery platform blending Javanese heritage with modern lifestyle design.',
    },
    description: {
      id: [
        'Java Batik Gallery menampilkan koleksi batik kurasi premium yang mengangkat warisan budaya batik Jawa dalam sentuhan kontemporer dan minimalis.',
        'Website dirancang untuk menonjolkan detail visual motif kain serta memberikan pengalaman belanja dan eksplorasi koleksi yang elegan.',
      ],
      en: [
        'Java Batik Gallery showcases curated premium Indonesian batik collections that bridge traditional Javanese heritage with contemporary minimalist aesthetics.',
        'Designed to highlight intricate fabric craftsmanship while delivering an elegant browsing and shopping experience.',
      ],
    },
    category: 'pekerjaan',
    categoryLabel: { id: 'Pekerjaan', en: 'Client Work' },
    year: 'Web',
    role: { id: 'Web Developer', en: 'Web Developer' },
    tags: ['E-Commerce', 'Fashion & Heritage', 'Catalog'],
    highlights: {
      id: [
        'Tampilan editorial yang menonjolkan detail produk dan motif batik.',
        'Navigasi koleksi yang rapi untuk pelanggan ritel maupun butik.',
      ],
      en: [
        'Editorial presentation highlighting product details and batik motifs.',
        'Clean collection navigation tailored for retail and boutique customers.',
      ],
    },
    image: '/images/projects/java-batik-gallery.svg',
    accent: ['#92400e', '#d97706'],
    liveUrl: 'https://javabatikgallery.com/',
    featured: true,
  },
  {
    slug: 'angela-tan',
    title: {
      id: 'Angela Tan — Java Batik Gallery',
      en: 'Angela Tan — Java Batik Gallery',
    },
    summary: {
      id: 'Situs fashion & lifestyle kurasi modern di bawah naungan ekosistem Java Batik Gallery.',
      en: 'Curated modern fashion and lifestyle web storefront within the Java Batik Gallery ecosystem.',
    },
    description: {
      id: [
        'Subdomain khusus untuk lini fashion dan gaya hidup Angela Tan yang menghadirkan karakter visual lebih ekspresif dan kontemporer, terhubung erat dengan ekosistem Java Batik Gallery.',
      ],
      en: [
        'Dedicated web presence for the Angela Tan fashion and lifestyle line, bringing a fresh contemporary identity within the Java Batik Gallery ecosystem.',
      ],
    },
    category: 'pekerjaan',
    categoryLabel: { id: 'Pekerjaan', en: 'Client Work' },
    year: 'Web',
    role: { id: 'Web Developer', en: 'Web Developer' },
    tags: ['Fashion', 'Lifestyle', 'Brand Website'],
    highlights: {
      id: [
        'Identitas visual khas yang selaras dengan koleksi fashion modern.',
        'Pengalaman menjelajah koleksi yang optimal di perangkat seluler.',
      ],
      en: [
        'Distinctive visual identity tailored to modern fashion collections.',
        'Mobile-first browsing experience for curated lifestyle essentials.',
      ],
    },
    image: '/images/projects/angela-tan.svg',
    accent: ['#7c3aed', '#ec4899'],
    liveUrl: 'https://angelatan.javabatikgallery.com/',
    featured: true,
  },
  {
    slug: 'java-batik-textile',
    title: {
      id: 'Java Batik Textile',
      en: 'Java Batik Textile',
    },
    summary: {
      id: 'Portal khusus koleksi tekstil, kain, dan material pilihan dari Java Batik Gallery.',
      en: 'Dedicated portal for textiles, fabrics, and curated materials by Java Batik Gallery.',
    },
    description: {
      id: [
        'Situs khusus divisi tekstil dari Java Batik Gallery yang berfokus menampilkan variasi bahan, kain, serta koleksi material untuk kebutuhan fesyen maupun bisnis.',
      ],
      en: [
        'Specialized textile division portal for Java Batik Gallery, focused on presenting fabrics, raw textiles, and material selections for fashion and business needs.',
      ],
    },
    category: 'pekerjaan',
    categoryLabel: { id: 'Pekerjaan', en: 'Client Work' },
    year: 'Web',
    role: { id: 'Web Developer', en: 'Web Developer' },
    tags: ['Textile', 'Catalog', 'Subdomain'],
    highlights: {
      id: [
        'Katalog terfokus pada jenis kain dan material tekstil.',
        'Terintegrasi secara konsisten dengan ekosistem domain Java Batik Gallery.',
      ],
      en: [
        'Focused catalog showcasing fabric varieties and textile materials.',
        'Consistently integrated across the Java Batik Gallery domain ecosystem.',
      ],
    },
    image: '/images/projects/java-batik-textile.svg',
    accent: ['#0f766e', '#14b8a6'],
    liveUrl: 'https://textile.javabatikgallery.com/',
    featured: true,
  },
];

export const categories: { id: ProjectCategory; label: LocalizedText }[] = [
  { id: 'karya', label: { id: 'Karya', en: 'Personal Work' } },
  { id: 'pekerjaan', label: { id: 'Pekerjaan', en: 'Client Work' } },
];
