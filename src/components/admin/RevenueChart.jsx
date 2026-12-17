import { motion } from 'framer-motion';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { MONTHLY_GROWTH } from '../../data/mockData';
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
      <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#cbd5e1', marginBottom: '8px', letterSpacing: '0.04em' }}>
        {label}
      </div>
      {payload.map((entry, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: i === payload.length - 1 ? 0 : '6px',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: '#94a3b8' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: entry.color }} />
            {entry.dataKey === 'students' ? 'O\'quvchilar' : 'Coinlar'}
          </span>
          <span style={{ fontSize: '0.875rem', fontWeight: 700, color: entry.color, fontFamily: 'var(--font-display)' }}>
            {formatNumber(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
};

const RevenueChart = ({ height = 320 }) => {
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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14px', flexWrap: 'wrap' }}>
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
            Yillik o'sish dinamikasi
          </h3>
          <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
            O'quvchilar soni va coin aylanmasi
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: '#a5b4fc', fontWeight: 600 }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#6366f1' }} />
            O'quvchilar
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.8125rem', color: '#67e8f9', fontWeight: 600 }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: '#06b6d4' }} />
            Coinlar
          </div>
        </div>
      </div>

      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={MONTHLY_GROWTH} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="studentsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="coinsGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="4 6" stroke="rgba(148, 163, 184, 0.1)" vertical={false} />

            <XAxis
              dataKey="month"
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
              tickFormatter={(v) => formatNumber(v)}
            />

            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(99, 102, 241, 0.4)', strokeWidth: 1 }} />

            <Area
              type="monotone"
              dataKey="coins"
              stroke="#06b6d4"
              strokeWidth={2.5}
              fill="url(#coinsGradient)"
              dot={{ fill: '#06b6d4', strokeWidth: 2, r: 3, stroke: '#0a0e1a' }}
              activeDot={{ r: 6, fill: '#06b6d4', stroke: '#ffffff', strokeWidth: 2 }}
            />

            <Area
              type="monotone"
              dataKey="students"
              stroke="#6366f1"
              strokeWidth={2.5}
              fill="url(#studentsGradient)"
              dot={{ fill: '#6366f1', strokeWidth: 2, r: 3, stroke: '#0a0e1a' }}
              activeDot={{ r: 6, fill: '#6366f1', stroke: '#ffffff', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default RevenueChart;