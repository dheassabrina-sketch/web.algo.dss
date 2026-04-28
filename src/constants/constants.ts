import { Course, NavItem } from '../types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Kursus', href: '/courses' },
  { label: 'Locker', href: '/dashboard' },
  { label: 'Tentang Kami', href: '/about' },
];

const DEFAULT_LESSONS = [
  { id: 'l1', title: 'Pendahuluan & Overview', duration: '10:00', type: 'video' as const },
  { id: 'l2', title: 'Konsep Dasar & Teori', duration: '25:00', type: 'video' as const },
  { id: 'l3', title: 'Implementasi Praktis', duration: '40:00', type: 'video' as const },
  { id: 'l4', title: 'Tugas Proyek 1', duration: '15:00', type: 'quiz' as const },
  { id: 'l5', title: 'Kesimpulan & Next Steps', duration: '08:00', type: 'video' as const },
];

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Digital Marketing Mastery',
    description: 'Pelajari SEO, SEM, dan Social Media Marketing untuk meningkatkan penjualan bisnis Anda secara signifikan di era digital.',
    price: 499000,
    category: 'Digital Marketing',
    level: 'Pemula',
    instructor: 'Andi Pratama',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    duration: '12 Jam',
    isFree: false,
    lessons: DEFAULT_LESSONS
  },
  {
    id: '2',
    title: 'Menjadi Influencer & Konten Kreator',
    description: 'Bangun personal branding yang kuat di Instagram dan TikTok serta pelajari cara monetisasi konten Anda dari nol.',
    price: 0,
    category: 'Influencers',
    level: 'Pemula',
    instructor: 'Siska Amelia',
    thumbnail: 'https://images.unsplash.com/photo-1493723843671-1d655e7d98f0?auto=format&fit=crop&q=80&w=800',
    duration: '5 Jam',
    isFree: true,
    lessons: DEFAULT_LESSONS
  },
  {
    id: '3',
    title: 'Sukses Menjadi Streamer Pro',
    description: 'Panduan lengkap setup streaming, teknik interaksi audience, dan cara mendapatkan sponsorship untuk streamer pemula.',
    price: 299000,
    category: 'Streamers',
    level: 'Pemula',
    instructor: 'Rizwan Hakim',
    thumbnail: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    duration: '8 Jam',
    isFree: false,
    lessons: DEFAULT_LESSONS
  },
  {
    id: '4',
    title: 'Business Analyst Professional',
    description: 'Kuasai teknik analisis data bisnis, modeling, dan pengambilan keputusan berbasis data untuk kemajuan perusahaan.',
    price: 750000,
    category: 'Business Analysts',
    level: 'Menengah',
    instructor: 'Dr. Hendra Gunawan',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bbda38a88ad8?auto=format&fit=crop&q=80&w=800',
    duration: '15 Jam',
    isFree: false,
    lessons: DEFAULT_LESSONS
  },
  {
    id: '5',
    title: 'Data Science with Python',
    description: 'Pelajari dasar-dasar data science, machine learning, dan visualisasi data menggunakan bahasa pemrograman Python.',
    price: 0,
    category: 'Data Scientists',
    level: 'Pemula',
    instructor: 'Maya Sari',
    thumbnail: 'https://images.unsplash.com/photo-1518186239717-2e90987c7903?auto=format&fit=crop&q=80&w=800',
    duration: '10 Jam',
    isFree: true,
    lessons: DEFAULT_LESSONS
  },
  {
    id: '6',
    title: 'Startup Strategist: Zero to One',
    description: 'Langkah demi langkah membangun startup, mulai dari ideation, validation, hingga pitching ke investor.',
    price: 990000,
    category: 'Startups',
    level: 'Lanjut',
    instructor: 'Budi Santoso',
    thumbnail: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=800',
    duration: '20 Jam',
    isFree: false,
    lessons: DEFAULT_LESSONS
  },
  {
    id: '7',
    title: 'Remote Work Mastery',
    description: 'Cara mendapatkan pekerjaan remote di perusahaan global dengan gaji dollar dan manajemen waktu yang efektif.',
    price: 199000,
    category: 'Remote Work',
    level: 'Pemula',
    instructor: 'Tania Putri',
    thumbnail: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=800',
    duration: '6 Jam',
    isFree: false,
    lessons: DEFAULT_LESSONS
  }
];

export const RESOURCE_TEMPLATES = [
  { id: '1', name: 'Business Plan Canvas (Indonesian)', format: 'PDF', size: '1.2 MB' },
  { id: '2', name: 'Marketing Strategy Spreadsheet', format: 'XLSX', size: '450 KB' },
  { id: '3', name: 'Personal Branding Checklist', format: 'PDF', size: '800 KB' },
  { id: '4', name: 'Social Media Content Calendar', format: 'CSV', size: '200 KB' },
  { id: '5', name: 'Startup Fundraising Deck Template', format: 'PPTX', size: '4.5 MB' },
];
