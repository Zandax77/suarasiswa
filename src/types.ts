export type CategoryType =
  | 'Kegiatan sekolah'
  | 'Program kerja OSIS'
  | 'Fasilitas sekolah'
  | 'Lingkungan sekolah'
  | 'Ekstrakurikuler'
  | 'Akademik'
  | 'Kritik dan saran'
  | 'Lainnya';

export type StatusType =
  | 'Menunggu'
  | 'Ditinjau'
  | 'Diproses'
  | 'Selesai'
  | 'Tidak Dapat Direalisasikan';

export interface Comment {
  id: string;
  author: string;
  role: 'Siswa' | 'Pengurus OSIS' | 'Pembina OSIS';
  content: string;
  createdAt: string;
}

export interface StatusHistory {
  status: StatusType;
  note: string;
  updatedBy: string;
  updatedAt: string;
}

export interface Aspiration {
  id: string; // e.g. "ASP-2026-001"
  title: string;
  category: CategoryType;
  description: string;
  authorName: string;
  authorClass: string;
  isAnonymous: boolean;
  photoUrl?: string;
  status: StatusType;
  votes: number;
  votedIps?: string[]; // simulated voted users
  createdAt: string;
  updatedAt: string;
  officialResponse?: {
    responderName: string;
    responderRole: 'Pengurus OSIS' | 'Pembina OSIS';
    content: string;
    updatedAt: string;
  };
  statusHistory: StatusHistory[];
  comments: Comment[];
  isHidden?: boolean;
}

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  isActive: boolean;
  endDate: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  priority: 'info' | 'important' | 'urgent';
}

export interface SchoolInfo {
  name: string;
  address: string;
  logoUrl: string;
}

export type StaffRole = 'admin' | 'petugas' | 'pembina';
export type UserRole = 'public' | StaffRole;

export interface UserAccount {
  id: string;
  username: string;
  password: string;
  name: string;
  role: StaffRole;
  division?: string;
  isActive: boolean;
  createdAt: string;
}

export interface UserSession {
  id?: string;
  role: UserRole;
  username?: string;
  name?: string;
  division?: string;
}

export interface ReportToPembina {
  id: string;
  title: string;
  summary: string;
  sentBy: string;
  sentAt: string;
  totalAspirations: number;
  completedCount: number;
  inProgressCount: number;
  pendingCount: number;
  isRead: boolean;
}
