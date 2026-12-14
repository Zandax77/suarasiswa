import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StaffRole } from '../types';
import { X, Shield, Lock, User, UserCog } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminLoginModal({ isOpen, onClose }: AdminLoginModalProps) {
  const { login, setActiveTab } = useApp();
  const [role, setRole] = useState<StaffRole>('admin');
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('osis2026');

  if (!isOpen) return null;

  const navigateAfterLogin = (selectedRole: StaffRole) => {
    setActiveTab(selectedRole === 'pembina' ? 'pembina-dashboard' : 'admin-dashboard');
    onClose();
  };

  const handleRoleSwitch = (nextRole: StaffRole) => {
    setRole(nextRole);
    if (nextRole === 'admin') {
      setUsername('admin');
      setPassword('osis2026');
    } else if (nextRole === 'petugas') {
      setUsername('petugas');
      setPassword('petugas2026');
    } else {
      setUsername('pembina');
      setPassword('guru2026');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(role, username, password);
    if (success) {
      navigateAfterLogin(role);
    }
  };

  const handleDemoLogin = (selectedRole: StaffRole) => {
    const userVal =
      selectedRole === 'admin' ? 'admin' : selectedRole === 'petugas' ? 'petugas' : 'pembina';
    const passVal =
      selectedRole === 'admin' ? 'osis2026' : selectedRole === 'petugas' ? 'petugas2026' : 'guru2026';

    setRole(selectedRole);
    setUsername(userVal);
    setPassword(passVal);

    const success = login(selectedRole, userVal, passVal);
    if (success) {
      navigateAfterLogin(selectedRole);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white/95 backdrop-blur-2xl rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-white/60 animate-scale-in">
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-yellow-400 text-blue-950 flex items-center justify-center font-bold shadow-lg">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Login Pengurus & Pembina</h2>
              <p className="text-blue-100 text-xs">Admin OSIS, Petugas OSIS, dan Pembina Sekolah</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Pilih Peran
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleRoleSwitch('admin')}
                className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center gap-1 ${
                  role === 'admin'
                    ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <User className="w-4 h-4" /> Admin OSIS
              </button>
              <button
                type="button"
                onClick={() => handleRoleSwitch('petugas')}
                className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center gap-1 ${
                  role === 'petugas'
                    ? 'border-amber-500 bg-amber-50 text-amber-800 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <UserCog className="w-4 h-4" /> Petugas OSIS
              </button>
              <button
                type="button"
                onClick={() => handleRoleSwitch('pembina')}
                className={`py-2.5 px-2 rounded-xl text-xs font-bold border transition-all flex flex-col items-center justify-center gap-1 ${
                  role === 'pembina'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700 shadow-sm'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Shield className="w-4 h-4" /> Pembina
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm outline-none"
              placeholder="Masukkan username"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm outline-none"
              placeholder="Masukkan password"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl shadow-lg shadow-blue-600/25 transition-all text-sm flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" /> Masuk Dashboard
            </button>
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-500 mb-2">Uji coba cepat dengan akun bawaan:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                type="button"
                onClick={() => handleDemoLogin('admin')}
                className="bg-blue-100 text-blue-800 hover:bg-blue-200 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
              >
                Admin OSIS
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('petugas')}
                className="bg-amber-100 text-amber-800 hover:bg-amber-200 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
              >
                Petugas OSIS
              </button>
              <button
                type="button"
                onClick={() => handleDemoLogin('pembina')}
                className="bg-emerald-100 text-emerald-800 hover:bg-emerald-200 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
              >
                Pembina OSIS
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
