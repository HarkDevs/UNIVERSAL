import { motion } from 'framer-motion';

const VARIANTS = {
  primary: { bg: 'rgba(99, 102, 241, 0.16)', color: '#a5b4fc', border: 'rgba(99, 102, 241, 0.4)' },
  cyan: { bg: 'rgba(6, 182, 212, 0.16)', color: '#67e8f9', border: 'rgba(6, 182, 212, 0.4)' },
  purple: { bg: 'rgba(139, 92, 246, 0.16)', color: '#c4b5fd', border: 'rgba(139, 92, 246, 0.4)' },
  pink: { bg: 'rgba(236, 72, 153, 0.16)', color: '#f9a8d4', border: 'rgba(236, 72, 153, 0.4)' },
  gold: { bg: 'rgba(251, 191, 36, 0.18)', color: '#fcd34d', border: 'rgba(251, 191, 36, 0.45)' },
  green: { bg: 'rgba(16, 185, 129, 0.16)', color: '#6ee7b7', border: 'rgba(16, 185, 129, 0.4)' },
  red: { bg: 'rgba(239, 68, 68, 0.16)', color: '#fca5a5', border: 'rgba(239, 68, 68, 0.4)' },
  orange: { bg: 'rgba(249, 115, 22, 0.16)', color: '#fdba74', border: 'rgba(249, 115, 22, 0.4)' },
  gray: { bg: 'rgba(148, 163, 184, 0.14)', color: '#cbd5e1', border: 'rgba(148, 163, 184, 0.3)' },
};

const SIZES = {
  sm: { padding: '3px 9px', fontSize: '0.6875rem', dotSize: 5, gap: '5px' },
  md: { padding: '5px 12px', fontSize: '0.75rem', dotSize: 6, gap: '6px' },
  lg: { padding: '7px 16px', fontSize: '0.8125rem', dotSize: 7, gap: '7px' },
};

const Badge = ({
  children,
  variant = 'primary',
  size = 'md',
  dot = false,
  icon: Icon = null,
  pulse = false,
  style = {},
}) => {
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.md;

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: s.gap,
        padding: s.padding,
        fontSize: s.fontSize,
        fontWeight: 700,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        lineHeight: 1,
        borderRadius: '999px',
        background: v.bg,
        color: v.color,
        border: `1px solid ${v.border}`,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {dot && (
        <span style={{ position: 'relative', display: 'inline-flex' }}>
          <span
            style={{
              width: s.dotSize,
              height: s.dotSize,
              borderRadius: '50%',
              background: v.color,
              boxShadow: `0 0 ${s.dotSize * 2}px ${v.color}`,
            }}
          />
          {pulse && (
            <motion.span
              animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '50%',
                background: v.color,
              }}
            />
          )}
        </span>
      )}
      {Icon && (
        <span style={{ display: 'inline-flex', alignItems: 'center' }}>
          <Icon size={s.fontSize === '0.8125rem' ? 15 : 13} />
        </span>
      )}
      {children}
    </motion.span>
  );
};

export default Badge;