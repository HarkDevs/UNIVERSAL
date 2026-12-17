import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

const SIZES = {
  sm: '420px',
  md: '560px',
  lg: '760px',
  xl: '960px',
  full: '96vw',
};

const Modal = ({
  isOpen,
  onClose,
  title = null,
  subtitle = null,
  children,
  size = 'md',
  showClose = true,
  closeOnBackdrop = true,
  footer = null,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={() => closeOnBackdrop && onClose?.()}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            background: 'rgba(5, 8, 16, 0.72)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: SIZES[size] || SIZES.md,
              maxHeight: '88vh',
              display: 'flex',
              flexDirection: 'column',
              background: 'linear-gradient(180deg, rgba(26, 33, 55, 0.98) 0%, rgba(17, 23, 38, 0.98) 100%)',
              borderRadius: '24px',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              boxShadow: '0 24px 72px rgba(0, 0, 0, 0.55), 0 0 40px rgba(99, 102, 241, 0.15)',
              overflow: 'hidden',
            }}
          >
            {(title || showClose) && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: '16px',
                  padding: '22px 24px',
                  borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
                  flexShrink: 0,
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  {title && (
                    <h3
                      style={{
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        fontFamily: 'var(--font-display)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {title}
                    </h3>
                  )}
                  {subtitle && (
                    <p style={{ fontSize: '0.875rem', color: '#94a3b8', marginTop: '4px' }}>
                      {subtitle}
                    </p>
                  )}
                </div>
                {showClose && (
                  <motion.button
                    onClick={onClose}
                    whileHover={{ scale: 1.08, rotate: 90 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(148, 163, 184, 0.1)',
                      border: '1px solid rgba(148, 163, 184, 0.16)',
                      color: '#cbd5e1',
                      flexShrink: 0,
                      cursor: 'pointer',
                    }}
                  >
                    <X size={18} />
                  </motion.button>
                )}
              </div>
            )}

            <div
              style={{
                padding: '24px',
                overflowY: 'auto',
                flex: 1,
                minHeight: 0,
              }}
            >
              {children}
            </div>

            {footer && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: '12px',
                  padding: '16px 24px',
                  borderTop: '1px solid rgba(148, 163, 184, 0.12)',
                  background: 'rgba(15, 20, 34, 0.5)',
                  flexShrink: 0,
                }}
              >
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default Modal;