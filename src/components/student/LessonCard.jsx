import { motion } from 'framer-motion';
import { Clock, ListChecks, Coins, CheckCircle2, PlayCircle, Lock } from 'lucide-react';
import { formatCoin } from '../../utils/helpers';

const LessonCard = ({
  lesson,
  categoryColor = '#6366f1',
  isCompleted = false,
  completedTasksCount = 0,
  isLocked = false,
  onClick = null,
  index = 0,
}) => {
  const totalTasks = lesson.tasks?.length || 0;
  const totalReward = (lesson.tasks || []).reduce((sum, t) => sum + (t.reward || 0), 0);
  const progress = totalTasks > 0 ? (completedTasksCount / totalTasks) * 100 : 0;
  const allDone = totalTasks > 0 && completedTasksCount === totalTasks;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={!isLocked ? { y: -6 } : {}}
      onClick={!isLocked ? onClick : null}
      style={{
        position: 'relative',
        padding: '22px',
        borderRadius: '20px',
        background: isCompleted
          ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.06) 100%)'
          : 'rgba(21, 27, 46, 0.72)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: isCompleted
          ? '1px solid rgba(16, 185, 129, 0.4)'
          : `1px solid rgba(148, 163, 184, 0.14)`,
        boxShadow: isCompleted
          ? '0 8px 28px rgba(0, 0, 0, 0.3), 0 0 24px rgba(16, 185, 129, 0.16)'
          : '0 8px 28px rgba(0, 0, 0, 0.26)',
        cursor: isLocked ? 'not-allowed' : 'pointer',
        opacity: isLocked ? 0.55 : 1,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
      }}
      onMouseEnter={(e) => {
        if (!isLocked) {
          e.currentTarget.style.boxShadow = `0 14px 40px rgba(0, 0, 0, 0.4), 0 0 28px ${categoryColor}44`;
          e.currentTarget.style.borderColor = `${categoryColor}88`;
        }
      }}
      onMouseLeave={(e) => {
        if (!isLocked) {
          e.currentTarget.style.boxShadow = isCompleted
            ? '0 8px 28px rgba(0, 0, 0, 0.3), 0 0 24px rgba(16, 185, 129, 0.16)'
            : '0 8px 28px rgba(0, 0, 0, 0.26)';
          e.currentTarget.style.borderColor = isCompleted
            ? 'rgba(16, 185, 129, 0.4)'
            : 'rgba(148, 163, 184, 0.14)';
        }
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: `linear-gradient(90deg, ${categoryColor} 0%, ${categoryColor}00 100%)`,
        }}
      />

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: isCompleted
              ? 'rgba(16, 185, 129, 0.16)'
              : `${categoryColor}22`,
            border: `1px solid ${isCompleted ? 'rgba(16, 185, 129, 0.5)' : `${categoryColor}55`}`,
            color: isCompleted ? '#6ee7b7' : categoryColor,
            flexShrink: 0,
          }}
        >
          {isLocked ? (
            <Lock size={22} />
          ) : isCompleted ? (
            <CheckCircle2 size={24} />
          ) : (
            <PlayCircle size={24} />
          )}
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span
              style={{
                fontSize: '0.6875rem',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                color: categoryColor,
              }}
            >
              {lesson.level || 'Boshlang\'ich'}
            </span>
            {isCompleted && (
              <span
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: '#6ee7b7',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                }}
              >
                Tugatilgan
              </span>
            )}
          </div>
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
            {lesson.title}
          </h4>
          <p
            style={{
              fontSize: '0.8125rem',
              color: '#94a3b8',
              lineHeight: 1.5,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {lesson.description}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#94a3b8', fontSize: '0.8125rem' }}>
          <Clock size={14} />
          <span>{lesson.duration} daqiqa</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#94a3b8', fontSize: '0.8125rem' }}>
          <ListChecks size={14} />
          <span>
            {completedTasksCount}/{totalTasks} vazifa
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '5px',
            color: '#fcd34d',
            fontSize: '0.8125rem',
            fontWeight: 700,
          }}
        >
          <Coins size={14} />
          <span>+{formatCoin(totalReward)}</span>
        </div>
      </div>

      {totalTasks > 0 && (
        <div
          style={{
            height: '6px',
            width: '100%',
            borderRadius: '999px',
            background: 'rgba(148, 163, 184, 0.12)',
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            style={{
              height: '100%',
              borderRadius: '999px',
              background: allDone
                ? 'linear-gradient(90deg, #10b981, #06b6d4)'
                : `linear-gradient(90deg, ${categoryColor}, ${categoryColor}aa)`,
            }}
          />
        </div>
      )}
    </motion.div>
  );
};

export default LessonCard;