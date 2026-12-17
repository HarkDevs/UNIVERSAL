import { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bell, Search, Shield, LogOut } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import { useAuth } from '../../hooks/useAuth';
import { ADMIN_SIDEBAR_ITEMS } from '../../utils/constants';
import { RECENT_ACTIVITY } from '../../data/mockData';
import { formatRelativeTime } from '../../utils/helpers';

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    const checkWidth = () => {
      const isCollapsed = document.querySelector('aside')?.style.width === '84px';
      setSidebarWidth(isCollapsed ? 84 : 260);
    };
    const interval = setInterval(checkWidth, 300);
    return () => clearInterval(interval);
  }, []);

  const currentItem = ADMIN_SIDEBAR_ITEMS.find(
    (item) => location.pathname === item.path || location.pathname.startsWith(item.path + '/')
  );

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <AdminSidebar />

      <div
        className="admin-content"
        style={{
          marginLeft: '260px',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          transition: 'margin-left 0.3s ease',
        }}
      >
        <motion.header
          initial={{ y: -60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35 }}
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 100,
            height: '72px',
            background: 'rgba(10, 14, 26, 0.85)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 28px',
            gap: '20px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <div
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.18) 0%, rgba(139, 92, 246, 0.1) 100%)',
                border: '1px solid rgba(99, 102, 241, 0.4)',
                color: '#a5b4fc',
              }}
            >
              <Shield size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, letterSpacing: '0.04em' }}>
                Admin panel
              </div>
              <h1
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.01em',
                }}
              >
                {currentItem?.label || 'Boshqaruv'}
              </h1>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              className="hide-mobile"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '9px 14px',
                borderRadius: '12px',
                background: 'rgba(21, 27, 46, 0.75)',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                minWidth: '240px',
              }}
            >
              <Search size={16} color="#64748b" />
              <input
                placeholder="Qidirish..."
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#f1f5f9',
                  fontSize: '0.875rem',
                  width: '100%',
                }}
              />
            </div>

            <div style={{ position: 'relative' }}>
              <motion.button
                onClick={() => setNotifOpen((v) => !v)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(21, 27, 46, 0.75)',
                  border: '1px solid rgba(148, 163, 184, 0.16)',
                  color: '#cbd5e1',
                  cursor: 'pointer',
                  position: 'relative',
                }}
              >
                <Bell size={18} />
                <span
                  style={{
                    position: 'absolute',
                    top: '8px',
                    right: '8px',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#ef4444',
                    boxShadow: '0 0 8px #ef4444',
                  }}
                />
              </motion.button>

              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    position: 'absolute',
                    top: '52px',
                    right: 0,
                    width: '320px',
                    maxHeight: '400px',
                    overflowY: 'auto',
                    background: 'rgba(17, 23, 38, 0.98)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    borderRadius: '16px',
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.5)',
                    padding: '14px',
                    zIndex: 200,
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: '#94a3b8',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginBottom: '10px',
                      paddingLeft: '6px',
                    }}
                  >
                    So'nggi faoliyat
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {RECENT_ACTIVITY.slice(0, 5).map((a) => (
                      <div
                        key={a.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '10px',
                          borderRadius: '10px',
                          background: 'rgba(21, 27, 46, 0.6)',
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
                          <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: '#f1f5f9', marginBottom: '2px' }}>
                            {a.student}
                          </div>
                          <div style={{ fontSize: '0.6875rem', color: '#94a3b8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {a.action}
                          </div>
                        </div>
                        <div style={{ fontSize: '0.6875rem', color: '#64748b', flexShrink: 0 }}>
                          {a.time}
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            <motion.button
              onClick={handleLogout}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              title="Chiqish"
              style={{
                width: '42px',
                height: '42px',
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
              <LogOut size={18} />
            </motion.button>
          </div>
        </motion.header>

        <main style={{ flex: 1, padding: '28px', width: '100%' }}>
          <Outlet />
        </main>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .admin-content {
            margin-left: 0 !important;
            padding-top: 68px;
          }
        }
      `}</style>
    </div>
  );
};

export default AdminLayout;