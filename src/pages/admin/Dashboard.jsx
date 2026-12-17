import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users,
  Coins,
  BookOpen,
  TrendingUp,
  ShoppingBag,
  BarChart3,
  Activity,
  Award,
  UserPlus,
  Bell,
  Settings,
  ArrowRight,
  CheckCircle2,
  Clock,
  Zap,
  Target,
  Crown,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatCard from '../../components/admin/StatCard';
import RevenueChart from '../../components/admin/RevenueChart';
import ActivityChart from '../../components/admin/ActivityChart';
import QuickActionCard from '../../components/admin/QuickActionCard';
import { ADMIN_STUDENTS, getTotalStats } from '../../data/adminStudents';
import { RECENT_ACTIVITY, TOP_LESSONS, SYSTEM_STATUS } from '../../data/mockData';
import { formatCoin, formatNumber, formatRelativeTime } from '../../utils/helpers';

const Dashboard = () => {
  const navigate = useNavigate();

  const stats = useMemo(() => getTotalStats(), []);

  const topStudents = useMemo(() => {
    return [...ADMIN_STUDENTS].sort((a, b) => b.coins - a.coins).slice(0, 5);
  }, []);

  const quickActions = [
    {
      icon: UserPlus,
      title: "Yangi o'quvchi qo'shish",
      description: "Yangi o'quvchini ro'yxatga olish",
      color: 'primary',
      onClick: () => navigate('/admin/students'),
    },
    {
      icon: BookOpen,
      title: "Darslarni boshqarish",
      description: "Dars qo'shish, tahrirlash",
      color: 'cyan',
      onClick: () => navigate('/admin/lessons'),
    },
    {
      icon: ShoppingBag,
      title: "CoinShop mahsulotlari",
      description: "Sovg'alarni boshqarish",
      color: 'gold',
      onClick: () => navigate('/admin/shop'),
    },
    {
      icon: Bell,
      title: "Bildirishnoma yuborish",
      description: "Barcha o'quvchilarga xabar",
      color: 'purple',
      onClick: () => navigate('/admin/notifications'),
    },
  ];

  return (
    <PageTransition>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'relative',
            padding: '28px',
            borderRadius: '22px',
            background:
              'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.12) 50%, rgba(6, 182, 212, 0.1) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            boxShadow: '0 10px 32px rgba(0, 0, 0, 0.3), 0 0 32px rgba(99, 102, 241, 0.15)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-40%',
              right: '-10%',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: 'rgba(99, 102, 241, 0.2)',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  color: '#a5b4fc',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  marginBottom: '10px',
                }}
              >
                <Activity size={13} />
                ADMIN PANEL
              </div>
              <h1
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  fontWeight: 800,
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.025em',
                  color: '#f1f5f9',
                  marginBottom: '6px',
                }}
              >
                Xush kelibsiz, Admin!
              </h1>
              <p style={{ fontSize: '0.9375rem', color: '#cbd5e1', maxWidth: '560px' }}>
                Platforma holati, o'quvchilar statistikasi va boshqa muhim ma'lumotlar
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 16px',
                borderRadius: '14px',
                background: 'rgba(21, 27, 46, 0.75)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: '#10b981',
                  boxShadow: '0 0 12px #10b981',
                }}
              />
              <div>
                <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Server holati
                </div>
                <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#6ee7b7' }}>
                  Ishlamoqda
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '18px',
          }}
        >
          <StatCard
            icon={Users}
            label="Jami o'quvchilar"
            value={stats.total}
            sublabel={`${stats.active} faol, ${stats.inactive} nofaol`}
            trend="+12%"
            trendDirection="up"
            color="primary"
            index={0}
          />
          <StatCard
            icon={Coins}
            label="Jami coinlar"
            value={formatNumber(stats.totalCoins)}
            sublabel="Barcha o'quvchilar bo'yicha"
            trend="+8%"
            trendDirection="up"
            color="gold"
            index={1}
          />
          <StatCard
            icon={BookOpen}
            label="Tugatilgan darslar"
            value={ADMIN_STUDENTS.reduce((s, st) => s + st.completedLessons, 0)}
            sublabel={`O'rtacha ${Math.round(ADMIN_STUDENTS.reduce((s, st) => s + st.completedLessons, 0) / stats.total)} dars/student`}
            trend="+5%"
            trendDirection="up"
            color="cyan"
            index={2}
          />
          <StatCard
            icon={TrendingUp}
            label="O'rtacha ball"
            value={`${stats.avgScore}%`}
            sublabel={`Davomat: ${stats.avgAttendance}%`}
            trend="+3%"
            trendDirection="up"
            color="green"
            index={3}
          />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
          }}
        >
          {quickActions.map((action, i) => (
            <QuickActionCard
              key={i}
              icon={action.icon}
              title={action.title}
              description={action.description}
              color={action.color}
              onClick={action.onClick}
              index={i}
            />
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
            gap: '20px',
          }}
          className="dashboard-grid"
        >
          <RevenueChart height={340} />

          <Card padding="24px" animate={false}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '18px',
              }}
            >
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(251, 191, 36, 0.16)',
                  border: '1px solid rgba(251, 191, 36, 0.4)',
                  color: '#fcd34d',
                }}
              >
                <Crown size={18} />
              </div>
              <div>
                <h3
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Eng yaxshi o'quvchilar
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  TOP 5 — eng ko'p coin
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {topStudents.map((student, i) => {
                const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`;
                return (
                  <motion.div
                    key={student.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      background: 'rgba(21, 27, 46, 0.55)',
                      border: '1px solid rgba(148, 163, 184, 0.1)',
                    }}
                  >
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: i === 0
                          ? 'rgba(251, 191, 36, 0.2)'
                          : 'rgba(148, 163, 184, 0.1)',
                        border: `1px solid ${i === 0 ? 'rgba(251, 191, 36, 0.5)' : 'rgba(148, 163, 184, 0.2)'}`,
                        fontSize: i < 3 ? '1rem' : '0.75rem',
                        fontWeight: 800,
                        color: i === 0 ? '#fcd34d' : '#94a3b8',
                        flexShrink: 0,
                      }}
                    >
                      {medal}
                    </div>
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                        color: '#fff',
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {student.avatar}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.8125rem',
                          fontWeight: 700,
                          color: '#f1f5f9',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {student.fullName}
                      </div>
                      <div style={{ fontSize: '0.6875rem', color: '#64748b' }}>
                        {student.className}
                      </div>
                    </div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.8125rem',
                        fontWeight: 800,
                        color: '#fcd34d',
                        fontFamily: 'var(--font-display)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <Coins size={12} />
                      {formatNumber(student.coins)}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <Button
              variant="ghost"
              size="sm"
              fullWidth
              rightIcon={ArrowRight}
              onClick={() => navigate('/admin/students')}
              style={{ marginTop: '14px' }}
            >
              Barcha o'quvchilar
            </Button>
          </Card>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
            gap: '20px',
          }}
          className="dashboard-grid"
        >
          <ActivityChart height={280} />

          <Card padding="24px" animate={false}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '18px',
              }}
            >
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(6, 182, 212, 0.16)',
                  border: '1px solid rgba(6, 182, 212, 0.4)',
                  color: '#67e8f9',
                }}
              >
                <Zap size={18} />
              </div>
              <div>
                <h3
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Tizim holati
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  Real vaqtli monitoring
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {SYSTEM_STATUS.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: 'rgba(21, 27, 46, 0.55)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: item.status === 'ok' ? '#10b981' : '#f59e0b',
                        boxShadow: `0 0 10px ${item.status === 'ok' ? '#10b981' : '#f59e0b'}`,
                      }}
                    />
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#cbd5e1' }}>
                      {item.label}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      color: item.status === 'ok' ? '#6ee7b7' : '#fcd34d',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {item.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </Card>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
            gap: '20px',
          }}
          className="dashboard-grid"
        >
          <Card padding="24px" animate={false}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '18px',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '11px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(139, 92, 246, 0.16)',
                    border: '1px solid rgba(139, 92, 246, 0.4)',
                    color: '#c4b5fd',
                  }}
                >
                  <Clock size={18} />
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: '#f1f5f9',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    So'nggi faoliyat
                  </h3>
                  <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                    Real vaqtli yangilanishlar
                  </p>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {RECENT_ACTIVITY.slice(0, 6).map((a, i) => {
                const isSpend = a.coins < 0;
                return (
                  <motion.div
                    key={a.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.04 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '10px 12px',
                      borderRadius: '12px',
                      background: 'rgba(21, 27, 46, 0.5)',
                      border: '1px solid rgba(148, 163, 184, 0.08)',
                    }}
                  >
                    <div
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                        color: '#fff',
                        fontSize: '0.6875rem',
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {a.avatar}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          color: '#f1f5f9',
                          marginBottom: '2px',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {a.student}
                      </div>
                      <div
                        style={{
                          fontSize: '0.6875rem',
                          color: '#94a3b8',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {a.action}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: isSpend ? '#fca5a5' : '#6ee7b7',
                          fontFamily: 'var(--font-display)',
                          marginBottom: '2px',
                        }}
                      >
                        {isSpend ? '' : '+'}
                        {formatCoin(a.coins)}
                      </div>
                      <div style={{ fontSize: '0.625rem', color: '#64748b' }}>
                        {a.time}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Card>

          <Card padding="24px" animate={false}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '18px',
              }}
            >
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(236, 72, 153, 0.16)',
                  border: '1px solid rgba(236, 72, 153, 0.4)',
                  color: '#f9a8d4',
                }}
              >
                <Target size={18} />
              </div>
              <div>
                <h3
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  Mashhur darslar
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  Eng ko'p tugatilgan
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {TOP_LESSONS.map((lesson, i) => {
                const maxCompletions = Math.max(...TOP_LESSONS.map((l) => l.completions));
                const pct = Math.round((lesson.completions / maxCompletions) * 100);
                return (
                  <motion.div
                    key={lesson.id}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '6px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, flex: 1 }}>
                        <div
                          style={{
                            width: '26px',
                            height: '26px',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: `${lesson.categoryColor}22`,
                            border: `1px solid ${lesson.categoryColor}55`,
                            color: lesson.categoryColor,
                            fontSize: '0.6875rem',
                            fontWeight: 800,
                            flexShrink: 0,
                          }}
                        >
                          {i + 1}
                        </div>
                        <span
                          style={{
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            color: '#f1f5f9',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {lesson.name}
                        </span>
                      </div>
                      <span
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: '#cbd5e1',
                          fontFamily: 'var(--font-display)',
                          flexShrink: 0,
                        }}
                      >
                        {lesson.completions}
                      </span>
                    </div>
                    <div
                      style={{
                        height: '5px',
                        borderRadius: '999px',
                        background: 'rgba(148, 163, 184, 0.12)',
                        overflow: 'hidden',
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.9, delay: 0.2 + i * 0.05 }}
                        style={{
                          height: '100%',
                          borderRadius: '999px',
                          background: `linear-gradient(90deg, ${lesson.categoryColor}, ${lesson.categoryColor}88)`,
                        }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </PageTransition>
  );
};

export default Dashboard;