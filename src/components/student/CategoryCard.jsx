import { motion } from 'framer-motion';
import { Code2, Palette, Braces, Atom, GitBranch, Server, BookOpen, ArrowRight } from 'lucide-react';
import { formatCoin } from '../../utils/helpers';

const ICONS = { Code2, Palette, Braces, Atom, GitBranch, Server };

const CategoryCard = ({
  category,
  lessonCount = 0,
  completedLessons = 0,
  totalCoins = 0,
  onClick = null,
  index = 0,
}) => {
  const IconComponent = ICONS[category.icon] || BookOpen;
  const progress = lessonCount > 0 ? (completedLessons / lessonCount) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      style={{
        position: 'relative',
        padding: '26px',
        borderRadius: '24px',
        background: `linear-gradient(160deg, ${category.color}18 0%, rgba(21, 27, 46, 0.85) 55%, rgba(17, 23, 38, 0.9) 100%)`,
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: `1px solid ${category.color}40`,
        boxShadow: `0 8px 28px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.05)`,
        cursor: 'pointer',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
        minHeight: '220px',
        transition: 'box-shadow 0.25s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `0 18px 48px rgba(0, 0, 0, 0.4), 0 0 40px ${category.color}55`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255,255,255,0.05)';
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-40%',
          right: '-15%',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${category.color}30 0%, transparent 70%)`,
          filter: 'blur(20px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        <div
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: `${category.color}22`,
            border: `1.5px solid ${category.color}66`,
            color: category.color,
            boxShadow: `0 0 20px ${category.color}33`,
          }}
        >
          <IconComponent size={26} />
        </div>

        <motion.div
          whileHover={{ x: 4 }}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(148, 163, 184, 0.1)',
            border: '1px solid rgba(148, 163, 184, 0.2)',
            color: '#cbd5e1',
          }}
        >
          <ArrowRight size={18} />
        </motion.div>
      </div>

      <div style={{ position: 'relative' }}>
        <h3
          style={{
            fontSize: '1.25rem',
            fontWeight: 700,
            color: '#f1f5f9',
            marginBottom: '6px',
            letterSpacing: '-0.015em',
            fontFamily: 'var(--font-display)',
          }}
        >
          {category.name}
        </h3>
        <p style={{ fontSize: '0.85rem', color: '#94a3b8', lineHeight: 1.5 }}>
          {category.description || `${lessonCount} ta dars, amaliy vazifalar bilan`}
        </p>
      </div>

      <div style={{ marginTop: 'auto', position: 'relative' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
            fontSize: '0.8125rem',
            fontWeight: 600,
          }}
        >
          <span style={{ color: '#cbd5e1' }}>
            {completedLessons} / {lessonCount} dars
          </span>
          <span style={{ color: '#fcd34d', display: 'flex', alignItems: 'center', gap: '4px' }}>
            🪙 {formatCoin(totalCoins)}
          </span>
        </div>

        <div
          style={{
            height: '7px',
            borderRadius: '999px',
            background: 'rgba(148, 163, 184, 0.14)',
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.2 + index * 0.08 }}
            style={{
              height: '100%',
              borderRadius: '999px',
              background: `linear-gradient(90deg, ${category.color} 0%, ${category.color}99 100%)`,
              boxShadow: `0 0 12px ${category.color}88`,
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default CategoryCard;