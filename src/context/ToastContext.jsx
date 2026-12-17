import { createContext, useState, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, XCircle, Info, AlertTriangle, Coins, X } from 'lucide-react';
import { NOTIFICATION_TYPES } from '../utils/constants';
import { generateId } from '../utils/helpers';

export const ToastContext = createContext(null);

const TOAST_STYLES = {
  [NOTIFICATION_TYPES.SUCCESS]: {
    icon: CheckCircle2,
    color: '#10b981',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.18) 0%, rgba(6,182,212,0.12) 100%)',
    border: 'rgba(16,185,129,0.4)',
  },
  [NOTIFICATION_TYPES.ERROR]: {
    icon: XCircle,
    color: '#ef4444',
    gradient: 'linear-gradient(135deg, rgba(239,68,68,0.18) 0%, rgba(249,115,22,0.12) 100%)',
    border: 'rgba(239,68,68,0.4)',
  },
  [NOTIFICATION_TYPES.INFO]: {
    icon: Info,
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, rgba(6,182,212,0.18) 0%, rgba(99,102,241,0.12) 100%)',
    border: 'rgba(6,182,212,0.4)',
  },
  [NOTIFICATION_TYPES.WARNING]: {
    icon: AlertTriangle,
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.18) 0%, rgba(251,191,36,0.12) 100%)',
    border: 'rgba(245,158,11,0.4)',
  },
  [NOTIFICATION_TYPES.COIN]: {
    icon: Coins,
    color: '#fbbf24',
    gradient: 'linear-gradient(135deg, rgba(251,191,36,0.22) 0%, rgba(245,158,11,0.14) 100%)',
    border: 'rgba(251,191,36,0.45)',
  },
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef({});

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
  }, []);

  const showToast = useCallback(
    (message, type = NOTIFICATION_TYPES.INFO, duration = 3200) => {
      const id = generateId();
      const newToast = { id, message, type, duration };

      setToasts((prev) => {
        const trimmed = prev.length >= 4 ? prev.slice(1) : prev;
        return [...trimmed, newToast];
      });

      timersRef.current[id] = setTimeout(() => {
        removeToast(id);
      }, duration);

      return id;
    },
    [removeToast]
  );

  const success = useCallback((msg, dur) => showToast(msg, NOTIFICATION_TYPES.SUCCESS, dur), [showToast]);
  const error = useCallback((msg, dur) => showToast(msg, NOTIFICATION_TYPES.ERROR, dur), [showToast]);
  const info = useCallback((msg, dur) => showToast(msg, NOTIFICATION_TYPES.INFO, dur), [showToast]);
  const warning = useCallback((msg, dur) => showToast(msg, NOTIFICATION_TYPES.WARNING, dur), [showToast]);
  const coin = useCallback((msg, dur = 3500) => showToast(msg, NOTIFICATION_TYPES.COIN, dur), [showToast]);

  return (
    <ToastContext.Provider value={{ toasts, showToast, success, error, info, warning, coin, removeToast }}>
      {children}
      <div
        style={{
          position: 'fixed',
          top: '24px',
          right: '24px',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          pointerEvents: 'none',
          maxWidth: '380px',
          width: 'calc(100vw - 48px)',
        }}
      >
        <AnimatePresence mode="popLayout">
          {toasts.map((toast) => {
            const style = TOAST_STYLES[toast.type] || TOAST_STYLES.info;
            const IconComponent = style.icon;
            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, x: 120, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 120, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                style={{
                  pointerEvents: 'auto',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '14px 16px',
                  borderRadius: '14px',
                  background: style.gradient,
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: `1px solid ${style.border}`,
                  boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 20px ${style.color}22`,
                  color: '#f1f5f9',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                }}
              >
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '10px',
                    background: `${style.color}22`,
                    border: `1px solid ${style.color}44`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <IconComponent size={18} color={style.color} strokeWidth={2.4} />
                </div>
                <span style={{ flex: 1, lineHeight: 1.4 }}>{toast.message}</span>
                <button
                  onClick={() => removeToast(toast.id)}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#94a3b8',
                    flexShrink: 0,
                    transition: 'all 0.15s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                    e.currentTarget.style.color = '#f1f5f9';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#94a3b8';
                  }}
                >
                  <X size={14} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};