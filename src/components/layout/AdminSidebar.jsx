import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  BookOpen,
  ShoppingBag,
  Bell,
  LogOut,
  Menu,
  X,
  Shield,
  ChevronLeft,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { ADMIN_SIDEBAR_ITEMS } from '../../utils/constants';

const ICONS = {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  BookOpen,
  ShoppingBag,
  Bell,
};

const AdminSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/');

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const sidebarContent = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        padding: collapsed ? '20px 12px' : '20px 16px',
        gap: '8px',
      }}
    >
      <motion.div
        onClick={() => navigate('/admin/dashboard')}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px',
          borderRadius: '14px',
          background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.16) 0%, rgba(139, 92, 246, 0.1) 100%)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
          cursor: 'pointer',
          marginBottom: '8px',
        }}
      >
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '11px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '1.125rem',
            fontFamily: 'var(--font-display)',
            flexShrink: 0,
            boxShadow: '0 6px 18px rgba(99, 102, 241, 0.4)',
          }}
        >
          U
        </div>
        {!collapsed && (
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15, minWidth: 0 }}>
            <span
              style={{
                fontSize: '0.9375rem',
                fontWeight: 800,
                color: '#f1f5f9',
                fontFamily: 'var(--font-display)',
                letterSpacing: '0.04em',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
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
              ADMIN PANEL
            </span>
          </div>
        )}
      </motion.div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          flex: 1,
          overflowY: 'auto',
          paddingRight: '2px',
        }}
        className="no-scrollbar"
      >
        {ADMIN_SIDEBAR_ITEMS.map((item, i) => {
          const IconComponent = ICONS[item.icon];
          const active = isActive(item.path);

          return (
            <motion.button
              key={item.id}
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.97 }}
              title={collapsed ? item.label : undefined}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'flex-start',
                gap: '12px',
                padding: collapsed ? '12px' : '12px 14px',
                borderRadius: '12px',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
                background: active
                  ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.22) 0%, rgba(139, 92, 246, 0.12) 100%)'
                  : 'transparent',
                color: active ? '#a5b4fc' : '#cbd5e1',
                border: active
                  ? '1px solid rgba(99, 102, 241, 0.45)'
                  : '1px solid transparent',
                transition: 'background 0.2s ease, border-color 0.2s ease',
                position: 'relative',
                textAlign: 'left',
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
              {active && (
                <motion.div
                  layoutId="sidebar-active"
                  style={{
                    position: 'absolute',
                    left: 0,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '3px',
                    height: '60%',
                    borderRadius: '999px',
                    background: 'linear-gradient(180deg, #6366f1, #06b6d4)',
                    boxShadow: '0 0 12px rgba(99, 102, 241, 0.8)',
                  }}
                />
              )}
              <IconComponent size={18} style={{ flexShrink: 0 }} />
              {!collapsed && <span>{item.label}</span>}
            </motion.button>
          );
        })}
      </div>

      <div
        style={{
          paddingTop: '12px',
          borderTop: '1px solid rgba(148, 163, 184, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
        }}
      >
        <motion.button
          onClick={handleLogout}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          title={collapsed ? 'Chiqish' : undefined}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: '10px',
            padding: collapsed ? '12px' : '11px 14px',
            borderRadius: '12px',
            background: 'rgba(239, 68, 68, 0.1)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: '#fca5a5',
            fontSize: '0.875rem',
            fontWeight: 700,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          <LogOut size={17} />
          {!collapsed && <span>Chiqish</span>}
        </motion.button>

        <button
          onClick={() => setCollapsed((v) => !v)}
          className="hide-mobile"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            padding: '9px',
            borderRadius: '10px',
            background: 'rgba(148, 163, 184, 0.08)',
            border: '1px solid rgba(148, 163, 184, 0.16)',
            color: '#94a3b8',
            fontSize: '0.75rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          <motion.span
            animate={{ rotate: collapsed ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'inline-flex' }}
          >
            <ChevronLeft size={14} />
          </motion.span>
          {!collapsed && <span>Yig\'ish</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <motion.aside
        initial={{ x: -260, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="hide-mobile"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          width: collapsed ? '84px' : '260px',
          zIndex: 150,
          background: 'rgba(13, 18, 32, 0.97)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(148, 163, 184, 0.12)',
          transition: 'width 0.3s ease',
          overflow: 'hidden',
        }}
      >
        {sidebarContent}
      </motion.aside>

      <button
        onClick={() => setMobileOpen(true)}
        className="hide-desktop"
        style={{
          position: 'fixed',
          top: '16px',
          left: '16px',
          zIndex: 160,
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(13, 18, 32, 0.94)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(148, 163, 184, 0.2)',
          color: '#f1f5f9',
          cursor: 'pointer',
          boxShadow: '0 6px 18px rgba(0, 0, 0, 0.35)',
        }}
      >
        <Menu size={20} />
      </button>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="hide-desktop"
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 200,
                background: 'rgba(5, 8, 16, 0.7)',
                backdropFilter: 'blur(6px)',
              }}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="hide-desktop"
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                width: '260px',
                zIndex: 210,
                background: 'rgba(13, 18, 32, 0.98)',
                backdropFilter: 'blur(20px)',
                borderRight: '1px solid rgba(148, 163, 184, 0.12)',
              }}
            >
              <button
                onClick={() => setMobileOpen(false)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(148, 163, 184, 0.1)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  color: '#f1f5f9',
                  cursor: 'pointer',
                  zIndex: 2,
                }}
              >
                <X size={18} />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default AdminSidebar;