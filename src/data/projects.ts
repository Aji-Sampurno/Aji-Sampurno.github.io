import type { LocalizedText } from './profile';

export type ProjectCategory = 'karya' | 'pekerjaan' | 'kreatif';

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
  platform: string;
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
      id: 'Kenara — Digital Invitation',
      en: 'Kenara — Digital Invitation',
    },
    summary: {
      id: 'Platform undangan digital & website acara untuk pernikahan, ulang tahun, hingga acara perusahaan.',
      en: 'Digital invitation and event website platform for weddings, birthdays, and corporate events.',
    },
    description: {
      id: [
        'Kenara adalah platform undangan digital dan website acara yang dirancang untuk membantu pengguna membuat undangan pernikahan, ulang tahun, hingga acara perusahaan secara elegan dan praktis.',
        'Dilengkapi pilihan paket, live demo tema, serta tampilan responsif yang nyaman dibuka di ponsel maupun desktop.',
      ],
      en: [
        'Kenara is a digital invitation and event website platform built to help users create elegant, practical invitations for weddings, birthdays, and corporate events.',
        'Features curated packages, live theme previews, and responsive layouts optimized for both mobile and desktop.',
      ],
    },
    category: 'karya',
    categoryLabel: { id: 'Karya', en: 'Personal Work' },
    platform: 'Web',
    role: { id: 'Creator & Developer', en: 'Creator & Developer' },
    tags: ['Digital Invitation', 'Web App', 'kenara.web.id'],
    highlights: {
      id: [
        'Undangan digital untuk pernikahan, ulang tahun, dan acara perusahaan.',
        'Dilengkapi fitur paket harga dan live demo tema undangan.',
      ],
      en: [
        'Digital invitations for weddings, birthdays, and corporate events.',
        'Includes pricing packages and interactive live theme previews.',
      ],
    },
    image: '/images/projects/kenara.png',
    accent: ['#2563eb', '#06b6d4'],
    liveUrl: 'https://kenara.web.id',
    featured: true,
  },
  {
    slug: 'keuanganku-budgeting',
    title: {
      id: 'Keuanganku — Budgeting',
      en: 'Keuanganku — Budgeting',
    },
    summary: {
      id: 'Aplikasi Android pengelolaan keuangan pribadi untuk mencatat transaksi, dompet, hutang, laporan pengeluaran, serta aset & investasi.',
      en: 'Personal finance and budgeting Android app for tracking transactions, wallets, debts, expense reports, and assets & investments.',
    },
    description: {
      id: [
        'Keuanganku - Budgeting adalah aplikasi Android karya KiminaraTech untuk membantu pengguna mengatur keuangan pribadi secara menyeluruh dan terstruktur.',
        'Dilengkapi dashboard kekayaan bersih, pengelolaan multi-dompet, pencatatan pemasukan & pengeluaran, analisis laporan bulanan, pencatatan hutang (sekali bayar maupun cicilan), serta portofolio aset dan investasi.',
      ],
      en: [
        'Keuanganku - Budgeting is an Android application built under KiminaraTech to help users manage their personal finances clearly and systematically.',
        'Includes a net-worth dashboard, multi-wallet tracking, income & expense logging, monthly spending analytics, debt tracking (one-time or installments), and an asset & investment portfolio.',
      ],
    },
    category: 'karya',
    categoryLabel: { id: 'Karya', en: 'Personal Work' },
    platform: 'Android',
    role: { id: 'Mobile Developer', en: 'Mobile Developer' },
    tags: ['Android', 'Personal Finance', 'Google Play'],
    highlights: {
      id: [
        'Dashboard kekayaan bersih, multi-dompet, dan indikator kebebasan finansial.',
        'Laporan keuangan & analisis pengeluaran berdasarkan kategori.',
        'Fitur catat hutang (sekali bayar & cicilan) serta pelacakan aset & investasi.',
      ],
      en: [
        'Net worth dashboard, multi-wallet management, and financial runway overview.',
        'Monthly financial reports with categorized expense analytics.',
        'Built-in debt tracker (lump sum & installments) and asset/investment portfolio.',
      ],
    },
    image: '/images/projects/keuanganku.png',
    accent: ['#1d4ed8', '#0d9488'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.kiminaratech.keuanganku.keuanganku',
    featured: true,
  },
  {
    slug: 'dzikir-tasbih-digital',
    title: {
      id: 'Dzikir — Tasbih Digital',
      en: 'Dzikir — Digital Tasbih',
    },
    summary: {
      id: 'Aplikasi tasbih digital Android yang ringan, bersih, dan bebas distraksi untuk menghitung dzikir harian dengan mudah.',
      en: 'Lightweight, distraction-free digital tasbih Android app designed for effortless daily dhikr counting.',
    },
    description: {
      id: [
        'Dzikir adalah aplikasi tasbih digital minimalis untuk Android yang dirancang agar nyaman digunakan kapan saja tanpa antarmuka yang rumit.',
        'Fokus pada kesederhanaan, respons sentuhan yang instan, dan tombol reset yang jelas untuk pengalaman berdzikir yang tenang.',
      ],
      en: [
        'Dzikir is a minimalist digital tasbih app for Android crafted for effortless everyday use without visual clutter.',
        'Focused on simplicity, instant tap responsiveness, and clear reset controls for a calm experience.',
      ],
    },
    category: 'karya',
    categoryLabel: { id: 'Karya', en: 'Personal Work' },
    platform: 'Android',
    role: { id: 'Mobile Developer', en: 'Mobile Developer' },
    tags: ['Android', 'Utility', 'Google Play'],
    highlights: {
      id: [
        'Antarmuka ultra-minimalis dan bebas distraksi.',
        'Ringan, cepat dibuka, dan tersedia resmi di Google Play Store.',
      ],
      en: [
        'Ultra-minimalist, distraction-free interface.',
        'Lightweight, instant launch, and officially published on Google Play Store.',
      ],
    },
    image: '/images/projects/tasbih.png',
    accent: ['#16a34a', '#4ade80'],
    liveUrl: 'https://play.google.com/store/apps/details?id=com.kiminara.tasbih',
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
    platform: 'Web',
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
    image: '/images/projects/gooproper.png',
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
    platform: 'Web',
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
    image: '/images/projects/java-batik-gallery.png',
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
    platform: 'Web',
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
    image: '/images/projects/angela-tan.png',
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
    platform: 'Web',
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
    image: '/images/projects/java-batik-textile.png',
    accent: ['#0f766e', '#14b8a6'],
    liveUrl: 'https://textile.javabatikgallery.com/',
    featured: true,
  },
  {
    slug: 'cerita-kebun-nara',
    title: {
      id: 'Cerita Kebun Nara',
      en: 'Cerita Kebun Nara',
    },
    summary: {
      id: 'Dokumentasi fotografi dan cerita keseharian merawat kehidupan kebun rumah di Instagram @ceritakebunnara.',
      en: 'Photography journal documenting everyday life and home gardening stories on Instagram @ceritakebunnara.',
    },
    description: {
      id: [
        'Cerita Kebun Nara adalah ruang dokumentasi visual di luar dunia pemrograman yang merekam kehidupan sehari-hari di kebun rumah—mulai dari pertumbuhan tanaman, buah-buahan, hingga detail kecil alam sekitar.',
        'Dibagikan secara berkala melalui Instagram @ceritakebunnara sebagai catatan perjalanan berkebun dan eksplorasi fotografi makro serta cahaya alami.',
      ],
      en: [
        'Cerita Kebun Nara is a visual journal outside of software engineering documenting everyday life in a home garden—from growing plants and homegrown produce to quiet details of nature.',
        'Shared regularly on Instagram @ceritakebunnara as a personal gardening diary and exploration of natural-light and close-up photography.',
      ],
    },
    category: 'kreatif',
    categoryLabel: { id: 'Non-Program', en: 'Non-Code' },
    platform: 'Fotografi / Instagram',
    role: { id: 'Fotografer & Penulis', en: 'Photographer & Storyteller' },
    tags: ['Fotografi', 'Kebun Rumah', 'Instagram'],
    highlights: {
      id: [
        'Dokumentasi visual perkembangan tanaman dan kehidupan kebun rumah.',
        'Eksplorasi komposisi fotografi alam dengan pencahayaan natural.',
      ],
      en: [
        'Visual documentation of home gardening and plant growth.',
        'Exploration of natural-light and close-up nature photography.',
      ],
    },
    image: '/images/projects/cerita-kebun-nara.svg',
    accent: ['#15803d', '#0f766e'],
    liveUrl: 'https://www.instagram.com/ceritakebunnara',
    featured: true,
  },
];

export const categories: { id: ProjectCategory; label: LocalizedText }[] = [
  { id: 'karya', label: { id: 'Karya', en: 'Personal Work' } },
  { id: 'pekerjaan', label: { id: 'Pekerjaan', en: 'Client Work' } },
  { id: 'kreatif', label: { id: 'Non-Program', en: 'Non-Code' } },
];
