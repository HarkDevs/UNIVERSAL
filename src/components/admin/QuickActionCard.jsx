import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const COLOR_MAP = {
  primary: { bg: 'rgba(99, 102, 241, 0.14)', border: 'rgba(99, 102, 241, 0.4)', text: '#a5b4fc', glow: 'rgba(99, 102, 241, 0.35)' },
  cyan: { bg: 'rgba(6, 182, 212, 0.14)', border: 'rgba(6, 182, 212, 0.4)', text: '#67e8f9', glow: 'rgba(6, 182, 212, 0.35)' },
  gold: { bg: 'rgba(251, 191, 36, 0.14)', border: 'rgba(251, 191, 36, 0.4)', text: '#fcd34d', glow: 'rgba(251, 191, 36, 0.35)' },
  green: { bg: 'rgba(16, 185, 129, 0.14)', border: 'rgba(16, 185, 129, 0.4)', text: '#6ee7b7', glow: 'rgba(16, 185, 129, 0.35)' },
  pink: { bg: 'rgba(236, 72, 153, 0.14)', border: 'rgba(236, 72, 153, 0.4)', text: '#f9a8d4', glow: 'rgba(236, 72, 153, 0.35)' },
  purple: { bg: 'rgba(139, 92, 246, 0.14)', border: 'rgba(139, 92, 246, 0.4)', text: '#c4b5fd', glow: 'rgba(139, 92, 246, 0.35)' },
};

const QuickActionCard = ({
  icon: Icon,
  title,
  description = null,
  color = 'primary',
  onClick = null,
  index = 0,
}) => {
  const c = COLOR_MAP[color] || COLOR_MAP.primary;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        padding: '18px 20px',
        borderRadius: '18px',
        background: `linear-gradient(150deg, ${c.bg} 0%, rgba(21, 27, 46, 0.8) 100%)`,
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: `1px solid ${c.border}`,
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.25)',
        cursor: 'pointer',
        overflow: 'hidden',
        transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 12px 36px rgba(0, 0, 0, 0.35), 0 0 24px ${c.glow}`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.25)';
      }}
    >
      <div
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: c.bg,
          border: `1.5px solid ${c.border}`,
          color: c.text,
          flexShrink: 0,
          boxShadow: `0 0 16px ${c.glow}`,
        }}
      >
        <Icon size={20} />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: '0.9375rem',
            fontWeight: 700,
            color: '#f1f5f9',
            marginBottom: description ? '3px' : 0,
            lineHeight: 1.3,
          }}
        >
          {title}
        </div>
        {description && (
          <div style={{ fontSize: '0.8125rem', color: '#94a3b8', lineHeight: 1.4 }}>
            {description}
          </div>
        )}
      </div>

      <motion.div
        whileHover={{ x: 4 }}
        style={{ color: c.text, display: 'flex', flexShrink: 0 }}
      >
        <ArrowRight size={18} />
      </motion.div>
    </motion.div>
  );
};

export default QuickActionCard;