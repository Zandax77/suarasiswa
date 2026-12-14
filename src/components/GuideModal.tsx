import React from 'react';
import { X, BookOpen, Send, ThumbsUp, ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function GuideModal({ isOpen, onClose }: GuideModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-md p-4 animate-fade-in">
      <div className="bg-white/90 backdrop-blur-2xl rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden border border-white/80 animate-scale-in">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-yellow-400 text-blue-950 flex items-center justify-center font-bold shadow-lg">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Panduan Penggunaan</h2>
              <p className="text-blue-100 text-xs">Cara mudah menggunakan platform SUARA SISWA</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
          <div className="flex items-start gap-4 p-4 rounded-2xl bg-blue-50/70 border border-blue-100">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold">
              1
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Sampaikan Aspirasi</h3>
              <p className="text-xs text-slate-600 mt-1">
                Gunakan menu Kirim Aspirasi untuk mengunggah ide, kritik, atau saran. Anda bisa menjepret langsung dari kamera ponsel atau mengambil dari galeri foto.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-2xl bg-amber-50/70 border border-amber-100">
            <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0 font-bold">
              2
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Simpan Nomor Unik</h3>
              <p className="text-xs text-slate-600 mt-1">
                Setiap aspirasi akan mendapat nomor unik (cth: ASP-2026-001) untuk memantau status perkembangan.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold">
              3
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Dukungan & Diskusi</h3>
              <p className="text-xs text-slate-600 mt-1">
                Berikan dukungan (voting) dan komentar konstruktif pada aspirasi publik untuk menjadi prioritas OSIS.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-xl text-sm shadow-md"
          >
            Mengerti & Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
