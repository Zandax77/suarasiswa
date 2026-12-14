import { MessageSquare, Heart, ShieldCheck, Mail, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { setActiveTab, schoolInfo } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1 */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 shrink-0">
                <img src={schoolInfo.logoUrl} alt="Logo" className="w-full h-full object-cover" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">SUARA SISWA - {schoolInfo.name}</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Platform resmi aspirasi dan partisipasi siswa untuk mewujudkan sekolah yang lebih transparan, progresif, dan aspiratif bersama OSIS dan Pembina Sekolah.
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Aman & Transparan</span>
              <span className="flex items-center gap-1.5"><Heart className="w-4 h-4 text-yellow-400" /> Suara Anda Berarti</span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Navigasi Cepat</h3>
            <ul className="space-y-2.5 text-sm">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-yellow-400 transition-colors">Beranda</button></li>
              <li><button onClick={() => setActiveTab('list')} className="hover:text-yellow-400 transition-colors">Daftar Aspirasi Publik</button></li>
              <li><button onClick={() => setActiveTab('submit')} className="hover:text-yellow-400 transition-colors">Sampaikan Aspirasi Baru</button></li>
              <li><button onClick={() => setActiveTab('stats')} className="hover:text-yellow-400 transition-colors">Statistik & Laporan</button></li>
              <li><button onClick={() => setActiveTab('polling')} className="hover:text-yellow-400 transition-colors">Polling & Pengumuman</button></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Kontak & Sekretariat</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-yellow-400 shrink-0 mt-1" />
                <span>Sekretariat OSIS {schoolInfo.name}, {schoolInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>osis@suarasiswa.sch.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} SUARA SISWA OSIS {schoolInfo.name}. Seluruh hak cipta dilindungi.</p>
          <p className="mt-2 sm:mt-0 flex items-center gap-1">
            Dibangun dengan <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> untuk kemajuan siswa Indonesia
          </p>
        </div>
      </div>
    </footer>
  );
}
