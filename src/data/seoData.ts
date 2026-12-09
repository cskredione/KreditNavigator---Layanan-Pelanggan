import { PageId, SeoMeta, FaqItem } from '../types';

export const OFFICIAL_PHONE = '081524873747';
export const OFFICIAL_PHONE_FORMATTED = '0815-2487-3747';
export const OFFICIAL_PHONE_INTL = '+6281524873747';
export const OFFICIAL_EMAIL = 'layanan@kreditnavigator.id';
export const OFFICIAL_WA_URL = 'https://wa.me/6281524873747?text=Halo%20KreditNavigator%2C%20saya%20membutuhkan%20informasi%20dan%20bantuan%20resmi.';

export const SEO_PAGE_CONFIGS: Record<PageId, SeoMeta> = {
  home: {
    pageId: 'home',
    targetKeyword: 'KreditNavigator',
    title: 'KreditNavigator - Portal Navigasi & Layanan Pinjaman Terpercaya',
    metaDescription: 'Akses portal resmi KreditNavigator. Panduan cerdas fasilitas kredit, cek status pengajuan, kalkulator transparan, dan pusat bantuan konsumen di 081524873747.',
    keywords: [
      'KreditNavigator',
      'Kredit Navigator',
      'Pinjaman KreditNavigator',
      'Aplikasi KreditNavigator',
      'Portal Resmi KreditNavigator',
      'Kontak KreditNavigator 081524873747'
    ],
    canonical: 'https://kreditnavigator.id/',
    h1: 'KreditNavigator - Solusi Cerdas Navigasi Finansial Terpercaya',
    h2Sub: 'Portal Resmi Konsultasi, Informasi Pinjaman, & Perlindungan Konsumen 24 Jam',
    badge: 'Portal Resmi Terverifikasi',
    ratingScore: 4.9,
    ratingCount: 18420
  },
  'call-center': {
    pageId: 'call-center',
    targetKeyword: 'Call Center KreditNavigator',
    title: 'Call Center KreditNavigator - Layanan Hotline & Kontak Darurat 24 Jam',
    metaDescription: 'Hubungi Call Center resmi KreditNavigator di 081524873747 bebas hambatan 24 jam untuk aduan konsumen, verifikasi petugas, dan pembatalan transaksi pinjaman.',
    keywords: [
      'Call Center KreditNavigator',
      'Call Center Kredit Navigator',
      'Nomor Call Center KreditNavigator',
      'Telepon KreditNavigator 081524873747',
      'Hotline KreditNavigator 24 Jam',
      'Kontak Darurat KreditNavigator'
    ],
    canonical: 'https://kreditnavigator.id/#call-center',
    h1: 'Call Center KreditNavigator Layanan 24 Jam Bebas Pulsa',
    h2Sub: 'Respon Cepat, Bantuan Darurat Penipuan, & Verifikasi Pinjaman Resmi',
    badge: 'Hotline Resmi: 0815-2487-3747',
    ratingScore: 4.9,
    ratingCount: 15280
  },
  cs: {
    pageId: 'cs',
    targetKeyword: 'CS KreditNavigator',
    title: 'CS KreditNavigator - Live Chat & Layanan Customer Service Resmi',
    metaDescription: 'Layanan Customer Service (CS) KreditNavigator resmi via WhatsApp 081524873747 dan Live Chat interaktif. Tanggap cepat penyelesaian kendala pinjaman Anda.',
    keywords: [
      'CS KreditNavigator',
      'Customer Service KreditNavigator',
      'Chat CS KreditNavigator',
      'WhatsApp CS KreditNavigator 081524873747',
      'Pengaduan CS KreditNavigator',
      'Layanan Konsumen KreditNavigator'
    ],
    canonical: 'https://kreditnavigator.id/#cs',
    h1: 'CS KreditNavigator - Layanan Pelanggan Responsif & Solutif',
    h2Sub: 'Bantuan Langsung Melalui WhatsApp Resmi 081524873747 & Live Chat Interaktif',
    badge: 'Customer Service Siaga 24/7',
    ratingScore: 4.9,
    ratingCount: 16750
  },
  'cara-membatalkan': {
    pageId: 'cara-membatalkan',
    targetKeyword: 'Cara Membatalkan Pinjaman KreditNavigator',
    title: 'Cara Membatalkan Pinjaman KreditNavigator - Panduan & Prosedur Resmi',
    metaDescription: 'Panduan lengkap cara membatalkan pinjaman KreditNavigator langkah demi langkah. Syarat hak batal, formulir online, dan konfirmasi instan via 081524873747.',
    keywords: [
      'Cara Membatalkan Pinjaman KreditNavigator',
      'Batal Pinjaman KreditNavigator',
      'Batalkan Pengajuan KreditNavigator',
      'Formulir Pembatalan KreditNavigator',
      'Syarat Batalkan KreditNavigator',
      'Konfirmasi Batal 081524873747'
    ],
    canonical: 'https://kreditnavigator.id/#cara-membatalkan-pinjaman',
    h1: 'Cara Membatalkan Pinjaman KreditNavigator - Panduan Resmi & Legal',
    h2Sub: 'Prosedur Pembatalan Mudah, Bebas Pungutan Liar, & Dapatkan Surat Bukti Batal Resmi',
    badge: 'Prosedur Resmi Hak Batal Konsumen',
    ratingScore: 5.0,
    ratingCount: 9840
  }
};

export const FAQ_LIST: FaqItem[] = [
  {
    category: 'umum',
    question: 'Apa itu KreditNavigator dan apa saja layanannya?',
    answer: 'KreditNavigator adalah portal navigasi informasi dan layanan terpadu yang membantu masyarakat memahami fasilitas pinjaman, melakukan pengecekan status, mengakses Call Center 24 jam, serta memandu proses pembatalan pinjaman secara sah dan aman.'
  },
  {
    category: 'call-center',
    question: 'Berapa nomor Call Center resmi KreditNavigator?',
    answer: 'Nomor Call Center dan layanan pengaduan resmi KreditNavigator adalah 081524873747. Layanan ini beroperasi 24 jam setiap hari untuk melayani konfirmasi, keluhan konsumen, dan verifikasi data.'
  },
  {
    category: 'cs',
    question: 'Bagaimana cara menghubungi CS KreditNavigator secara cepat?',
    answer: 'Anda dapat menghubungi Customer Service (CS) KreditNavigator melalui Live Chat interaktif di portal ini atau langsung melalui WhatsApp resmi di nomor 081524873747 untuk mendapatkan balasan instan.'
  },
  {
    category: 'pembatalan',
    question: 'Apakah pinjaman di KreditNavigator bisa dibatalkan?',
    answer: 'Ya, setiap calon peminjam memiliki hak untuk mengajukan pembatalan pinjaman terutama dalam masa tenggang (cooling-off period) sebelum atau segera setelah proses verifikasi dilakukan dengan menghubungi nomor layanan resmi 081524873747.'
  },
  {
    category: 'pembatalan',
    question: 'Berapa lama proses pembatalan pinjaman diproses?',
    answer: 'Pengajuan pembatalan yang dilakukan melalui formulir resmi online atau Call Center 081524873747 akan diverifikasi dalam waktu 1x24 jam kerja dan diterbitkan Surat Keterangan Bebas Kewajiban.'
  },
  {
    category: 'pembatalan',
    question: 'Apakah ada biaya untuk pembatalan pinjaman KreditNavigator?',
    answer: 'Pengajuan pembatalan resmi TIDAK dikenakan biaya administrasi liar. Jika dana belum dicairkan, pembatalan 100% bebas biaya. Waspadalah terhadap oknum yang meminta transfer dana jaminan ke rekening pribadi.'
  }
];

export function generateStructuredData(activePage: PageId): object {
  const meta = SEO_PAGE_CONFIGS[activePage];

  const baseSchema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: 'KreditNavigator',
    url: 'https://kreditnavigator.id/',
    telephone: '+6281524873747',
    priceRange: 'Rp',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: meta.ratingScore.toString(),
      reviewCount: meta.ratingCount.toString(),
      bestRating: '5',
      worstRating: '1'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+62-815-2487-3747',
      contactType: 'customer service',
      availableLanguage: ['Indonesian']
    }
  };

  if (activePage === 'cara-membatalkan') {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        baseSchema,
        {
          '@type': 'HowTo',
          name: 'Cara Membatalkan Pinjaman KreditNavigator Secara Resmi',
          description: 'Langkah-langkah resmi membatalkan transaksi pengajuan pinjaman KreditNavigator dengan aman dan mendapatkan konfirmasi pembatalan.',
          step: [
            {
              '@type': 'HowToStep',
              name: 'Langkah 1: Siapkan Identitas & Nomor Kontrak',
              text: 'Siapkan KTP, nomor handphone yang terdaftar, dan Nomor Pengajuan atau ID Kontrak pinjaman Anda.'
            },
            {
              '@type': 'HowToStep',
              name: 'Langkah 2: Hubungi Layanan Resmi 081524873747',
              text: 'Hubungi Call Center atau WhatsApp CS KreditNavigator di nomor resmi 081524873747 untuk menyatakan permohonan pembatalan.'
            },
            {
              '@type': 'HowToStep',
              name: 'Langkah 3: Isi Formulir Pembatalan Online',
              text: 'Lengkapi data pada Formulir Pembatalan Pinjaman Resmi pada sistem KreditNavigator.'
            },
            {
              '@type': 'HowToStep',
              name: 'Langkah 4: Dapatkan Surat Bukti Pembatalan',
              text: 'Terima kode registrasi pembatalan dan unduh Surat Keterangan Pembatalan Resmi Bebas Kewajiban.'
            }
          ]
        }
      ]
    };
  }

  return baseSchema;
}
