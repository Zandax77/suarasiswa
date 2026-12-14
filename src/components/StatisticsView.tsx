import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid, Legend 
} from 'recharts';
import { BarChart3, TrendingUp, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#64748b'];

export default function StatisticsView() {
  const { aspirations } = useApp();

  const total = aspirations.length;
  const completed = aspirations.filter(a => a.status === 'Selesai').length;
  const inProgress = aspirations.filter(a => a.status === 'Diproses' || a.status === 'Ditinjau').length;
  const totalVotes = aspirations.reduce((acc, curr) => acc + curr.votes, 0);

  // Category breakdown data
  const categoryMap: { [key: string]: number } = {};
  aspirations.forEach(a => {
    categoryMap[a.category] = (categoryMap[a.category] || 0) + 1;
  });
  const categoryData = Object.keys(categoryMap).map(cat => ({
    name: cat,
    count: categoryMap[cat]
  }));

  // Status breakdown data
  const statusMap: { [key: string]: number } = {};
  aspirations.forEach(a => {
    statusMap[a.status] = (statusMap[a.status] || 0) + 1;
  });
  const statusData = Object.keys(statusMap).map(st => ({
    name: st,
    count: statusMap[st]
  }));

  // Monthly trend mock data based on actual school term
  const monthlyData = [
    { bulan: 'Januari', aspirasi: 12 },
    { bulan: 'Februari', aspirasi: 24 },
    { bulan: 'Maret', aspirasi: total + 15 },
    { bulan: 'April', aspirasi: 0 },
    { bulan: 'Mei', aspirasi: 0 }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="bg-yellow-400 text-blue-950 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1 mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Transparansi Data
          </span>
          <h1 className="text-3xl font-black">Statistik & Laporan Aspirasi</h1>
          <p className="text-blue-100 text-sm mt-1 max-w-xl">
            Visualisasi data lengkap mengenai tren aspirasi siswa, distribusi kategori, dan tingkat penyelesaian realisasi program sekolah.
          </p>
        </div>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-slate-900">{total}</p>
            <p className="text-xs font-semibold text-slate-500">Total Aspirasi</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-slate-900">{inProgress}</p>
            <p className="text-xs font-semibold text-slate-500">Dalam Proses</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-slate-900">{completed}</p>
            <p className="text-xs font-semibold text-slate-500">Selesai</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-yellow-50 text-yellow-600 flex items-center justify-center font-bold">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl sm:text-3xl font-black text-slate-900">{totalVotes}</p>
            <p className="text-xs font-semibold text-slate-500">Dukungan Siswa</p>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Bar Chart */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Aspirasi Berdasarkan Kategori</h2>
            <p className="text-xs text-slate-500">Distribusi usulan dan pengaduan per bidang sekolah</p>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} angle={-15} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Pie Chart */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Distribusi Status Aspirasi</h2>
            <p className="text-xs text-slate-500">Proporsi status penanganan dari OSIS</p>
          </div>
          <div className="h-80 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="count"
                  label={({ name, percent }: { name?: string; percent?: number }) => `${name || ''} (${((percent || 0) * 100).toFixed(0)}%)`}
                >
                  {statusData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Trend Line Chart */}
        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-6 lg:col-span-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Tren Jumlah Aspirasi Setiap Bulan</h2>
            <p className="text-xs text-slate-500">Pertumbuhan partisipasi siswa sepanjang semester</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="bulan" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="aspirasi" stroke="#3b82f6" strokeWidth={4} dot={{ r: 6 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
