import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  BookOpen,
  ShoppingBag,
  User,
  Info,
  Coins,
  Shield,
  Menu,
  X,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useCoins } from '../../hooks/useCoins';
import { formatCoin } from '../../utils/helpers';
import { STUDENT_NAV_ITEMS } from '../../utils/constants';

const ICONS = { Home, BookOpen, ShoppingBag, User, Info };

const StudentNavbar = ({ onAdminClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { profile, logout } = useAuth();
  const { coins } = useCoins();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 200,
          height: '72px',
          background: scrolled
            ? 'rgba(10, 14, 26, 0.92)'
            : 'rgba(10, 14, 26, 0.72)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
          transition: 'background 0.25s ease',
        }}
      >
        <div
          className="container"
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <motion.div
            onClick={() => navigate('/student/home')}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              flexShrink: 0,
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
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
                color: '#ffffff',
                fontWeight: 800,
                fontSize: '1.125rem',
                fontFamily: 'var(--font-display)',
                boxShadow: '0 6px 18px rgba(99, 102, 241, 0.4)',
              }}
            >
              U
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
              <span
                style={{
                  fontSize: '1rem',
                  fontWeight: 800,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '0.04em',
                }}
              >
                UNIVERSAL
              </span>
              <span
                style={{
                  fontSize: '0.6875rem',
                  color: '#94a3b8',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                }}
              >
                IT ACADEMY
              </span>
            </div>
          </motion.div>

          <nav
            className="hide-mobile"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              flex: 1,
              justifyContent: 'center',
            }}
          >
            {STUDENT_NAV_ITEMS.map((item) => {
              const IconComponent = ICONS[item.icon];
              const active = isActive(item.path);
              return (
                <motion.button
                  key={item.id}
                  onClick={() => navigate(item.path)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: active
                      ? 'rgba(99, 102, 241, 0.16)'
                      : 'transparent',
                    color: active ? '#a5b4fc' : '#cbd5e1',
                    border: active
                      ? '1px solid rgba(99, 102, 241, 0.35)'
                      : '1px solid transparent',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    if (!active) {
                      e.currentTarget.style.background = 'rgba(148, 163, 184, 0.08)';
                      e.currentTarget.style.color = '#f1f5f9';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!active) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#cbd5e1';
                    }
                  }}
                >
                  <IconComponent size={16} />
                  {item.label}
                </motion.button>
              );
            })}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.16) 0%, rgba(245, 158, 11, 0.1) 100%)',
                border: '1px solid rgba(251, 191, 36, 0.4)',
                color: '#fcd34d',
                fontSize: '0.875rem',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                boxShadow: '0 4px 16px rgba(251, 191, 36, 0.15)',
                whiteSpace: 'nowrap',
              }}
              className="hide-mobile"
            >
              <Coins size={16} />
              {formatCoin(coins)}
            </motion.div>

            <motion.button
              onClick={onAdminClick}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              className="hide-mobile"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '12px',
                background: 'rgba(139, 92, 246, 0.14)',
                border: '1px solid rgba(139, 92, 246, 0.4)',
                color: '#c4b5fd',
                fontSize: '0.8125rem',
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap',
              }}
            >
              <Shield size={15} />
              Admin panel
            </motion.button>

            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              title="Chiqish"
              className="hide-mobile"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                color: '#fca5a5',
                cursor: 'pointer',
              }}
            >
              <LogOut size={16} />
            </motion.button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="hide-desktop"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(148, 163, 184, 0.1)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
                color: '#f1f5f9',
                cursor: 'pointer',
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            style={{
              position: 'sticky',
              top: '72px',
              zIndex: 199,
              background: 'rgba(10, 14, 26, 0.97)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {STUDENT_NAV_ITEMS.map((item) => {
                const IconComponent = ICONS[item.icon];
                const active = isActive(item.path);
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.path)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      fontSize: '0.9375rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: active ? 'rgba(99, 102, 241, 0.16)' : 'transparent',
                      color: active ? '#a5b4fc' : '#cbd5e1',
                      border: active ? '1px solid rgba(99, 102, 241, 0.35)' : '1px solid transparent',
                      textAlign: 'left',
                    }}
                  >
                    <IconComponent size={18} />
                    {item.label}
                  </button>
                );
              })}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  marginTop: '10px',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(148, 163, 184, 0.12)',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.16), rgba(245, 158, 11, 0.1))',
                    border: '1px solid rgba(251, 191, 36, 0.4)',
                    color: '#fcd34d',
                    fontSize: '0.875rem',
                    fontWeight: 800,
                  }}
                >
                  <Coins size={16} />
                  {formatCoin(coins)}
                </div>

                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onAdminClick?.();
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '12px',
                    background: 'rgba(139, 92, 246, 0.14)',
                    border: '1px solid rgba(139, 92, 246, 0.4)',
                    color: '#c4b5fd',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  <Shield size={15} />
                  Admin panel
                </button>
              </div>

              <button
                onClick={handleLogout}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '12px 14px',
                  marginTop: '6px',
                  borderRadius: '12px',
                  background: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.35)',
                  color: '#fca5a5',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                <LogOut size={16} />
                Chiqish
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default StudentNavbar;