import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Shield,
  ArrowRight,
  Sparkles,
  BookOpen,
  Coins,
  Trophy,
  Users,
  BarChart3,
  Zap,
} from 'lucide-react';

const RoleSelect = () => {
  const navigate = useNavigate();

  const features = [
    { icon: BookOpen, label: '40+ dars', color: '#6366f1' },
    { icon: Coins, label: 'Coin tizimi', color: '#fbbf24' },
    { icon: Trophy, label: 'Reyting', color: '#06b6d4' },
    { icon: Users, label: '248 o\'quvchi', color: '#8b5cf6' },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 20px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          left: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.22) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '1080px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '40px',
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '18px',
            textAlign: 'center',
          }}
        >
          <motion.div
            animate={{ float: [0, -6, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '999px',
              background: 'rgba(99, 102, 241, 0.14)',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              color: '#a5b4fc',
              fontSize: '0.8125rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
            }}
          >
            <Sparkles size={14} />
            ZAMONAVIY IT TA'LIM PLATFORMASI
          </motion.div>

          <h1
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              background: 'linear-gradient(135deg, #f1f5f9 0%, #a5b4fc 50%, #67e8f9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            UNIVERSAL IT Academy
          </h1>

          <p
            style={{
              fontSize: '1.0625rem',
              color: '#94a3b8',
              maxWidth: '560px',
              lineHeight: 1.6,
            }}
          >
            O'zingizga mos bo'lgan rolni tanlang va o'quv safaringizni boshlang
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
            width: '100%',
            maxWidth: '820px',
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/student/login')}
            style={{
              position: 'relative',
              padding: '32px',
              borderRadius: '26px',
              background: 'linear-gradient(160deg, rgba(99, 102, 241, 0.18) 0%, rgba(139, 92, 246, 0.08) 40%, rgba(21, 27, 46, 0.85) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35), 0 0 32px rgba(99, 102, 241, 0.18)',
              cursor: 'pointer',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.45), 0 0 48px rgba(99, 102, 241, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.35), 0 0 32px rgba(99, 102, 241, 0.18)';
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-30%',
                right: '-20%',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(99, 102, 241, 0.35) 0%, transparent 70%)',
                filter: 'blur(24px)',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                color: '#ffffff',
                boxShadow: '0 12px 32px rgba(99, 102, 241, 0.45)',
                position: 'relative',
              }}
            >
              <GraduationCap size={32} />
            </div>

            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <h2
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: '#f1f5f9',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  O'quvchi
                </h2>
                <span
                  style={{
                    padding: '3px 9px',
                    borderRadius: '999px',
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    background: 'rgba(99, 102, 241, 0.22)',
                    color: '#a5b4fc',
                    border: '1px solid rgba(99, 102, 241, 0.45)',
                  }}
                >
                  Student
                </span>
              </div>
              <p style={{ fontSize: '0.9375rem', color: '#94a3b8', lineHeight: 1.6 }}>
                Darslarni o'rganing, vazifalarni bajaring, coin yig'ing va sovg'alarga almashtiring
              </p>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '14px 20px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                color: '#ffffff',
                fontSize: '0.9375rem',
                fontWeight: 700,
                boxShadow: '0 8px 24px rgba(99, 102, 241, 0.4)',
                marginTop: 'auto',
                position: 'relative',
              }}
            >
              Kirish
              <ArrowRight size={18} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/admin/login')}
            style={{
              position: 'relative',
              padding: '32px',
              borderRadius: '26px',
              background: 'linear-gradient(160deg, rgba(139, 92, 246, 0.18) 0%, rgba(6, 182, 212, 0.08) 40%, rgba(21, 27, 46, 0.85) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(139, 92, 246, 0.4)',
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35), 0 0 32px rgba(139, 92, 246, 0.18)',
              cursor: 'pointer',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              transition: 'box-shadow 0.25s ease, border-color 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.45), 0 0 48px rgba(139, 92, 246, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.35), 0 0 32px rgba(139, 92, 246, 0.18)';
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-30%',
                right: '-20%',
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, transparent 70%)',
                filter: 'blur(24px)',
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                width: '68px',
                height: '68px',
                borderRadius: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
                color: '#ffffff',
                boxShadow: '0 12px 32px rgba(139, 92, 246, 0.45)',
                position: 'relative',
              }}
            >
              <Shield size={32} />
            </div>

            <div style={{ position: 'relative' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <h2
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: '#f1f5f9',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  Admin
                </h2>
                <span
                  style={{
                    padding: '3px 9px',
                    borderRadius: '999px',
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    background: 'rgba(139, 92, 246, 0.22)',
                    color: '#c4b5fd',
                    border: '1px solid rgba(139, 92, 246, 0.45)',
                  }}
                >
                  Administrator
                </span>
              </div>
              <p style={{ fontSize: '0.9375rem', color: '#94a3b8', lineHeight: 1.6 }}>
                O'quvchilarni boshqaring, statistikani kuzatib boring va tizimni sozlang
              </p>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '14px 20px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
                color: '#ffffff',
                fontSize: '0.9375rem',
                fontWeight: 700,
                boxShadow: '0 8px 24px rgba(139, 92, 246, 0.4)',
                marginTop: 'auto',
                position: 'relative',
              }}
            >
              Kirish
              <ArrowRight size={18} />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '12px',
          }}
        >
          {features.map((f, i) => {
            const IconComponent = f.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.08 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 14px',
                  borderRadius: '12px',
                  background: 'rgba(21, 27, 46, 0.6)',
                  border: '1px solid rgba(148, 163, 184, 0.14)',
                  color: '#cbd5e1',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                }}
              >
                <IconComponent size={15} color={f.color} />
                {f.label}
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default RoleSelect;