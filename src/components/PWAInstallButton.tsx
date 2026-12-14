import React, { useState } from 'react';
import { Download, Smartphone, Share, PlusSquare, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'header' | 'mobile-icon' | 'menu-item';
  onAfterClick?: () => void;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'header',
  onAfterClick,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuideModal, setShowGuideModal] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
      onAfterClick?.();
      return;
    }
    setShowGuideModal(true);
  };

  const renderTrigger = () => {
    if (variant === 'mobile-icon') {
      return (
        <button
          onClick={handleClick}
          className="p-2.5 rounded-2xl bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors"
          title="Install Aplikasi ke HP"
          aria-label="Install Aplikasi"
        >
          <Download className="w-5 h-5" />
        </button>
      );
    }

    if (variant === 'menu-item') {
      return (
        <button
          onClick={handleClick}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold text-blue-900 bg-blue-50 border border-blue-200 hover:bg-blue-100 transition-all"
        >
          <Smartphone className="w-5 h-5 text-blue-600" />
          <span>Install Aplikasi ke Layar Utama</span>
        </button>
      );
    }

    return (
      <button
        onClick={handleClick}
        className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3.5 py-2.5 rounded-2xl shadow-md shadow-blue-600/20 transition-all whitespace-nowrap"
        title="Install Suara Siswa ke Perangkat"
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>Install App</span>
      </button>
    );
  };

  return (
    <>
      {renderTrigger()}

      {showGuideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-md p-4 animate-fade-in">
          <div className="bg-white/95 backdrop-blur-2xl rounded-[2rem] shadow-2xl w-full max-w-sm overflow-hidden border border-white/70 animate-scale-in">
            <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-5 text-white relative">
              <button
                onClick={() => setShowGuideModal(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-yellow-400 text-blue-950 flex items-center justify-center shrink-0 shadow">
                  <Smartphone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-black">Install Aplikasi ke HP</h3>
                  <p className="text-blue-100 text-[11px]">Akses cepat langsung dari layar utama</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 text-xs text-slate-700">
              {isIOS ? (
                <div className="space-y-3">
                  <p className="font-semibold text-slate-900">Ikuti langkah berikut di Safari iPhone/iPad:</p>
                  <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                    <Share className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <p>
                      1. Ketuk ikon <strong>Bagikan (Share)</strong> pada bilah menu bawah Safari.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                    <PlusSquare className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <p>
                      2. Gulir ke bawah lalu pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="font-semibold text-slate-900">Cara memasang di HP Android / Chrome:</p>
                  <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2 leading-relaxed">
                    <p>
                      1. Buka aplikasi ini langsung di browser <strong>Chrome</strong> atau <strong>Edge</strong> (bukan tampilan pratinjau/iframe).
                    </p>
                    <p>
                      2. Ketuk menu titik tiga (<strong>⋮</strong>) di pojok kanan atas browser, lalu pilih <strong>Install aplikasi</strong> atau <strong>Tambahkan ke layar utama</strong>.
                    </p>
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  setShowGuideModal(false);
                  onAfterClick?.();
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-2xl text-xs shadow-md transition-all"
              >
                Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
