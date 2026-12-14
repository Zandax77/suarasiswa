import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Vote, Megaphone, CheckCircle2, Calendar, ShieldCheck, Flame } from 'lucide-react';

export default function PollingView() {
  const { poll, votePoll, announcements } = useApp();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [hasVoted, setHasVoted] = useState(false);

  const handleVoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOption) return;
    votePoll(selectedOption);
    setHasVoted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="bg-yellow-400 text-blue-950 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1 mb-2">
            <Vote className="w-3.5 h-3.5" /> Partisipasi Siswa
          </span>
          <h1 className="text-3xl font-black">Polling & Pengumuman Resmi</h1>
          <p className="text-blue-100 text-sm mt-1 max-w-xl">
            Suarakan pilihanmu dalam polling interaktif kegiatan sekolah dan pantau pengumuman penting langsung dari pengurus OSIS.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Polling Section */}
        <div className="lg:col-span-6 bg-white rounded-3xl p-8 shadow-xl border border-slate-100 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-yellow-400 text-blue-950 flex items-center justify-center font-bold">
              <Vote className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">Polling Mingguan OSIS</h2>
              <p className="text-xs text-slate-500">Berikan suara untuk menentukan acara sekolah favoritmu</p>
            </div>
          </div>

          <div className="bg-blue-50 p-6 rounded-2xl border border-blue-200 space-y-4">
            <h3 className="font-bold text-blue-950 text-base">{poll.question}</h3>
            
            {!hasVoted ? (
              <form onSubmit={handleVoteSubmit} className="space-y-3">
                {poll.options.map(opt => {
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-center gap-3 p-4 rounded-xl border transition-all cursor-pointer ${
                        selectedOption === opt.id
                          ? 'border-blue-600 bg-white shadow-md text-blue-950'
                          : 'border-blue-200/60 bg-white/60 hover:bg-white text-slate-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="pollOption"
                        value={opt.id}
                        checked={selectedOption === opt.id}
                        onChange={() => setSelectedOption(opt.id)}
                        className="w-4 h-4 text-blue-600"
                      />
                      <span className="text-sm font-semibold">{opt.text}</span>
                    </label>
                  );
                })}
                <button
                  type="submit"
                  disabled={!selectedOption}
                  className="w-full mt-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all text-sm flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" /> Kirim Suara Polling
                </button>
              </form>
            ) : (
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-2 text-emerald-700 bg-emerald-100 p-3 rounded-xl text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" /> Terima kasih! Suara Anda telah berhasil direkam.
                </div>
                <div className="space-y-3">
                  {poll.options.map(opt => {
                    const percentage = Math.round((opt.votes / poll.totalVotes) * 100) || 0;
                    return (
                      <div key={opt.id} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold text-slate-700">
                          <span>{opt.text}</span>
                          <span>{opt.votes} suara ({percentage}%)</span>
                        </div>
                        <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden">
                          <div className="bg-blue-600 h-full rounded-full transition-all duration-500" style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
                <p className="text-center text-xs text-slate-500 pt-2">Total Partisipasi: <span className="font-bold text-slate-900">{poll.totalVotes} siswa</span></p>
              </div>
            )}
          </div>
        </div>

        {/* Announcements Section */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold">
              <Megaphone className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">Pengumuman Resmi OSIS</h2>
              <p className="text-xs text-slate-500">Informasi dan agenda penting dari pengurus & pembina</p>
            </div>
          </div>

          <div className="space-y-4">
            {announcements.map(ann => {
              const priorityColor =
                ann.priority === 'urgent' ? 'bg-red-100 text-red-800 border-red-200' :
                ann.priority === 'important' ? 'bg-amber-100 text-amber-800 border-amber-200' :
                'bg-blue-100 text-blue-800 border-blue-200';

              return (
                <div key={ann.id} className="bg-white rounded-3xl p-6 shadow-xl border border-slate-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border ${priorityColor}`}>
                      {ann.priority}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {ann.date}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">{ann.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{ann.content}</p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-1 font-semibold text-slate-700">
                      <ShieldCheck className="w-4 h-4 text-blue-600" /> {ann.author}
                    </span>
                    <span className="text-[11px] bg-slate-100 px-2.5 py-1 rounded-lg">Resmi</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
