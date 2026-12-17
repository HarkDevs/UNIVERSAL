import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const COLOR_MAP = {
  primary: { bg: 'rgba(99, 102, 241, 0.14)', border: 'rgba(99, 102, 241, 0.4)', text: '#a5b4fc', glow: 'rgba(99, 102, 241, 0.35)' },
  cyan: { bg: 'rgba(6, 182, 212, 0.14)', border: 'rgba(6, 182, 212, 0.4)', text: '#67e8f9', glow: 'rgba(6, 182, 212, 0.35)' },
  gold: { bg: 'rgba(251, 191, 36, 0.14)', border: 'rgba(251, 191, 36, 0.4)', text: '#fcd34d', glow: 'rgba(251, 191, 36, 0.35)' },
  green: { bg: 'rgba(16, 185, 129, 0.14)', border: 'rgba(16, 185, 129, 0.4)', text: '#6ee7b7', glow: 'rgba(16, 185, 129, 0.35)' },
  pink: { bg: 'rgba(236, 72, 153, 0.14)', border: 'rgba(236, 72, 153, 0.4)', text: '#f9a8d4', glow: 'rgba(236, 72, 153, 0.35)' },
  purple: { bg: 'rgba(139, 92, 246, 0.14)', border: 'rgba(139, 92, 246, 0.4)', text: '#c4b5fd', glow: 'rgba(139, 92, 246, 0.35)' },
  orange: { bg: 'rgba(249, 115, 22, 0.14)', border: 'rgba(249, 115, 22, 0.4)', text: '#fdba74', glow: 'rgba(249, 115, 22, 0.35)' },
};

const StatsMiniCard = ({
  icon: Icon = null,
  label,
  value,
  sublabel = null,
  trend = null,
  trendDirection = 'up',
  color = 'primary',
  onClick = null,
  index = 0,
}) => {
  const c = COLOR_MAP[color] || COLOR_MAP.primary;
  const isClickable = typeof onClick === 'function';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={isClickable ? { y: -4 } : { y: -3 }}
      onClick={onClick}
      style={{
        position: 'relative',
        padding: '18px',
        borderRadius: '18px',
        background: `linear-gradient(150deg, ${c.bg} 0%, rgba(21, 27, 46, 0.75) 100%)`,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: `1px solid ${c.border}`,
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.25)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        cursor: isClickable ? 'pointer' : 'default',
        overflow: 'hidden',
        transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 12px 36px rgba(0, 0, 0, 0.35), 0 0 24px ${c.glow}`;
        e.currentTarget.style.borderColor = c.border;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.25)';
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-30%',
          right: '-20%',
          width: '110px',
          height: '110px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${c.glow} 0%, transparent 70%)`,
          filter: 'blur(18px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', position: 'relative' }}>
        {Icon && (
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: c.bg,
              border: `1px solid ${c.border}`,
              color: c.text,
              flexShrink: 0,
            }}
          >
            <Icon size={20} />
          </div>
        )}

        {trend !== null && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              padding: '3px 8px',
              borderRadius: '999px',
              fontSize: '0.6875rem',
              fontWeight: 700,
              background: trendDirection === 'up'
                ? 'rgba(16, 185, 129, 0.16)'
                : 'rgba(239, 68, 68, 0.16)',
              color: trendDirection === 'up' ? '#6ee7b7' : '#fca5a5',
              border: `1px solid ${trendDirection === 'up' ? 'rgba(16, 185, 129, 0.35)' : 'rgba(239, 68, 68, 0.35)'}`,
            }}
          >
            {trendDirection === 'up' ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {trend}
          </div>
        )}
      </div>

      <div style={{ position: 'relative' }}>
        <div
          style={{
            fontSize: '0.75rem',
            fontWeight: 600,
            color: '#94a3b8',
            letterSpacing: '0.02em',
            marginBottom: '4px',
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontSize: '1.5rem',
            fontWeight: 800,
            color: '#f1f5f9',
            fontFamily: 'var(--font-display)',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}
        >
          {value}
        </div>
        {sublabel && (
          <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}>
            {sublabel}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StatsMiniCard;