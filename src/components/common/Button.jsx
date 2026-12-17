import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

const SIZES = {
  sm: { padding: '8px 16px', fontSize: '0.875rem', height: '36px', gap: '6px', iconSize: 16 },
  md: { padding: '12px 22px', fontSize: '0.9375rem', height: '44px', gap: '8px', iconSize: 18 },
  lg: { padding: '14px 28px', fontSize: '1rem', height: '52px', gap: '10px', iconSize: 20 },
  xl: { padding: '18px 36px', fontSize: '1.0625rem', height: '60px', gap: '12px', iconSize: 22 },
};

const VARIANTS = {
  primary: {
    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
    color: '#ffffff',
    border: 'none',
    boxShadow: '0 8px 24px rgba(99, 102, 241, 0.35)',
    hoverShadow: '0 12px 32px rgba(99, 102, 241, 0.5)',
  },
  secondary: {
    background: 'rgba(99, 102, 241, 0.12)',
    color: '#a5b4fc',
    border: '1px solid rgba(99, 102, 241, 0.35)',
    boxShadow: 'none',
    hoverShadow: '0 0 20px rgba(99, 102, 241, 0.3)',
  },
  ghost: {
    background: 'rgba(148, 163, 184, 0.08)',
    color: '#cbd5e1',
    border: '1px solid rgba(148, 163, 184, 0.16)',
    boxShadow: 'none',
    hoverShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
  },
  outline: {
    background: 'transparent',
    color: '#f1f5f9',
    border: '1px solid rgba(148, 163, 184, 0.35)',
    boxShadow: 'none',
    hoverShadow: '0 0 20px rgba(148, 163, 184, 0.2)',
  },
  danger: {
    background: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)',
    color: '#ffffff',
    border: 'none',
    boxShadow: '0 8px 24px rgba(239, 68, 68, 0.35)',
    hoverShadow: '0 12px 32px rgba(239, 68, 68, 0.5)',
  },
  success: {
    background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
    color: '#ffffff',
    border: 'none',
    boxShadow: '0 8px 24px rgba(16, 185, 129, 0.35)',
    hoverShadow: '0 12px 32px rgba(16, 185, 129, 0.5)',
  },
  gold: {
    background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
    color: '#1a1a1a',
    border: 'none',
    boxShadow: '0 8px 24px rgba(251, 191, 36, 0.35)',
    hoverShadow: '0 12px 32px rgba(251, 191, 36, 0.5)',
  },
  dark: {
    background: 'rgba(30, 39, 64, 0.9)',
    color: '#f1f5f9',
    border: '1px solid rgba(148, 163, 184, 0.2)',
    boxShadow: '0 4px 16px rgba(0, 0, 0, 0.3)',
    hoverShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
  },
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon: LeftIcon = null,
  rightIcon: RightIcon = null,
  onClick,
  type = 'button',
  className = '',
  style = {},
  ...rest
}) => {
  const variantStyle = VARIANTS[variant] || VARIANTS.primary;
  const sizeStyle = SIZES[size] || SIZES.md;
  const isDisabled = disabled || loading;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={isDisabled}
      whileHover={!isDisabled ? { scale: 1.03, y: -1 } : {}}
      whileTap={!isDisabled ? { scale: 0.97 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={className}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: sizeStyle.gap,
        height: sizeStyle.height,
        padding: sizeStyle.padding,
        fontSize: sizeStyle.fontSize,
        fontWeight: 600,
        fontFamily: 'inherit',
        borderRadius: '12px',
        cursor: isDisabled ? 'not-allowed' : 'pointer',
        opacity: isDisabled ? 0.55 : 1,
        width: fullWidth ? '100%' : 'auto',
        background: variantStyle.background,
        color: variantStyle.color,
        border: variantStyle.border,
        boxShadow: variantStyle.boxShadow,
        letterSpacing: '0.01em',
        position: 'relative',
        overflow: 'hidden',
        userSelect: 'none',
        transition: 'box-shadow 0.25s ease, background 0.25s ease',
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!isDisabled) {
          e.currentTarget.style.boxShadow = variantStyle.hoverShadow;
        }
      }}
      onMouseLeave={(e) => {
        if (!isDisabled) {
          e.currentTarget.style.boxShadow = variantStyle.boxShadow;
        }
      }}
      {...rest}
    >
      {loading ? (
        <>
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            style={{ display: 'inline-flex', alignItems: 'center' }}
          >
            <Loader2 size={sizeStyle.iconSize} />
          </motion.span>
          <span>Yuklanmoqda...</span>
        </>
      ) : (
        <>
          {LeftIcon && (
            <span style={{ display: 'inline-flex', alignItems: 'center' }}>
              <LeftIcon size={sizeStyle.iconSize} />
            </span>
          )}
          <span>{children}</span>
          {RightIcon && (
            <span style={{ display: 'inline-flex', alignItems: 'center' }}>
              <RightIcon size={sizeStyle.iconSize} />
            </span>
          )}
        </>
      )}
    </motion.button>
  );
};

export default Button;