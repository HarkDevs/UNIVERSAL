import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User,
  Lock,
  ArrowLeft,
  Shield,
  Sparkles,
  Users,
  BarChart3,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../../components/common/Toast';
import { ADMIN_CREDENTIALS } from '../../utils/constants';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { loginAdmin } = useAuth();
  const toast = useToast();

  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleLoginChange = (e) => {
    setLogin(e.target.value);
    if (errors.login) {
      setErrors((prev) => ({ ...prev, login: '' }));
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
      const result = loginAdmin(login, password);
      setLoading(false);

      if (result.success) {
        toast.success('Admin panelga xush kelibsiz!');
        navigate('/admin/dashboard');
      } else {
        setErrors(result.errors || {});
        toast.error('Login yoki parol noto\'g\'ri');
      }
    }, 600);
  };

  const fillDemo = () => {
    setLogin(ADMIN_CREDENTIALS.login);
    setPassword(ADMIN_CREDENTIALS.password);
    setErrors({});
  };

  const highlights = [
    { icon: Users, text: 'O\'quvchilarni boshqarish', color: '#8b5cf6' },
    { icon: BarChart3, text: 'Chuqur statistika va grafiklar', color: '#06b6d4' },
    { icon: Settings, text: 'Tizimni to\'liq sozlash', color: '#fbbf24' },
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
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.24) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-10%',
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
            background: 'linear-gradient(160deg, rgba(139, 92, 246, 0.18) 0%, rgba(6, 182, 212, 0.08) 40%, rgba(21, 27, 46, 0.85) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(139, 92, 246, 0.35)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35), 0 0 32px rgba(139, 92, 246, 0.15)',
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
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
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
              background: 'rgba(139, 92, 246, 0.18)',
              border: '1px solid rgba(139, 92, 246, 0.4)',
              color: '#c4b5fd',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              alignSelf: 'flex-start',
              position: 'relative',
            }}
          >
            <Sparkles size={13} />
            ADMIN PANEL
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
                background: 'linear-gradient(135deg, #f1f5f9 0%, #c4b5fd 50%, #67e8f9 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              UNIVERSAL Admin
            </h1>
            <p style={{ fontSize: '0.9375rem', color: '#94a3b8', lineHeight: 1.6 }}>
              Platformani boshqarish uchun administrator huquqi bilan kiring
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
                background: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
                color: '#ffffff',
                boxShadow: '0 10px 28px rgba(139, 92, 246, 0.4)',
                flexShrink: 0,
              }}
            >
              <Shield size={26} />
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
                Admin kirish
              </h2>
              <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                Login va parolingizni kiriting
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <Input
              label="Login"
              name="adminLogin"
              value={login}
              onChange={handleLoginChange}
              placeholder="onlyadmin"
              icon={User}
              error={errors.login || ''}
              autoComplete="username"
              size="md"
            />

            <Input
              label="Parol"
              name="adminPassword"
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
              leftIcon={ShieldCheck}
            >
              Admin panelga kirish
            </Button>

            <div
              onClick={fillDemo}
              style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(139, 92, 246, 0.1)',
                border: '1px dashed rgba(139, 92, 246, 0.4)',
                cursor: 'pointer',
                transition: 'background 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(139, 92, 246, 0.16)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(139, 92, 246, 0.1)';
              }}
            >
              <div
                style={{
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  color: '#c4b5fd',
                  marginBottom: '4px',
                }}
              >
                Demo ma'lumotlar (bosib to'ldirish uchun)
              </div>
              <div style={{ fontSize: '0.8125rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                <div>👤 {ADMIN_CREDENTIALS.login}</div>
                <div>🔒 {ADMIN_CREDENTIALS.password}</div>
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

export default AdminLogin;