import { useState } from 'react';
import * as XLSX from 'xlsx';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  Printer,
  Award,
  KeyRound,
  Download,
  FileText,
  MailOpen,
  Inbox
} from 'lucide-react';
import ChangePasswordModal from './ChangePasswordModal';
import UserManagementPanel from './UserManagementPanel';

export default function PembinaDashboard() {
  const { aspirations, reports, session, updateStatus, markReportAsRead, setActiveTab } = useApp();
  const [teacherNotes, setTeacherNotes] = useState<{ [key: string]: string }>({});
  const [changePwOpen, setChangePwOpen] = useState(false);

  if (session.role !== 'pembina') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-red-600">Akses Ditolak!</h2>
        <p className="text-sm text-slate-600">Anda harus login sebagai Pembina OSIS untuk mengakses halaman ini.</p>
        <button onClick={() => setActiveTab('home')} className="bg-blue-600 text-white px-5 py-2 rounded-xl text-sm font-semibold">
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  const total = aspirations.length;
  const completed = aspirations.filter(a => a.status === 'Selesai').length;
  const inProgress = aspirations.filter(a => a.status === 'Diproses' || a.status === 'Ditinjau').length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
  const unreadReportsCount = reports.filter(r => !r.isRead).length;

  const handleAddNote = (id: string) => {
    const note = teacherNotes[id];
    if (!note) return;
    updateStatus(
      id,
      'Diproses',
      `Arahan Pembina: ${note}`,
      session.name || 'Pembina OSIS',
      'Pembina OSIS',
      `Catatan Pembina OSIS: ${note}`
    );
    setTeacherNotes({ ...teacherNotes, [id]: '' });
  };

  const handlePrintReport = () => {
    window.print();
  };

  const handleExportReportXLSX = () => {
    const rows = aspirations.map(a => ({
      'ID Aspirasi': a.id,
      'Judul': a.title,
      'Kategori': a.category,
      'Status': a.status,
      'Dukungan': a.votes,
      'Tanggal': new Date(a.createdAt).toLocaleDateString('id-ID'),
      'Pengirim': a.isAnonymous ? 'Anonim' : `${a.authorName} (${a.authorClass})`,
      'Tanggapan Terakhir': a.officialResponse
        ? `${a.officialResponse.responderName} (${a.officialResponse.responderRole}): ${a.officialResponse.content}`
        : '-'
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    worksheet['!cols'] = [
      { wch: 15 },
      { wch: 35 },
      { wch: 22 },
      { wch: 22 },
      { wch: 12 },
      { wch: 14 },
      { wch: 26 },
      { wch: 45 }
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Laporan Pembina');
    XLSX.writeFile(workbook, 'laporan_monitoring_pembina_osis.xlsx');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 to-blue-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2 text-yellow-300 font-semibold text-xs tracking-wider uppercase">
            <span>Portal Pembina OSIS</span>
            <span>•</span>
            <span className="text-emerald-200">{session.name}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">Monitoring Kinerja & Laporan</h1>
          <p className="text-emerald-100 text-xs sm:text-sm mt-1">
            Pantau perkembangan tindak lanjut aspirasi siswa oleh pengurus OSIS, terima laporan resmi, dan berikan arahan sekolah.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => setChangePwOpen(true)}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-4 py-3 rounded-2xl transition-all text-xs flex items-center gap-2"
          >
            <KeyRound className="w-4 h-4" /> Ganti Password
          </button>
          <button
            onClick={handleExportReportXLSX}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-4 py-3 rounded-2xl transition-all text-xs flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Unduh XLSX
          </button>
          <button
            onClick={handlePrintReport}
            className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold px-5 py-3 rounded-2xl shadow-lg transition-all text-xs flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> Cetak Laporan
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <MessageSquare className="w-7 h-7" />
          </div>
          <div>
            <p className="text-3xl font-black text-slate-900">{total}</p>
            <p className="text-xs font-semibold text-slate-500">Total Aspirasi Siswa</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <Clock className="w-7 h-7" />
          </div>
          <div>
            <p className="text-3xl font-black text-slate-900">{inProgress}</p>
            <p className="text-xs font-semibold text-slate-500">Dalam Tindak Lanjut</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <p className="text-3xl font-black text-slate-900">{completed}</p>
            <p className="text-xs font-semibold text-slate-500">Selesai Direalisasikan</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-yellow-50 text-yellow-600 flex items-center justify-center font-bold">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <p className="text-3xl font-black text-slate-900">{completionRate}%</p>
            <p className="text-xs font-semibold text-slate-500">Tingkat Penyelesaian</p>
          </div>
        </div>
      </div>

      {/* Incoming Reports from Admin OSIS */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-black text-slate-900">Laporan Masuk dari Admin OSIS</h2>
                {unreadReportsCount > 0 && (
                  <span className="text-[10px] font-bold bg-red-500 text-white px-2.5 py-0.5 rounded-full">
                    {unreadReportsCount} Baru
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500">
                Laporan berkala yang dikirimkan pengurus OSIS untuk ditinjau oleh Pembina.
              </p>
            </div>
          </div>
        </div>

        {reports.length === 0 ? (
          <div className="py-10 text-center text-slate-400 space-y-2">
            <Inbox className="w-10 h-10 mx-auto text-slate-300" />
            <p className="text-sm font-bold text-slate-600">Belum ada laporan masuk dari OSIS</p>
            <p className="text-xs text-slate-400">Laporan resmi dari Admin OSIS akan muncul di sini.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {reports.map(rpt => (
              <div
                key={rpt.id}
                className={`p-5 rounded-2xl border transition-all space-y-3 ${
                  rpt.isRead
                    ? 'bg-slate-50/70 border-slate-200'
                    : 'bg-emerald-50/60 border-emerald-300 shadow-sm'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-bold bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">
                        {rpt.id}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                          rpt.isRead
                            ? 'bg-slate-200 text-slate-700'
                            : 'bg-emerald-600 text-white'
                        }`}
                      >
                        {rpt.isRead ? 'Sudah Dibaca' : 'Laporan Baru'}
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base pt-1">{rpt.title}</h3>
                    <p className="text-[11px] text-slate-500">
                      Dikirim oleh <span className="font-semibold text-slate-700">{rpt.sentBy}</span> •{' '}
                      {new Date(rpt.sentAt).toLocaleString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>

                  {!rpt.isRead && (
                    <button
                      type="button"
                      onClick={() => markReportAsRead(rpt.id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 self-start sm:self-center shrink-0 shadow-sm transition-all"
                    >
                      <MailOpen className="w-3.5 h-3.5" /> Tandai Sudah Diterima
                    </button>
                  )}
                </div>

                <p className="text-xs text-slate-700 leading-relaxed bg-white/80 p-3.5 rounded-xl border border-slate-200/70">
                  {rpt.summary}
                </p>

                <div className="grid grid-cols-4 gap-2 text-center text-[11px] bg-white rounded-xl p-2.5 border border-slate-200/70">
                  <div>
                    <span className="font-black text-slate-900 block">{rpt.totalAspirations}</span>
                    <span className="text-slate-500">Total</span>
                  </div>
                  <div>
                    <span className="font-black text-slate-600 block">{rpt.pendingCount}</span>
                    <span className="text-slate-500">Menunggu</span>
                  </div>
                  <div>
                    <span className="font-black text-amber-600 block">{rpt.inProgressCount}</span>
                    <span className="text-slate-500">Diproses</span>
                  </div>
                  <div>
                    <span className="font-black text-emerald-600 block">{rpt.completedCount}</span>
                    <span className="text-slate-500">Selesai</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User & Account Management Panel */}
      <UserManagementPanel />

      {/* Monitoring List */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden p-6 sm:p-8 space-y-6">
        <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-blue-600" /> Pantauan & Arahan Pembina untuk OSIS
        </h2>

        <div className="space-y-6">
          {aspirations.map(asp => {
            const statusColor = 
              asp.status === 'Selesai' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
              asp.status === 'Diproses' ? 'bg-amber-100 text-amber-800 border-amber-200' :
              'bg-blue-100 text-blue-800 border-blue-200';

            return (
              <div key={asp.id} className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-xs bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                      {asp.id}
                    </span>
                    <h3 className="font-bold text-slate-900 text-base">{asp.title}</h3>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border whitespace-nowrap self-start ${statusColor}`}>
                    {asp.status}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{asp.description}</p>

                {asp.officialResponse && (
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl text-xs space-y-1">
                    <p className="font-bold text-blue-900">Tanggapan Terakhir ({asp.officialResponse.responderRole} - {asp.officialResponse.responderName}):</p>
                    <p className="text-blue-800">{asp.officialResponse.content}</p>
                  </div>
                )}

                {/* Teacher Note Input */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={teacherNotes[asp.id] || ''}
                    onChange={e => setTeacherNotes({ ...teacherNotes, [asp.id]: e.target.value })}
                    placeholder="Berikan catatan, koreksi, atau arahan untuk pengurus OSIS..."
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-xs bg-white outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={() => handleAddNote(asp.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs shrink-0 shadow-md"
                  >
                    Kirim Arahan Pembina
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal: Change Own Password */}
      <ChangePasswordModal isOpen={changePwOpen} onClose={() => setChangePwOpen(false)} />
    </div>
  );
}
