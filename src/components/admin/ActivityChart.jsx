import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { WEEKLY_ACTIVITY } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) return null;

  const data = payload[0].payload;

  return (
    <div
      style={{
        background: 'rgba(17, 23, 38, 0.98)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(6, 182, 212, 0.4)',
        borderRadius: '12px',
        padding: '12px 14px',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)',
        minWidth: '170px',
      }}
    >
      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#cbd5e1', marginBottom: '10px', letterSpacing: '0.04em' }}>
        {label} kuni
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>Darslar</span>
          <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#67e8f9', fontFamily: 'var(--font-display)' }}>
            {data.lessons}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>Coinlar</span>
          <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fcd34d', fontFamily: 'var(--font-display)' }}>
            {data.coins.toLocaleString('uz-UZ')}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>Faol o'quvchilar</span>
          <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#a5b4fc', fontFamily: 'var(--font-display)' }}>
            {data.active}
          </span>
        </div>
      </div>
    </div>
  );
};

const BAR_COLORS = ['#6366f1', '#8b5cf6', '#a855f7', '#06b6d4', '#0ea5e9', '#10b981', '#f59e0b'];

const ActivityChart = ({ height = 300 }) => {
  const totalLessons = WEEKLY_ACTIVITY.reduce((sum, d) => sum + d.lessons, 0);
  const totalCoins = WEEKLY_ACTIVITY.reduce((sum, d) => sum + d.coins, 0);
  const avgActive = Math.round(
    WEEKLY_ACTIVITY.reduce((sum, d) => sum + d.active, 0) / WEEKLY_ACTIVITY.length
  );
  const maxLessons = Math.max(...WEEKLY_ACTIVITY.map((d) => d.lessons));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      style={{
        padding: '24px',
        borderRadius: '22px',
        background: 'rgba(21, 27, 46, 0.72)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        border: '1px solid rgba(148, 163, 184, 0.14)',
        boxShadow: '0 10px 32px rgba(0, 0, 0, 0.32)',
        display: 'flex',
        flexDirection: 'column',
        gap: '18px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '14px', flexWrap: 'wrap' }}>
        <div>
          <h3
            style={{
              fontSize: '1.125rem',
              fontWeight: 700,
              color: '#f1f5f9',
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.01em',
              marginBottom: '4px',
            }}
          >
            Haftalik faollik
          </h3>
          <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
            Oxirgi 7 kun davomida o'quvchilar faolligi
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        <div
          style={{
            padding: '12px 14px',
            borderRadius: '12px',
            background: 'rgba(6, 182, 212, 0.1)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
          }}
        >
          <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
            Jami darslar
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#67e8f9', fontFamily: 'var(--font-display)' }}>
            {totalLessons}
          </div>
        </div>

        <div
          style={{
            padding: '12px 14px',
            borderRadius: '12px',
            background: 'rgba(251, 191, 36, 0.1)',
            border: '1px solid rgba(251, 191, 36, 0.3)',
          }}
        >
          <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
            Jami coinlar
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fcd34d', fontFamily: 'var(--font-display)' }}>
            {totalCoins.toLocaleString('uz-UZ')}
          </div>
        </div>

        <div
          style={{
            padding: '12px 14px',
            borderRadius: '12px',
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
          }}
        >
          <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
            O'rtacha faol
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#a5b4fc', fontFamily: 'var(--font-display)' }}>
            {avgActive}
          </div>
        </div>
      </div>

      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={WEEKLY_ACTIVITY} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barCategoryGap="28%">
            <CartesianGrid strokeDasharray="4 6" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />

            <XAxis
              dataKey="day"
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

            <Bar dataKey="lessons" radius={[8, 8, 0, 0]}>
              {WEEKLY_ACTIVITY.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={BAR_COLORS[index % BAR_COLORS.length]}
                  opacity={entry.lessons === maxLessons ? 1 : 0.85}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default ActivityChart;