import { X, CheckCircle2, AlertTriangle, Info, Sparkles } from 'lucide-react';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'info';
}

interface NotificationCenterProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export default function NotificationCenter({ toasts, onDismiss }: NotificationCenterProps) {
  if (toasts.length === 0) return null;

  return (
    <div 
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 w-full max-w-sm pointer-events-none"
      id="toast-notification-center"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          id={`toast-banner-${t.id}`}
          className={`pointer-events-auto flex items-start gap-3 rounded-2xl p-4 shadow-xl border animate-float text-neutral-900 dark:text-neutral-100 transition-all duration-300 ${
            t.type === 'success'
              ? 'bg-white border-emerald-100 dark:bg-neutral-900 dark:border-emerald-950/40'
              : t.type === 'warning'
              ? 'bg-white border-amber-100 dark:bg-neutral-900 dark:border-amber-950/40'
              : 'bg-white border-violet-100 dark:bg-neutral-900 dark:border-violet-950/40'
          }`}
          style={{ animationDuration: '3s' }}
        >
          {/* Status Icon */}
          <div className="mt-0.5 shrink-0">
            {t.type === 'success' ? (
              <div className="rounded-full bg-emerald-50 p-1 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
                <CheckCircle2 size={16} />
              </div>
            ) : t.type === 'warning' ? (
              <div className="rounded-full bg-amber-50 p-1 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400">
                <AlertTriangle size={16} />
              </div>
            ) : (
              <div className="rounded-full bg-violet-50 p-1 text-violet-600 dark:bg-violet-950/30 dark:text-violet-400">
                <Info size={16} />
              </div>
            )}
          </div>

          {/* Alert Body */}
          <div className="flex-1 space-y-0.5">
            <h4 className="text-xs font-bold font-display">{t.title}</h4>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed">
              {t.message}
            </p>
          </div>

          {/* Close button */}
          <button
            id={`btn-dismiss-toast-${t.id}`}
            onClick={() => onDismiss(t.id)}
            className="rounded p-0.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600 dark:hover:bg-neutral-800 dark:hover:text-neutral-200 transition-all cursor-pointer"
            aria-label="Dismiss alert toast"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
