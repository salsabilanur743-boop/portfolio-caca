import { Project, Skill } from './types';

export const HERO_DATA = {
  badge: 'High School Student & Agritech Enthusiast',
  title: 'Membudidayakan Masa Depan Pertanian',
  subtitle: 'Exploring the intersection of ancestral agricultural wisdom and modern cultivation technologies to build sustainable food systems for tomorrow.',
  heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0dEuO-JX2SglosSEQU-aPLp61IXQ4G_MdiYumoQHCEbKYHC9WbwO_JMbaO6lvY1S2xVLpvFof8T9vX-6bxfElODyaZOEQL8--X8_Vd8r0GkArFfrgTU5xKlTq11kc5u3G-RZEgYcdY0oXPh6NimutpDUFBnTHn0lxxrQMhrjuvxBMBWcbYCuxtg9MaxLUEmvnQ_l-nIUNZ4fKZgdPT85qyc8octF8HnIjtFf5w6y0tvUrkhjURHYQ',
  heroImageAlt: 'Lush indoor hydroponic vertical farming setup with vibrant green leafy plants under grow lights.',
};

export const ABOUT_DATA = {
  title: 'Tentang Saya',
  content: 'Halo! Saya Zalifa, seorang pelajar SMA yang memiliki gairah mendalam terhadap pertanian berkelanjutan dan teknologi modern. Saya percaya bahwa masa depan pangan kita bergantung pada kemampuan kita untuk menggabungkan kebijaksanaan bertani tradisional dengan inovasi agrikultur presisi. Melalui eksperimen di pekarangan rumah dan kebun sekolah, saya terus belajar bagaimana kita dapat menanam lebih cerdas, bukan lebih keras.',
  aboutImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4Vx15p5nOVeNSX2Pkr7SnuxKTPMId3vT2DMV2qzDYYcrE0hKN4K00BVsEabmube6pQR7lls2ObXmzhLi_Zz6nur0VmQSO9_WspXnFdXxMD6JvxC4yZUbnUa9T2q8K9pukyUD-fsxtckNpiTlP0HCN3nkPBJyX4vGnKnKnELFepm-Hyk4NawmIUgMbK8DkJaRZ5Rx1lts-g2OYQvgZANGwpgbAWunL3iQEHdNHqE3URyxaODc8CuMO',
  aboutImageAlt: 'Macro shot of dark soil being held by hands with a tiny green sprout emerging.',
};

export const SKILLS_DATA: Skill[] = [
  {
    id: 'urban-farming',
    title: 'Urban Farming',
    iconName: 'nature',
    description: 'Memaksimalkan ruang terbatas di perkotaan untuk produksi pangan organik yang efisien.',
    extendedDetails: 'Mengembangkan teknik vertical garden, microgreens, dan pemanfaatan rooftop sekolah untuk menanam bahan pangan harian dengan efisiensi lahan hingga 300% dibanding pertanian konvensional.',
    toolsUsed: ['Vertical Shelving', 'Microgreen Trays', 'Drip Irrigation', 'Compost Starter']
  },
  {
    id: 'hidroponik',
    title: 'Hidroponik',
    iconName: 'water_drop',
    description: 'Desain dan pemeliharaan sistem NFT dan DFT untuk budidaya sayuran daun tanpa tanah.',
    extendedDetails: 'Membuat sirkulasi nutrisi terukur dengan monitoring pH (5.8 - 6.5) dan PPM/PDS otomatis. Mengoptimalkan pertumbuhan bayam, kangkung, dan selada air tanpa pestisida kimia.',
    toolsUsed: ['Sistem NFT & DFT', 'PPM/EC Meter', 'pH Controller', 'Formulasi AB Mix']
  },
  {
    id: 'teknologi-pertanian',
    title: 'Teknologi Pertanian',
    iconName: 'sensors',
    description: 'Penerapan sensor kelembaban IoT sederhana untuk pemantauan presisi.',
    extendedDetails: 'Merakit sensor Arduino/ESP32 terhubung Wi-Fi untuk mengukur suhu udara, kelembaban tanah, dan intensitas cahaya secara real-time demi efisiensi penyiraman.',
    toolsUsed: ['ESP32 Microcontroller', 'Capacitive Soil Sensor', 'DHT22 Sensor', 'Blynk / Dashboard']
  },
  {
    id: 'manajemen-tanah',
    title: 'Manajemen Tanah',
    iconName: 'compost',
    description: 'Pembuatan pupuk kompos dan pemahaman dasar mikrobiologi tanah untuk kesehatan tanaman.',
    extendedDetails: 'Memformulasi kompos Takakura dan metode anaerobik dari sisa dapur domestik untuk menyuburkan struktur fisik tanah dan merangsang cacing tanah serta mikroorganisme baik.',
    toolsUsed: ['Metode Takakura', 'Inokulan EM4', 'Mikroskop Sederhana', 'Tes Kertas pH Tanah']
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'kebun-sekolah',
    title: 'Kebun Sekolah',
    tags: ['Manajemen', 'Komunitas'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAaE8J-TPz1wEWJDeQyG-ezxVPiBO3ouzTtYW8TKN2jMMqkJAwFrLL8WFkObxr2k_VdMKwLdx6Gg7oK1I0uD1TlRc5BWy5cCzZYE0VVxNxkIafZpajwrOZ7oh6U0WELswFF79Rat1C8pPWRDNBfOFpovKT2CTPS-EL_QObG2bVm8ol4PdJ_E-00YFJ9UKkx9IBp9dD2tYzsZs4r3YkXa8C9739N9_bHI-us13KAbxqzilqc3oogJRYd',
    shortDescription: 'Menginisiasi dan mengelola revitalisasi lahan kosong di area sekolah menjadi kebun sayur produktif yang dikelola oleh siswa.',
    fullDescription: 'Proyek Kebun Sekolah lahir dari keinginan untuk mengubah sudut lahan terbengkalai seluas 45m² menjadi ekosistem pembelajaran terbuka. Dengan menggandeng klub pecinta lingkungan sekolah, kami merancang bedengan kayu raised-bed, mengolah tanah dengan kompos buatan sendiri, dan membagikan hasil panen perdana berupa 30kg sayuran segar ke kantin dan staf sekolah.',
    actionText: 'Baca Selengkapnya',
    date: 'Januari - Mei 2024',
    highlights: [
      'Merevitalisasi 45m² lahan terbengkalai menjadi kebun produktif',
      'Membuat 12 unit bedengan sayur organik yang dirawat oleh 25+ siswa volunteer',
      'Menghasilkan panen berkala tanpa pestisida sintetis',
      'Mengadakan lokakarya pemilahan sampah organik bulanan untuk siswa'
    ],
    stats: [
      { label: 'Luas Lahan', value: '45 m²' },
      { label: 'Siswa Terlibat', value: '25+' },
      { label: 'Hasil Panen/Bulan', value: '35 kg' }
    ]
  },
  {
    id: 'eksperimen-pupuk',
    title: 'Eksperimen Pupuk Organik',
    tags: ['Riset', 'Tanah'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsIrAOn-3LDSsfSrI7IkG9_HCYDA2t3ZbOTZ9IC6SmEkszpCPm_tvqQiAfqvs5qcOaExkwDUzApxjzRyMDYkMYX8HEb3-_5SDh_dcd6s10jSm9EpWgTTD1HtVtfPqWsW43ST9O5f7tiPaCtZ3sWN8mSLXKQM-Zp1oBc5AxihFZATz8eJ8f_54uioLwvZltNIxDQ8yxbDP9H3OV_0YuR6DVVKlY3GPwu-ymYs0kY-ugo6QqYV9HJH2I',
    shortDescription: 'Penelitian mandiri membandingkan efektivitas berbagai campuran kompos limbah rumah tangga terhadap pertumbuhan tanaman cabai.',
    fullDescription: 'Eksperimen ini menguji 4 variasi campuran pupuk organik: Kompos Kulit Pisang & Cangkang Telur, Kompos Ampas Kopi, Kompos Kasgot, dan Kontrol Tanah Biasa. Pengukuran dilakukan selama 8 minggu mencakup tinggi batang, jumlah daun, ketahanan terhadap hama, dan waktu munculnya bunga pertama.',
    actionText: 'Baca Selengkapnya',
    date: 'Maret - Juni 2024',
    highlights: [
      'Membandingkan 4 jenis perlakuan nutrisi organik pada 20 bibit cabai rawit',
      'Formula Kulit Pisang + Cangkang Telur meningkatkan kecepatan pembungaan hingga 22%',
      'Mengurangi ketergantungan pupuk kimia NPK pada skala kebun rumah',
      'Dokumentasi ilmiah tersusun rapi dalam laporan eksperimen karya ilmiah remaja'
    ],
    stats: [
      { label: 'Bibit Diuji', value: '20 Sampel' },
      { label: 'Durasi Riset', value: '8 Minggu' },
      { label: 'Peningkatan Bunga', value: '+22%' }
    ]
  },
  {
    id: 'blog-agrikultur',
    title: 'Blog Agrikultur',
    tags: ['Literasi', 'Digital'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDpUyPtGPvrOA3RVfB0JmSImOogM3ouTxy_W4TWz0Jf4xOMDE1tcdtZeftsTYhtDOsQgkX4ocycGFTAX4G2kOVVI_jfNzloEQQ3BWjWvIUYRAAFgImu1dZewffO_SKPcet4KVLFPKXH8LlinZ762V0gd3Iw6kX4ctlPmONuiEO-3Keaaz_8lP8QtcBBGRPQgV34_VoTPlHaxrM2hp6E6B0nRMjMBX14E37Tf7j4fS890-qlcHlz21V',
    shortDescription: 'Mendokumentasikan perjalanan belajar, membagikan tips urban farming, dan menerjemahkan jurnal agrikultur kompleks ke bahasa yang mudah dipahami.',
    fullDescription: 'Platform edukasi digital berbasis web sederhana tempat Zalifa mempublikasikan artikel mingguan. Topik berkisar dari tutorial hidroponik DIY murah bagi pemula, panduan mengenali kekurangan hara tanaman lewat warna daun, hingga ringkasan teknologi pertanian presisi berbasis AI.',
    actionText: 'Kunjungi Blog',
    date: 'Aktif Sejak 2023',
    highlights: [
      '15+ Artikel terpublikasi seputar urban farming & hidroponik',
      'Panduan visual infografis mengenali penyakit tanaman',
      'Pembaca aktif dari kalangan teman sebaya, penggiat kebun rumah, dan komunitas muda',
      'Menerjemahkan konsep agrikultur ilmiah menjadi bahasa populer yang ramah pemula'
    ],
    stats: [
      { label: 'Artikel', value: '15+ Post' },
      { label: 'Pembaca/Bulan', value: '1,200+' },
      { label: 'Topik Utama', value: 'Urban Ag' }
    ]
  }
];
