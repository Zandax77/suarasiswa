import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, BookOpen, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_LIST: FaqItem[] = [
  {
    question: 'Apakah saya harus membuat akun atau login untuk menyampaikan aspirasi?',
    answer: 'Tidak perlu! Siswa dapat langsung menyampaikan aspirasi melalui menu "Kirim Aspirasi" tanpa harus mendaftar atau membuat akun.'
  },
  {
    question: 'Bagaimana cara menjaga kerahasiaan jika saya memilih mode Anonim?',
    answer: 'Jika Anda mencentang opsi "Kirim Sebagai Anonim", sistem secara otomatis akan mengganti nama Anda menjadi "Hamba Allah" dan menyembunyikan identitas Anda dari tampilan publik maupun pengurus OSIS.'
  },
  {
    question: 'Apa arti dari setiap status aspirasi?',
    answer: 'Menunggu (aspirasi baru masuk), Ditinjau (sedang diperiksa OSIS), Diproses (sedang ditindaklanjuti/pengadaan), Selesai (telah direalisasikan), dan Tidak Dapat Direalisasikan (belum memungkinkan beserta alasannya).'
  },
  {
    question: 'Bagaimana cara kerja fitur dukungan (voting)?',
    answer: 'Setiap siswa dapat memberikan 1 dukungan (vote) untuk setiap aspirasi yang ada. Aspirasi dengan dukungan terbanyak akan menjadi prioritas utama pembahasan dalam rapat pleno OSIS dan Pembina Sekolah.'
  },
  {
    question: 'Siapa yang mengelola dan memverifikasi aspirasi yang masuk?',
    answer: 'Seluruh aspirasi dimoderasi oleh Pengurus OSIS bidang kesekretariatan dan diawasi langsung oleh Pembina OSIS serta manajemen sekolah.'
  }
];

export default function FaqView() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-8 rounded-3xl shadow-xl">
        <span className="bg-yellow-400 text-blue-950 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1 mb-2">
          <Sparkles className="w-3.5 h-3.5" /> Pusat Bantuan
        </span>
        <h1 className="text-3xl font-black">Panduan Penggunaan & FAQ</h1>
        <p className="text-blue-100 text-sm mt-1 max-w-xl">
          Temukan jawaban atas pertanyaan seputar cara menyampaikan aspirasi, alur status, dan kebijakan privasi platform Suara Siswa.
        </p>
      </div>

      {/* Guide Steps */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Panduan Singkat Penggunaan</h2>
            <p className="text-xs text-slate-500">Langkah mudah menyampaikan usulan dan memantau realisasi</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
            <span className="text-xs font-mono font-bold text-blue-600 bg-blue-100 px-2.5 py-1 rounded-lg">Langkah 1</span>
            <h3 className="font-bold text-slate-900 text-sm">Isi Formulir</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Masuk ke menu Kirim Aspirasi, pilih kategori, tulis judul dan deskripsi yang jelas. Pilih mode publik atau anonim.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
            <span className="text-xs font-mono font-bold text-amber-600 bg-amber-100 px-2.5 py-1 rounded-lg">Langkah 2</span>
            <h3 className="font-bold text-slate-900 text-sm">Simpan Kode Unik</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Catat nomor unik aspirasi (misal: ASP-2026-001) untuk melacak perkembangan status secara berkala.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-2">
            <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-100 px-2.5 py-1 rounded-lg">Langkah 3</span>
            <h3 className="font-bold text-slate-900 text-sm">Pantau Tanggapan</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Lihat tanggapan resmi dari OSIS dan Pembina di halaman daftar aspirasi publik saat status berubah menjadi diproses atau selesai.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Accordions */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-yellow-100 text-yellow-800 flex items-center justify-center font-bold">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Pertanyaan Sering Diajukan (FAQ)</h2>
            <p className="text-xs text-slate-500">Informasi lengkap seputar aturan dan privasi platform</p>
          </div>
        </div>

        <div className="space-y-4 pt-2">
          {FAQ_LIST.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="border border-slate-200 rounded-2xl overflow-hidden transition-all">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left bg-slate-50 hover:bg-slate-100/80 transition-colors"
                >
                  <span className="font-bold text-slate-900 text-sm sm:text-base">{faq.question}</span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-blue-600 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="p-5 bg-white text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Security note */}
      <div className="bg-blue-50 border border-blue-200 rounded-3xl p-6 flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
          <ShieldCheck className="w-6 h-6 text-yellow-300" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-blue-950">Komitmen Keamanan & Privasi Siswa</h3>
          <p className="text-xs text-blue-800 mt-1">
            Data pribadi siswa dilindungi sepenuhnya. Platform ini menjamin kebebasan berpendapat secara sehat, sopan, dan bertanggung jawab demi kemajuan bersama.
          </p>
        </div>
      </div>
    </div>
  );
}
