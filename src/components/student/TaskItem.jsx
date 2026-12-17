import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Coins, Lightbulb, ChevronDown, Lock } from 'lucide-react';
import { formatCoin } from '../../utils/helpers';

const TaskItem = ({
  task,
  isCompleted = false,
  onComplete = null,
  index = 0,
  disabled = false,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [justCompleted, setJustCompleted] = useState(false);

  const handleComplete = () => {
    if (isCompleted || disabled) return;
    setJustCompleted(true);
    onComplete?.(task);
    setTimeout(() => setJustCompleted(false), 1800);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      style={{
        position: 'relative',
        borderRadius: '16px',
        background: isCompleted
          ? 'linear-gradient(135deg, rgba(16, 185, 129, 0.14) 0%, rgba(6, 182, 212, 0.06) 100%)'
          : 'rgba(21, 27, 46, 0.65)',
        border: isCompleted
          ? '1px solid rgba(16, 185, 129, 0.4)'
          : '1px solid rgba(148, 163, 184, 0.14)',
        overflow: 'hidden',
        transition: 'background 0.3s ease, border-color 0.3s ease',
      }}
    >
      <div
        onClick={() => setExpanded((v) => !v)}
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '14px',
          padding: '18px 20px',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            handleComplete();
          }}
          whileHover={!isCompleted && !disabled ? { scale: 1.12 } : {}}
          whileTap={!isCompleted && !disabled ? { scale: 0.9 } : {}}
          disabled={isCompleted || disabled}
          animate={
            justCompleted
              ? { scale: [1, 1.4, 1], rotate: [0, 360, 360] }
              : {}
          }
          transition={{ duration: 0.6, ease: 'easeOut' }}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginTop: '2px',
            cursor: isCompleted || disabled ? 'default' : 'pointer',
            background: isCompleted
              ? 'linear-gradient(135deg, #10b981, #06b6d4)'
              : 'rgba(148, 163, 184, 0.1)',
            border: isCompleted
              ? 'none'
              : '2px solid rgba(148, 163, 184, 0.35)',
            color: isCompleted ? '#ffffff' : 'transparent',
            boxShadow: isCompleted ? '0 0 16px rgba(16, 185, 129, 0.5)' : 'none',
          }}
        >
          {disabled && !isCompleted ? <Lock size={14} color="#64748b" /> : <Check size={16} strokeWidth={3} />}
        </motion.button>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
            <h5
              style={{
                fontSize: '0.9375rem',
                fontWeight: 600,
                color: isCompleted ? '#6ee7b7' : '#f1f5f9',
                lineHeight: 1.4,
                textDecoration: isCompleted ? 'line-through' : 'none',
                opacity: isCompleted ? 0.85 : 1,
              }}
            >
              {task.title}
            </h5>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  color: isCompleted ? '#6ee7b7' : '#fcd34d',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: isCompleted
                    ? 'rgba(16, 185, 129, 0.16)'
                    : 'rgba(251, 191, 36, 0.14)',
                  border: `1px solid ${isCompleted ? 'rgba(16, 185, 129, 0.35)' : 'rgba(251, 191, 36, 0.3)'}`,
                }}
              >
                <Coins size={13} />
                +{formatCoin(task.reward)}
              </span>
              <motion.div
                animate={{ rotate: expanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                style={{ color: '#64748b', display: 'flex' }}
              >
                <ChevronDown size={18} />
              </motion.div>
            </div>
          </div>

          {task.description && !expanded && (
            <p
              style={{
                fontSize: '0.8125rem',
                color: '#94a3b8',
                marginTop: '6px',
                lineHeight: 1.5,
                display: '-webkit-box',
                WebkitLineClamp: 1,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {task.description}
            </p>
          )}
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '0 20px 20px 62px',
                display: 'flex',
                flexDirection: 'column',
                gap: '14px',
              }}
            >
              {task.description && (
                <div>
                  <p style={{ fontSize: '0.875rem', color: '#cbd5e1', lineHeight: 1.7 }}>
                    {task.description}
                  </p>
                </div>
              )}

              {task.instructions && task.instructions.length > 0 && (
                <div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      color: '#a5b4fc',
                      marginBottom: '10px',
                    }}
                  >
                    Bajarish tartibi
                  </div>
                  <ol
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      paddingLeft: '0',
                      counterReset: 'step',
                    }}
                  >
                    {task.instructions.map((step, i) => (
                      <li
                        key={i}
                        style={{
                          display: 'flex',
                          gap: '10px',
                          fontSize: '0.875rem',
                          color: '#cbd5e1',
                          lineHeight: 1.6,
                        }}
                      >
                        <span
                          style={{
                            minWidth: '22px',
                            height: '22px',
                            borderRadius: '7px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'rgba(99, 102, 241, 0.18)',
                            color: '#a5b4fc',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {task.hint && (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '10px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: 'rgba(251, 191, 36, 0.08)',
                    border: '1px solid rgba(251, 191, 36, 0.25)',
                  }}
                >
                  <Lightbulb size={16} color="#fcd34d" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#fcd34d',
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        marginBottom: '3px',
                      }}
                    >
                      Maslahat
                    </div>
                    <p style={{ fontSize: '0.8125rem', color: '#fde68a', lineHeight: 1.5 }}>
                      {task.hint}
                    </p>
                  </div>
                </div>
              )}

              {!isCompleted && !disabled && (
                <motion.button
                  onClick={handleComplete}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    padding: '12px 20px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)',
                    color: '#ffffff',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: '0 8px 22px rgba(16, 185, 129, 0.35)',
                    border: 'none',
                    alignSelf: 'flex-start',
                  }}
                >
                  <Check size={16} strokeWidth={3} />
                  Vazifani bajarildi deb belgilash
                </motion.button>
              )}

              {isCompleted && (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.14)',
                    border: '1px solid rgba(16, 185, 129, 0.35)',
                    color: '#6ee7b7',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    alignSelf: 'flex-start',
                  }}
                >
                  <Check size={14} strokeWidth={3} />
                  Bajarilgan — coin hisobingizga qo'shildi
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {justCompleted && (
          <motion.div
            initial={{ opacity: 0, y: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 1, 0], y: -60, scale: [0.6, 1.2, 1, 0.9] }}
            transition={{ duration: 1.6, ease: 'easeOut' }}
            style={{
              position: 'absolute',
              top: '12px',
              right: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '1rem',
              fontWeight: 800,
              color: '#fcd34d',
              textShadow: '0 0 16px rgba(251, 191, 36, 0.8)',
              pointerEvents: 'none',
              zIndex: 10,
            }}
          >
            <Coins size={18} />
            +{formatCoin(task.reward)}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default TaskItem;