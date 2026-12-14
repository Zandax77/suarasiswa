import { Aspiration, Poll, Announcement, UserAccount, ReportToPembina } from './types';

export const INITIAL_ASPIRATIONS: Aspiration[] = [
  {
    id: 'ASP-2026-001',
    title: 'Penambahan Tempat Sampah Pemilahan di Koridor Utama',
    category: 'Lingkungan sekolah',
    description: 'Siswa sering bingung membuang sampah organik dan anorganik karena tempat sampah di koridor masih dicampur. Mohon diadakan pemisahan jenis sampah agar sekolah kita semakin peduli lingkungan.',
    authorName: 'Ahmad Rizki',
    authorClass: 'XI IPA 2',
    isAnonymous: false,
    photoUrl: '/assets/aistudio/image_e0808ef0.png',
    status: 'Diproses',
    votes: 48,
    createdAt: '2026-03-01T08:30:00Z',
    updatedAt: '2026-03-03T10:15:00Z',
    officialResponse: {
        responderName: 'Rivaldi (Ketua OSIS)',
        responderRole: 'Pengurus OSIS',
        content: 'Terima kasih atas aspirasinya! Pengurus OSIS telah berkoordinasi dengan tim sarpras dan pengadaan 6 set tempat sampah terpilah akan direalisasikan minggu depan.',
        updatedAt: '2026-03-03T10:15:00Z'
    },
    statusHistory: [
      { status: 'Menunggu', note: 'Aspirasi diterima sistem', updatedBy: 'Sistem', updatedAt: '2026-03-01T08:30:00Z' },
      { status: 'Ditinjau', note: 'Diverifikasi oleh Sekbid Sarpras OSIS', updatedBy: 'Rivaldi', updatedAt: '2026-03-02T09:00:00Z' },
      { status: 'Diproses', note: 'Disetujui Pembina dan masuk tahap pengadaan', updatedBy: 'Rivaldi', updatedAt: '2026-03-03T10:15:00Z' }
    ],
    comments: [
      { id: 'c1', author: 'Siti Aminah (X IPS 1)', role: 'Siswa', content: 'Setuju banget! Biar sekolah kita juara Adiwiyata.', createdAt: '2026-03-01T09:00:00Z' },
      { id: 'c2', author: 'Rivaldi (Ketua OSIS)', role: 'Pengurus OSIS', content: 'Terima kasih dukungannya kawan-kawan.', createdAt: '2026-03-02T09:30:00Z' }
    ]
  },
  {
    id: 'ASP-2026-002',
    title: 'Perbaikan Koneksi Wi-Fi di Area Perpustakaan',
    category: 'Fasilitas sekolah',
    description: 'Saat jam istirahat atau jam belajar mandiri, akses internet di perpustakaan sering terputus-putus. Padahal banyak siswa yang membutuhkan referensi online untuk tugas.',
    authorName: 'Hamba Allah',
    authorClass: 'XII IPS 3',
    isAnonymous: true,
    photoUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800',
    status: 'Selesai',
    votes: 74,
    createdAt: '2026-02-20T10:00:00Z',
    updatedAt: '2026-02-27T14:00:00Z',
    officialResponse: {
        responderName: 'Bapak Drs. H. Sutrisno, M.Pd',
        responderRole: 'Pembina OSIS',
        content: 'Tim IT sekolah telah memasang access point tambahan di area perpustakaan pada tanggal 26 Februari lalu. Silakan dicoba kembali.',
        updatedAt: '2026-02-27T14:00:00Z'
    },
    statusHistory: [
      { status: 'Menunggu', note: 'Aspirasi masuk', updatedBy: 'Sistem', updatedAt: '2026-02-20T10:00:00Z' },
      { status: 'Ditinjau', note: 'Diteruskan ke Tim IT Sekolah', updatedBy: 'Pengurus OSIS', updatedAt: '2026-02-22T11:00:00Z' },
      { status: 'Diproses', note: 'Penggantian perangkat router Wi-Fi', updatedBy: 'Tim IT', updatedAt: '2026-02-25T09:00:00Z' },
      { status: 'Selesai', note: 'Perangkat aktif dan dites lancar', updatedBy: 'Pembina OSIS', updatedAt: '2026-02-27T14:00:00Z' }
    ],
    comments: [
      { id: 'c3', author: 'Budi Santoso', role: 'Siswa', content: 'Wah sekarang udah ngebut banget, mantap!', createdAt: '2026-02-28T08:00:00Z' }
    ]
  },
  {
    id: 'ASP-2026-003',
    title: 'Pekan Olahraga Antar Kelas (Classmeeting) E-Sports & Basket',
    category: 'Kegiatan sekolah',
    description: 'Usul agar classmeeting semester ini tidak hanya lomba fisik seperti sepak bola dan basket, tetapi juga ditambah turnamen Mobile Legends / E-Sports yang sportif dan edukatif.',
    authorName: 'Dimas Anggara',
    authorClass: 'XI IPS 1',
    isAnonymous: false,
    photoUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=800',
    status: 'Ditinjau',
    votes: 92,
    createdAt: '2026-03-04T13:20:00Z',
    updatedAt: '2026-03-05T08:00:00Z',
    officialResponse: {
        responderName: 'Nabila (Sekbid Olahraga)',
        responderRole: 'Pengurus OSIS',
        content: 'Ide yang menarik! Kami sedang merumuskan aturan teknis agar turnamen E-Sports bisa dipertandingkan secara fair dengan izin pembina.',
        updatedAt: '2026-03-05T08:00:00Z'
    },
    statusHistory: [
      { status: 'Menunggu', note: 'Aspirasi masuk', updatedBy: 'Sistem', updatedAt: '2026-03-04T13:20:00Z' },
      { status: 'Ditinjau', note: 'Dibahas dalam rapat pleno OSIS', updatedBy: 'Nabila', updatedAt: '2026-03-05T08:00:00Z' }
    ],
    comments: [
      { id: 'c4', author: 'Rian Ganteng', role: 'Siswa', content: 'Setuju banget adain turnamen MLBB!', createdAt: '2026-03-04T15:00:00Z' }
    ]
  },
  {
    id: 'ASP-2026-004',
    title: 'Penambahan Jam Belajar Tambahan / Klinik Ujian SNBT',
    category: 'Akademik',
    description: 'Untuk siswa kelas XII, mohon diadakan program bimbingan belajar tambahan gratis atau klinik bedah soal SNBT setiap Hari Jumat setelah jam sekolah.',
    authorName: 'Clara Devina',
    authorClass: 'XII IPA 1',
    isAnonymous: false,
    status: 'Diproses',
    votes: 65,
    createdAt: '2026-03-02T14:00:00Z',
    updatedAt: '2026-03-04T11:00:00Z',
    officialResponse: {
        responderName: 'Ibu Dra. Hj. Nurul Hidayah',
        responderRole: 'Pembina OSIS',
        content: 'Program klinik SNBT sedang dikoordinasikan dengan guru Bimbingan Konseling dan bidang kurikulum. Jadwal resmi akan diumumkan segera.',
        updatedAt: '2026-03-04T11:00:00Z'
    },
    statusHistory: [
      { status: 'Menunggu', note: 'Aspirasi masuk', updatedBy: 'Sistem', updatedAt: '2026-03-02T14:00:00Z' },
      { status: 'Ditinjau', note: 'Diteruskan ke kurikulum', updatedBy: 'OSIS', updatedAt: '2026-03-03T10:00:00Z' },
      { status: 'Diproses', note: 'Penyusunan jadwal guru pembimbing', updatedBy: 'Pembina', updatedAt: '2026-03-04T11:00:00Z' }
    ],
    comments: []
  },
  {
    id: 'ASP-2026-005',
    title: 'Pengadaan Dispenser Air Minum Isi Ulang di Setiap Lantai',
    category: 'Fasilitas sekolah',
    description: 'Agar mengurangi sampah botol plastik sekali pakai, alangkah baiknya sekolah menyediakan dispenser air minum steril di setiap lantai gedung.',
    authorName: 'Fikri Haikal',
    authorClass: 'X MIPA 3',
    isAnonymous: false,
    status: 'Tidak Dapat Direalisasikan',
    votes: 31,
    createdAt: '2026-02-15T09:00:00Z',
    updatedAt: '2026-02-18T16:00:00Z',
    officialResponse: {
        responderName: 'Bapak Drs. H. Sutrisno, M.Pd',
        responderRole: 'Pembina OSIS',
        content: 'Terima kasih usulannya. Setelah dikaji oleh manajemen sekolah, kendala perawatan kebersihan dan sterilisasi air serta keterbatasan instalasi listrik belum memungkinkan saat ini. Namun kantin sudah menyediakan galon isi ulang.',
        updatedAt: '2026-02-18T16:00:00Z'
    },
    statusHistory: [
      { status: 'Menunggu', note: 'Aspirasi masuk', updatedBy: 'Sistem', updatedAt: '2026-02-15T09:00:00Z' },
      { status: 'Ditinjau', note: 'Rapat koordinasi sarpras', updatedBy: 'OSIS', updatedAt: '2026-02-17T10:00:00Z' },
      { status: 'Tidak Dapat Direalisasikan', note: 'Belum memungkinkan karena kendala teknis pemeliharaan', updatedBy: 'Pembina OSIS', updatedAt: '2026-02-18T16:00:00Z' }
    ],
    comments: []
  },
  {
    id: 'ASP-2026-006',
    title: 'Penerangan Tambahan di Tempat Parkir Sepeda Siswa',
    category: 'Lingkungan sekolah',
    description: 'Saat kegiatan ekstrakurikuler sore hari selesai menjelang maghrib, lampu di area parkir sepeda terlalu redup sehingga kurang aman.',
    authorName: 'Hamba Allah',
    authorClass: 'XI IPS 2',
    isAnonymous: true,
    status: 'Menunggu',
    votes: 19,
    createdAt: '2026-03-05T16:00:00Z',
    updatedAt: '2026-03-05T16:00:00Z',
    statusHistory: [
      { status: 'Menunggu', note: 'Aspirasi baru masuk', updatedBy: 'Sistem', updatedAt: '2026-03-05T16:00:00Z' }
    ],
    comments: []
  }
];

export const INITIAL_POLL: Poll = {
  id: 'poll-01',
  question: 'Kegiatan apa yang paling kamu nantikan untuk Porseni / Classmeeting semester ini?',
  options: [
    { id: 'opt-1', text: 'Turnamen E-Sports (Mobile Legends)', votes: 142 },
    { id: 'opt-2', text: 'Kompetisi Basket 3x3', votes: 98 },
    { id: 'opt-3', text: 'Lomba Paduan Suara & Akustik', votes: 76 },
    { id: 'opt-4', text: 'Fashion Show Daur Ulang Sampah', votes: 54 }
  ],
  totalVotes: 370,
  isActive: true,
  endDate: '2026-03-30T23:59:59Z'
};

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Sidang Pleno Terbuka OSIS & Musyawarah Aspirasi',
    content: 'Seluruh perwakilan kelas diundang hadir pada hari Rabu, 18 Maret 2026 di Aula Utama untuk membahas 10 aspirasi teratas yang masuk melalui platform Suara Siswa.',
    author: 'Pengurus OSIS Periode 2025/2026',
    date: '2026-03-05',
    priority: 'important'
  },
  {
    id: 'ann-2',
    title: 'Pemberitahuan Batas Pengiriman Usulan Program Kerja',
    content: 'Batas akhir pengajuan usulan program kerja ekstrakurikuler dan OSIS untuk tahun ajaran baru adalah tanggal 25 Maret 2026.',
    author: 'Pembina OSIS',
    date: '2026-03-01',
    priority: 'info'
  }
];

export const INITIAL_ACCOUNTS: UserAccount[] = [
  {
    id: 'usr-admin-1',
    username: 'admin',
    password: 'osis2026',
    name: 'Rivaldi (Admin OSIS)',
    role: 'admin',
    division: 'Ketua OSIS',
    isActive: true,
    createdAt: '2026-01-10T08:00:00Z'
  },
  {
    id: 'usr-pembina-1',
    username: 'pembina',
    password: 'guru2026',
    name: 'Bapak Drs. H. Sutrisno, M.Pd',
    role: 'pembina',
    division: 'Pembina OSIS',
    isActive: true,
    createdAt: '2026-01-10T08:00:00Z'
  },
  {
    id: 'usr-petugas-1',
    username: 'petugas',
    password: 'petugas2026',
    name: 'Nabila (Petugas OSIS)',
    role: 'petugas',
    division: 'Sekbid Olahraga & Seni',
    isActive: true,
    createdAt: '2026-01-15T09:00:00Z'
  },
  {
    id: 'usr-petugas-2',
    username: 'petugas2',
    password: 'petugas2026',
    name: 'Dika Pratama (Petugas OSIS)',
    role: 'petugas',
    division: 'Sekbid Sarpras & Lingkungan',
    isActive: true,
    createdAt: '2026-01-16T09:00:00Z'
  }
];

export const INITIAL_REPORTS: ReportToPembina[] = [
  {
    id: 'RPT-2026-001',
    title: 'Laporan Rekapitulasi Aspirasi Siswa Bulan Maret 2026',
    summary:
      'Berikut kami sampaikan rekapitulasi aspirasi siswa yang telah ditindaklanjuti oleh Pengurus dan Petugas OSIS. Mayoritas usulan berfokus pada perbaikan fasilitas kelas dan dukungan kegiatan ekstrakurikuler.',
    sentBy: 'Rivaldi (Admin OSIS)',
    sentAt: '2026-03-06T10:30:00Z',
    totalAspirations: 6,
    completedCount: 1,
    inProgressCount: 3,
    pendingCount: 2,
    isRead: false
  }
];
