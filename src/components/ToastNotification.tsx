import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertTriangle, Info, X, Sparkles } from 'lucide-react';
import { Toast } from '../types';

interface ToastNotificationProps {
  toasts: Toast[];
  onDismiss: (id: string) => void;
}

export default function ToastNotification({ toasts, onDismiss }: ToastNotificationProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 min-w-[320px] max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastCard key={toast.id} toast={toast} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastCard({ toast, onDismiss }: { toast: Toast; onDismiss: (id: string) => void; key?: string }) {
  const duration = 4000; // toast stays for 4s

  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, duration);
    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);

  const getAlertStyle = () => {
    switch (toast.type) {
      case 'success':
        return {
          icon: <CheckCircle className="text-emerald-400 stroke-[2.5]" size={18} />,
          border: 'border-emerald-500/20',
          bg: 'bg-zinc-950/95 backdrop-blur-md',
          glow: 'shadow-emerald-500/10',
          lineColor: 'bg-emerald-500',
        };
      case 'warning':
        return {
          icon: <AlertTriangle className="text-[#f27d26] stroke-[2.5]" size={18} />,
          border: 'border-[#f27d26]/20',
          bg: 'bg-zinc-950/95 backdrop-blur-md',
          glow: 'shadow-[#f27d26]/10',
          lineColor: 'bg-[#f27d26]',
        };
      case 'error':
        return {
          icon: <AlertTriangle className="text-red-400 stroke-[2.5]" size={18} />,
          border: 'border-red-500/20',
          bg: 'bg-zinc-950/95 backdrop-blur-md',
          glow: 'shadow-red-500/10',
          lineColor: 'bg-red-500',
        };
      case 'info':
      default:
        return {
          icon: <Info className="text-blue-400 stroke-[2.5]" size={18} />,
          border: 'border-blue-500/20',
          bg: 'bg-zinc-950/95 backdrop-blur-md',
          glow: 'shadow-blue-500/10',
          lineColor: 'bg-blue-500',
        };
    }
  };

  const styles = getAlertStyle();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, scale: 0.9, filter: 'blur(4px)' }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.85, filter: 'blur(4px)', y: -10 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      whileHover={{ y: -2, scale: 1.01 }}
      className={`pointer-events-auto relative overflow-hidden rounded-2xl border ${styles.border} ${styles.bg} p-4 shadow-xl ${styles.glow} flex gap-3.5 items-start`}
    >
      {/* Icon with scaling sparkle pulse */}
      <div className="flex-shrink-0 mt-0.5 relative">
        {styles.icon}
        {toast.type === 'success' && (
          <span className="absolute -top-1 -right-1 flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
        )}
      </div>

      {/* Title & Message details */}
      <div className="flex-1 space-y-1 pr-6">
        <h5 className="text-[12px] font-extrabold uppercase tracking-widest font-mono text-zinc-100 flex items-center gap-1.5 leading-none">
          {toast.title || 'System Broadcast'}
          {toast.type === 'success' && <Sparkles size={11} className="text-[#f27d26]" />}
        </h5>
        <p className="text-xs text-zinc-350 leading-relaxed font-sans">{toast.message}</p>
      </div>

      {/* Direct clear action */}
      <button
        onClick={() => onDismiss(toast.id)}
        className="absolute top-3.5 right-3.5 p-1 rounded-lg text-zinc-500 hover:text-white hover:bg-white/5 transition cursor-pointer"
        title="Dismiss alert"
      >
        <X size={13} />
      </button>

      {/* Bottom sliding clock duration bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-zinc-800">
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: duration / 1000, ease: 'linear' }}
          className={`h-full ${styles.lineColor}`}
        />
      </div>
    </motion.div>
  );
}
