import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  BookOpen,
  Coins,
  TrendingUp,
  Calendar,
  MapPin,
  GraduationCap,
  Clock,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import ProgressBar from '../common/ProgressBar';
import { formatCoin, formatDate, formatRelativeTime } from '../../utils/helpers';
import { STATUS_LABELS, STATUS_COLORS } from '../../data/adminStudents';

const StudentModal = ({ student, isOpen, onClose }) => {
  if (!student) return null;

  const statusLabel = STATUS_LABELS[student.status] || 'Faol';
  const statusColor = STATUS_COLORS[student.status] || '#10b981';
  const progress = student.totalLessons > 0
    ? Math.round((student.completedLessons / student.totalLessons) * 100)
    : 0;

  const InfoRow = ({ icon: Icon, label, value, color = '#a5b4fc' }) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 14px',
        borderRadius: '12px',
        background: 'rgba(21, 27, 46, 0.55)',
        border: '1px solid rgba(148, 163, 184, 0.1)',
      }}
    >
      <div
        style={{
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `${color}22`,
          border: `1px solid ${color}55`,
          color,
          flexShrink: 0,
        }}
      >
        <Icon size={16} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.6875rem', fontWeight: 600, color: '#64748b', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '2px' }}>
          {label}
        </div>
        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#f1f5f9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {value}
        </div>
      </div>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="O'quvchi ma'lumotlari"
      subtitle={student.id}
      size="lg"
      footer={
        <>
          <Button variant="ghost" size="md" onClick={onClose}>
            Yopish
          </Button>
          <Button variant="primary" size="md" leftIcon={Mail}>
            Xabar yuborish
          </Button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
            padding: '20px',
            borderRadius: '18px',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(6, 182, 212, 0.08) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
          }}
        >
          <div
            style={{
              width: '76px',
              height: '76px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)',
              color: '#ffffff',
              fontSize: '1.5rem',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              flexShrink: 0,
              border: '3px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0 10px 32px rgba(99, 102, 241, 0.4)',
            }}
          >
            {student.avatar}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px', flexWrap: 'wrap' }}>
              <h3
                style={{
                  fontSize: '1.375rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.02em',
                }}
              >
                {student.fullName}
              </h3>
              <span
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
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: statusColor, boxShadow: `0 0 8px ${statusColor}` }} />
                {statusLabel}
              </span>
            </div>
            <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
              {student.className} • {student.branch}
            </div>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: 'linear-gradient(150deg, rgba(251, 191, 36, 0.14) 0%, rgba(21, 27, 46, 0.75) 100%)',
              border: '1px solid rgba(251, 191, 36, 0.4)',
              textAlign: 'center',
            }}
          >
            <div style={{ width: '40px', height: '40px', margin: '0 auto 8px', borderRadius: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(251, 191, 36, 0.18)', border: '1px solid rgba(251, 191, 36, 0.4)', color: '#fcd34d' }}>
              <Coins size={18} />
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fcd34d', fontFamily: 'var(--font-display)' }}>
              {formatCoin(student.coins)}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '2px' }}>Coin balans</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: 'linear-gradient(150deg, rgba(99, 102, 241, 0.14) 0%, rgba(21, 27, 46, 0.75) 100%)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              textAlign: 'center',
            }}
          >
            <div style={{ width: '40px', height: '40px', margin: '0 auto 8px', borderRadius: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(99, 102, 241, 0.18)', border: '1px solid rgba(99, 102, 241, 0.4)', color: '#a5b4fc' }}>
              <BookOpen size={18} />
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#a5b4fc', fontFamily: 'var(--font-display)' }}>
              {student.completedLessons}/{student.totalLessons}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '2px' }}>Tugatilgan darslar</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.15 }}
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: 'linear-gradient(150deg, rgba(16, 185, 129, 0.14) 0%, rgba(21, 27, 46, 0.75) 100%)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              textAlign: 'center',
            }}
          >
            <div style={{ width: '40px', height: '40px', margin: '0 auto 8px', borderRadius: '11px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(16, 185, 129, 0.18)', border: '1px solid rgba(16, 185, 129, 0.4)', color: '#6ee7b7' }}>
              <TrendingUp size={18} />
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#6ee7b7', fontFamily: 'var(--font-display)' }}>
              {student.averageScore}%
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '2px' }}>O'rtacha ball</div>
          </motion.div>
        </div>

        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '10px',
            }}
          >
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#cbd5e1' }}>
              Kurs progressi
            </span>
            <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#a5b4fc' }}>
              {progress}%
            </span>
          </div>
          <ProgressBar value={progress} height={10} color="primary" glow />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
          <InfoRow icon={Phone} label="Telefon" value={student.phone} color="#06b6d4" />
          <InfoRow icon={Mail} label="Email" value={student.email} color="#8b5cf6" />
          <InfoRow icon={GraduationCap} label="Sinf" value={student.className} color="#6366f1" />
          <InfoRow icon={MapPin} label="Filial" value={student.branch} color="#ec4899" />
          <InfoRow icon={Calendar} label="Qo'shilgan" value={formatDate(student.joinedAt)} color="#10b981" />
          <InfoRow icon={Clock} label="Oxirgi faollik" value={formatRelativeTime(student.lastActive)} color="#f59e0b" />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
            padding: '16px',
            borderRadius: '14px',
            background: 'rgba(21, 27, 46, 0.55)',
            border: '1px solid rgba(148, 163, 184, 0.1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '34px', height: '34px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(16, 185, 129, 0.16)', border: '1px solid rgba(16, 185, 129, 0.4)', color: '#6ee7b7' }}>
              <CheckCircle2 size={16} />
            </div>
            <div>
              <div style={{ fontSize: '0.6875rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Davomat
              </div>
              <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#f1f5f9' }}>
                {student.attendanceRate}%
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '34px', height: '34px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(239, 68, 68, 0.16)', border: '1px solid rgba(239, 68, 68, 0.4)', color: '#fca5a5' }}>
              <XCircle size={16} />
            </div>
            <div>
              <div style={{ fontSize: '0.6875rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Qoldirilgan
              </div>
              <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#f1f5f9' }}>
                {Math.max(0, Math.round((student.totalLessons - student.completedLessons) * 0.3))} kun
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default StudentModal;