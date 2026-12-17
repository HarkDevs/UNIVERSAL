import { motion } from 'framer-motion';
import { Eye, Coins, BookOpen, MoreVertical } from 'lucide-react';
import { formatCoin } from '../../utils/helpers';
import { STATUS_LABELS, STATUS_COLORS } from '../../data/adminStudents';

const StudentRow = ({
  student,
  onView = null,
  index = 0,
}) => {
  const statusLabel = STATUS_LABELS[student.status] || 'Faol';
  const statusColor = STATUS_COLORS[student.status] || '#10b981';
  const progress = student.totalLessons > 0
    ? Math.round((student.completedLessons / student.totalLessons) * 100)
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.03, ease: 'easeOut' }}
      whileHover={{ x: 4 }}
      style={{
        display: 'grid',
        gridTemplateColumns: '2.2fr 1.2fr 1fr 1fr 1fr 0.8fr 60px',
        alignItems: 'center',
        gap: '16px',
        padding: '16px 18px',
        borderRadius: '14px',
        background: 'rgba(21, 27, 46, 0.55)',
        border: '1px solid rgba(148, 163, 184, 0.1)',
        transition: 'background 0.2s ease, border-color 0.2s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(30, 39, 64, 0.78)';
        e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'rgba(21, 27, 46, 0.55)';
        e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.1)';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
            color: '#ffffff',
            fontSize: '0.8125rem',
            fontWeight: 700,
            flexShrink: 0,
            border: '2px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          {student.avatar}
        </div>
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontSize: '0.9rem',
              fontWeight: 700,
              color: '#f1f5f9',
              marginBottom: '2px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {student.fullName}
          </div>
          <div
            style={{
              fontSize: '0.75rem',
              color: '#94a3b8',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {student.phone}
          </div>
        </div>
      </div>

      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#cbd5e1', marginBottom: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {student.className}
        </div>
        <div style={{ fontSize: '0.6875rem', color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {student.branch}
        </div>
      </div>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          fontSize: '0.875rem',
          fontWeight: 800,
          color: '#fcd34d',
          fontFamily: 'var(--font-display)',
          whiteSpace: 'nowrap',
        }}
      >
        <Coins size={14} />
        {formatCoin(student.coins)}
      </div>

      <div style={{ minWidth: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.8125rem',
            fontWeight: 600,
            color: '#cbd5e1',
            marginBottom: '5px',
          }}
        >
          <BookOpen size={13} />
          {student.completedLessons}/{student.totalLessons}
        </div>
        <div
          style={{
            height: '5px',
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
              background: 'linear-gradient(90deg, #6366f1, #06b6d4)',
            }}
          />
        </div>
      </div>

      <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#cbd5e1', whiteSpace: 'nowrap' }}>
        {student.attendanceRate}%
      </div>

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          padding: '4px 10px',
          borderRadius: '999px',
          fontSize: '0.6875rem',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          background: `${statusColor}22`,
          color: statusColor,
          border: `1px solid ${statusColor}66`,
          whiteSpace: 'nowrap',
          alignSelf: 'flex-start',
        }}
      >
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: statusColor,
            boxShadow: `0 0 8px ${statusColor}`,
          }}
        />
        {statusLabel}
      </div>

      <motion.button
        onClick={() => onView?.(student)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Batafsil"
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(99, 102, 241, 0.14)',
          border: '1px solid rgba(99, 102, 241, 0.35)',
          color: '#a5b4fc',
          cursor: 'pointer',
          justifySelf: 'end',
        }}
      >
        <Eye size={16} />
      </motion.button>
    </motion.div>
  );
};

export default StudentRow;