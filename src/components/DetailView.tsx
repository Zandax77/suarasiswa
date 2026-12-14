import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ArrowLeft, 
  ThumbsUp, 
  MessageSquare, 
  Tag, 
  Calendar, 
  User, 
  ShieldCheck, 
  Send, 
  CheckCircle2, 
  Clock, 
  Printer,
  Share2
} from 'lucide-react';

export default function DetailView() {
  const { aspirations, selectedAspirationId, setActiveTab, voteAspiration, addComment, session } = useApp();

  const [commentText, setCommentText] = useState('');
  const [commentAuthor, setCommentAuthor] = useState(session.role !== 'public' ? session.name || '' : '');

  const aspiration = aspirations.find(a => a.id === selectedAspirationId) || aspirations[0];

  if (!aspiration) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Aspirasi tidak ditemukan</h2>
        <button onClick={() => setActiveTab('list')} className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold">
          Kembali ke Daftar Aspirasi
        </button>
      </div>
    );
  }

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    let authorName = commentAuthor.trim() || 'Siswa Peduli';
    let role: 'Siswa' | 'Pengurus OSIS' | 'Pembina OSIS' = 'Siswa';

    if (session.role === 'admin' || session.role === 'petugas') {
      authorName = session.name || 'Pengurus OSIS';
      role = 'Pengurus OSIS';
    } else if (session.role === 'pembina') {
      authorName = session.name || 'Pembina OSIS';
      role = 'Pembina OSIS';
    }

    addComment(aspiration.id, commentText, authorName, role);
    setCommentText('');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Tautan aspirasi berhasil disalin ke clipboard!');
    }
  };

  const statusColor = 
    aspiration.status === 'Selesai' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
    aspiration.status === 'Diproses' ? 'bg-amber-100 text-amber-800 border-amber-200' :
    aspiration.status === 'Ditinjau' ? 'bg-blue-100 text-blue-800 border-blue-200' :
    aspiration.status === 'Tidak Dapat Direalisasikan' ? 'bg-red-100 text-red-800 border-red-200' :
    'bg-slate-100 text-slate-800 border-slate-200';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('list')}
          className="flex items-center gap-2 text-slate-600 hover:text-blue-600 font-semibold text-sm bg-white px-4 py-2.5 rounded-2xl border border-slate-200 shadow-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-sm transition-all"
          >
            <Share2 className="w-4 h-4" /> Bagikan
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-sm transition-all"
          >
            <Printer className="w-4 h-4" /> Cetak
          </button>
        </div>
      </div>

      {/* Main Detail Card */}
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
          <div>
            <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-lg">
              {aspiration.id}
            </span>
            <div className="flex items-center gap-3 mt-3">
              <span className="flex items-center gap-1.5 text-xs text-blue-600 font-semibold bg-blue-50 px-3 py-1 rounded-lg">
                <Tag className="w-3.5 h-3.5" /> {aspiration.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-500">
                <Calendar className="w-3.5 h-3.5" /> {new Date(aspiration.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
          </div>
          <span className={`text-xs font-bold px-4 py-1.5 rounded-full border whitespace-nowrap self-start sm:self-auto ${statusColor}`}>
            Status: {aspiration.status}
          </span>
        </div>

        <div className="space-y-4">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
            {aspiration.title}
          </h1>

          <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">{aspiration.authorName}</p>
              <p className="text-xs text-slate-500">Kelas: {aspiration.authorClass} {aspiration.isAnonymous && '(Anonim)'}</p>
            </div>
          </div>

          <div className="prose max-w-none text-slate-700 text-sm sm:text-base leading-relaxed pt-2">
            <p className="whitespace-pre-line">{aspiration.description}</p>
          </div>

          {aspiration.photoUrl && (
            <div className="rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 mt-6 max-h-[450px]">
              <img src={aspiration.photoUrl} alt={aspiration.title} className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Voting & Support */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <div>
            <p className="text-xs font-semibold text-slate-500">Total Dukungan Siswa</p>
            <p className="text-2xl font-black text-blue-900">{aspiration.votes} Suara</p>
          </div>
          <button
            onClick={() => voteAspiration(aspiration.id)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-blue-600/25 transition-all text-sm"
          >
            <ThumbsUp className="w-4 h-4" /> Beri Dukungan
          </button>
        </div>

        {/* Official Response Card */}
        {aspiration.officialResponse && (
          <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-yellow-400 text-blue-950 flex items-center justify-center font-bold">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base">Tanggapan Resmi {aspiration.officialResponse.responderRole}</h3>
                  <p className="text-xs text-blue-200">{aspiration.officialResponse.responderName}</p>
                </div>
              </div>
              <span className="text-[10px] bg-blue-800 text-blue-200 px-3 py-1 rounded-full">Terverifikasi</span>
            </div>
            <p className="text-blue-50 text-sm leading-relaxed border-t border-blue-800/60 pt-4">
              {aspiration.officialResponse.content}
            </p>
          </div>
        )}

        {/* Status Timeline */}
        <div className="space-y-4 pt-4">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" /> Riwayat & Status Perkembangan
          </h3>
          <div className="border-l-2 border-blue-200 pl-4 space-y-6 ml-2">
            {aspiration.statusHistory.map((hist, index) => (
              <div key={index} className="relative space-y-1">
                <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-blue-600 border-2 border-white ring-2 ring-blue-100" />
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-blue-900 bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200">
                    {hist.status}
                  </span>
                  <span className="text-[11px] text-slate-400">
                    {new Date(hist.updatedAt).toLocaleString('id-ID')}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{hist.note}</p>
                <p className="text-[10px] text-slate-400 font-medium">Oleh: {hist.updatedBy}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Comments Section */}
        <div className="space-y-6 pt-6 border-t border-slate-100">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-600" /> Diskusi & Komentar ({aspiration.comments.length})
          </h3>

          <div className="space-y-4">
            {aspiration.comments.length === 0 ? (
              <p className="text-xs text-slate-500 italic bg-slate-50 p-4 rounded-2xl text-center">
                Belum ada komentar. Jadilah yang pertama memberikan tanggapan konstruktif!
              </p>
            ) : (
              aspiration.comments.map(comm => {
                const isOSIS = comm.role === 'Pengurus OSIS' || comm.role === 'Pembina OSIS';
                return (
                  <div key={comm.id} className={`p-4 rounded-2xl border space-y-1.5 ${isOSIS ? 'bg-blue-50/70 border-blue-200' : 'bg-slate-50 border-slate-200'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">{comm.author}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isOSIS ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                          {comm.role}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400">{new Date(comm.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{comm.content}</p>
                  </div>
                );
              })
            )}
          </div>

          {/* Add Comment Form */}
          <form onSubmit={handleCommentSubmit} className="space-y-3 pt-4 border-t border-slate-100">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Tulis Komentar Konstruktif</h4>
            {session.role === 'public' && (
              <input
                type="text"
                value={commentAuthor}
                onChange={e => setCommentAuthor(e.target.value)}
                required
                placeholder="Nama & Kelas (Contoh: Rian - X MIPA 1)"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
              />
            )}
            <textarea
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              required
              rows={3}
              placeholder="Tuliskan saran atau pendapat yang sopan..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-md"
              >
                <Send className="w-3.5 h-3.5" /> Kirim Komentar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
