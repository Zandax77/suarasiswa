import { useApp } from '../context/AppContext';
import { CheckCircle2, X } from 'lucide-react';

export default function Toast() {
  const { toastMessage, clearToast } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl border border-blue-500/30 animate-bounce-short">
      <CheckCircle2 className="w-5 h-5 text-yellow-400 shrink-0" />
      <span className="text-sm font-medium">{toastMessage}</span>
      <button onClick={clearToast} className="text-slate-400 hover:text-white ml-2">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
