import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CategoryType } from '../types';
import { Send, Camera, Image as ImageIcon, Shield, AlertCircle, CheckCircle, Sparkles, X, Upload } from 'lucide-react';
import confetti from 'canvas-confetti';

const CATEGORIES: CategoryType[] = [
  'Kegiatan sekolah',
  'Program kerja OSIS',
  'Fasilitas sekolah',
  'Lingkungan sekolah',
  'Ekstrakurikuler',
  'Akademik',
  'Kritik dan saran',
  'Lainnya'
];

export default function SubmitView() {
  const { addAspiration, setActiveTab } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<CategoryType>('Kegiatan sekolah');
  const [description, setDescription] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorClass, setAuthorClass] = useState('XI IPA 1');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [photoUrl, setPhotoUrl] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    if (!isAnonymous && !authorName.trim()) {
      alert('Mohon isi nama lengkap atau aktifkan mode Anonim.');
      return;
    }

    const newId = addAspiration({
      title,
      category,
      description,
      authorName: isAnonymous ? 'Hamba Allah' : authorName,
      authorClass: authorClass || 'X Umum',
      isAnonymous,
      photoUrl: photoUrl.trim() ? photoUrl : undefined
    });

    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });

    setSubmittedId(newId);
  };

  if (submittedId) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] p-8 sm:p-12 shadow-2xl border border-white/40 space-y-6 animate-scale-in">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/20">
            <CheckCircle className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">Aspirasi Berhasil Dikirim!</h2>
            <p className="text-sm text-slate-600">
              Nomor unik aspirasi kamu:
            </p>
          </div>
          <div className="bg-blue-50/80 border-2 border-dashed border-blue-300 py-4 px-6 rounded-2xl inline-block">
            <span className="text-2xl font-mono font-black text-blue-900 tracking-wider">{submittedId}</span>
          </div>
          <p className="text-xs text-slate-500">
            Gunakan nomor ini untuk memantau status perkembangan dan tanggapan resmi pengurus OSIS.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={() => setActiveTab('list')}
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3.5 rounded-2xl shadow-lg shadow-blue-600/20 transition-all text-sm"
            >
              Lihat Daftar Aspirasi
            </button>
            <button
              onClick={() => {
                setSubmittedId(null);
                setTitle('');
                setDescription('');
                setPhotoUrl('');
              }}
              className="w-full sm:w-auto bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-6 py-3.5 rounded-2xl transition-all text-sm"
            >
              Kirim Lainnya
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <div className="bg-white/70 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl border border-white/60 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-8 text-white relative">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-yellow-400 text-blue-950 font-extrabold text-[10px] px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" /> Portal Resmi Siswa
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black">Sampaikan Aspirasi & Ide</h1>
          <p className="text-blue-100 text-xs sm:text-sm mt-1">
            Wujudkan sekolah yang lebih baik dengan menyuarakan ide dan masukanmu secara konstruktif.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
          {/* Identitas & Anonim */}
          <div className="bg-white/60 backdrop-blur-md p-6 rounded-3xl border border-white/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Identitas Pengirim</h3>
                <p className="text-xs text-slate-500">Pilih mode publik atau anonim (rahasia).</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAnonymous}
                  onChange={e => setIsAnonymous(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                <span className="ml-3 text-xs font-bold text-slate-700 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-blue-600" /> Anonim
                </span>
              </label>
            </div>

            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 transition-all ${isAnonymous ? 'opacity-40 pointer-events-none' : ''}`}>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={authorName}
                  onChange={e => setAuthorName(e.target.value)}
                  disabled={isAnonymous}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white/80"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Kelas</label>
                <select
                  value={authorClass}
                  onChange={e => setAuthorClass(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white/80 font-medium"
                >
                  <option value="X MIPA 1">X MIPA 1</option>
                  <option value="X MIPA 2">X MIPA 2</option>
                  <option value="X MIPA 3">X MIPA 3</option>
                  <option value="X IPS 1">X IPS 1</option>
                  <option value="X IPS 2">X IPS 2</option>
                  <option value="XI IPA 1">XI IPA 1</option>
                  <option value="XI IPA 2">XI IPA 2</option>
                  <option value="XI IPS 1">XI IPS 1</option>
                  <option value="XI IPS 2">XI IPS 2</option>
                  <option value="XII IPA 1">XII IPA 1</option>
                  <option value="XII IPA 2">XII IPA 2</option>
                  <option value="XII IPS 1">XII IPS 1</option>
                  <option value="XII IPS 2">XII IPS 2</option>
                  <option value="XII IPS 3">XII IPS 3</option>
                </select>
              </div>
            </div>
          </div>

          {/* Kategori */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-2">Kategori Aspirasi</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CATEGORIES.map(cat => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`py-3 px-3 rounded-2xl text-xs font-bold border transition-all text-left flex items-center justify-between ${
                    category === cat
                      ? 'border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-600/20'
                      : 'border-slate-200/80 bg-white/60 text-slate-700 hover:bg-white'
                  }`}
                >
                  <span className="line-clamp-1">{cat}</span>
                  {category === cat && <span className="w-2 h-2 rounded-full bg-yellow-400 shrink-0"></span>}
                </button>
              ))}
            </div>
          </div>

          {/* Judul */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Judul Aspirasi / Ide</label>
            <input
              type="text"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
              placeholder="Contoh: Perbaikan AC Kelas XI IPA 1 atau Turnamen E-Sports"
              className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white/80"
            />
          </div>

          {/* Deskripsi */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Deskripsi / Detail Aspirasi</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              required
              rows={4}
              placeholder="Jelaskan aspirasi atau usulan secara rinci..."
              className="w-full px-4 py-3.5 rounded-2xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white/80"
            />
          </div>

          {/* Lampiran Foto: Kamera & Galeri */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-slate-700 uppercase">Lampiran Foto (Kamera / Galeri)</label>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Camera capture */}
              <label className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50/50 hover:bg-blue-100/50 text-blue-700 font-bold text-xs cursor-pointer transition-all">
                <Camera className="w-5 h-5 text-blue-600" />
                <span>Jepret Kamera Ponsel</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              {/* Gallery upload */}
              <label className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl border-2 border-dashed border-slate-300 bg-white/60 hover:bg-white text-slate-700 font-bold text-xs cursor-pointer transition-all">
                <Upload className="w-5 h-5 text-slate-600" />
                <span>Unggah dari Galeri</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs text-slate-500">Atau gunakan lambang resmi:</span>
              <button
                type="button"
                onClick={() => setPhotoUrl('/assets/aistudio/image_e0808ef0.png')}
                className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5"
              >
                <span>Lambang OSIS</span>
              </button>
            </div>

            {photoUrl && (
              <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 h-44 shadow-md">
                <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => setPhotoUrl('')}
                  className="absolute top-3 right-3 bg-red-600 text-white p-1.5 rounded-full shadow-lg hover:bg-red-700 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="bg-amber-50/80 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-800 leading-relaxed">
              Gunakan bahasa yang sopan dan konstruktif. Setiap aspirasi akan dimoderasi oleh pengurus OSIS sebelum ditampilkan ke publik.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-extrabold py-4 px-6 rounded-2xl shadow-xl shadow-blue-600/30 transition-all text-base flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" /> Kirim Aspirasi Sekarang
          </button>
        </form>
      </div>
    </div>
  );
}
