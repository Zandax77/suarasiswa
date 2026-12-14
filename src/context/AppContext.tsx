import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Aspiration,
  CategoryType,
  StatusType,
  Poll,
  Announcement,
  UserSession,
  SchoolInfo,
  StaffRole,
  UserAccount,
  ReportToPembina
} from '../types';
import { INITIAL_ASPIRATIONS, INITIAL_POLL, INITIAL_ANNOUNCEMENTS, INITIAL_ACCOUNTS, INITIAL_REPORTS } from '../mockData';
import { playSuccessLoginSound, playPostAspirationSound } from '../utils/soundEffects';

interface AppContextType {
  aspirations: Aspiration[];
  poll: Poll;
  announcements: Announcement[];
  accounts: UserAccount[];
  reports: ReportToPembina[];
  session: UserSession;
  schoolInfo: SchoolInfo;
  activeTab: string;
  selectedAspirationId: string | null;
  toastMessage: string | null;
  
  // Actions
  setActiveTab: (tab: string) => void;
  setSelectedAspirationId: (id: string | null) => void;
  login: (role: StaffRole, username: string, password: string) => boolean;
  logout: () => void;
  changeOwnPassword: (oldPassword: string, newPassword: string) => { success: boolean; message: string };
  toggleAccountStatus: (userId: string) => void;
  resetUserPassword: (userId: string, newPassword: string) => { success: boolean; message: string };
  addPetugasAccount: (data: { username: string; name: string; division: string; password: string }) => { success: boolean; message: string };
  addStaffAccount: (data: { username: string; name: string; division: string; password: string; role: StaffRole }) => { success: boolean; message: string };
  updateAccountProfile: (userId: string, data: { name: string; division?: string }) => { success: boolean; message: string };
  deleteAccount: (userId: string) => { success: boolean; message: string };
  sendReportToPembina: (title: string, summary: string) => { success: boolean; message: string };
  markReportAsRead: (reportId: string) => void;
  updateSchoolInfo: (info: SchoolInfo) => void;
  addAspiration: (data: {
    title: string;
    category: CategoryType;
    description: string;
    authorName: string;
    authorClass: string;
    isAnonymous: boolean;
    photoUrl?: string;
  }) => string;
  voteAspiration: (id: string) => void;
  addComment: (aspirationId: string, content: string, author: string, role: 'Siswa' | 'Pengurus OSIS' | 'Pembina OSIS') => void;
  updateStatus: (id: string, newStatus: StatusType, note: string, responderName: string, responderRole: 'Pengurus OSIS' | 'Pembina OSIS', responseContent?: string) => void;
  deleteAspiration: (id: string) => void;
  clearDummyData: (wipeAll?: boolean) => void;
  votePoll: (optionId: string) => void;
  addAnnouncement: (title: string, content: string, priority: 'info' | 'important' | 'urgent') => void;
  clearToast: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [aspirations, setAspirations] = useState<Aspiration[]>(() => {
    const saved = localStorage.getItem('suara_siswa_aspirations');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_ASPIRATIONS;
  });

  const [poll, setPoll] = useState<Poll>(() => {
    const saved = localStorage.getItem('suara_siswa_poll');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_POLL;
  });

  const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
    const saved = localStorage.getItem('suara_siswa_announcements');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_ANNOUNCEMENTS;
  });

  const [accounts, setAccounts] = useState<UserAccount[]>(() => {
    const saved = localStorage.getItem('suara_siswa_accounts');
    if (saved) {
      try {
        const parsed: UserAccount[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) { console.error(e); }
    }
    return INITIAL_ACCOUNTS;
  });

  const [reports, setReports] = useState<ReportToPembina[]>(() => {
    const saved = localStorage.getItem('suara_siswa_reports');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) { console.error(e); }
    }
    return INITIAL_REPORTS;
  });

  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo>(() => {
    const defaultLogo = '/assets/aistudio/image_4890f6e1.png';
    const saved = localStorage.getItem('suara_siswa_school_info');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.logoUrl || parsed.logoUrl.includes('unsplash.com')) {
          parsed.logoUrl = defaultLogo;
        }
        return parsed;
      } catch (e) { console.error(e); }
    }
    return {
      name: 'SMA Negeri 1 Teladan',
      address: 'Jl. Pendidikan Raya No. 45, Kota Pelajar',
      logoUrl: defaultLogo
    };
  });

  const [session, setSession] = useState<UserSession>(() => {
    const saved = localStorage.getItem('suara_siswa_session');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return { role: 'public' };
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedAspirationId, setSelectedAspirationId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('suara_siswa_aspirations', JSON.stringify(aspirations));
  }, [aspirations]);

  useEffect(() => {
    localStorage.setItem('suara_siswa_poll', JSON.stringify(poll));
  }, [poll]);

  useEffect(() => {
    localStorage.setItem('suara_siswa_announcements', JSON.stringify(announcements));
  }, [announcements]);

  useEffect(() => {
    localStorage.setItem('suara_siswa_accounts', JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    localStorage.setItem('suara_siswa_reports', JSON.stringify(reports));
  }, [reports]);

  useEffect(() => {
    localStorage.setItem('suara_siswa_school_info', JSON.stringify(schoolInfo));
  }, [schoolInfo]);

  useEffect(() => {
    localStorage.setItem('suara_siswa_session', JSON.stringify(session));
  }, [session]);

  // Force logout if active session's account was deactivated
  useEffect(() => {
    if (session.role !== 'public' && session.username) {
      const matched = accounts.find(
        acc => acc.username.toLowerCase() === session.username?.toLowerCase() && acc.role === session.role
      );
      if (!matched || !matched.isActive) {
        setSession({ role: 'public' });
        setActiveTab('home');
      }
    }
  }, [accounts, session.role, session.username]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const clearToast = () => setToastMessage(null);

  const login = (role: StaffRole, username: string, password: string) => {
    const cleanUser = username.trim().toLowerCase();
    const account = accounts.find(
      acc => acc.role === role && acc.username.toLowerCase() === cleanUser
    );

    if (!account || account.password !== password) {
      showToast('Username atau password salah!');
      return false;
    }

    if (!account.isActive) {
      showToast('Akun ini sedang diblokir atau dinonaktifkan oleh Admin / Pembina OSIS.');
      return false;
    }

    setSession({
      id: account.id,
      role: account.role,
      username: account.username,
      name: account.name,
      division: account.division
    });
    playSuccessLoginSound();

    const roleLabel =
      role === 'admin'
        ? 'Admin OSIS'
        : role === 'pembina'
          ? 'Pembina OSIS'
          : 'Petugas OSIS';
    showToast(`Berhasil login sebagai ${roleLabel}!`);
    return true;
  };

  const logout = () => {
    setSession({ role: 'public' });
    if (activeTab === 'admin-dashboard' || activeTab === 'pembina-dashboard') {
      setActiveTab('home');
    }
    showToast('Berhasil keluar akun.');
  };

  const changeOwnPassword = (oldPassword: string, newPassword: string) => {
    if (session.role === 'public' || !session.username) {
      return { success: false, message: 'Anda belum login.' };
    }
    if (newPassword.trim().length < 6) {
      return { success: false, message: 'Password baru minimal 6 karakter.' };
    }
    const target = accounts.find(
      acc => acc.username.toLowerCase() === session.username?.toLowerCase() && acc.role === session.role
    );
    if (!target || target.password !== oldPassword) {
      return { success: false, message: 'Password lama tidak sesuai.' };
    }

    setAccounts(prev =>
      prev.map(acc =>
        acc.id === target.id ? { ...acc, password: newPassword } : acc
      )
    );
    playSuccessLoginSound();
    showToast('Password Anda berhasil diperbarui!');
    return { success: true, message: 'Password berhasil diganti.' };
  };

  const toggleAccountStatus = (userId: string) => {
    if (session.role !== 'admin' && session.role !== 'pembina') return;
    const target = accounts.find(acc => acc.id === userId);
    if (!target) return;

    const isSelf =
      target.id === session.id ||
      target.username.toLowerCase() === session.username?.toLowerCase();

    if (isSelf) {
      showToast('Anda tidak dapat memblokir akun yang sedang Anda gunakan.');
      return;
    }

    if (session.role === 'pembina' && target.role !== 'petugas') {
      showToast('Pembina hanya dapat menonaktifkan akun Petugas OSIS.');
      return;
    }

    if (
      target.role === 'admin' &&
      target.isActive &&
      accounts.filter(a => a.role === 'admin' && a.isActive).length <= 1
    ) {
      showToast('Minimal harus ada satu akun Admin OSIS yang aktif.');
      return;
    }

    const nextActive = !target.isActive;
    setAccounts(prev =>
      prev.map(acc => (acc.id === userId ? { ...acc, isActive: nextActive } : acc))
    );
    showToast(
      nextActive
        ? `Blokir akun ${target.name} (@${target.username}) telah dibuka.`
        : `Akun ${target.name} (@${target.username}) telah diblokir.`
    );
  };

  const resetUserPassword = (userId: string, newPassword: string) => {
    if (session.role !== 'admin' && session.role !== 'pembina') {
      return { success: false, message: 'Anda tidak memiliki izin.' };
    }
    if (newPassword.trim().length < 6) {
      return { success: false, message: 'Password baru minimal 6 karakter.' };
    }
    const target = accounts.find(acc => acc.id === userId);
    if (!target) {
      return { success: false, message: 'Akun tidak ditemukan.' };
    }

    setAccounts(prev =>
      prev.map(acc => (acc.id === userId ? { ...acc, password: newPassword } : acc))
    );
    showToast(`Password untuk ${target.name} berhasil direset!`);
    return { success: true, message: 'Password berhasil direset.' };
  };

  const addStaffAccount = (data: {
    username: string;
    name: string;
    division: string;
    password: string;
    role: StaffRole;
  }) => {
    if (session.role !== 'admin' && session.role !== 'pembina') {
      return { success: false, message: 'Anda tidak memiliki izin.' };
    }
    if (data.role !== 'petugas' && session.role !== 'admin') {
      return { success: false, message: 'Hanya Admin OSIS yang dapat menambahkan akun peran ini.' };
    }
    const cleanUsername = data.username.trim().toLowerCase();
    if (!cleanUsername || !data.name.trim()) {
      return { success: false, message: 'Username dan nama wajib diisi.' };
    }
    if (data.password.trim().length < 6) {
      return { success: false, message: 'Password minimal 6 karakter.' };
    }
    if (accounts.some(acc => acc.username.toLowerCase() === cleanUsername)) {
      return { success: false, message: 'Username sudah digunakan.' };
    }

    const prefix =
      data.role === 'admin'
        ? 'usr-admin'
        : data.role === 'pembina'
          ? 'usr-pembina'
          : 'usr-petugas';
    const defaultDiv =
      data.role === 'admin'
        ? 'Admin OSIS'
        : data.role === 'pembina'
          ? 'Pembina OSIS'
          : 'Sekbid OSIS';

    const newAccount: UserAccount = {
      id: `${prefix}-${Date.now()}`,
      username: cleanUsername,
      password: data.password,
      name: data.name.trim(),
      role: data.role,
      division: data.division.trim() || defaultDiv,
      isActive: true,
      createdAt: new Date().toISOString()
    };

    setAccounts(prev => [...prev, newAccount]);
    const roleLabel =
      data.role === 'admin'
        ? 'Admin OSIS'
        : data.role === 'pembina'
          ? 'Pembina OSIS'
          : 'Petugas OSIS';
    showToast(`Akun ${roleLabel} (${newAccount.name}) berhasil ditambahkan!`);
    return { success: true, message: `Akun ${roleLabel} berhasil ditambahkan.` };
  };

  const addPetugasAccount = (data: { username: string; name: string; division: string; password: string }) => {
    return addStaffAccount({ ...data, role: 'petugas' });
  };

  const updateAccountProfile = (userId: string, data: { name: string; division?: string }) => {
    if (session.role !== 'admin') {
      return { success: false, message: 'Hanya Admin OSIS yang dapat mengubah nama akun.' };
    }
    const trimmedName = data.name.trim();
    if (!trimmedName) {
      return { success: false, message: 'Nama lengkap tidak boleh kosong.' };
    }
    const target = accounts.find(acc => acc.id === userId);
    if (!target) {
      return { success: false, message: 'Akun tidak ditemukan.' };
    }

    const updatedDivision = data.division !== undefined ? data.division.trim() : target.division;

    setAccounts(prev =>
      prev.map(acc =>
        acc.id === userId
          ? { ...acc, name: trimmedName, division: updatedDivision }
          : acc
      )
    );

    // Sinkronkan sesi aktif jika Admin mengubah namanya sendiri
    if (
      target.id === session.id ||
      target.username.toLowerCase() === session.username?.toLowerCase()
    ) {
      setSession(prev => ({
        ...prev,
        name: trimmedName,
        division: updatedDivision
      }));
    }

    showToast(`Nama akun berhasil diubah menjadi ${trimmedName}!`);
    return { success: true, message: 'Data akun berhasil diperbarui.' };
  };

  const deleteAccount = (userId: string) => {
    if (session.role !== 'admin') {
      return { success: false, message: 'Hanya Admin OSIS yang dapat menghapus akun.' };
    }
    const target = accounts.find(acc => acc.id === userId);
    if (!target) {
      return { success: false, message: 'Akun tidak ditemukan.' };
    }
    if (
      target.id === session.id ||
      target.username.toLowerCase() === session.username?.toLowerCase()
    ) {
      return { success: false, message: 'Anda tidak dapat menghapus akun yang sedang Anda gunakan.' };
    }
    if (target.role === 'admin' && accounts.filter(a => a.role === 'admin').length <= 1) {
      return { success: false, message: 'Minimal harus tersisa satu akun Admin OSIS.' };
    }

    setAccounts(prev => prev.filter(acc => acc.id !== userId));
    showToast(`Data akun ${target.name} (@${target.username}) telah dihapus.`);
    return { success: true, message: 'Akun berhasil dihapus.' };
  };

  const sendReportToPembina = (title: string, summary: string) => {
    if (session.role !== 'admin') {
      return { success: false, message: 'Hanya Admin OSIS yang dapat mengirim laporan resmi ke Pembina.' };
    }
    if (!title.trim() || !summary.trim()) {
      return { success: false, message: 'Judul dan ringkasan laporan wajib diisi.' };
    }

    const totalAspirations = aspirations.length;
    const completedCount = aspirations.filter(a => a.status === 'Selesai').length;
    const inProgressCount = aspirations.filter(a => a.status === 'Diproses' || a.status === 'Ditinjau').length;
    const pendingCount = aspirations.filter(a => a.status === 'Menunggu').length;

    const newReport: ReportToPembina = {
      id: `RPT-${new Date().getFullYear()}-${String(reports.length + 1).padStart(3, '0')}`,
      title: title.trim(),
      summary: summary.trim(),
      sentBy: session.name || 'Admin OSIS',
      sentAt: new Date().toISOString(),
      totalAspirations,
      completedCount,
      inProgressCount,
      pendingCount,
      isRead: false
    };

    setReports(prev => [newReport, ...prev]);
    playSuccessLoginSound();
    showToast('Laporan berhasil dikirim ke dashboard Pembina OSIS!');
    return { success: true, message: 'Laporan berhasil dikirim.' };
  };

  const markReportAsRead = (reportId: string) => {
    if (session.role !== 'pembina') return;
    setReports(prev =>
      prev.map(rpt => (rpt.id === reportId ? { ...rpt, isRead: true } : rpt))
    );
    showToast('Laporan ditandai telah diterima & dibaca.');
  };

  const updateSchoolInfo = (info: SchoolInfo) => {
    setSchoolInfo(info);
    showToast('Informasi sekolah berhasil diperbarui!');
  };

  const addAspiration = (data: {
    title: string;
    category: CategoryType;
    description: string;
    authorName: string;
    authorClass: string;
    isAnonymous: boolean;
    photoUrl?: string;
  }) => {
    const maxNum = aspirations.reduce((max, item) => {
      const match = item.id.match(/(\d+)$/);
      const num = match ? parseInt(match[1], 10) : 0;
      return num > max ? num : max;
    }, 0);
    const newId = `ASP-2026-${String(maxNum + 1).padStart(3, '0')}`;
    const now = new Date().toISOString();

    const newAsp: Aspiration = {
      id: newId,
      title: data.title,
      category: data.category,
      description: data.description,
      authorName: data.isAnonymous ? 'Hamba Allah' : data.authorName,
      authorClass: data.authorClass,
      isAnonymous: data.isAnonymous,
      photoUrl: data.photoUrl,
      status: 'Menunggu',
      votes: 1,
      votedIps: ['local-user'],
      createdAt: now,
      updatedAt: now,
      statusHistory: [
        { status: 'Menunggu', note: 'Aspirasi berhasil dikirim dan masuk antrean sistem.', updatedBy: 'Sistem', updatedAt: now }
      ],
      comments: []
    };

    setAspirations([newAsp, ...aspirations]);
    playPostAspirationSound();
    showToast(`Aspirasi berhasil dikirim dengan Nomor: ${newId}`);
    return newId;
  };

  const voteAspiration = (id: string) => {
    setAspirations(prev =>
      prev.map(item => {
        if (item.id === id) {
          const votedList = item.votedIps || [];
          if (votedList.includes('local-user')) {
            showToast('Kamu sudah memberikan dukungan untuk aspirasi ini!');
            return item;
          }
          showToast('Dukungan berhasil ditambahkan!');
          return {
            ...item,
            votes: item.votes + 1,
            votedIps: [...votedList, 'local-user']
          };
        }
        return item;
      })
    );
  };

  const addComment = (aspirationId: string, content: string, author: string, role: 'Siswa' | 'Pengurus OSIS' | 'Pembina OSIS') => {
    const now = new Date().toISOString();
    setAspirations(prev =>
      prev.map(item => {
        if (item.id === aspirationId) {
          const newComment = {
            id: `c-${Date.now()}`,
            author,
            role,
            content,
            createdAt: now
          };
          return {
            ...item,
            comments: [...item.comments, newComment]
          };
        }
        return item;
      })
    );
    showToast('Komentar berhasil dikirim.');
  };

  const updateStatus = (
    id: string,
    newStatus: StatusType,
    note: string,
    responderName: string,
    responderRole: 'Pengurus OSIS' | 'Pembina OSIS',
    responseContent?: string
  ) => {
    const now = new Date().toISOString();
    setAspirations(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newHistory = {
            status: newStatus,
            note: note || `Status diubah menjadi ${newStatus}`,
            updatedBy: responderName,
            updatedAt: now
          };

          const officialResponse = responseContent ? {
            responderName,
            responderRole,
            content: responseContent,
            updatedAt: now
          } : item.officialResponse;

          return {
            ...item,
            status: newStatus,
            updatedAt: now,
            officialResponse,
            statusHistory: [newHistory, ...item.statusHistory]
          };
        }
        return item;
      })
    );
    showToast(`Status aspirasi ${id} berhasil diperbarui ke "${newStatus}".`);
  };

  const deleteAspiration = (id: string) => {
    if (session.role !== 'admin') {
      showToast('Hanya Admin OSIS yang dapat menghapus aspirasi.');
      return;
    }
    setAspirations(prev => prev.filter(item => item.id !== id));
    showToast(`Aspirasi ${id} berhasil dihapus.`);
  };

  const clearDummyData = (wipeAll = false) => {
    if (session.role !== 'admin') {
      showToast('Hanya Admin OSIS yang dapat menghapus data dummy.');
      return;
    }
    const dummyAspIds = new Set(INITIAL_ASPIRATIONS.map(a => a.id));
    const dummyAnnIds = new Set(INITIAL_ANNOUNCEMENTS.map(a => a.id));
    const dummyRptIds = new Set(INITIAL_REPORTS.map(r => r.id));

    if (wipeAll) {
      setAspirations([]);
      setAnnouncements([]);
      setReports([]);
    } else {
      setAspirations(prev => prev.filter(item => !dummyAspIds.has(item.id)));
      setAnnouncements(prev => prev.filter(item => !dummyAnnIds.has(item.id)));
      setReports(prev => prev.filter(item => !dummyRptIds.has(item.id)));
    }

    setPoll(prev => ({
      ...prev,
      totalVotes: 0,
      options: prev.options.map(opt => ({ ...opt, votes: 0 }))
    }));

    showToast(
      wipeAll
        ? 'Seluruh data aspirasi, pengumuman, dan suara polling berhasil dikosongkan.'
        : 'Semua data dummy berhasil dihapus. Sistem siap digunakan secara nyata!'
    );
  };

  const votePoll = (optionId: string) => {
    setPoll(prev => {
      const options = prev.options.map(opt =>
        opt.id === optionId ? { ...opt, votes: opt.votes + 1 } : opt
      );
      return {
        ...prev,
        options,
        totalVotes: prev.totalVotes + 1
      };
    });
    showToast('Terima kasih! Suara polling kamu berhasil direkam.');
  };

  const addAnnouncement = (title: string, content: string, priority: 'info' | 'important' | 'urgent') => {
    if (session.role !== 'admin') {
      showToast('Hanya Admin OSIS yang dapat membuat pengumuman.');
      return;
    }
    const newAnn: Announcement = {
      id: `ann-${Date.now()}`,
      title,
      content,
      author: session.name || 'Pengurus OSIS',
      date: new Date().toISOString().split('T')[0],
      priority
    };
    setAnnouncements([newAnn, ...announcements]);
    showToast('Pengumuman baru berhasil dipublikasikan!');
  };

  return (
    <AppContext.Provider
      value={{
        aspirations,
        poll,
        announcements,
        accounts,
        reports,
        session,
        schoolInfo,
        activeTab,
        selectedAspirationId,
        toastMessage,
        setActiveTab,
        setSelectedAspirationId,
        login,
        logout,
        changeOwnPassword,
        toggleAccountStatus,
        resetUserPassword,
        addPetugasAccount,
        addStaffAccount,
        updateAccountProfile,
        deleteAccount,
        sendReportToPembina,
        markReportAsRead,
        updateSchoolInfo,
        addAspiration,
        voteAspiration,
        addComment,
        updateStatus,
        deleteAspiration,
        clearDummyData,
        votePoll,
        addAnnouncement,
        clearToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
}
