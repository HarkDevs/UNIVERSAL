import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Settings as SettingsIcon,
  User,
  Lock,
  Bell,
  Palette,
  Shield,
  Globe,
  Database,
  Save,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertTriangle,
  Trash2,
  Download,
  Upload,
  Moon,
  Sun,
  Monitor,
  Mail,
  Phone,
  Key,
  RefreshCw,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import { useToast } from '../../components/common/Toast';
import { useCoins } from '../../hooks/useCoins';

const TABS = [
  { id: 'profile', label: 'Profil', icon: User },
  { id: 'security', label: 'Xavfsizlik', icon: Lock },
  { id: 'notifications', label: "Bildirishnomalar", icon: Bell },
  { id: 'appearance', label: "Ko'rinish", icon: Palette },
  { id: 'system', label: 'Tizim', icon: Database },
];

const Settings = () => {
  const toast = useToast();
  const { resetCoins } = useCoins();

  const [activeTab, setActiveTab] = useState('profile');
  const [confirmReset, setConfirmReset] = useState(false);

  const [profileForm, setProfileForm] = useState({
    name: 'Admin',
    email: 'admin@universal.uz',
    phone: '+998 67 000 00 00',
    bio: "UNIVERSAL IT Academy administratori",
  });

  const [passwordForm, setPasswordForm] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [notifications, setNotifications] = useState({
    newStudents: true,
    newPurchases: true,
    lowCoinAlert: true,
    weeklyReport: false,
    systemErrors: true,
    lessonCompletions: false,
  });

  const [appearance, setAppearance] = useState({
    theme: 'dark',
    accentColor: 'indigo',
    compactMode: false,
    animations: true,
  });

  const [system, setSystem] = useState({
    maintenanceMode: false,
    registrationOpen: true,
    autoApproveLessons: false,
    language: 'uz',
    timezone: 'Asia/Tashkent',
  });

  const handleSaveProfile = () => {
    if (!profileForm.name.trim() || !profileForm.email.trim()) {
      toast.error("Ism va email majburiy");
      return;
    }
    toast.success("Profil sozlamalari saqlandi");
  };

  const handleSavePassword = () => {
    if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
      toast.error("Barcha maydonlarni to'ldiring");
      return;
    }
    if (passwordForm.new.length < 4) {
      toast.error("Parol kamida 4 belgi bo'lishi kerak");
      return;
    }
    if (passwordForm.new !== passwordForm.confirm) {
      toast.error("Yangi parollar mos kelmaydi");
      return;
    }
    toast.success("Parol muvaffaqiyatli o'zgartirildi");
    setPasswordForm({ current: '', new: '', confirm: '' });
  };

  const handleSaveNotifications = () => {
    toast.success("Bildirishnoma sozlamalari saqlandi");
  };

  const handleSaveAppearance = () => {
    toast.success("Ko'rinish sozlamalari saqlandi");
  };

  const handleSaveSystem = () => {
    toast.success("Tizim sozlamalari saqlandi");
  };

  const handleResetData = () => {
    resetCoins();
    toast.success("Barcha coin ma'lumotlari tozalandi");
    setConfirmReset(false);
  };

  const handleExportData = () => {
    const data = {
      profile: profileForm,
      notifications,
      appearance,
      system,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `universal-settings-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Sozlamalar yuklab olindi");
  };

  const Toggle = ({ checked, onChange, label, description, color = '#6366f1' }) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        padding: '14px 16px',
        borderRadius: '12px',
        background: 'rgba(21, 27, 46, 0.55)',
        border: '1px solid rgba(148, 163, 184, 0.1)',
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#f1f5f9', marginBottom: description ? '3px' : 0 }}>
          {label}
        </div>
        {description && (
          <div style={{ fontSize: '0.75rem', color: '#94a3b8', lineHeight: 1.4 }}>
            {description}
          </div>
        )}
      </div>
      <motion.button
        onClick={onChange}
        whileTap={{ scale: 0.95 }}
        style={{
          position: 'relative',
          width: '48px',
          height: '28px',
          borderRadius: '999px',
          background: checked ? color : 'rgba(148, 163, 184, 0.25)',
          border: 'none',
          cursor: 'pointer',
          flexShrink: 0,
          transition: 'background 0.25s ease',
          boxShadow: checked ? `0 0 16px ${color}66` : 'none',
        }}
      >
        <motion.div
          animate={{ x: checked ? 20 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          style={{
            position: 'absolute',
            top: '2px',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            background: '#ffffff',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.35)',
          }}
        />
      </motion.button>
    </div>
  );

  const SettingRow = ({ icon: Icon, label, description, children, color = '#a5b4fc' }) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '14px',
        padding: '16px',
        borderRadius: '14px',
        background: 'rgba(21, 27, 46, 0.55)',
        border: '1px solid rgba(148, 163, 184, 0.1)',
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
          background: `${color}1e`,
          border: `1px solid ${color}55`,
          color,
          flexShrink: 0,
        }}
      >
        <Icon size={18} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '3px' }}>
          {label}
        </div>
        {description && (
          <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '10px', lineHeight: 1.4 }}>
            {description}
          </div>
        )}
        {children}
      </div>
    </div>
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
            Sozlamalar
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
            Admin panel va tizim sozlamalarini boshqaring
          </p>
        </motion.div>

        <div
          style={{
            display: 'flex',
            gap: '6px',
            background: 'rgba(21, 27, 46, 0.6)',
            padding: '6px',
            borderRadius: '14px',
            border: '1px solid rgba(148, 163, 184, 0.14)',
            overflowX: 'auto',
          }}
          className="no-scrollbar"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  flex: 1,
                  minWidth: '130px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: active
                    ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.24) 0%, rgba(139, 92, 246, 0.14) 100%)'
                    : 'transparent',
                  color: active ? '#a5b4fc' : '#94a3b8',
                  border: active ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={15} />
                {tab.label}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Card padding="28px" animate={false}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '22px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                      color: '#ffffff',
                      fontSize: '1.125rem',
                      fontWeight: 800,
                      fontFamily: 'var(--font-display)',
                      boxShadow: '0 8px 22px rgba(99, 102, 241, 0.4)',
                    }}
                  >
                    A
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.0625rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      Profil ma'lumotlari
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                      Administrator hisobi haqida ma'lumotlar
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
                    <Input
                      label="To'liq ism"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                      icon={User}
                      placeholder="Ism"
                    />
                    <Input
                      label="Email"
                      type="email"
                      value={profileForm.email}
                      onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      icon={Mail}
                      placeholder="email@example.com"
                    />
                    <Input
                      label="Telefon"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                      icon={Phone}
                      placeholder="+998 XX XXX XX XX"
                    />
                  </div>

                  <Input
                    label="Bio"
                    value={profileForm.bio}
                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                    placeholder="O'zingiz haqingizda..."
                  />

                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '4px' }}>
                    <Button variant="primary" size="md" leftIcon={Save} onClick={handleSaveProfile}>
                      Saqlash
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div
              key="security"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              <Card padding="28px" animate={false}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '22px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(239, 68, 68, 0.16)',
                      border: '1px solid rgba(239, 68, 68, 0.4)',
                      color: '#fca5a5',
                    }}
                  >
                    <Lock size={20} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.0625rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      Parolni o'zgartirish
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                      Xavfsizlik uchun parolni yangilab turing
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '460px' }}>
                  <div style={{ position: 'relative' }}>
                    <Input
                      label="Hozirgi parol"
                      type={showPasswords.current ? 'text' : 'password'}
                      value={passwordForm.current}
                      onChange={(e) => setPasswordForm({ ...passwordForm, current: e.target.value })}
                      icon={Lock}
                      placeholder="••••"
                    />
                    <button
                      onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                      style={{
                        position: 'absolute',
                        right: '14px',
                        top: '42px',
                        color: '#64748b',
                        cursor: 'pointer',
                        background: 'none',
                        border: 'none',
                      }}
                    >
                      {showPasswords.current ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>

                  <Input
                    label="Yangi parol"
                    type={showPasswords.new ? 'text' : 'password'}
                    value={passwordForm.new}
                    onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })}
                    icon={Key}
                    placeholder="Kamida 4 belgi"
                  />

                  <Input
                    label="Yangi parolni tasdiqlang"
                    type={showPasswords.confirm ? 'text' : 'password'}
                    value={passwordForm.confirm}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                    icon={Key}
                    placeholder="••••"
                  />

                  <Button
                    variant="primary"
                    size="md"
                    leftIcon={Save}
                    onClick={handleSavePassword}
                    style={{ alignSelf: 'flex-start' }}
                  >
                    Parolni yangilash
                  </Button>
                </div>
              </Card>

              <Card padding="28px" animate={false}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(16, 185, 129, 0.16)',
                      border: '1px solid rgba(16, 185, 129, 0.4)',
                      color: '#6ee7b7',
                    }}
                  >
                    <Shield size={20} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.0625rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      Xavfsizlik holati
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                      Hisobingiz xavfsizligi tekshiruvi
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { label: 'Ikki bosqichli autentifikatsiya', status: 'Faol emas', ok: false },
                    { label: 'Faol sessiyalar', status: '1 ta qurilma', ok: true },
                    { label: 'Oxirgi kirish', status: 'Hozir', ok: true },
                    { label: 'Parol kuchi', status: 'Yaxshi', ok: true },
                  ].map((item, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 14px',
                        borderRadius: '11px',
                        background: 'rgba(21, 27, 46, 0.55)',
                        border: '1px solid rgba(148, 163, 184, 0.1)',
                      }}
                    >
                      <span style={{ fontSize: '0.875rem', color: '#cbd5e1', fontWeight: 600 }}>
                        {item.label}
                      </span>
                      <span
                        style={{
                          fontSize: '0.8125rem',
                          fontWeight: 700,
                          color: item.ok ? '#6ee7b7' : '#fcd34d',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                        }}
                      >
                        {item.ok ? <CheckCircle2 size={14} /> : <AlertTriangle size={14} />}
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div
              key="notifications"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Card padding="28px" animate={false}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '22px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(6, 182, 212, 0.16)',
                      border: '1px solid rgba(6, 182, 212, 0.4)',
                      color: '#67e8f9',
                    }}
                  >
                    <Bell size={20} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.0625rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      Bildirishnoma sozlamalari
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                      Qaysi hodisalar haqida xabar olishni tanlang
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <Toggle
                    checked={notifications.newStudents}
                    onChange={() =>
                      setNotifications({ ...notifications, newStudents: !notifications.newStudents })
                    }
                    label="Yangi o'quvchi ro'yxatdan o'tdi"
                    description="Har bir yangi ro'yxatdan o'tishda xabar"
                    color="#10b981"
                  />
                  <Toggle
                    checked={notifications.newPurchases}
                    onChange={() =>
                      setNotifications({ ...notifications, newPurchases: !notifications.newPurchases })
                    }
                    label="Yangi xarid"
                    description="CoinShop'dan xarid bo'lganda"
                    color="#fbbf24"
                  />
                  <Toggle
                    checked={notifications.lowCoinAlert}
                    onChange={() =>
                      setNotifications({ ...notifications, lowCoinAlert: !notifications.lowCoinAlert })
                    }
                    label="Past coin balansi"
                    description="O'quvchi coin balansi kam bo'lsa"
                    color="#f97316"
                  />
                  <Toggle
                    checked={notifications.weeklyReport}
                    onChange={() =>
                      setNotifications({ ...notifications, weeklyReport: !notifications.weeklyReport })
                    }
                    label="Haftalik hisobot"
                    description="Har dushanba kunlik statistika"
                    color="#6366f1"
                  />
                  <Toggle
                    checked={notifications.systemErrors}
                    onChange={() =>
                      setNotifications({ ...notifications, systemErrors: !notifications.systemErrors })
                    }
                    label="Tizim xatolari"
                    description="Server xatolari haqida darhol xabar"
                    color="#ef4444"
                  />
                  <Toggle
                    checked={notifications.lessonCompletions}
                    onChange={() =>
                      setNotifications({
                        ...notifications,
                        lessonCompletions: !notifications.lessonCompletions,
                      })
                    }
                    label="Dars tugatildi"
                    description="Har bir dars tugatilganda"
                    color="#8b5cf6"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
                  <Button variant="primary" size="md" leftIcon={Save} onClick={handleSaveNotifications}>
                    Saqlash
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'appearance' && (
            <motion.div
              key="appearance"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              <Card padding="28px" animate={false}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '22px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(139, 92, 246, 0.16)',
                      border: '1px solid rgba(139, 92, 246, 0.4)',
                      color: '#c4b5fd',
                    }}
                  >
                    <Palette size={20} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.0625rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      Ko'rinish sozlamalari
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                      Mavzu va interfeys ko'rinishi
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '10px' }}>
                      Mavzu
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                      {[
                        { id: 'dark', label: 'Tungi', icon: Moon, color: '#6366f1' },
                        { id: 'light', label: 'Kunduzgi', icon: Sun, color: '#fbbf24' },
                        { id: 'auto', label: 'Avtomatik', icon: Monitor, color: '#06b6d4' },
                      ].map((t) => {
                        const Icon = t.icon;
                        const active = appearance.theme === t.id;
                        return (
                          <motion.button
                            key={t.id}
                            onClick={() => setAppearance({ ...appearance, theme: t.id })}
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.97 }}
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: '8px',
                              padding: '16px',
                              borderRadius: '12px',
                              background: active ? `${t.color}22` : 'rgba(21, 27, 46, 0.55)',
                              border: `1.5px solid ${active ? t.color : 'rgba(148, 163, 184, 0.14)'}`,
                              color: active ? t.color : '#94a3b8',
                              fontSize: '0.8125rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                            }}
                          >
                            <Icon size={22} />
                            {t.label}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '10px' }}>
                      Asosiy rang
                    </div>
                    <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                      {[
                        { id: 'indigo', color: '#6366f1' },
                        { id: 'cyan', color: '#06b6d4' },
                        { id: 'purple', color: '#8b5cf6' },
                        { id: 'pink', color: '#ec4899' },
                        { id: 'green', color: '#10b981' },
                        { id: 'gold', color: '#fbbf24' },
                      ].map((c) => {
                        const active = appearance.accentColor === c.id;
                        return (
                          <motion.button
                            key={c.id}
                            onClick={() => setAppearance({ ...appearance, accentColor: c.id })}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '10px',
                              background: c.color,
                              border: `3px solid ${active ? '#ffffff' : 'transparent'}`,
                              boxShadow: active ? `0 0 16px ${c.color}` : 'none',
                              cursor: 'pointer',
                            }}
                          />
                        );
                      })}
                    </div>
                  </div>

                  <Toggle
                    checked={appearance.compactMode}
                    onChange={() =>
                      setAppearance({ ...appearance, compactMode: !appearance.compactMode })
                    }
                    label="Ixcham rejim"
                    description="Kichikroq bo'shliqlar, ko'proq ma'lumot"
                    color="#6366f1"
                  />

                  <Toggle
                    checked={appearance.animations}
                    onChange={() =>
                      setAppearance({ ...appearance, animations: !appearance.animations })
                    }
                    label="Animatsiyalar"
                    description="Silliq o'tishlar va effektlar"
                    color="#8b5cf6"
                  />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
                  <Button variant="primary" size="md" leftIcon={Save} onClick={handleSaveAppearance}>
                    Saqlash
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {activeTab === 'system' && (
            <motion.div
              key="system"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
            >
              <Card padding="28px" animate={false}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '22px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(16, 185, 129, 0.16)',
                      border: '1px solid rgba(16, 185, 129, 0.4)',
                      color: '#6ee7b7',
                    }}
                  >
                    <Database size={20} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.0625rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      Tizim sozlamalari
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                      Umumiy tizim parametrlari
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <Toggle
                    checked={system.maintenanceMode}
                    onChange={() => {
                      setSystem({ ...system, maintenanceMode: !system.maintenanceMode });
                    }}
                    label="Texnik xizmat rejimi"
                    description="Yoqilsa, o'quvchilar platformaga kira olmaydi"
                    color="#f59e0b"
                  />

                  <Toggle
                    checked={system.registrationOpen}
                    onChange={() =>
                      setSystem({ ...system, registrationOpen: !system.registrationOpen })
                    }
                    label="Ro'yxatdan o'tish ochiq"
                    description="Yangi o'quvchilar ro'yxatdan o'ta oladi"
                    color="#10b981"
                  />

                  <Toggle
                    checked={system.autoApproveLessons}
                    onChange={() =>
                      setSystem({ ...system, autoApproveLessons: !system.autoApproveLessons })
                    }
                    label="Darslarni avtomatik tasdiqlash"
                    description="Yangi darslar darhol nashr qilinadi"
                    color="#06b6d4"
                  />

                  <SettingRow
                    icon={Globe}
                    label="Tizim tili"
                    description="Interfeys tili"
                    color="#8b5cf6"
                  >
                    <select
                      value={system.language}
                      onChange={(e) => setSystem({ ...system, language: e.target.value })}
                      style={{
                        padding: '9px 12px',
                        borderRadius: '10px',
                        background: 'rgba(15, 20, 34, 0.9)',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        color: '#f1f5f9',
                        fontSize: '0.875rem',
                        cursor: 'pointer',
                        outline: 'none',
                        width: '100%',
                        maxWidth: '240px',
                      }}
                    >
                      <option value="uz">O'zbekcha</option>
                      <option value="ru">Русский</option>
                      <option value="en">English</option>
                    </select>
                  </SettingRow>

                  <SettingRow
                    icon={Monitor}
                    label="Vaqt mintaqasi"
                    description="Server vaqti"
                    color="#06b6d4"
                  >
                    <select
                      value={system.timezone}
                      onChange={(e) => setSystem({ ...system, timezone: e.target.value })}
                      style={{
                        padding: '9px 12px',
                        borderRadius: '10px',
                        background: 'rgba(15, 20, 34, 0.9)',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        color: '#f1f5f9',
                        fontSize: '0.875rem',
                        cursor: 'pointer',
                        outline: 'none',
                        width: '100%',
                        maxWidth: '240px',
                      }}
                    >
                      <option value="Asia/Tashkent">Toshkent (UTC+5)</option>
                      <option value="Asia/Samarkand">Samarqand (UTC+5)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </SettingRow>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
                  <Button variant="primary" size="md" leftIcon={Save} onClick={handleSaveSystem}>
                    Saqlash
                  </Button>
                </div>
              </Card>

              <Card padding="28px" animate={false}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(251, 191, 36, 0.16)',
                      border: '1px solid rgba(251, 191, 36, 0.4)',
                      color: '#fcd34d',
                    }}
                  >
                    <Database size={20} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.0625rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      Ma'lumotlarni boshqarish
                    </h3>
                    <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                      Eksport, import va tozalash amallari
                    </p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                  <Button variant="secondary" size="md" leftIcon={Download} onClick={handleExportData}>
                    Sozlamalarni yuklab olish
                  </Button>
                  <Button
                    variant="ghost"
                    size="md"
                    leftIcon={Upload}
                    onClick={() => toast.info("Import funksiyasi tez orada")}
                  >
                    Sozlamalarni yuklash
                  </Button>
                  <Button
                    variant="danger"
                    size="md"
                    leftIcon={Trash2}
                    onClick={() => setConfirmReset(true)}
                  >
                    Coin ma'lumotlarini tozalash
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Modal
        isOpen={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Ma'lumotlarni tozalash"
        subtitle="Bu amalni qaytarib bo'lmaydi"
        size="sm"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={() => setConfirmReset(false)}>
              Bekor qilish
            </Button>
            <Button variant="danger" size="md" leftIcon={Trash2} onClick={handleResetData}>
              Ha, tozalash
            </Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              padding: '14px',
              borderRadius: '12px',
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
            }}
          >
            <AlertTriangle size={20} color="#fca5a5" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fca5a5', marginBottom: '4px' }}>
                Diqqat!
              </div>
              <p style={{ fontSize: '0.8125rem', color: '#fecaca', lineHeight: 1.5 }}>
                Barcha coin balanslari, tranzaksiya tarixi, bajarilgan vazifalar va xaridlar
                butunlay o'chiriladi.
              </p>
            </div>
          </div>
          <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
            Haqiqatan ham davom etmoqchimisiz? Bu amalni qaytarib bo'lmaydi.
          </p>
        </div>
      </Modal>
    </PageTransition>
  );
};

export default Settings;