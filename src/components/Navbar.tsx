import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Send, 
  ListFilter, 
  BarChart3, 
  Vote, 
  ShieldAlert, 
  LogOut, 
  Menu, 
  X,
  Sparkles,
  LayoutDashboard,
  BookOpen,
  KeyRound
} from 'lucide-react';
import AdminLoginModal from './AdminLoginModal';
import GuideModal from './GuideModal';
import ChangePasswordModal from './ChangePasswordModal';
import { PWAInstallButton } from './PWAInstallButton';

export default function Navbar() {
  const { session, activeTab, setActiveTab, logout, schoolInfo } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [guideModalOpen, setGuideModalOpen] = useState(false);
  const [changePwOpen, setChangePwOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Beranda', icon: Sparkles },
    { id: 'list', label: 'Aspirasi', icon: ListFilter },
    { id: 'submit', label: 'Kirim', icon: Send },
    { id: 'stats', label: 'Statistik', icon: BarChart3 },
    { id: 'polling', label: 'Polling', icon: Vote },
  ];

  const roleSubtitle =
    session.role === 'admin'
      ? 'Admin OSIS'
      : session.role === 'petugas'
        ? 'Petugas OSIS'
        : 'Pembina OSIS';

  const dashboardTab = session.role === 'pembina' ? 'pembina-dashboard' : 'admin-dashboard';

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/75 backdrop-blur-xl border-b border-white/20 shadow-sm transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div 
              onClick={() => setActiveTab('home')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-2xl overflow-hidden bg-gradient-to-tr from-blue-700 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform shrink-0">
                <img src={schoolInfo.logoUrl} alt="Logo OSIS" className="w-full h-full object-cover" />
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black tracking-tight bg-gradient-to-r from-blue-900 to-blue-700 bg-clip-text text-transparent">
                    SUARA SISWA
                  </span>
                  <span className="bg-yellow-400 text-blue-950 font-extrabold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider truncate max-w-[180px]">
                    {schoolInfo.name}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-500 truncate max-w-[240px]">{schoolInfo.address}</p>
              </div>
            </div>

            {/* Desktop Navigation - Icon Dominant */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-100/70 backdrop-blur-md p-1.5 rounded-2xl border border-slate-200/60 shadow-inner">
              {navItems.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    title={item.label}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                        : 'text-slate-600 hover:text-blue-600 hover:bg-white/80'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              
              {/* Guide Button */}
              <button
                onClick={() => setGuideModalOpen(true)}
                title="Panduan Penggunaan"
                className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-blue-600 hover:bg-white/80 transition-all"
              >
                <BookOpen className="w-4 h-4 shrink-0 text-amber-600" />
                <span>Panduan</span>
              </button>
            </nav>

            {/* Auth / Role Indicator */}
            <div className="hidden lg:flex items-center gap-2.5">
              <PWAInstallButton variant="header" />
              {session.role === 'public' ? (
                <button
                  onClick={() => setLoginModalOpen(true)}
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-4 py-2.5 rounded-2xl shadow transition-all"
                >
                  <ShieldAlert className="w-4 h-4 text-yellow-400" /> Login Pengurus
                </button>
              ) : (
                <div className="flex items-center gap-2 bg-blue-50/80 backdrop-blur-md border border-blue-200/80 px-3.5 py-1.5 rounded-2xl shadow-sm">
                  <div className="text-right pr-1">
                    <p className="text-xs font-bold text-blue-900 max-w-[140px] truncate">{session.name}</p>
                    <p className="text-[10px] font-medium text-blue-600 uppercase">
                      {roleSubtitle}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab(dashboardTab)}
                    className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-colors shadow"
                    title="Buka Dashboard"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setChangePwOpen(true)}
                    className="bg-amber-100 text-amber-800 p-2 rounded-xl hover:bg-amber-200 transition-colors"
                    title="Ganti Password"
                  >
                    <KeyRound className="w-4 h-4" />
                  </button>
                  <button
                    onClick={logout}
                    className="text-slate-400 hover:text-red-600 p-2 rounded-xl hover:bg-red-50 transition-colors"
                    title="Keluar"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden gap-2">
              <PWAInstallButton variant="mobile-icon" />
              <button
                onClick={() => setGuideModalOpen(true)}
                className="p-2.5 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200"
                title="Panduan"
              >
                <BookOpen className="w-5 h-5" />
              </button>
              {session.role !== 'public' && (
                <button
                  onClick={() => setActiveTab(dashboardTab)}
                  className="bg-blue-600 text-white p-2.5 rounded-2xl text-xs font-bold shadow"
                >
                  Dashboard
                </button>
              )}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-2xl bg-slate-100 text-slate-700 hover:bg-slate-200 shadow-sm"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown - Liquid Glassy */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/90 backdrop-blur-2xl border-b border-white/40 px-4 py-4 space-y-2 animate-fade-in shadow-xl rounded-b-3xl">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-700 hover:bg-slate-100/80'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}

            <button
              onClick={() => {
                setGuideModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-amber-800 bg-amber-50 border border-amber-200"
            >
              <BookOpen className="w-5 h-5" /> Panduan & Cara Penggunaan
            </button>

            <PWAInstallButton
              variant="menu-item"
              onAfterClick={() => setMobileMenuOpen(false)}
            />

            <div className="pt-4 border-t border-slate-200">
              {session.role === 'public' ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setLoginModalOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white text-sm font-bold py-3.5 rounded-2xl shadow"
                >
                  <ShieldAlert className="w-4 h-4 text-yellow-400" /> Login Pengurus / Pembina
                </button>
              ) : (
                <div className="bg-blue-50 p-3.5 rounded-2xl border border-blue-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-blue-900">{session.name}</p>
                      <p className="text-[10px] text-blue-600 uppercase font-bold">{roleSubtitle}</p>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="bg-red-600 text-white px-3.5 py-2 rounded-xl text-xs font-bold"
                    >
                      Keluar
                    </button>
                  </div>
                  <button
                    onClick={() => {
                      setChangePwOpen(true);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-amber-100 hover:bg-amber-200 text-amber-900 py-2.5 rounded-xl text-xs font-bold"
                  >
                    <KeyRound className="w-4 h-4" /> Ganti Password Saya
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <AdminLoginModal isOpen={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
      <GuideModal isOpen={guideModalOpen} onClose={() => setGuideModalOpen(false)} />
      <ChangePasswordModal isOpen={changePwOpen} onClose={() => setChangePwOpen(false)} />
    </>
  );
}
