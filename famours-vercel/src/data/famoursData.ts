export type LightModeId = 'static-red' | 'white-pulse' | 'strobo-party';

export interface ProductEdition {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  angleLabel: string;
  tag: string;
  includes: string[];
  description: string;
}

export interface LightModeOption {
  id: LightModeId;
  name: string;
  shortDesc: string;
  swatchColor: string;
}

export interface TestimonialItem {
  id: string;
  handle: string;
  name: string;
  location: string;
  platform: 'Instagram' | 'TikTok';
  quote: string;
  image: string;
  likes: string;
  dateLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PolicyDoc {
  id: 'privacy' | 'terms' | 'shipping';
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

export const LOGO_IMAGE = '/assets/famours/logo.jpg';

export const PRODUCT_EDITIONS: ProductEdition[] = [
  {
    id: 'signature-red',
    name: 'FAMOURS Official Lightstick — Signature Edition',
    subtitle: 'Crimson Horn Core · Orbit Glow',
    price: 800000,
    image: '/assets/aistudio/Gemini_Generated_Image_9o82cr9o82cr9o82_0deb5248.jpeg',
    angleLabel: '0° Front Signature',
    tag: 'Signature Drop',
    includes: [
      'FAMOURS Official Lightstick Unit',
      'Strap Streetwear Exclusive (Red)',
      'Quick Start Concert Sync Card',
    ],
    description:
      'Siluet ikonik dengan aksen tanduk merah transparan, cincin orbit bercahaya, dan bodi matte black ergonomis siap guncang arena konser.',
  },
  {
    id: 'star-core',
    name: 'FAMOURS Official Lightstick — Star Core Dual Edition',
    subtitle: 'White Matte Body · Compass Star Dome',
    price: 850000,
    image: '/assets/famours/lightstick-star.jpg',
    angleLabel: '90° Dual Star View',
    tag: 'Limited White',
    includes: [
      'FAMOURS Star Core Lightstick (Clean White)',
      'Strap Streetwear Exclusive',
      'Sticker Pack Gen-Z Coded',
    ],
    description:
      'Tampilan clean white kontras dengan emblem bintang 8-arah berlapis aksen merah #FF0022 untuk karakter bold yang stand-out.',
  },
  {
    id: 'chrome-orbit',
    name: 'FAMOURS Official Lightstick — Chrome Orbit Edition',
    subtitle: 'Brushed Metallic Grip · Clear Dome',
    price: 885000,
    image: '/assets/famours/lightstick-orbit.jpg',
    angleLabel: '180° Orbit Profile',
    tag: 'Stage Pro',
    includes: [
      'FAMOURS Chrome Orbit Lightstick',
      'USB-C Braided Charging Cable',
      'Strap Streetwear Exclusive',
    ],
    description:
      'Finishing metalik industrial dengan kubah transparan berkilau tinggi, dirancang untuk pantulan cahaya maksimal di venue outdoor.',
  },
  {
    id: 'prism-facet',
    name: 'FAMOURS Official Lightstick — Prism Facet Edition',
    subtitle: 'Geometric Crystal Head · Matte Black',
    price: 920000,
    image: '/assets/famours/lightstick-prism.jpg',
    angleLabel: '270° Prism Geometry',
    tag: 'Streetwear Cut',
    includes: [
      'FAMOURS Prism Facet Lightstick',
      'Strap Streetwear Exclusive',
      'Protective Velvet Pouch',
    ],
    description:
      'Kepala kristal geometris dengan refleksi multi-sudut yang memecah cahaya merah dan putih menjadi efek panggung yang tajam.',
  },
  {
    id: 'collector-box',
    name: 'FAMOURS Official Lightstick — Exclusive Collector Box',
    subtitle: 'Full Merch Bundle · Matte Black Box',
    price: 950000,
    image: '/assets/famours/lightstick-box.jpg',
    angleLabel: '360° Full Box Set',
    tag: 'Collector Bundle',
    includes: [
      'FAMOURS Official Lightstick Unit',
      'Exclusive Matte Black Collector Box',
      'Strap Streetwear Exclusive + 4 Family Photocards',
    ],
    description:
      'Paket kolektor lengkap dengan box eksklusif hitam matte, strap streetwear edisi terbatas, dan sertifikat keaslian FAMOURS.',
  },
];

export const LIGHT_MODES: LightModeOption[] = [
  {
    id: 'static-red',
    name: 'Static Red',
    shortDesc: 'Cahaya merah solid #FF0022 penuh energi dan keberanian.',
    swatchColor: '#FF0022',
  },
  {
    id: 'white-pulse',
    name: 'White Pulse',
    shortDesc: 'Denyut cahaya putih ritmis mengikuti tempo musik konser.',
    swatchColor: '#FFFFFF',
  },
  {
    id: 'strobo-party',
    name: 'Strobo / Party Mode',
    shortDesc: 'Kilatan cepat merah-putih untuk hype maksimal saat drop lagu.',
    swatchColor: '#FF0022',
  },
];

export const PRODUCT_SPECS = [
  {
    label: 'Konektivitas',
    value: 'Bluetooth 5.2 Concert Sync',
    detail: 'Sinkronisasi otomatis dengan sistem tata cahaya panggung & aplikasi konser.',
  },
  {
    label: 'Daya Tahan Baterai',
    value: 'Hingga 8 Jam Aktif',
    detail: 'Baterai isi ulang USB-C fast charging atau mode cadangan AAA untuk maraton festival.',
  },
  {
    label: 'Aksesori Bawaan',
    value: 'Strap Streetwear Exclusive',
    detail: 'Lanyard tenun heavy-duty dengan emblem FAMOURS anti-lepas saat moshing atau fanchant.',
  },
];

export const LOGO_PHILOSOPHY = [
  {
    symbol: 'F',
    title: 'Famous',
    meaning: 'Mewakili cita-cita besar untuk menjadi brand merchandise K-Pop dan streetwear yang dikenal luas.',
  },
  {
    symbol: '4',
    title: 'Angka 4',
    meaning: 'Merepresentasikan 4 anggota keluarga yang menjadi pondasi dan support system utama di balik FAMOURS.',
  },
  {
    symbol: 'S',
    title: 'Ours',
    meaning: 'Melambangkan bahwa setiap karya, langkah, dan kesuksesan adalah milik bersama (our journey).',
  },
  {
    symbol: '★',
    title: 'Bintang',
    meaning: 'Simbol cahaya di tengah kegelapan, terinspirasi dari lautan ribuan lightstick yang menyala indah saat konser.',
  },
  {
    symbol: '◎',
    title: 'Garis Orbit',
    meaning: 'Menggambarkan perjalanan dinamis yang menghubungkan keluarga, ide, proses kreatif, hingga pencapaian puncak.',
  },
];

export const COLOR_MEANINGS = [
  {
    name: 'Hitam',
    hex: '#000000',
    meaning: 'Pondasi kekuatan, karakter hiphop, dan streetwear vibe.',
    swatchClass: 'bg-black border border-neutral-700',
  },
  {
    name: 'Merah',
    hex: '#FF0022',
    meaning: 'Energi, keberanian, dan stand-out di tengah keramaian.',
    swatchClass: 'bg-[#FF0022] border border-[#FF0022]',
  },
  {
    name: 'Putih',
    hex: '#FFFFFF',
    meaning: 'Kebebasan, ekspresi diri, dan individuality.',
    swatchClass: 'bg-white border border-neutral-300',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    handle: '@kpop_vibe24',
    name: 'Keysha Adira',
    location: 'Jakarta · Concert Pit',
    platform: 'TikTok',
    quote:
      'Lightstick-nya swag banget! Warnanya menyala parah pas dipakai di concert section festival.',
    image: '/assets/aistudio/Gemini_Generated_Image_9o82cr9o82cr9o82_0deb5248.jpeg',
    likes: '14.2K',
    dateLabel: '2 hari lalu',
  },
  {
    id: 'rev-2',
    handle: '@hype_chick',
    name: 'Nadine Clarissa',
    location: 'Bandung · Streetwear Fitcheck',
    platform: 'Instagram',
    quote:
      'Desainnya Gen-Z banget, bukan sekadar lightstick tapi udah jadi fashion statement!',
    image: '/assets/famours/lightstick-star.jpg',
    likes: '9.8K',
    dateLabel: '5 hari lalu',
  },
  {
    id: 'rev-3',
    handle: '@reynard.drip',
    name: 'Reynard Pratama',
    location: 'Surabaya · Collector Box',
    platform: 'Instagram',
    quote:
      'Box hitam matte-nya clean parah, strap-nya tebal dan Bluetooth sync langsung nyambung di venue!',
    image: '/assets/famours/lightstick-box.jpg',
    likes: '7.4K',
    dateLabel: '1 minggu lalu',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-bluetooth',
    question: 'Apakah lightstick FAMOURS bisa dihubungkan via Bluetooth saat konser?',
    answer:
      'Ya. Setiap unit FAMOURS Official Lightstick dibekali chip Bluetooth 5.2 Concert Sync yang kompatibel dengan sistem kontrol cahaya arena konser dan aplikasi smartphone resmi untuk sinkronisasi warna real-time.',
  },
  {
    id: 'faq-battery',
    question: 'Berapa lama daya tahan baterai saat mode lampu aktif?',
    answer:
      'Pada mode Static Red atau White Pulse, baterai bertahan hingga 8 jam pemakaian penuh—cukup untuk satu konser lengkap plus encore. Mode Strobo/Party bertahan sekitar 5–6 jam dan mendukung pengisian cepat via USB-C.',
  },
  {
    id: 'faq-box',
    question: 'Apakah produk ini mendapatkan strap dan box eksklusif?',
    answer:
      'Seluruh varian mendapatkan Strap Streetwear Exclusive bawaan. Untuk kemasan hardcase Collector Matte Black Box serta set photocard keluarga FAMOURS tersedia lengkap di varian Exclusive Collector Box (Rp 950.000).',
  },
  {
    id: 'faq-return',
    question: 'Bagaimana cara melakukan pengembalian barang jika terdapat kendala teknis?',
    answer:
      'Kami memberikan garansi tukar unit baru 14 hari sejak barang diterima untuk kendala LED, tombol, atau modul Bluetooth. Cukup hubungi Customer Service WhatsApp kami di bagian Contact dengan melampirkan video unboxing dan nomor pesanan.',
  },
];

export const POLICY_DOCS: Record<PolicyDoc['id'], PolicyDoc> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    updated: 'Berlaku mulai November 2026',
    sections: [
      {
        heading: 'Data Pemesanan & Pengiriman',
        body: 'FAMOURS hanya mengumpulkan nama, nomor WhatsApp, dan alamat pengiriman untuk memproses pesanan lightstick serta pembaruan resi pengiriman.',
      },
      {
        heading: 'Keamanan Informasi',
        body: 'Informasi pelanggan tidak pernah diperjualbelikan atau dibagikan kepada pihak ketiga di luar mitra logistik resmi.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms of Service',
    updated: 'Berlaku mulai November 2026',
    sections: [
      {
        heading: 'Keaslian Produk',
        body: 'Seluruh unit yang dipesan melalui platform resmi FAMOURS dijamin 100% original dengan nomor seri verifikasi.',
      },
      {
        heading: 'Garansi & Penukaran',
        body: 'Klaim garansi teknis berlaku 14 hari kalender dengan syarat menyertakan video unboxing tanpa jeda.',
      },
    ],
  },
  shipping: {
    id: 'shipping',
    title: 'Shipping Info',
    updated: 'Pengiriman Seluruh Indonesia',
    sections: [
      {
        heading: 'Estimasi Pengiriman',
        body: 'Pesanan Jabodetabek diproses 1–2 hari kerja. Pengiriman luar kota dan seluruh Indonesia memakan waktu 2–5 hari kerja dengan pelindung bubble-wrap ganda.',
      },
      {
        heading: 'Gratis Ongkir & COD',
        body: 'Gratis ongkos kirim untuk seluruh varian Exclusive Collector Box dan tersedia opsi verifikasi pengiriman sebelum acara konser berlangsung.',
      },
    ],
  },
};

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
