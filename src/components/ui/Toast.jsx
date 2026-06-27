import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

const typeConfig = {
  success: {
    icon: CheckCircle,
    color: 'text-[var(--lf-success)]',
    bg: 'bg-[var(--lf-success)]/10',
    border: 'border-[var(--lf-success)]/20',
  },
  error: {
    icon: XCircle,
    color: 'text-[var(--lf-danger)]',
    bg: 'bg-[var(--lf-danger)]/10',
    border: 'border-[var(--lf-danger)]/20',
  },
  warning: {
    icon: AlertTriangle,
    color: 'text-[var(--lf-warning)]',
    bg: 'bg-[var(--lf-warning)]/10',
    border: 'border-[var(--lf-warning)]/20',
  },
  info: {
    icon: Info,
    color: 'text-[var(--lf-primary)]',
    bg: 'bg-[var(--lf-primary)]/10',
    border: 'border-[var(--lf-primary)]/20',
  },
};

let toastId = 0;

function ToastItem({ toast, onRemove }) {
  const cfg = typeConfig[toast.type] || typeConfig.info;
  const Icon = cfg.icon;

  useEffect(() => {
    const timer = setTimeout(() => onRemove(toast.id), toast.duration || 5000);
    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, onRemove]);

  return (
    <div
      className={`
        flex items-start gap-3
        w-80 p-4
        bg-[var(--lf-card)] border border-[var(--lf-border)]
        rounded-xl shadow-[var(--lf-shadow-lg)]
        animate-fade-in-up
      `.trim()}
      role="alert"
    >
      <div className={`shrink-0 mt-0.5 ${cfg.color}`}>
        <Icon size={18} />
      </div>
      <div className="flex-1 min-w-0">
        {toast.title && (
          <p className="text-sm font-semibold text-[var(--lf-text)] mb-0.5">{toast.title}</p>
        )}
        <p className="text-sm text-[var(--lf-text-secondary)] leading-relaxed">{toast.message}</p>
      </div>
      <button
        onClick={() => onRemove(toast.id)}
        className="shrink-0 p-0.5 rounded text-[var(--lf-text-tertiary)] hover:text-[var(--lf-text)] transition-colors cursor-pointer"
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ type = 'info', title, message, duration = 5000 }) => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, type, title, message, duration }]);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(
    (message, opts = {}) => addToast({ message, ...opts }),
    [addToast]
  );
  toast.success = (message, opts) => addToast({ type: 'success', message, ...opts });
  toast.error = (message, opts) => addToast({ type: 'error', message, ...opts });
  toast.warning = (message, opts) => addToast({ type: 'warning', message, ...opts });
  toast.info = (message, opts) => addToast({ type: 'info', message, ...opts });

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col-reverse gap-3 pointer-events-auto">
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}

export default ToastProvider;
