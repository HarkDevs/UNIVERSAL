import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, ArrowRight } from 'lucide-react';

const COLOR_MAP = {
  primary: { bg: 'rgba(99, 102, 241, 0.14)', border: 'rgba(99, 102, 241, 0.4)', text: '#a5b4fc', glow: 'rgba(99, 102, 241, 0.35)', gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)' },
  cyan: { bg: 'rgba(6, 182, 212, 0.14)', border: 'rgba(6, 182, 212, 0.4)', text: '#67e8f9', glow: 'rgba(6, 182, 212, 0.35)', gradient: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)' },
  gold: { bg: 'rgba(251, 191, 36, 0.14)', border: 'rgba(251, 191, 36, 0.4)', text: '#fcd34d', glow: 'rgba(251, 191, 36, 0.35)', gradient: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)' },
  green: { bg: 'rgba(16, 185, 129, 0.14)', border: 'rgba(16, 185, 129, 0.4)', text: '#6ee7b7', glow: 'rgba(16, 185, 129, 0.35)', gradient: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)' },
  pink: { bg: 'rgba(236, 72, 153, 0.14)', border: 'rgba(236, 72, 153, 0.4)', text: '#f9a8d4', glow: 'rgba(236, 72, 153, 0.35)', gradient: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)' },
  purple: { bg: 'rgba(139, 92, 246, 0.14)', border: 'rgba(139, 92, 246, 0.4)', text: '#c4b5fd', glow: 'rgba(139, 92, 246, 0.35)', gradient: 'linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)' },
  orange: { bg: 'rgba(249, 115, 22, 0.14)', border: 'rgba(249, 115, 22, 0.4)', text: '#fdba74', glow: 'rgba(249, 115, 22, 0.35)', gradient: 'linear-gradient(135deg, #f97316 0%, #ef4444 100%)' },
};

const StatCard = ({
  icon: Icon = null,
  label,
  value,
  sublabel = null,
  trend = null,
  trendDirection = 'up',
  color = 'primary',
  actionLabel = null,
  onAction = null,
  index = 0,
}) => {
  const c = COLOR_MAP[color] || COLOR_MAP.primary;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: index * 0.07, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      style={{
        position: 'relative',
        padding: '22px',
        borderRadius: '22px',
        background: `linear-gradient(160deg, ${c.bg} 0%, rgba(21, 27, 46, 0.85) 55%, rgba(17, 23, 38, 0.9) 100%)`,
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: `1px solid ${c.border}`,
        boxShadow: '0 10px 32px rgba(0, 0, 0, 0.32)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 18px 48px rgba(0, 0, 0, 0.42), 0 0 32px ${c.glow}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 10px 32px rgba(0, 0, 0, 0.32)';
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-40%',
          right: '-25%',
          width: '160px',
          height: '160px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${c.glow} 0%, transparent 70%)`,
          filter: 'blur(22px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', position: 'relative' }}>
        {Icon && (
          <div
            style={{
              width: '50px',
              height: '50px',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: c.bg,
              border: `1.5px solid ${c.border}`,
              color: c.text,
              boxShadow: `0 0 20px ${c.glow}`,
              flexShrink: 0,
            }}
          >
            <Icon size={22} />
          </div>
        )}

        {trend !== null && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '5px 10px',
              borderRadius: '999px',
              fontSize: '0.75rem',
              fontWeight: 700,
              background: trendDirection === 'up'
                ? 'rgba(16, 185, 129, 0.16)'
                : 'rgba(239, 68, 68, 0.16)',
              color: trendDirection === 'up' ? '#6ee7b7' : '#fca5a5',
              border: `1px solid ${trendDirection === 'up' ? 'rgba(16, 185, 129, 0.35)' : 'rgba(239, 68, 68, 0.35)'}`,
            }}
          >
            {trendDirection === 'up' ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {trend}
          </div>
        )}
      </div>

      <div style={{ position: 'relative' }}>
        <div
          style={{
            fontSize: '0.8125rem',
            fontWeight: 600,
            color: '#94a3b8',
            letterSpacing: '0.02em',
            marginBottom: '6px',
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: '1.875rem',
            fontWeight: 800,
            color: '#f1f5f9',
            fontFamily: 'var(--font-display)',
            letterSpacing: '-0.025em',
            lineHeight: 1.15,
          }}
        >
          {value}
        </div>
        {sublabel && (
          <div style={{ fontSize: '0.8125rem', color: '#64748b', marginTop: '6px' }}>
            {sublabel}
          </div>
        )}
      </div>

      {actionLabel && onAction && (
        <motion.button
          onClick={onAction}
          whileHover={{ x: 4 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: 0,
            background: 'none',
            border: 'none',
            color: c.text,
            fontSize: '0.8125rem',
            fontWeight: 700,
            cursor: 'pointer',
            alignSelf: 'flex-start',
            marginTop: 'auto',
          }}
        >
          {actionLabel}
          <ArrowRight size={14} />
        </motion.button>
      )}
    </motion.div>
  );
};

export default StatCard;