import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { UserAccount } from '../types';
import {
  Users,
  UserPlus,
  UserX,
  UserCheck,
  KeyRound,
  Shield,
  X,
  CheckCircle2,
  AlertCircle,
  RotateCcw
} from 'lucide-react';

export default function UserManagementPanel() {
  const { accounts, session, toggleAccountStatus, resetUserPassword, addPetugasAccount } = useApp();

  // Add Petugas modal state
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newDivision, setNewDivision] = useState('');
  const [newPassword, setNewPassword] = useState('petugas2026');
  const [addError, setAddError] = useState<string | null>(null);

  // Reset Password modal state
  const [resetTarget, setResetTarget] = useState<UserAccount | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState('');
  const [resetError, setResetError] = useState<string | null>(null);

  if (session.role !== 'admin' && session.role !== 'pembina') {
    return null;
  }

  const handleAddPetugas = (e: React.FormEvent) => {
    e.preventDefault();
    setAddError(null);
    const res = addPetugasAccount({
      name: newName,
      username: newUsername,
      division: newDivision,
      password: newPassword
    });
    if (!res.success) {
      setAddError(res.message);
      return;
    }
    setNewName('');
    setNewUsername('');
    setNewDivision('');
    setNewPassword('petugas2026');
    setAddModalOpen(false);
  };

  const handleOpenReset = (acc: UserAccount) => {
    setResetTarget(acc);
    setResetError(null);
    const defaultPw =
      acc.role === 'admin' ? 'osis2026' : acc.role === 'pembina' ? 'guru2026' : 'petugas2026';
    setResetPasswordValue(defaultPw);
  };

  const handleConfirmReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    setResetError(null);
    const res = resetUserPassword(resetTarget.id, resetPasswordValue);
    if (!res.success) {
      setResetError(res.message);
      return;
    }
    setResetTarget(null);
    setResetPasswordValue('');
  };

  const roleBadge = (role: UserAccount['role']) => {
    if (role === 'admin') return 'bg-blue-100 text-blue-800 border-blue-200';
    if (role === 'pembina') return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    return 'bg-amber-100 text-amber-800 border-amber-200';
  };

  const roleLabel = (role: UserAccount['role']) => {
    if (role === 'admin') return 'Admin OSIS';
    if (role === 'pembina') return 'Pembina OSIS';
    return 'Petugas OSIS';
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">Manajemen Akun & Reset Password</h2>
            <p className="text-xs text-slate-500">
              Nonaktifkan/aktifkan akun petugas OSIS dan reset password pengguna apabila lupa.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setAddError(null);
            setAddModalOpen(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-2xl text-xs shadow-md flex items-center justify-center gap-2 shrink-0 transition-all"
        >
          <UserPlus className="w-4 h-4" /> Tambah Petugas OSIS
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {accounts.map(acc => {
          const isSelf = acc.username.toLowerCase() === session.username?.toLowerCase();
          const isPetugas = acc.role === 'petugas';
          const canReset =
            session.role === 'pembina' ||
            (session.role === 'admin' && acc.role !== 'pembina');

          return (
            <div
              key={acc.id}
              className={`p-5 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${
                acc.isActive
                  ? 'bg-slate-50/80 border-slate-200'
                  : 'bg-red-50/50 border-red-200 opacity-85'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900 text-sm">{acc.name}</span>
                    {isSelf && (
                      <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full">
                        Anda
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 font-mono">
                    @{acc.username} • {acc.division || 'Pengurus'}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1.5 shrink-0">
                  <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${roleBadge(acc.role)}`}>
                    {roleLabel(acc.role)}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full whitespace-nowrap ${
                      acc.isActive
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {acc.isActive ? '● Aktif' : '● Nonaktif'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-slate-200/70">
                {canReset && (
                  <button
                    type="button"
                    onClick={() => handleOpenReset(acc)}
                    className="bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all"
                  >
                    <KeyRound className="w-3.5 h-3.5" /> Reset Password
                  </button>
                )}

                {isPetugas && (
                  <button
                    type="button"
                    onClick={() => toggleAccountStatus(acc.id)}
                    className={`font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all ${
                      acc.isActive
                        ? 'bg-red-50 hover:bg-red-600 hover:text-white text-red-600 border border-red-200'
                        : 'bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {acc.isActive ? (
                      <>
                        <UserX className="w-3.5 h-3.5" /> Nonaktifkan
                      </>
                    ) : (
                      <>
                        <UserCheck className="w-3.5 h-3.5" /> Aktifkan
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Add Petugas OSIS */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-white/60 animate-scale-in">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white relative">
              <button
                onClick={() => setAddModalOpen(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-yellow-400 text-blue-950 flex items-center justify-center">
                  <UserPlus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Tambah Petugas OSIS</h3>
                  <p className="text-blue-100 text-xs">Akun akses terbatas khusus pengelolaan aspirasi</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleAddPetugas} className="p-6 space-y-4">
              {addError && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{addError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  required
                  placeholder="Contoh: Sinta (Petugas OSIS)"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Username</label>
                <input
                  type="text"
                  value={newUsername}
                  onChange={e => setNewUsername(e.target.value)}
                  required
                  placeholder="Contoh: petugas3"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Sekbid / Divisi</label>
                <input
                  type="text"
                  value={newDivision}
                  onChange={e => setNewDivision(e.target.value)}
                  placeholder="Contoh: Sekbid Akademik"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Password Awal</label>
                <input
                  type="text"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" /> Buat Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Reset User Password */}
      {resetTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-white/60 animate-scale-in">
            <div className="bg-gradient-to-r from-amber-600 to-orange-700 p-6 text-white relative">
              <button
                onClick={() => setResetTarget(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
                  <RotateCcw className="w-5 h-5 text-yellow-200" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Reset Password Pengguna</h3>
                  <p className="text-amber-100 text-xs">{resetTarget.name} (@{resetTarget.username})</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleConfirmReset} className="p-6 space-y-4">
              {resetError && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{resetError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Password Baru</label>
                <input
                  type="text"
                  value={resetPasswordValue}
                  onChange={e => setResetPasswordValue(e.target.value)}
                  required
                  minLength={6}
                  placeholder="Minimal 6 karakter"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono outline-none focus:ring-2 focus:ring-amber-500"
                />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-[11px] text-slate-500">Catat dan berikan password baru kepada pengguna.</span>
                  <button
                    type="button"
                    onClick={() => {
                      const def =
                        resetTarget.role === 'admin'
                          ? 'osis2026'
                          : resetTarget.role === 'pembina'
                            ? 'guru2026'
                            : 'petugas2026';
                      setResetPasswordValue(def);
                    }}
                    className="text-[11px] font-bold text-blue-600 hover:underline"
                  >
                    Pakai Default
                  </button>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setResetTarget(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-lg flex items-center gap-1.5"
                >
                  <Shield className="w-4 h-4" /> Reset Sekarang
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
