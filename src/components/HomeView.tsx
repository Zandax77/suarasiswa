import { useApp } from '../context/AppContext';
import { 
  Send, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  MessageSquare, 
  ShieldCheck, 
  ArrowRight,
  Flame,
  ThumbsUp,
  Tag
} from 'lucide-react';

export default function HomeView() {
  const { aspirations, setActiveTab, setSelectedAspirationId, voteAspiration, announcements } = useApp();

  const totalAspirations = aspirations.length;
  const processedCount = aspirations.filter(a => a.status === 'Diproses' || a.status === 'Ditinjau').length;
  const completedCount = aspirations.filter(a => a.status === 'Selesai').length;
  const totalVotes = aspirations.reduce((acc, curr) => acc + curr.votes, 0);

  const topAspirations = [...aspirations]
    .filter(a => !a.isHidden)
    .sort((a, b) => b.votes - a.votes)
    .slice(0, 3);

  const latestAnnouncements = announcements.slice(0, 2);

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-900 via-blue-800 to-blue-950 text-white py-20 px-4 sm:px-6 lg:px-8 rounded-b-[2.5rem] shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.3),transparent_70%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-yellow-400/25 border border-yellow-400/40 text-yellow-300 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-yellow-400" /> Platform Resmi Aspirasi OSIS & Sekolah
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Suarakan Ide, <br />
              <span className="text-yellow-400">Wujudkan Perubahan.</span>
            </h1>
            <p className="text-blue-100 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Wadah terpercaya bagi seluruh siswa untuk menyampaikan kritik, saran, ide kegiatan, dan pengaduan fasilitas secara transparan dan konstruktif.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => setActiveTab('submit')}
                className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold px-8 py-4 rounded-2xl shadow-xl shadow-yellow-400/20 transition-all flex items-center justify-center gap-3 text-base group"
              >
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" /> Sampaikan Aspirasi
              </button>
              <button
                onClick={() => setActiveTab('list')}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-8 py-4 rounded-2xl transition-all flex items-center justify-center gap-2 text-base"
              >
                Lihat Daftar Aspirasi <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-white font-bold text-sm flex items-center gap-2">
                  <Flame className="w-5 h-5 text-yellow-400" /> Pengumuman Terbaru OSIS
                </h3>
                <button 
                  onClick={() => setActiveTab('polling')}
                  className="text-xs text-yellow-300 hover:underline font-semibold"
                >
                  Lihat Semua
                </button>
              </div>
              <div className="space-y-4">
                {latestAnnouncements.map(ann => (
                  <div key={ann.id} className="bg-white/5 hover:bg-white/10 transition-colors p-4 rounded-2xl border border-white/10 space-y-1.5">
                    <span className="text-[10px] bg-blue-500/30 text-blue-200 px-2 py-0.5 rounded font-semibold uppercase">{ann.date}</span>
                    <h4 className="text-sm font-bold text-white line-clamp-1">{ann.title}</h4>
                    <p className="text-xs text-slate-300 line-clamp-2">{ann.content}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">{totalAspirations}</p>
              <p className="text-xs font-medium text-slate-500">Total Aspirasi Masuk</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">{processedCount}</p>
              <p className="text-xs font-medium text-slate-500">Sedang Diproses</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">{completedCount}</p>
              <p className="text-xs font-medium text-slate-500">Selesai Direalisasikan</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-yellow-50 text-yellow-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-slate-900">{totalVotes}</p>
              <p className="text-xs font-medium text-slate-500">Total Dukungan Siswa</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Bagaimana Cara Kerjanya?</h2>
          <p className="text-sm text-slate-600">Proses penyampaian aspirasi transparan dari siswa hingga ditindaklanjuti oleh OSIS dan Pembina Sekolah.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-100 border border-slate-100 space-y-4 hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-black text-xl">
              1
            </div>
            <h3 className="text-lg font-bold text-slate-900">Kirim Aspirasi & Ide</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Tulis usulan atau pengaduan dengan memilih kategori yang sesuai. Kamu dapat memilih untuk tampil publik atau secara anonim (rahasia).
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-100 border border-slate-100 space-y-4 hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-black text-xl">
              2
            </div>
            <h3 className="text-lg font-bold text-slate-900">Verifikasi & Dukungan</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Aspirasi yang masuk akan diverifikasi oleh pengurus OSIS. Siswa lain dapat memberikan dukungan (voting) dan komentar konstruktif.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg shadow-slate-100 border border-slate-100 space-y-4 hover:-translate-y-1 transition-transform">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-xl">
              3
            </div>
            <h3 className="text-lg font-bold text-slate-900">Tindak Lanjut Nyata</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Pengurus OSIS dan Pembina Sekolah memberikan tanggapan resmi dan memproses realisasi bersama pihak manajemen sekolah.
            </p>
          </div>
        </div>
      </section>

      {/* Top Aspirations Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <Flame className="w-6 h-6 text-red-500" /> Aspirasi Populer & Teratas
            </h2>
            <p className="text-sm text-slate-500">Aspirasi dengan jumlah dukungan tertinggi dari rekan-rekan siswa.</p>
          </div>
          <button
            onClick={() => setActiveTab('list')}
            className="bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors flex items-center gap-2"
          >
            Lihat Semua Aspirasi <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topAspirations.map(asp => {
            const statusColor = 
              asp.status === 'Selesai' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
              asp.status === 'Diproses' ? 'bg-amber-100 text-amber-800 border-amber-200' :
              asp.status === 'Ditinjau' ? 'bg-blue-100 text-blue-800 border-blue-200' :
              asp.status === 'Tidak Dapat Direalisasikan' ? 'bg-red-100 text-red-800 border-red-200' :
              'bg-slate-100 text-slate-800 border-slate-200';

            return (
              <div 
                key={asp.id}
                onClick={() => {
                  setSelectedAspirationId(asp.id);
                  setActiveTab('detail');
                }}
                className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-100 border border-slate-100 hover:border-blue-300 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {asp.id}
                    </span>
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full border whitespace-nowrap ${statusColor}`}>
                      {asp.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-blue-600 font-semibold">
                    <Tag className="w-3.5 h-3.5" /> {asp.category}
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {asp.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {asp.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{asp.authorName}</span> ({asp.authorClass})
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      voteAspiration(asp.id);
                    }}
                    className="flex items-center gap-1.5 bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-700 text-xs font-bold px-3.5 py-2 rounded-xl transition-all"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" /> {asp.votes} Dukung
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-12 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="space-y-3 text-center md:text-left relative z-10">
            <span className="bg-yellow-400 text-blue-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
              Suaramu Penentu Sekolah Kita
            </span>
            <h3 className="text-2xl sm:text-3xl font-black">Punya Ide Brilian untuk Kegiatan Sekolah?</h3>
            <p className="text-blue-100 text-sm max-w-xl">
              Jangan simpan ide hebatmu sendiri. Sampaikan sekarang melalui platform Suara Siswa dan wujudkan bersama pengurus OSIS!
            </p>
          </div>
          <button
            onClick={() => setActiveTab('submit')}
            className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-extrabold px-8 py-4 rounded-2xl shadow-xl shadow-yellow-400/25 transition-all shrink-0 text-sm flex items-center gap-2"
          >
            <Send className="w-4 h-4" /> Kirim Aspirasi Sekarang
          </button>
        </div>
      </section>
    </div>
  );
}
