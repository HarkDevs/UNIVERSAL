import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Lock, User } from 'lucide-react';
import StudentNavbar from './StudentNavbar';
import Modal from '../common/Modal';
import Input from '../common/Input';
import Button from '../common/Button';
import { useAuth } from '../../hooks/useAuth';
import { useToast } from '../common/Toast';

const StudentLayout = () => {
  const navigate = useNavigate();
  const { loginAdmin } = useAuth();
  const toast = useToast();

  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    setTimeout(() => {
      const result = loginAdmin(login, password);
      setLoading(false);

      if (result.success) {
        toast.success('Admin panelga xush kelibsiz!');
        setAdminModalOpen(false);
        setLogin('');
        setPassword('');
        navigate('/admin/dashboard');
      } else {
        setErrors(result.errors || {});
        toast.error('Login yoki parol noto\'g\'ri');
      }
    }, 500);
  };

  const closeModal = () => {
    if (loading) return;
    setAdminModalOpen(false);
    setLogin('');
    setPassword('');
    setErrors({});
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--bg-primary)',
      }}
    >
      <StudentNavbar onAdminClick={() => setAdminModalOpen(true)} />

      <main
        style={{
          flex: 1,
          width: '100%',
          paddingBottom: '60px',
        }}
      >
        <Outlet />
      </main>

      <Modal
        isOpen={adminModalOpen}
        onClose={closeModal}
        title="Admin panelga kirish"
        subtitle="Faqat administratorlar uchun"
        size="sm"
      >
        <form onSubmit={handleAdminSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '14px 16px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.14) 0%, rgba(99, 102, 241, 0.1) 100%)',
              border: '1px solid rgba(139, 92, 246, 0.35)',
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
                background: 'rgba(139, 92, 246, 0.22)',
                border: '1px solid rgba(139, 92, 246, 0.5)',
                color: '#c4b5fd',
                flexShrink: 0,
              }}
            >
              <Shield size={20} />
            </div>
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f1f5f9' }}>
                Administrator huquqi
              </div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                Login va parolni kiriting
              </div>
            </div>
          </div>

          <Input
            label="Login"
            name="adminLogin"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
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
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••"
            icon={Lock}
            error={errors.password || ''}
            autoComplete="current-password"
            size="md"
          />

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '6px' }}>
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={closeModal}
              disabled={loading}
            >
              Bekor qilish
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={loading}
              leftIcon={Shield}
            >
              Kirish
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default StudentLayout;