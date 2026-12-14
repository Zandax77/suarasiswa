import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  Printer,
  Sparkles,
  TrendingUp,
  Award,
  KeyRound
} from 'lucide-react';
import ChangePasswordModal from './ChangePasswordModal';
import UserManagementPanel from './UserManagementPanel';

export default function PembinaDashboard() {
  const { aspirations, session, updateStatus, setActiveTab } = useApp();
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

  const handleAddNote = (id: string) => {
    const note = teacherNotes[id];
    if (!note) return;
    updateStatus(
      id,
      'Diproses',
      `Arahan Pembina: ${note}`,
      session.name || 'Bapak Pembina',
      'Pembina OSIS',
      `Catatan Pembina OSIS: ${note}`
    );
    setTeacherNotes({ ...teacherNotes, [id]: '' });
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 to-blue-900 text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2 text-yellow-300 font-semibold text-xs tracking-wider uppercase">
            <span>Portal Pembina OSIS</span>
            <span>•</span>
            <span className="text-emerald-200">{session.name}</span>
          </div>
          <h1 className="text-3xl font-black">Monitoring Kinerja & Arahan</h1>
          <p className="text-emerald-100 text-sm mt-1">
            Pantau perkembangan tindak lanjut aspirasi siswa oleh pengurus OSIS dan berikan arahan resmi sekolah.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={() => setChangePwOpen(true)}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-5 py-3.5 rounded-2xl transition-all text-xs flex items-center gap-2"
          >
            <KeyRound className="w-4 h-4" /> Ganti Password
          </button>
          <button
            onClick={handlePrintReport}
            className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold px-6 py-3.5 rounded-2xl shadow-lg transition-all text-xs flex items-center gap-2"
          >
            <Printer className="w-4 h-4" /> Cetak Laporan Pembina
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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

      {/* User & Account Management Panel */}
      <UserManagementPanel />

      {/* Monitoring List */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden p-8 space-y-6">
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
