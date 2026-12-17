import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight, Coins } from 'lucide-react';
import { COIN_TYPE } from '../../utils/constants';
import { formatCoin, formatRelativeTime } from '../../utils/helpers';

const CoinHistoryItem = ({ item, index = 0 }) => {
  const isIn = item.type === COIN_TYPE.IN;

  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: 'easeOut' }}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
        padding: '14px 16px',
        borderRadius: '14px',
        background: 'rgba(21, 27, 46, 0.55)',
        border: '1px solid rgba(148, 163, 184, 0.1)',
        transition: 'background 0.2s ease, border-color 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(30, 39, 64, 0.75)';
        e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(21, 27, 46, 0.55)';
        e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.1)';
      }}
    >
      <div
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          background: isIn
            ? 'rgba(16, 185, 129, 0.16)'
            : 'rgba(239, 68, 68, 0.16)',
          border: `1px solid ${isIn ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)'}`,
          color: isIn ? '#6ee7b7' : '#fca5a5',
        }}
      >
        {isIn ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: '0.9rem',
            fontWeight: 600,
            color: '#f1f5f9',
            lineHeight: 1.35,
            marginBottom: '3px',
            display: '-webkit-box',
            WebkitLineClamp: 1,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {item.reason}
        </div>
        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
          {formatRelativeTime(item.createdAt)}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '0.9375rem',
          fontWeight: 800,
          color: isIn ? '#6ee7b7' : '#fca5a5',
          fontFamily: 'var(--font-display)',
          flexShrink: 0,
          whiteSpace: 'nowrap',
        }}
      >
        <Coins size={14} />
        {isIn ? '+' : '−'}
        {formatCoin(item.amount)}
      </div>
    </motion.div>
  );
};

export default CoinHistoryItem;