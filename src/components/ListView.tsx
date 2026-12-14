import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { CategoryType, StatusType } from '../types';
import { 
  Search, 
  Filter, 
  ThumbsUp, 
  MessageSquare, 
  Tag, 
  Calendar, 
  ArrowRight,
  Sparkles,
  Inbox
} from 'lucide-react';

const CATEGORIES: ('Semua' | CategoryType)[] = [
  'Semua',
  'Kegiatan sekolah',
  'Program kerja OSIS',
  'Fasilitas sekolah',
  'Lingkungan sekolah',
  'Ekstrakurikuler',
  'Akademik',
  'Kritik dan saran',
  'Lainnya'
];

const STATUSES: ('Semua' | StatusType)[] = [
  'Semua',
  'Menunggu',
  'Ditinjau',
  'Diproses',
  'Selesai',
  'Tidak Dapat Direalisasikan'
];

export default function ListView() {
  const { aspirations, setActiveTab, setSelectedAspirationId, voteAspiration } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | CategoryType>('Semua');
  const [selectedStatus, setSelectedStatus] = useState<'Semua' | StatusType>('Semua');
  const [sortBy, setSortBy] = useState<'newest' | 'votes'>('newest');

  const filteredAspirations = useMemo(() => {
    return aspirations
      .filter(item => !item.isHidden)
      .filter(item => {
        const matchesSearch = 
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.id.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
        const matchesStatus = selectedStatus === 'Semua' || item.status === selectedStatus;
        return matchesSearch && matchesCategory && matchesStatus;
      })
      .sort((a, b) => {
        if (sortBy === 'votes') {
          return b.votes - a.votes;
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [aspirations, searchQuery, selectedCategory, selectedStatus, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-blue-900 to-blue-800 p-8 rounded-3xl text-white shadow-xl">
        <div>
          <span className="bg-yellow-400 text-blue-950 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1 mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Transparan & Akuntabel
          </span>
          <h1 className="text-3xl font-black">Daftar Aspirasi Publik</h1>
          <p className="text-blue-100 text-sm mt-1 max-w-xl">
            Jelajahi seluruh aspirasi dan ide dari siswa-siswi. Berikan dukungan (voting) dan komentar konstruktif untuk mewujudkan perubahan bersama.
          </p>
        </div>
        <button
          onClick={() => setActiveTab('submit')}
          className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold px-6 py-3.5 rounded-2xl shadow-lg transition-all shrink-0 text-sm"
        >
          + Kirim Aspirasi Baru
        </button>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-6 rounded-3xl shadow-lg border border-slate-100 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Cari berdasarkan nomor (ASP-...), judul, atau kata kunci..."
              className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-slate-50"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-4 py-2.5 rounded-2xl">
              <Filter className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-bold text-slate-700">Urutkan:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as 'newest' | 'votes')}
                className="bg-transparent text-xs font-semibold text-blue-600 outline-none cursor-pointer"
              >
                <option value="newest">Terbaru</option>
                <option value="votes">Dukungan Terbanyak</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Badges */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Status Filter Badges */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-slate-100">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mr-2">Status:</span>
          {STATUSES.map(st => (
            <button
              key={st}
              onClick={() => setSelectedStatus(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                selectedStatus === st
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Aspirations Grid */}
      {filteredAspirations.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center space-y-4 border border-slate-100 shadow-sm">
          <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
            <Inbox className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">Tidak ada aspirasi ditemukan</h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto">
            Coba ubah kata kunci pencarian atau filter kategori dan status di atas.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAspirations.map(asp => {
            const statusColor = 
              asp.status === 'Selesai' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
              asp.status === 'Diproses' ? 'bg-amber-100 text-amber-800 border-amber-200' :
              asp.status === 'Ditinjau' ? 'bg-blue-100 text-blue-800 border-blue-200' :
              asp.status === 'Tidak Dapat Direalisasikan' ? 'bg-red-100 text-red-800 border-red-200' :
              'bg-slate-100 text-slate-800 border-slate-200';

            const dateStr = new Date(asp.createdAt).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            });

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
                    <span className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                      {asp.id}
                    </span>
                    <span className={`text-[11px] font-bold px-3 py-1 rounded-full border whitespace-nowrap ${statusColor}`}>
                      {asp.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1.5 text-blue-600 font-semibold">
                      <Tag className="w-3.5 h-3.5" /> {asp.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {dateStr}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {asp.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                    {asp.description}
                  </p>

                  {asp.photoUrl && (
                    <div className="h-36 rounded-2xl overflow-hidden bg-slate-100">
                      <img src={asp.photoUrl} alt={asp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="text-xs text-slate-500">
                    <span className="font-semibold text-slate-900">{asp.authorName}</span>
                    <span className="text-[11px] text-slate-400 block">{asp.authorClass}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-xs text-slate-600 bg-slate-100 px-2.5 py-2 rounded-xl">
                      <MessageSquare className="w-3.5 h-3.5" /> {asp.comments.length}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        voteAspiration(asp.id);
                      }}
                      className="flex items-center gap-1.5 bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-700 text-xs font-bold px-3.5 py-2 rounded-xl transition-all"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" /> {asp.votes}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
