import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Lock, ArrowLeft, GraduationCap, Sparkles, BookOpen, Coins, Trophy } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../components/common/Toast';
import { formatPhoneInput } from '../../utils/validators';
import { STUDENT_CREDENTIALS } from '../../utils/constants';

const StudentLogin = () => {
  const navigate = useNavigate();
  const { loginStudent } = useAuth();
  const toast = useToast();

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneInput(e.target.value);
    setPhone(formatted);
    if (errors.phone) {
      setErrors((prev) => ({ ...prev, phone: '' }));
    }
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    setTimeout(() => {
      const result = loginStudent(phone, password);
      setLoading(false);

      if (result.success) {
        toast.success('Xush kelibsiz!');
        navigate('/student/home');
      } else {
        setErrors(result.errors || {});
        toast.error('Kirish ma\'lumotlari noto\'g\'ri');
      }
    }, 600);
  };

  const fillDemo = () => {
    setPhone('+998 67 000 00 00');
    setPassword('0000');
    setErrors({});
  };

  const highlights = [
    { icon: BookOpen, text: '40+ sifatli dars', color: '#6366f1' },
    { icon: Coins, text: 'Coin tizimi va sovg\'alar', color: '#fbbf24' },
    { icon: Trophy, text: 'Reyting va yutuqlar', color: '#06b6d4' },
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
        transition={{ duration: 0.5, ease: 'easeOut' }}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '980px',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
          gap: '32px',
          alignItems: 'stretch',
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hide-mobile"
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: '24px',
            padding: '36px',
            borderRadius: '26px',
            background: 'linear-gradient(160deg, rgba(99, 102, 241, 0.18) 0%, rgba(139, 92, 246, 0.08) 40%, rgba(21, 27, 46, 0.85) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35), 0 0 32px rgba(99, 102, 241, 0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-25%',
              right: '-15%',
              width: '240px',
              height: '240px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%)',
              filter: 'blur(28px)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 14px',
              borderRadius: '999px',
              background: 'rgba(99, 102, 241, 0.18)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              color: '#a5b4fc',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              alignSelf: 'flex-start',
              position: 'relative',
            }}
          >
            <Sparkles size={13} />
            O'QUVCHI KIRISHI
          </div>

          <div style={{ position: 'relative' }}>
            <h1
              style={{
                fontSize: '2rem',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                marginBottom: '14px',
                background: 'linear-gradient(135deg, #f1f5f9 0%, #a5b4fc 50%, #67e8f9 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              UNIVERSAL IT Academy
            </h1>
            <p style={{ fontSize: '0.9375rem', color: '#94a3b8', lineHeight: 1.6 }}>
              O'quv safaringizni davom ettiring va yangi bilimlar oling
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', position: 'relative' }}>
            {highlights.map((h, i) => {
              const IconComponent = h.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: 'rgba(21, 27, 46, 0.55)',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: `${h.color}22`,
                      border: `1px solid ${h.color}55`,
                      color: h.color,
                      flexShrink: 0,
                    }}
                  >
                    <IconComponent size={17} />
                  </div>
                  <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#e2e8f0' }}>
                    {h.text}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{
            padding: '32px',
            borderRadius: '26px',
            background: 'rgba(21, 27, 46, 0.85)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(148, 163, 184, 0.18)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: '22px',
          }}
        >
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: '#94a3b8',
              alignSelf: 'flex-start',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#cbd5e1')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
          >
            <ArrowLeft size={15} />
            Orqaga
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                color: '#ffffff',
                boxShadow: '0 10px 28px rgba(99, 102, 241, 0.4)',
                flexShrink: 0,
              }}
            >
              <GraduationCap size={26} />
            </div>
            <div>
              <h2
                style={{
                  fontSize: '1.375rem',
                  fontWeight: 800,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.02em',
                  marginBottom: '3px',
                }}
              >
                Tizimga kirish
              </h2>
              <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                Telefon raqam va parolingizni kiriting
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <Input
              label="Telefon raqam"
              name="phone"
              value={phone}
              onChange={handlePhoneChange}
              placeholder="+998 67 000 00 00"
              icon={Phone}
              error={errors.phone || ''}
              autoComplete="tel"
              size="md"
            />

            <Input
              label="Parol"
              name="password"
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="••••"
              icon={Lock}
              error={errors.password || ''}
              autoComplete="current-password"
              size="md"
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={loading}
              rightIcon={GraduationCap}
            >
              Kirish
            </Button>

            <div
              onClick={fillDemo}
              style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(6, 182, 212, 0.1)',
                border: '1px dashed rgba(6, 182, 212, 0.4)',
                cursor: 'pointer',
                transition: 'background 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(6, 182, 212, 0.16)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(6, 182, 212, 0.1)';
              }}
            >
              <div
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: '#67e8f9',
                  marginBottom: '4px',
                }}
              >
                Demo ma'lumotlar (bosib to'ldirish uchun)
              </div>
              <div style={{ fontSize: '0.8125rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                <div>📞 {STUDENT_CREDENTIALS.phone.replace(/(\+998)(\d{2})(\d{3})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5')}</div>
                <div>🔒 {STUDENT_CREDENTIALS.password}</div>
              </div>
            </div>
          </form>
        </motion.div>
      </motion.div>

      <style>{`
        @media (max-width: 768px) {
          .hide-mobile {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default StudentLogin;