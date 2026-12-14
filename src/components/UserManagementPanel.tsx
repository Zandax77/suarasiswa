import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StaffRole, UserAccount } from '../types';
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
  RotateCcw,
  Trash2,
  AlertTriangle,
  Pencil,
  Ban
} from 'lucide-react';

export default function UserManagementPanel() {
  const {
    accounts,
    session,
    toggleAccountStatus,
    resetUserPassword,
    addStaffAccount,
    updateAccountProfile,
    deleteAccount
  } = useApp();

  // Add Staff (Petugas / Pembina / Admin) modal state
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [newRole, setNewRole] = useState<StaffRole>('petugas');
  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newDivision, setNewDivision] = useState('');
  const [newPassword, setNewPassword] = useState('petugas2026');
  const [addError, setAddError] = useState<string | null>(null);

  // Edit Name / Profile modal state (Admin Only)
  const [editTarget, setEditTarget] = useState<UserAccount | null>(null);
  const [editName, setEditName] = useState('');
  const [editDivision, setEditDivision] = useState('');
  const [editError, setEditError] = useState<string | null>(null);

  // Reset Password modal state
  const [resetTarget, setResetTarget] = useState<UserAccount | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState('');
  const [resetError, setResetError] = useState<string | null>(null);

  // Delete Account modal state
  const [deleteTarget, setDeleteTarget] = useState<UserAccount | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  if (session.role !== 'admin' && session.role !== 'pembina') {
    return null;
  }

  const isAdmin = session.role === 'admin';

  const handleOpenAddModal = () => {
    setAddError(null);
    setNewRole('petugas');
    setNewName('');
    setNewUsername('');
    setNewDivision('');
    setNewPassword('petugas2026');
    setAddModalOpen(true);
  };

  const handleRoleSwitch = (role: StaffRole) => {
    setNewRole(role);
    if (
      newPassword === 'petugas2026' ||
      newPassword === 'guru2026' ||
      newPassword === 'osis2026'
    ) {
      setNewPassword(
        role === 'admin' ? 'osis2026' : role === 'pembina' ? 'guru2026' : 'petugas2026'
      );
    }
  };

  const handleAddAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setAddError(null);
    const res = addStaffAccount({
      name: newName,
      username: newUsername,
      division: newDivision,
      password: newPassword,
      role: isAdmin ? newRole : 'petugas'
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

  const handleOpenEdit = (acc: UserAccount) => {
    setEditTarget(acc);
    setEditName(acc.name);
    setEditDivision(acc.division || '');
    setEditError(null);
  };

  const handleConfirmEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    setEditError(null);
    const res = updateAccountProfile(editTarget.id, {
      name: editName,
      division: editDivision
    });
    if (!res.success) {
      setEditError(res.message);
      return;
    }
    setEditTarget(null);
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

  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    setDeleteError(null);
    const res = deleteAccount(deleteTarget.id);
    if (!res.success) {
      setDeleteError(res.message);
      return;
    }
    setDeleteTarget(null);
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

  const roleAccessDesc = (role: UserAccount['role']) => {
    if (role === 'admin') return 'Akses penuh seluruh sistem & manajemen akun';
    if (role === 'pembina') return 'Monitoring kinerja & menerima laporan OSIS';
    return 'Akses terbatas: kelola status & tanggapan aspirasi';
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900">Manajemen Akun & Akses Pengguna</h2>
            <p className="text-xs text-slate-500">
              {isAdmin
                ? 'Tambah akun baru (Petugas, Pembina, atau Admin), ubah nama, blokir/buka blokir akses, reset password, atau hapus akun.'
                : 'Nonaktifkan/aktifkan akun petugas OSIS dan reset password pengguna apabila lupa.'}
            </p>
          </div>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-2xl text-xs shadow-md flex items-center justify-center gap-2 shrink-0 transition-all"
        >
          <UserPlus className="w-4 h-4" /> {isAdmin ? 'Tambah Akun Baru' : 'Tambah Petugas OSIS'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {accounts.map(acc => {
          const isSelf = acc.username.toLowerCase() === session.username?.toLowerCase();
          const isPetugas = acc.role === 'petugas';
          const canBlock = (isAdmin && !isSelf) || (session.role === 'pembina' && isPetugas);
          const canReset =
            session.role === 'pembina' ||
            (isAdmin && acc.role !== 'pembina');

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
                  <p className="text-[11px] text-slate-400">{roleAccessDesc(acc.role)}</p>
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
                    {acc.isActive ? '● Aktif' : '● Diblokir'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-slate-200/70">
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(acc)}
                    className="bg-white hover:bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all"
                    title="Ubah nama dan jabatan"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Ubah Nama
                  </button>
                )}

                {canReset && (
                  <button
                    type="button"
                    onClick={() => handleOpenReset(acc)}
                    className="bg-white hover:bg-blue-50 text-blue-700 border border-blue-200 font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all"
                  >
                    <KeyRound className="w-3.5 h-3.5" /> Reset Password
                  </button>
                )}

                {canBlock && (
                  <button
                    type="button"
                    onClick={() => toggleAccountStatus(acc.id)}
                    className={`font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all ${
                      acc.isActive
                        ? 'bg-amber-50 hover:bg-amber-600 hover:text-white text-amber-700 border border-amber-200'
                        : 'bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 border border-emerald-200'
                    }`}
                    title={acc.isActive ? 'Blokir akses login akun ini' : 'Buka blokir akun ini'}
                  >
                    {acc.isActive ? (
                      <>
                        {isAdmin ? <Ban className="w-3.5 h-3.5" /> : <UserX className="w-3.5 h-3.5" />}
                        {isAdmin ? 'Blokir Akun' : 'Nonaktifkan'}
                      </>
                    ) : (
                      <>
                        <UserCheck className="w-3.5 h-3.5" />
                        {isAdmin ? 'Buka Blokir' : 'Aktifkan'}
                      </>
                    )}
                  </button>
                )}

                {isAdmin && !isSelf && (
                  <button
                    type="button"
                    onClick={() => {
                      setDeleteError(null);
                      setDeleteTarget(acc);
                    }}
                    className="bg-red-50 hover:bg-red-600 hover:text-white text-red-600 border border-red-200 font-bold px-3 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all"
                    title="Hapus data akun"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Hapus Akun
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal: Add Staff Account (Petugas / Pembina) */}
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
                  <h3 className="text-lg font-bold">
                    {isAdmin ? 'Tambah Akun Pengurus / Pembina' : 'Tambah Petugas OSIS'}
                  </h3>
                  <p className="text-blue-100 text-xs">
                    {newRole === 'admin'
                      ? 'Akun Admin OSIS dengan akses penuh pengelolaan sistem'
                      : newRole === 'pembina'
                        ? 'Akun Pembina untuk monitoring & menerima laporan resmi'
                        : 'Akun Petugas OSIS akses terbatas khusus pengelolaan aspirasi'}
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleAddAccount} className="p-6 space-y-4">
              {addError && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{addError}</span>
                </div>
              )}

              {isAdmin && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1.5">Peran Akun</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleRoleSwitch('petugas')}
                      className={`p-2.5 rounded-2xl border text-left transition-all ${
                        newRole === 'petugas'
                          ? 'bg-amber-50 border-amber-400 text-amber-950 ring-2 ring-amber-400/30'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <p className="text-xs font-bold">Petugas</p>
                      <p className="text-[10px] opacity-80 mt-0.5 leading-tight">Kelola aspirasi</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRoleSwitch('pembina')}
                      className={`p-2.5 rounded-2xl border text-left transition-all ${
                        newRole === 'pembina'
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/30'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <p className="text-xs font-bold">Pembina</p>
                      <p className="text-[10px] opacity-80 mt-0.5 leading-tight">Pantau & laporan</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRoleSwitch('admin')}
                      className={`p-2.5 rounded-2xl border text-left transition-all ${
                        newRole === 'admin'
                          ? 'bg-blue-50 border-blue-500 text-blue-950 ring-2 ring-blue-500/30'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <p className="text-xs font-bold">Admin</p>
                      <p className="text-[10px] opacity-80 mt-0.5 leading-tight">Akses penuh</p>
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  required
                  placeholder={
                    newRole === 'admin'
                      ? 'Contoh: Budi (Admin OSIS)'
                      : newRole === 'pembina'
                        ? 'Contoh: Ibu Dra. Siti Aminah, M.Pd'
                        : 'Contoh: Sinta (Petugas OSIS)'
                  }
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
                  placeholder={
                    newRole === 'admin'
                      ? 'Contoh: admin2'
                      : newRole === 'pembina'
                        ? 'Contoh: pembina2'
                        : 'Contoh: petugas3'
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                  {newRole === 'pembina' ? 'Jabatan / Bidang' : 'Sekbid / Divisi'}
                </label>
                <input
                  type="text"
                  value={newDivision}
                  onChange={e => setNewDivision(e.target.value)}
                  placeholder={
                    newRole === 'admin'
                      ? 'Contoh: Wakil Ketua OSIS'
                      : newRole === 'pembina'
                        ? 'Contoh: Wakil Kesiswaan / Pembina OSIS'
                        : 'Contoh: Sekbid Akademik'
                  }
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

      {/* Modal: Edit Account Name & Division (Admin Only) */}
      {editTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-white/60 animate-scale-in">
            <div className="bg-gradient-to-r from-indigo-700 to-blue-800 p-6 text-white relative">
              <button
                onClick={() => setEditTarget(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-yellow-400 text-blue-950 flex items-center justify-center">
                  <Pencil className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Ubah Nama Akun</h3>
                  <p className="text-blue-100 text-xs">@{editTarget.username} • {roleLabel(editTarget.role)}</p>
                </div>
              </div>
            </div>

            <form onSubmit={handleConfirmEdit} className="p-6 space-y-4">
              {editError && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{editError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Nama Tampilan Baru</label>
                <input
                  type="text"
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  required
                  placeholder="Masukkan nama lengkap baru"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Jabatan / Divisi</label>
                <input
                  type="text"
                  value={editDivision}
                  onChange={e => setEditDivision(e.target.value)}
                  placeholder="Contoh: Ketua OSIS / Sekbid Humas"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditTarget(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-lg flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" /> Simpan Nama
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

      {/* Modal: Delete Account Confirmation (Admin Only) */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-white/60 animate-scale-in">
            <div className="bg-gradient-to-r from-red-600 to-rose-700 p-6 text-white relative">
              <button
                onClick={() => setDeleteTarget(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-yellow-200" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Hapus Data Akun</h3>
                  <p className="text-red-100 text-xs">Tindakan ini bersifat permanen</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {deleteError && (
                <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-2xl text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{deleteError}</span>
                </div>
              )}

              <p className="text-xs text-slate-600 leading-relaxed">
                Anda yakin ingin menghapus data akun berikut dari sistem? Akun yang dihapus tidak akan dapat digunakan untuk login lagi.
              </p>

              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Nama:</span>
                  <span className="font-bold text-slate-900">{deleteTarget.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Username:</span>
                  <span className="font-mono font-bold text-slate-800">@{deleteTarget.username}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Peran:</span>
                  <span className="font-bold text-slate-800">{roleLabel(deleteTarget.role)}</span>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-lg shadow-red-600/25 flex items-center gap-1.5 transition-all"
                >
                  <Trash2 className="w-4 h-4" /> Hapus Permanen
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
