import { motion } from 'framer-motion';
import { Coins, Crown, TrendingUp } from 'lucide-react';
import { formatCoin } from '../../utils/helpers';

const RankingRow = ({
  student,
  position,
  isCurrentUser = false,
  index = 0,
}) => {
  const isTop1 = position === 1;
  const isTop2 = position === 2;
  const isTop3 = position === 3;
  const isTop = isTop1 || isTop2 || isTop3;

  const medal = isTop1 ? '🥇' : isTop2 ? '🥈' : isTop3 ? '🥉' : null;

  const getRankColor = () => {
    if (isTop1) return { bg: 'rgba(251, 191, 36, 0.16)', border: 'rgba(251, 191, 36, 0.5)', text: '#fcd34d' };
    if (isTop2) return { bg: 'rgba(203, 213, 225, 0.16)', border: 'rgba(203, 213, 225, 0.5)', text: '#e2e8f0' };
    if (isTop3) return { bg: 'rgba(249, 115, 22, 0.16)', border: 'rgba(249, 115, 22, 0.5)', text: '#fdba74' };
    return { bg: 'rgba(148, 163, 184, 0.1)', border: 'rgba(148, 163, 184, 0.22)', text: '#cbd5e1' };
  };

  const rankColors = getRankColor();

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: 'easeOut' }}
      whileHover={{ x: 4 }}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        padding: '14px 18px',
        borderRadius: '16px',
        background: isCurrentUser
          ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.14) 100%)'
          : isTop
          ? `linear-gradient(135deg, ${rankColors.bg} 0%, rgba(21, 27, 46, 0.75) 60%)`
          : 'rgba(21, 27, 46, 0.55)',
        border: isCurrentUser
          ? '1.5px solid rgba(99, 102, 241, 0.6)'
          : `1px solid ${isTop ? rankColors.border : 'rgba(148, 163, 184, 0.1)'}`,
        boxShadow: isCurrentUser
          ? '0 8px 28px rgba(0, 0, 0, 0.35), 0 0 24px rgba(99, 102, 241, 0.35)'
          : isTop
          ? `0 6px 20px rgba(0, 0, 0, 0.3), 0 0 16px ${rankColors.border}44`
          : 'none',
        transition: 'all 0.25s ease',
        overflow: 'hidden',
      }}
    >
      {isCurrentUser && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            bottom: 0,
            width: '4px',
            background: 'linear-gradient(180deg, #6366f1, #06b6d4)',
          }}
        />
      )}

      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '14px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          background: rankColors.bg,
          border: `1.5px solid ${rankColors.border}`,
          color: rankColors.text,
          fontSize: isTop ? '1.5rem' : '0.9375rem',
          fontWeight: 800,
          fontFamily: 'var(--font-display)',
          position: 'relative',
        }}
      >
        {medal || `#${position}`}
        {isTop1 && (
          <motion.div
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              color: '#fcd34d',
              filter: 'drop-shadow(0 0 8px rgba(251, 191, 36, 0.8))',
            }}
          >
            <Crown size={18} fill="currentColor" />
          </motion.div>
        )}
      </div>

      <div
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          background: isCurrentUser
            ? 'linear-gradient(135deg, #6366f1, #06b6d4)'
            : 'linear-gradient(135deg, #8b5cf6, #ec4899)',
          color: '#ffffff',
          fontSize: '0.8125rem',
          fontWeight: 700,
          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)',
          border: '2px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        {student.avatar}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
          <span
            style={{
              fontSize: '0.9375rem',
              fontWeight: 700,
              color: isCurrentUser ? '#c7d2fe' : '#f1f5f9',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {student.firstName} {student.lastName}
          </span>
          {isCurrentUser && (
            <span
              style={{
                padding: '2px 8px',
                borderRadius: '999px',
                fontSize: '0.6875rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                background: 'rgba(99, 102, 241, 0.22)',
                color: '#c7d2fe',
                border: '1px solid rgba(99, 102, 241, 0.45)',
                flexShrink: 0,
              }}
            >
              Siz
            </span>
          )}
        </div>
        <div style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span>{student.className}</span>
          <span style={{ color: '#475569' }}>•</span>
          <span>{student.branch}</span>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '3px', flexShrink: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '1rem',
            fontWeight: 800,
            color: isTop ? rankColors.text : '#fcd34d',
            fontFamily: 'var(--font-display)',
            textShadow: isTop ? `0 0 12px ${rankColors.border}` : 'none',
          }}
        >
          <Coins size={16} />
          {formatCoin(student.coins)}
        </div>
        <div style={{ fontSize: '0.6875rem', color: '#64748b', fontWeight: 600 }}>
          {student.completedLessons} dars tugatilgan
        </div>
      </div>
    </motion.div>
  );
};

export default RankingRow;