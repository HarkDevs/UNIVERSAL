import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Users,
  Coins,
  BookOpen,
  Target,
  Award,
  PieChart as PieIcon,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Globe,
  GraduationCap,
  Layers,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  RadialBarChart,
  RadialBar,
} from 'recharts';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import StatCard from '../../components/admin/StatCard';
import {
  BRANCH_STATS,
  COURSE_DISTRIBUTION,
  COIN_FLOW,
  MONTHLY_GROWTH,
  WEEKLY_ACTIVITY,
  TOP_LESSONS,
} from '../../data/mockData';
import { ADMIN_STUDENTS, getTotalStats } from '../../data/adminStudents';
import { formatNumber } from '../../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div
      style={{
        background: 'rgba(17, 23, 38, 0.98)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(99, 102, 241, 0.4)',
        borderRadius: '12px',
        padding: '12px 14px',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)',
        minWidth: '160px',
      }}
    >
      {label && (
        <div
          style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            color: '#cbd5e1',
            marginBottom: '8px',
            letterSpacing: '0.04em',
          }}
        >
          {label}
        </div>
      )}
      {payload.map((entry, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: i === payload.length - 1 ? 0 : '5px',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8125rem',
              color: '#94a3b8',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: entry.color || entry.fill,
              }}
            />
            {entry.name || entry.dataKey}
          </span>
          <span
            style={{
              fontSize: '0.875rem',
              fontWeight: 700,
              color: entry.color || entry.fill,
              fontFamily: 'var(--font-display)',
            }}
          >
            {typeof entry.value === 'number'
              ? formatNumber(entry.value)
              : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

const Statistics = () => {
  const stats = useMemo(() => getTotalStats(), []);

  const branchData = useMemo(() => {
    return BRANCH_STATS.map((b) => ({
      ...b,
      avgCoins: Math.round(b.coins / b.students),
    }));
  }, []);

  const coinFlowData = useMemo(() => {
    const positive = COIN_FLOW.filter((c) => c.value > 0);
    const totalEarned = positive.reduce((s, c) => s + c.value, 0);
    const totalSpent = Math.abs(
      COIN_FLOW.filter((c) => c.value < 0).reduce((s, c) => s + c.value, 0)
    );
    return {
      positive,
      totalEarned,
      totalSpent,
      netFlow: totalEarned - totalSpent,
    };
  }, []);

  const topPerformers = useMemo(() => {
    return [...ADMIN_STUDENTS]
      .sort((a, b) => b.averageScore - a.averageScore)
      .slice(0, 5);
  }, []);

  const topByCoins = useMemo(() => {
    return [...ADMIN_STUDENTS]
      .sort((a, b) => b.coins - a.coins)
      .slice(0, 5);
  }, []);

  const attendanceData = useMemo(() => {
    const excellent = ADMIN_STUDENTS.filter((s) => s.attendanceRate >= 90).length;
    const good = ADMIN_STUDENTS.filter(
      (s) => s.attendanceRate >= 75 && s.attendanceRate < 90
    ).length;
    const low = ADMIN_STUDENTS.filter((s) => s.attendanceRate < 75).length;
    return [
      { name: 'Ajoyib (90+)', value: excellent, color: '#10b981' },
      { name: 'Yaxshi (75-89)', value: good, color: '#06b6d4' },
      { name: 'Past (<75)', value: low, color: '#f59e0b' },
    ];
  }, []);

  const monthlyGrowthRate = useMemo(() => {
    if (MONTHLY_GROWTH.length < 2) return 0;
    const first = MONTHLY_GROWTH[0].students;
    const last = MONTHLY_GROWTH[MONTHLY_GROWTH.length - 1].students;
    return Math.round(((last - first) / first) * 100);
  }, []);

  const monthlyCoinGrowth = useMemo(() => {
    if (MONTHLY_GROWTH.length < 2) return 0;
    const first = MONTHLY_GROWTH[0].coins;
    const last = MONTHLY_GROWTH[MONTHLY_GROWTH.length - 1].coins;
    return Math.round(((last - first) / first) * 100);
  }, []);

  const totalLessonsCompleted = ADMIN_STUDENTS.reduce(
    (s, st) => s + st.completedLessons,
    0
  );

  return (
    <PageTransition>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h2
            style={{
              fontSize: 'clamp(1.375rem, 2.5vw, 1.75rem)',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.025em',
              color: '#f1f5f9',
              marginBottom: '6px',
            }}
          >
            Statistika va tahlillar
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
            Platforma bo'yicha to'liq statistika va vizualizatsiyalar
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '16px',
          }}
        >
          <StatCard
            icon={Users}
            label="Jami o'quvchilar"
            value={stats.total}
            sublabel={`Yiliga +${monthlyGrowthRate}% o'sish`}
            trend={`+${monthlyGrowthRate}%`}
            trendDirection="up"
            color="primary"
            index={0}
          />
          <StatCard
            icon={Coins}
            label="Coin aylanmasi"
            value={formatNumber(stats.totalCoins)}
            sublabel={`Yiliga +${monthlyCoinGrowth}%`}
            trend={`+${monthlyCoinGrowth}%`}
            trendDirection="up"
            color="gold"
            index={1}
          />
          <StatCard
            icon={BookOpen}
            label="Tugatilgan darslar"
            value={formatNumber(totalLessonsCompleted)}
            sublabel={`O'rtacha ${Math.round(totalLessonsCompleted / stats.total)} dars`}
            color="cyan"
            index={2}
          />
          <StatCard
            icon={Target}
            label="O'rtacha ball"
            value={`${stats.avgScore}%`}
            sublabel={`Davomat: ${stats.avgAttendance}%`}
            trend="+5%"
            trendDirection="up"
            color="green"
            index={3}
          />
        </div>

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
                background: 'rgba(99, 102, 241, 0.16)',
                border: '1px solid rgba(99, 102, 241, 0.4)',
                color: '#a5b4fc',
              }}
            >
              <Globe size={18} />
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
                Filiallar bo'yicha statistika
              </h3>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                O'quvchilar va coinlar taqsimoti
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '14px',
              marginBottom: '20px',
            }}
          >
            {branchData.map((b, i) => (
              <motion.div
                key={b.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                whileHover={{ y: -3 }}
                style={{
                  position: 'relative',
                  padding: '18px',
                  borderRadius: '16px',
                  background: `linear-gradient(150deg, ${b.color}1E 0%, rgba(21, 27, 46, 0.8) 100%)`,
                  border: `1px solid ${b.color}55`,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '-30%',
                    right: '-20%',
                    width: '130px',
                    height: '130px',
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${b.color}44 0%, transparent 70%)`,
                    filter: 'blur(24px)',
                    pointerEvents: 'none',
                  }}
                />
                <div style={{ position: 'relative' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                    <div
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: b.color,
                        boxShadow: `0 0 10px ${b.color}`,
                      }}
                    />
                    <span style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#f1f5f9' }}>
                      {b.name}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>O'quvchilar</span>
                      <span style={{ fontSize: '0.9375rem', fontWeight: 800, color: b.color, fontFamily: 'var(--font-display)' }}>
                        {b.students}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Jami coin</span>
                      <span style={{ fontSize: '0.9375rem', fontWeight: 800, color: '#fcd34d', fontFamily: 'var(--font-display)' }}>
                        {formatNumber(b.coins)}
                      </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>O'rtacha coin</span>
                      <span style={{ fontSize: '0.9375rem', fontWeight: 800, color: '#cbd5e1', fontFamily: 'var(--font-display)' }}>
                        {formatNumber(b.avgCoins)}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div style={{ width: '100%', height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }} barCategoryGap="25%">
                <CartesianGrid strokeDasharray="4 6" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#64748b"
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                  axisLine={{ stroke: 'rgba(148, 163, 184, 0.15)' }}
                  tickLine={false}
                />
                <YAxis
                  stroke="#64748b"
                  tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99, 102, 241, 0.08)', radius: 8 }} />
                <Bar dataKey="students" name="O'quvchilar" radius={[8, 8, 0, 0]}>
                  {branchData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '20px',
          }}
        >
          <Card padding="24px" animate={false}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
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
                <PieIcon size={18} />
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
                  Kurslar bo'yicha taqsimot
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  O'quvchilar yo'nalishlar bo'yicha
                </p>
              </div>
            </div>

            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={COURSE_DISTRIBUTION}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={95}
                    innerRadius={55}
                    paddingAngle={3}
                    stroke="rgba(10, 14, 26, 0.9)"
                    strokeWidth={3}
                  >
                    {COURSE_DISTRIBUTION.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    formatter={(value) => (
                      <span style={{ color: '#cbd5e1', fontSize: '0.8125rem', fontWeight: 600 }}>
                        {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '10px',
                marginTop: '10px',
              }}
            >
              {COURSE_DISTRIBUTION.map((c) => (
                <div
                  key={c.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 10px',
                    borderRadius: '10px',
                    background: 'rgba(21, 27, 46, 0.55)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                  }}
                >
                  <div
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: c.color,
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8', flex: 1 }}>
                    {c.name}
                  </span>
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      color: '#f1f5f9',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {c.value}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="24px" animate={false}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  color: '#6ee7b7',
                }}
              >
                <Activity size={18} />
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
                  Coin oqimi
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  Kirim va chiqim balansi
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '12px',
                marginBottom: '18px',
              }}
            >
              <div
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  background: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.35)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <ArrowUpRight size={14} color="#6ee7b7" />
                  <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: '#6ee7b7', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Jami kirim
                  </span>
                </div>
                <div style={{ fontSize: '1.125rem', fontWeight: 800, color: '#6ee7b7', fontFamily: 'var(--font-display)' }}>
                  +{formatNumber(coinFlowData.totalEarned)}
                </div>
              </div>

              <div
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <ArrowDownRight size={14} color="#fca5a5" />
                  <span style={{ fontSize: '0.6875rem', fontWeight: 700, color: '#fca5a5', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Jami chiqim
                  </span>
                </div>
                <div style={{ fontSize: '1.125rem', fontWeight: 800, color: '#fca5a5', fontFamily: 'var(--font-display)' }}>
                  −{formatNumber(coinFlowData.totalSpent)}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              {coinFlowData.positive.map((item, i) => {
                const max = Math.max(...coinFlowData.positive.map((p) => p.value));
                const pct = Math.round((item.value / max) * 100);
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.06 }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '6px',
                      }}
                    >
                      <span style={{ fontSize: '0.8125rem', color: '#cbd5e1', fontWeight: 600 }}>
                        {item.label}
                      </span>
                      <span
                        style={{
                          fontSize: '0.8125rem',
                          fontWeight: 700,
                          color: item.color,
                          fontFamily: 'var(--font-display)',
                        }}
                      >
                        +{formatNumber(item.value)}
                      </span>
                    </div>
                    <div
                      style={{
                        height: '6px',
                        borderRadius: '999px',
                        background: 'rgba(148, 163, 184, 0.12)',
                        overflow: 'hidden',
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.9, delay: 0.2 + i * 0.08 }}
                        style={{
                          height: '100%',
                          borderRadius: '999px',
                          background: `linear-gradient(90deg, ${item.color}, ${item.color}88)`,
                        }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div
              style={{
                marginTop: '18px',
                padding: '14px 16px',
                borderRadius: '12px',
                background:
                  coinFlowData.netFlow >= 0
                    ? 'rgba(16, 185, 129, 0.1)'
                    : 'rgba(239, 68, 68, 0.1)',
                border: `1px solid ${coinFlowData.netFlow >= 0 ? 'rgba(16, 185, 129, 0.35)' : 'rgba(239, 68, 68, 0.35)'}`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#94a3b8' }}>
                  Sof balans
                </span>
                <span
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: 800,
                    color: coinFlowData.netFlow >= 0 ? '#6ee7b7' : '#fca5a5',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  {coinFlowData.netFlow >= 0 ? '+' : ''}
                  {formatNumber(coinFlowData.netFlow)}
                </span>
              </div>
            </div>
          </Card>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '20px',
          }}
        >
          <Card padding="24px" animate={false}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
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
                <Award size={18} />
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
                  Eng yaxshi o'quvchilar
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  O'rtacha ball bo'yicha TOP 5
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {topPerformers.map((student, i) => (
                <motion.div
                  key={student.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.06 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '11px 13px',
                    borderRadius: '12px',
                    background: 'rgba(21, 27, 46, 0.55)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                  }}
                >
                  <div
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '9px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background:
                        i === 0
                          ? 'rgba(251, 191, 36, 0.22)'
                          : i === 1
                          ? 'rgba(203, 213, 225, 0.18)'
                          : i === 2
                          ? 'rgba(249, 115, 22, 0.2)'
                          : 'rgba(148, 163, 184, 0.12)',
                      color: i === 0 ? '#fcd34d' : i === 1 ? '#e2e8f0' : i === 2 ? '#fdba74' : '#94a3b8',
                      fontSize: '0.875rem',
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`}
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
                      {student.className} • {student.branch}
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: '0.9375rem',
                      fontWeight: 800,
                      color: '#6ee7b7',
                      fontFamily: 'var(--font-display)',
                      flexShrink: 0,
                    }}
                  >
                    {student.averageScore}%
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>

          <Card padding="24px" animate={false}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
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
                <Coins size={18} />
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
                  Coin bo'yicha TOP 5
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  Eng ko'p coin to'plagan o'quvchilar
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {topByCoins.map((student, i) => {
                const max = topByCoins[0].coins;
                const pct = Math.round((student.coins / max) * 100);
                return (
                  <motion.div
                    key={student.id}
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
                        gap: '10px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, flex: 1 }}>
                        <span
                          style={{
                            fontSize: '0.8125rem',
                            fontWeight: 700,
                            color: '#94a3b8',
                            minWidth: '24px',
                          }}
                        >
                          #{i + 1}
                        </span>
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
                          {student.fullName}
                        </span>
                      </div>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.8125rem',
                          fontWeight: 800,
                          color: '#fcd34d',
                          fontFamily: 'var(--font-display)',
                          flexShrink: 0,
                        }}
                      >
                        <Coins size={12} />
                        {formatNumber(student.coins)}
                      </span>
                    </div>
                    <div
                      style={{
                        height: '6px',
                        borderRadius: '999px',
                        background: 'rgba(148, 163, 184, 0.12)',
                        overflow: 'hidden',
                      }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.9, delay: 0.15 + i * 0.05 }}
                        style={{
                          height: '100%',
                          borderRadius: '999px',
                          background:
                            i === 0
                              ? 'linear-gradient(90deg, #fbbf24, #f59e0b)'
                              : 'linear-gradient(90deg, #6366f1, #06b6d4)',
                          boxShadow: i === 0 ? '0 0 12px rgba(251, 191, 36, 0.6)' : 'none',
                        }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Card>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: '20px',
          }}
        >
          <Card padding="24px" animate={false}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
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
                <GraduationCap size={18} />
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
                  Davomat taqsimoti
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  O'quvchilar davomati darajasi
                </p>
              </div>
            </div>

            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart
                  data={attendanceData}
                  innerRadius="35%"
                  outerRadius="90%"
                  startAngle={90}
                  endAngle={-270}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={12}
                    background={{ fill: 'rgba(148, 163, 184, 0.1)' }}
                  >
                    {attendanceData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </RadialBar>
                  <Tooltip content={<CustomTooltip />} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
              {attendanceData.map((item) => (
                <div
                  key={item.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '10px',
                    padding: '9px 11px',
                    borderRadius: '10px',
                    background: 'rgba(21, 27, 46, 0.55)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        background: item.color,
                        boxShadow: `0 0 8px ${item.color}`,
                      }}
                    />
                    <span style={{ fontSize: '0.8125rem', color: '#cbd5e1', fontWeight: 600 }}>
                      {item.name}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 800,
                      color: item.color,
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {item.value} ta
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card padding="24px" animate={false}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(99, 102, 241, 0.16)',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  color: '#a5b4fc',
                }}
              >
                <TrendingUp size={18} />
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
                  Oylik o'sish dinamikasi
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                  O'quvchilar va coinlar trendi
                </p>
              </div>
            </div>

            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={MONTHLY_GROWTH} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="4 6" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="#64748b"
                    tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                    axisLine={{ stroke: 'rgba(148, 163, 184, 0.15)' }}
                    tickLine={false}
                  />
                  <YAxis
                    stroke="#64748b"
                    tick={{ fill: '#94a3b8', fontSize: 11, fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="students"
                    name="O'quvchilar"
                    stroke="#6366f1"
                    strokeWidth={3}
                    dot={{ fill: '#6366f1', strokeWidth: 2, r: 4, stroke: '#0a0e1a' }}
                    activeDot={{ r: 6, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <Card padding="24px" animate={false}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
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
              <Zap size={18} />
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
                Eng ko'p tugatilgan 5 ta dars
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
                      marginBottom: '8px',
                      gap: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1 }}>
                      <div
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '9px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: `${lesson.categoryColor}22`,
                          border: `1px solid ${lesson.categoryColor}55`,
                          color: lesson.categoryColor,
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          flexShrink: 0,
                        }}
                      >
                        {i + 1}
                      </div>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div
                          style={{
                            fontSize: '0.875rem',
                            fontWeight: 700,
                            color: '#f1f5f9',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                          }}
                        >
                          {lesson.name}
                        </div>
                        <div style={{ fontSize: '0.6875rem', color: '#64748b' }}>
                          {lesson.category}
                        </div>
                      </div>
                    </div>
                    <span
                      style={{
                        fontSize: '0.875rem',
                        fontWeight: 800,
                        color: lesson.categoryColor,
                        fontFamily: 'var(--font-display)',
                        flexShrink: 0,
                      }}
                    >
                      {lesson.completions} marta
                    </span>
                  </div>
                  <div
                    style={{
                      height: '6px',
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

        <Card padding="24px" animate={false}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(16, 185, 129, 0.16)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                color: '#6ee7b7',
              }}
            >
              <Layers size={18} />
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
                Haftalik ko'rsatkichlar
              </h3>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                7 kunlik jami statistika
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '12px',
            }}
          >
            {WEEKLY_ACTIVITY.map((day, i) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                style={{
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'rgba(21, 27, 46, 0.6)',
                  border: '1px solid rgba(148, 163, 184, 0.12)',
                }}
              >
                <div
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 800,
                    color: '#a5b4fc',
                    fontFamily: 'var(--font-display)',
                    marginBottom: '10px',
                  }}
                >
                  {day.day}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Darslar</span>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#67e8f9' }}>
                      {day.lessons}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Coinlar</span>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#fcd34d' }}>
                      {formatNumber(day.coins)}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Faol</span>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#6ee7b7' }}>
                      {day.active}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>
    </PageTransition>
  );
};

export default Statistics;