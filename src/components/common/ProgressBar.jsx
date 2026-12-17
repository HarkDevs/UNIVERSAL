import { motion } from 'framer-motion';

const COLORS = {
  primary: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)',
  cyan: 'linear-gradient(90deg, #06b6d4 0%, #6366f1 100%)',
  gold: 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)',
  green: 'linear-gradient(90deg, #10b981 0%, #06b6d4 100%)',
  pink: 'linear-gradient(90deg, #ec4899 0%, #8b5cf6 100%)',
  red: 'linear-gradient(90deg, #ef4444 0%, #f97316 100%)',
};

const ProgressBar = ({
  value = 0,
  max = 100,
  height = 8,
  color = 'primary',
  showLabel = false,
  labelPosition = 'right',
  label = null,
  animated = true,
  glow = false,
  backgroundColor = 'rgba(148, 163, 184, 0.12)',
  style = {},
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  const gradient = COLORS[color] || COLORS.primary;
  const displayLabel = label !== null ? label : `${Math.round(percentage)}%`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%', ...style }}>
      {showLabel && labelPosition === 'top' && (
        <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#cbd5e1' }}>{displayLabel}</span>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%' }}>
        <div
          style={{
            flex: 1,
            height: `${height}px`,
            borderRadius: '999px',
            background: backgroundColor,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <motion.div
            initial={animated ? { width: 0 } : { width: `${percentage}%` }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              height: '100%',
              borderRadius: '999px',
              background: gradient,
              boxShadow: glow ? '0 0 16px rgba(99, 102, 241, 0.6)' : 'none',
              position: 'relative',
            }}
          >
            {glow && (
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent)',
                  width: '40%',
                }}
              />
            )}
          </motion.div>
        </div>

        {showLabel && labelPosition === 'right' && (
          <span
            style={{
              fontSize: '0.8125rem',
              fontWeight: 700,
              color: '#cbd5e1',
              minWidth: '42px',
              textAlign: 'right',
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {displayLabel}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProgressBar;