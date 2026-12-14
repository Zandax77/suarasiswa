import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import { useApp } from '../context/AppContext';
import { StatusType } from '../types';
import { INITIAL_ASPIRATIONS, INITIAL_ANNOUNCEMENTS } from '../mockData';
import { 
  LayoutDashboard, 
  Search, 
  Filter, 
  CheckCircle2, 
  Clock, 
  Trash2, 
  MessageSquare, 
  ShieldCheck, 
  Download, 
  Megaphone,
  AlertCircle,
  AlertTriangle,
  EyeOff,
  X,
  Building,
  Save,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  Info,
  Send
} from 'lucide-react';
import ChangePasswordModal from './ChangePasswordModal';
import UserManagementPanel from './UserManagementPanel';

export default function AdminDashboard() {
  const { aspirations, announcements, poll, updateStatus, deleteAspiration, clearDummyData, session, addAnnouncement, sendReportToPembina, setActiveTab, schoolInfo, updateSchoolInfo } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Semua');
  const [selectedAspForAction, setSelectedAspForAction] = useState<any | null>(null);
  
  // Modal state for status update & official response
  const [newStatus, setNewStatus] = useState<StatusType>('Diproses');
  const [statusNote, setStatusNote] = useState('');
  const [responseContent, setResponseContent] = useState('');

  // Modal for announcement
  const [annModalOpen, setAnnModalOpen] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annContent, setAnnContent] = useState('');
  const [annPriority, setAnnPriority] = useState<'info' | 'important' | 'urgent'>('important');

  // School settings state
  const [schoolName, setSchoolName] = useState(schoolInfo.name);
  const [schoolAddress, setSchoolAddress] = useState(schoolInfo.address);
  const [schoolLogo, setSchoolLogo] = useState(schoolInfo.logoUrl);
  const [showSchoolSettings, setShowSchoolSettings] = useState(false);

  // Clear dummy data modal state
  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [wipeAllData, setWipeAllData] = useState(false);

  // Change password modal state
  const [changePwOpen, setChangePwOpen] = useState(false);

  // Send report to Pembina modal state
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [reportSummary, setReportSummary] = useState('');

  const dummyAspIds = new Set(INITIAL_ASPIRATIONS.map(a => a.id));
  const dummyAnnIds = new Set(INITIAL_ANNOUNCEMENTS.map(a => a.id));
  const dummyAspCount = aspirations.filter(a => dummyAspIds.has(a.id)).length;
  const dummyAnnCount = announcements.filter(a => dummyAnnIds.has(a.id)).length;
  const hasDummyData = dummyAspCount > 0 || dummyAnnCount > 0 || poll.totalVotes > 0 || aspirations.length > 0 || announcements.length > 0;

  if (session.role !== 'admin' && session.role !== 'petugas') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-red-600">Akses Ditolak!</h2>
        <p className="text-sm text-slate-600">Anda harus login sebagai Admin OSIS atau Petugas OSIS untuk mengakses halaman ini.</p>
        <button onClick={() => setActiveTab('home')} className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold">
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  const isAdmin = session.role === 'admin';

  const filtered = aspirations.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || item.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'Semua' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAspForAction) return;

    updateStatus(
      selectedAspForAction.id,
      newStatus,
      statusNote,
      session.name || 'Pengurus OSIS',
      'Pengurus OSIS',
      responseContent
    );

    setSelectedAspForAction(null);
    setStatusNote('');
    setResponseContent('');
  };

  const handleAnnouncementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annContent.trim()) return;
    addAnnouncement(annTitle, annContent, annPriority);
    setAnnTitle('');
    setAnnContent('');
    setAnnModalOpen(false);
  };

  const handleSchoolSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSchoolInfo({
      name: schoolName,
      address: schoolAddress,
      logoUrl: schoolLogo
    });
    setShowSchoolSettings(false);
  };

  const handleSendReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = sendReportToPembina(reportTitle, reportSummary);
    if (res.success) {
      setReportTitle('');
      setReportSummary('');
      setReportModalOpen(false);
    }
  };

  const exportToXLSX = () => {
    const rows = aspirations.map(a => ({
      'ID Aspirasi': a.id,
      'Judul': a.title,
      'Kategori': a.category,
      'Deskripsi': a.description,
      'Status': a.status,
      'Dukungan': a.votes,
      'Tanggal': new Date(a.createdAt).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      'Penulis': a.isAnonymous ? 'Anonim' : a.authorName,
      'Kelas': a.authorClass,
      'Tanggapan Resmi': a.officialResponse
        ? `${a.officialResponse.responderName} (${a.officialResponse.responderRole}): ${a.officialResponse.content}`
        : '-'
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    worksheet['!cols'] = [
      { wch: 15 },
      { wch: 35 },
      { wch: 22 },
      { wch: 45 },
      { wch: 24 },
      { wch: 10 },
      { wch: 15 },
      { wch: 20 },
      { wch: 14 },
      { wch: 45 }
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Aspirasi Siswa');
    XLSX.writeFile(workbook, 'data_aspirasi_suara_siswa.xlsx');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Dashboard Header */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-yellow-300 font-semibold text-xs tracking-wider uppercase">
            <span>{isAdmin ? 'Portal Admin OSIS' : 'Portal Petugas OSIS • Akses Terbatas'}</span>
            <span>•</span>
            <span className="text-blue-200">{session.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black leading-tight">Kelola Aspirasi & Tanggapan</h1>
          <p className="text-blue-100 text-xs sm:text-sm max-w-xl leading-relaxed">
            {isAdmin
              ? 'Validasi aspirasi siswa, ubah status, berikan tanggapan resmi OSIS, kelola akun petugas, dan atur identitas sekolah.'
              : 'Validasi aspirasi siswa, perbarui status tindak lanjut, dan berikan tanggapan resmi OSIS.'}
          </p>
        </div>
        {isAdmin ? (
          <div className="grid grid-cols-2 gap-2.5 w-full lg:w-auto lg:shrink-0">
            <button
              onClick={() => setAnnModalOpen(true)}
              className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold px-3 sm:px-5 py-3 rounded-2xl shadow-lg transition-all text-[11px] sm:text-xs flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <Megaphone className="w-4 h-4 shrink-0" /> Buat Pengumuman
            </button>
            <button
              onClick={() => setShowSchoolSettings(!showSchoolSettings)}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-3 sm:px-5 py-3 rounded-2xl transition-all text-[11px] sm:text-xs flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <Building className="w-4 h-4 shrink-0" /> Pengaturan Sekolah
            </button>
            <button
              onClick={exportToXLSX}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-3 sm:px-5 py-3 rounded-2xl transition-all text-[11px] sm:text-xs flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" /> Ekspor XLSX
            </button>
            <button
              onClick={() => {
                setWipeAllData(dummyAspCount === 0 && dummyAnnCount === 0);
                setClearModalOpen(true);
              }}
              disabled={!hasDummyData}
              className="bg-red-500/90 hover:bg-red-600 disabled:opacity-40 disabled:cursor-not-allowed border border-red-400/40 text-white font-bold px-3 sm:px-5 py-3 rounded-2xl shadow-lg transition-all text-[11px] sm:text-xs flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4 shrink-0" /> Hapus Data Dummy
            </button>
            <button
              onClick={() => {
                setReportTitle(`Laporan Aspirasi Siswa - ${new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })}`);
                setReportSummary('');
                setReportModalOpen(true);
              }}
              className="bg-emerald-500/90 hover:bg-emerald-600 border border-emerald-400/40 text-white font-bold px-3 sm:px-5 py-2.5 rounded-2xl shadow-lg transition-all text-[11px] sm:text-xs flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <Send className="w-4 h-4 shrink-0" /> Lapor ke Pembina
            </button>
            <button
              onClick={() => setChangePwOpen(true)}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-3 sm:px-5 py-2.5 rounded-2xl transition-all text-[11px] sm:text-xs flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap"
            >
              <KeyRound className="w-4 h-4 shrink-0" /> Ganti Password
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3 w-full lg:w-auto lg:shrink-0">
            <button
              onClick={() => setChangePwOpen(true)}
              className="w-full lg:w-auto bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold px-5 py-3 rounded-2xl shadow-lg transition-all text-xs flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <KeyRound className="w-4 h-4 shrink-0" /> Ganti Password Saya
            </button>
          </div>
        )}
      </div>

      {/* Limited Access Banner for Petugas OSIS */}
      {!isAdmin && (
        <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-amber-900 shadow-sm">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs leading-relaxed">
            <p className="font-bold text-amber-950 mb-0.5">Mode Petugas OSIS (Akses Terbatas)</p>
            <p>
              Anda dapat memantau daftar aspirasi, mengubah status tindak lanjut, dan menulis tanggapan resmi OSIS. Fitur hapus aspirasi, hapus data dummy, buat pengumuman, ekspor XLSX, pengaturan sekolah, dan manajemen akun hanya dapat diakses oleh Admin OSIS.
            </p>
          </div>
        </div>
      )}

      {/* School Settings Card (Collapsible - Admin Only) */}
      {isAdmin && showSchoolSettings && (
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6 animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Building className="w-5 h-5 text-blue-600" /> Pengaturan Identitas & Logo Sekolah
            </h2>
            <button onClick={() => setShowSchoolSettings(false)} className="text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSchoolSave} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Nama Sekolah</label>
              <input
                type="text"
                value={schoolName}
                onChange={e => setSchoolName(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Alamat Sekolah</label>
              <input
                type="text"
                value={schoolAddress}
                onChange={e => setSchoolAddress(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">URL Logo / Emblem OSIS</label>
              <input
                type="url"
                value={schoolLogo}
                onChange={e => setSchoolLogo(e.target.value)}
                required
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="md:col-span-3 flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                  <img src={schoolLogo} alt="Logo" className="w-full h-full object-cover" />
                </div>
                <span className="text-xs text-slate-500">Logo OSIS / Sekolah akan diterapkan pada header, footer, dan laporan cetak.</span>
              </div>
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-2 shadow-lg"
              >
                <Save className="w-4 h-4" /> Simpan Perubahan Sekolah
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Search & Filter Bar */}
      <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Cari aspirasi berdasarkan ID atau judul..."
            className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-slate-50"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-500" />
          <span className="text-xs font-bold text-slate-700">Status:</span>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 text-xs font-semibold px-4 py-2.5 rounded-xl outline-none cursor-pointer"
          >
            <option value="Semua">Semua Status</option>
            <option value="Menunggu">Menunggu</option>
            <option value="Ditinjau">Ditinjau</option>
            <option value="Diproses">Diproses</option>
            <option value="Selesai">Selesai</option>
            <option value="Tidak Dapat Direalisasikan">Tidak Dapat Direalisasikan</option>
          </select>
        </div>
      </div>

      {/* Table of Aspirations */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                <th className="p-5">ID & Kategori</th>
                <th className="p-5">Judul Aspirasi</th>
                <th className="p-5">Pengirim</th>
                <th className="p-5">Status</th>
                <th className="p-5">Dukungan</th>
                <th className="p-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center">
                    <div className="flex flex-col items-center justify-center space-y-2 text-slate-400">
                      <Inbox className="w-10 h-10 text-slate-300" />
                      <p className="font-bold text-slate-700 text-sm">Belum ada data aspirasi</p>
                      <p className="text-xs text-slate-500">Data dummy telah dibersihkan atau belum ada aspirasi yang sesuai filter.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map(asp => {
                const statusColor = 
                  asp.status === 'Selesai' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
                  asp.status === 'Diproses' ? 'bg-amber-100 text-amber-800 border-amber-200' :
                  asp.status === 'Ditinjau' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                  asp.status === 'Tidak Dapat Direalisasikan' ? 'bg-red-100 text-red-800 border-red-200' :
                  'bg-slate-100 text-slate-800 border-slate-200';

                return (
                  <tr key={asp.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-5">
                      <span className="font-mono font-bold text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded">
                        {asp.id}
                      </span>
                      <p className="text-xs text-blue-600 font-semibold mt-1">{asp.category}</p>
                    </td>
                    <td className="p-5 max-w-xs">
                      <p className="font-bold text-slate-900 line-clamp-1">{asp.title}</p>
                      <p className="text-xs text-slate-500 line-clamp-1">{asp.description}</p>
                    </td>
                    <td className="p-5">
                      <p className="font-semibold text-slate-800 text-xs">{asp.authorName}</p>
                      <p className="text-[10px] text-slate-400">{asp.authorClass}</p>
                    </td>
                    <td className="p-5">
                      <span className={`text-[11px] font-bold px-3 py-1 rounded-full border whitespace-nowrap ${statusColor}`}>
                        {asp.status}
                      </span>
                    </td>
                    <td className="p-5 font-bold text-blue-900">
                      {asp.votes} Suara
                    </td>
                    <td className="p-5 text-right whitespace-nowrap flex items-center justify-end gap-2">
                      <button
                        onClick={() => {
                          setSelectedAspForAction(asp);
                          setNewStatus(asp.status);
                          setResponseContent(asp.officialResponse?.content || '');
                        }}
                        className="bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-700 text-xs font-bold px-3.5 py-2.5 rounded-xl transition-all inline-flex items-center gap-1.5"
                      >
                        Kelola Status
                      </button>
                      {isAdmin && (
                        <button
                          onClick={() => {
                            if (confirm(`Yakin ingin menghapus aspirasi ${asp.id}?`)) {
                              deleteAspiration(asp.id);
                            }
                          }}
                          className="bg-red-50 hover:bg-red-600 hover:text-white text-red-600 p-2.5 rounded-xl transition-all inline-flex items-center justify-center"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* User & Account Management Panel (Admin Only) */}
      {isAdmin && <UserManagementPanel />}

      {/* Modal: Update Status & Response */}
      {selectedAspForAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-100 animate-scale-in">
            <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-6 text-white relative">
              <button
                onClick={() => setSelectedAspForAction(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="bg-yellow-400 text-blue-950 font-bold text-[10px] px-2.5 py-0.5 rounded uppercase">
                {selectedAspForAction.id}
              </span>
              <h2 className="text-xl font-bold mt-2">Kelola Aspirasi Siswa</h2>
              <p className="text-blue-100 text-xs line-clamp-1">{selectedAspForAction.title}</p>
            </div>

            <form onSubmit={handleUpdateSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Ubah Status</label>
                <select
                  value={newStatus}
                  onChange={e => setNewStatus(e.target.value as StatusType)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold outline-none bg-white"
                >
                  <option value="Menunggu">Menunggu</option>
                  <option value="Ditinjau">Ditinjau</option>
                  <option value="Diproses">Diproses</option>
                  <option value="Selesai">Selesai</option>
                  <option value="Tidak Dapat Direalisasikan">Tidak Dapat Direalisasikan</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Catatan Riwayat / Timeline</label>
                <input
                  type="text"
                  value={statusNote}
                  onChange={e => setStatusNote(e.target.value)}
                  placeholder="Contoh: Disetujui dalam rapat pleno OSIS"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Tanggapan Resmi OSIS</label>
                <textarea
                  value={responseContent}
                  onChange={e => setResponseContent(e.target.value)}
                  rows={4}
                  placeholder="Tuliskan tanggapan resmi pengurus OSIS untuk siswa..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedAspForAction(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Create Announcement */}
      {annModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-100 animate-scale-in">
            <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-6 text-white relative">
              <button
                onClick={() => setAnnModalOpen(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <h2 className="text-xl font-bold">Buat Pengumuman Baru</h2>
              <p className="text-blue-100 text-xs">Akan tampil di beranda dan halaman polling siswa</p>
            </div>

            <form onSubmit={handleAnnouncementSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Judul Pengumuman</label>
                <input
                  type="text"
                  value={annTitle}
                  onChange={e => setAnnTitle(e.target.value)}
                  required
                  placeholder="Contoh: Sidang Pleno Terbuka OSIS"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Prioritas</label>
                <select
                  value={annPriority}
                  onChange={e => setAnnPriority(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold outline-none bg-white"
                >
                  <option value="info">Info</option>
                  <option value="important">Penting</option>
                  <option value="urgent">Mendesak / Darurat</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Isi Pengumuman</label>
                <textarea
                  value={annContent}
                  onChange={e => setAnnContent(e.target.value)}
                  required
                  rows={4}
                  placeholder="Tuliskan isi pengumuman lengkap..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setAnnModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg"
                >
                  Publikasikan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Clear Dummy Data Confirmation */}
      {clearModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-white/60 animate-scale-in">
            <div className="bg-gradient-to-r from-red-600 to-rose-700 p-6 text-white relative">
              <button
                onClick={() => setClearModalOpen(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-6 h-6 text-yellow-300" />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Bersihkan Data Dummy</h2>
                  <p className="text-red-100 text-xs">Siapkan aplikasi untuk penggunaan nyata di sekolah</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                Tindakan ini akan menghapus seluruh data contoh (dummy) bawaan aplikasi agar halaman siswa bersih sebelum digunakan secara resmi:
              </p>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-600">Aspirasi contoh (dummy):</span>
                  <span className="font-bold text-slate-900">{dummyAspCount} data</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Pengumuman contoh (dummy):</span>
                  <span className="font-bold text-slate-900">{dummyAnnCount} data</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Suara polling awal:</span>
                  <span className="font-bold text-slate-900">{poll.totalVotes} suara (reset ke 0)</span>
                </div>
              </div>

              <label className="flex items-start gap-3 p-3.5 rounded-2xl bg-red-50/70 border border-red-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={wipeAllData}
                  onChange={e => setWipeAllData(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-red-600 rounded"
                />
                <div>
                  <span className="text-xs font-bold text-red-900 block">Kosongkan seluruh data (Reset Total)</span>
                  <span className="text-[11px] text-red-700">
                    Centang jika ingin menghapus juga aspirasi & pengumuman hasil uji coba yang baru Anda buat.
                  </span>
                </div>
              </label>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setClearModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearDummyData(wipeAllData);
                    setClearModalOpen(false);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-lg shadow-red-600/25 flex items-center gap-2 transition-all"
                >
                  <Trash2 className="w-4 h-4" /> Hapus Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Send Report to Pembina */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-white/60 animate-scale-in">
            <div className="bg-gradient-to-r from-emerald-700 to-teal-800 p-6 text-white relative">
              <button
                onClick={() => setReportModalOpen(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-yellow-400 text-emerald-950 flex items-center justify-center">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold">Kirim Laporan ke Pembina OSIS</h2>
                  <p className="text-emerald-100 text-xs">Rekap angka aspirasi otomatis dilampirkan</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSendReportSubmit} className="p-6 space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-xs text-emerald-900 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="font-black text-base">{aspirations.length}</p>
                  <p className="text-[10px] text-emerald-700">Total Aspirasi</p>
                </div>
                <div>
                  <p className="font-black text-base">{aspirations.filter(a => a.status === 'Diproses' || a.status === 'Ditinjau').length}</p>
                  <p className="text-[10px] text-emerald-700">Diproses</p>
                </div>
                <div>
                  <p className="font-black text-base">{aspirations.filter(a => a.status === 'Selesai').length}</p>
                  <p className="text-[10px] text-emerald-700">Selesai</p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Judul Laporan</label>
                <input
                  type="text"
                  value={reportTitle}
                  onChange={e => setReportTitle(e.target.value)}
                  required
                  placeholder="Contoh: Laporan Aspirasi Siswa Bulan Ini"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Ringkasan & Catatan untuk Pembina</label>
                <textarea
                  value={reportSummary}
                  onChange={e => setReportSummary(e.target.value)}
                  required
                  rows={4}
                  placeholder="Tuliskan ringkasan tindak lanjut OSIS atau hal yang perlu arahan Pembina..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" /> Kirim Laporan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Change Own Password */}
      <ChangePasswordModal isOpen={changePwOpen} onClose={() => setChangePwOpen(false)} />
    </div>
  );
}
