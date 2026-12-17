import { motion } from 'framer-motion';
import { Coins, ShoppingCart, Package, Sparkles } from 'lucide-react';
import { formatCoin } from '../../utils/helpers';

const BADGE_STYLES = {
  TOP: { bg: 'rgba(236, 72, 153, 0.2)', color: '#f9a8d4', border: 'rgba(236, 72, 153, 0.5)' },
  PREMIUM: { bg: 'rgba(251, 191, 36, 0.2)', color: '#fcd34d', border: 'rgba(251, 191, 36, 0.5)' },
  IT: { bg: 'rgba(6, 182, 212, 0.2)', color: '#67e8f9', border: 'rgba(6, 182, 212, 0.5)' },
  KURS: { bg: 'rgba(99, 102, 241, 0.2)', color: '#a5b4fc', border: 'rgba(99, 102, 241, 0.5)' },
  YANGI: { bg: 'rgba(16, 185, 129, 0.2)', color: '#6ee7b7', border: 'rgba(16, 185, 129, 0.5)' },
  RASMIY: { bg: 'rgba(139, 92, 246, 0.2)', color: '#c4b5fd', border: 'rgba(139, 92, 246, 0.5)' },
  MAXSUS: { bg: 'rgba(249, 115, 22, 0.2)', color: '#fdba74', border: 'rgba(249, 115, 22, 0.5)' },
  MENTOR: { bg: 'rgba(6, 182, 212, 0.2)', color: '#67e8f9', border: 'rgba(6, 182, 212, 0.5)' },
  SUHBAT: { bg: 'rgba(236, 72, 153, 0.2)', color: '#f9a8d4', border: 'rgba(236, 72, 153, 0.5)' },
  COIN: { bg: 'rgba(251, 191, 36, 0.2)', color: '#fcd34d', border: 'rgba(251, 191, 36, 0.5)' },
};

const ShopItem = ({
  item,
  canAfford = false,
  isPurchased = false,
  onBuy = null,
  index = 0,
}) => {
  const badgeStyle = item.badge ? BADGE_STYLES[item.badge] || BADGE_STYLES.TOP : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      style={{
        position: 'relative',
        padding: '22px',
        borderRadius: '22px',
        background: item.featured
          ? 'linear-gradient(160deg, rgba(251, 191, 36, 0.1) 0%, rgba(236, 72, 153, 0.08) 40%, rgba(21, 27, 46, 0.85) 100%)'
          : 'rgba(21, 27, 46, 0.72)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: item.featured
          ? '1px solid rgba(251, 191, 36, 0.35)'
          : '1px solid rgba(148, 163, 184, 0.14)',
        boxShadow: item.featured
          ? '0 8px 32px rgba(0, 0, 0, 0.35), 0 0 28px rgba(251, 191, 36, 0.15)'
          : '0 8px 28px rgba(0, 0, 0, 0.26)',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        overflow: 'hidden',
        transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          '0 16px 48px rgba(0, 0, 0, 0.4), 0 0 32px rgba(99, 102, 241, 0.28)';
        e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.45)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = item.featured
          ? '0 8px 32px rgba(0, 0, 0, 0.35), 0 0 28px rgba(251, 191, 36, 0.15)'
          : '0 8px 28px rgba(0, 0, 0, 0.26)';
        e.currentTarget.style.borderColor = item.featured
          ? 'rgba(251, 191, 36, 0.35)'
          : 'rgba(148, 163, 184, 0.14)';
      }}
    >
      {item.featured && (
        <div
          style={{
            position: 'absolute',
            top: '-50%',
            right: '-20%',
            width: '200px',
            height: '200px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(251, 191, 36, 0.22) 0%, transparent 70%)',
            filter: 'blur(24px)',
            pointerEvents: 'none',
          }}
        />
      )}

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.25rem',
            background: 'rgba(148, 163, 184, 0.08)',
            border: '1px solid rgba(148, 163, 184, 0.18)',
            flexShrink: 0,
          }}
        >
          {item.icon}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
          {item.badge && badgeStyle && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 10px',
                borderRadius: '999px',
                fontSize: '0.6875rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                background: badgeStyle.bg,
                color: badgeStyle.color,
                border: `1px solid ${badgeStyle.border}`,
              }}
            >
              <Sparkles size={11} />
              {item.badge}
            </span>
          )}
          {item.stock <= 5 && item.stock > 0 && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.75rem',
                color: '#fca5a5',
                fontWeight: 600,
              }}
            >
              <Package size={12} />
              {item.stock} dona qoldi
            </span>
          )}
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <h4
          style={{
            fontSize: '1.0625rem',
            fontWeight: 700,
            color: '#f1f5f9',
            marginBottom: '6px',
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
          }}
        >
          {item.name}
        </h4>
        <p
          style={{
            fontSize: '0.8125rem',
            color: '#94a3b8',
            lineHeight: 1.55,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {item.description}
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          paddingTop: '12px',
          borderTop: '1px solid rgba(148, 163, 184, 0.12)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '1.125rem',
            fontWeight: 800,
            color: canAfford ? '#fcd34d' : '#94a3b8',
            fontFamily: 'var(--font-display)',
          }}
        >
          <Coins size={18} />
          <span>{formatCoin(item.price)}</span>
        </div>

        {isPurchased ? (
          <div
            style={{
              padding: '9px 14px',
              borderRadius: '11px',
              background: 'rgba(16, 185, 129, 0.16)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              color: '#6ee7b7',
              fontSize: '0.8125rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            ✓ Sotib olingan
          </div>
        ) : (
          <motion.button
            onClick={() => onBuy?.(item)}
            whileHover={canAfford ? { scale: 1.05 } : {}}
            whileTap={canAfford ? { scale: 0.95 } : {}}
            disabled={!canAfford}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 16px',
              borderRadius: '11px',
              background: canAfford
                ? 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
                : 'rgba(148, 163, 184, 0.12)',
              color: canAfford ? '#ffffff' : '#64748b',
              fontSize: '0.8125rem',
              fontWeight: 700,
              cursor: canAfford ? 'pointer' : 'not-allowed',
              border: canAfford ? 'none' : '1px solid rgba(148, 163, 184, 0.16)',
              boxShadow: canAfford ? '0 6px 18px rgba(99, 102, 241, 0.35)' : 'none',
            }}
          >
            <ShoppingCart size={14} />
            {canAfford ? 'Sotib olish' : 'Coin yetarli emas'}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default ShopItem;