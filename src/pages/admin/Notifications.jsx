import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  Send,
  Users,
  Filter,
  Search,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  Gift,
  Megaphone,
  Sparkles,
  Trash2,
  Eye,
  Coins,
  BookOpen,
  Trophy,
  Mail,
  MessageSquare,
  Smartphone,
  X,
  Save,
  History,
  TrendingUp,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import StatCard from '../../components/admin/StatCard';
import { useToast } from '../../components/common/Toast';
import { NOTIFICATION_TEMPLATES } from '../../data/mockData';
import { ADMIN_STUDENTS, BRANCHES, CLASS_NAMES } from '../../data/adminStudents';
import { formatRelativeTime } from '../../utils/helpers';

const NOTIFICATION_TYPES = [
  { id: 'info', label: "Ma'lumot", icon: Info, color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.14)', border: 'rgba(6, 182, 212, 0.4)' },
  { id: 'success', label: 'Yutuq', icon: CheckCircle2, color: '#10b981', bg: 'rgba(16, 185, 129, 0.14)', border: 'rgba(16, 185, 129, 0.4)' },
  { id: 'warning', label: 'Ogohlantirish', icon: AlertTriangle, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.14)', border: 'rgba(245, 158, 11, 0.4)' },
  { id: 'coin', label: 'Coin', icon: Coins, color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.14)', border: 'rgba(251, 191, 36, 0.4)' },
  { id: 'announcement', label: "E'lon", icon: Megaphone, color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.14)', border: 'rgba(139, 92, 246, 0.4)' },
];

const CHANNELS = [
  { id: 'app', label: 'Ilovada', icon: Bell },
  { id: 'push', label: 'Push', icon: Smartphone },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'sms', label: 'SMS', icon: MessageSquare },
];

const INITIAL_HISTORY = [
  {
    id: 'n-001',
    title: 'Yangi dars qo\'shildi',
    body: 'React Context API darsi platformaga qo\'shildi. Hoziroq o\'rganishni boshlang!',
    type: 'info',
    audience: 'Barcha o\'quvchilar',
    recipientsCount: 248,
    channels: ['app', 'push'],
    status: 'delivered',
    sentAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    opened: 145,
    clicked: 68,
  },
  {
    id: 'n-002',
    title: 'Haftalik reyting yangilandi',
    body: 'Siz bu hafta 3-o\'ringa ko\'tarildingiz. Tabriklaymiz!',
    type: 'success',
    audience: 'TOP 10 o\'quvchilar',
    recipientsCount: 10,
    channels: ['app', 'push', 'email'],
    status: 'delivered',
    sentAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    opened: 9,
    clicked: 7,
  },
  {
    id: 'n-003',
    title: 'CoinShop yangilandi',
    body: 'Yangi sovg\'alar qo\'shildi. Hoziroq ko\'rib chiqing!',
    type: 'coin',
    audience: 'Barcha o\'quvchilar',
    recipientsCount: 248,
    channels: ['app'],
    status: 'delivered',
    sentAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    opened: 198,
    clicked: 112,
  },
  {
    id: 'n-004',
    title: 'Vazifa muddati yaqinlashdi',
    body: 'JavaScript loyihasini topshirish muddati 2 kun qoldi.',
    type: 'warning',
    audience: 'Frontend-12',
    recipientsCount: 42,
    channels: ['app', 'push', 'email'],
    status: 'delivered',
    sentAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    opened: 38,
    clicked: 27,
  },
  {
    id: 'n-005',
    title: 'Maxsus taklif',
    body: 'Bugun barcha darslar uchun 2x coin beriladi. Fursatni qo\'ldan boy bermang!',
    type: 'announcement',
    audience: 'Barcha o\'quvchilar',
    recipientsCount: 248,
    channels: ['app', 'push'],
    status: 'delivered',
    sentAt: new Date(Date.now() - 86400000 * 10).toISOString(),
    opened: 212,
    clicked: 156,
  },
];

const Notifications = () => {
  const toast = useToast();

  const [activeTab, setActiveTab] = useState('compose');
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [previewNotification, setPreviewNotification] = useState(null);
  const [confirmSend, setConfirmSend] = useState(false);

  const [form, setForm] = useState({
    title: '',
    body: '',
    type: 'info',
    channels: ['app'],
    audienceType: 'all',
    branch: 'all',
    class: 'all',
    specificStudentIds: [],
  });

  const [studentSearch, setStudentSearch] = useState('');

  const audienceCount = useMemo(() => {
    if (form.audienceType === 'all') return ADMIN_STUDENTS.length;

    if (form.audienceType === 'branch' && form.branch !== 'all') {
      return ADMIN_STUDENTS.filter((s) => s.branch === form.branch).length;
    }

    if (form.audienceType === 'class' && form.class !== 'all') {
      return ADMIN_STUDENTS.filter((s) => s.className === form.class).length;
    }

    if (form.audienceType === 'specific') {
      return form.specificStudentIds.length;
    }

    if (form.audienceType === 'top') {
      return Math.min(10, ADMIN_STUDENTS.length);
    }

    if (form.audienceType === 'active') {
      return ADMIN_STUDENTS.filter((s) => s.status === 'active').length;
    }

    return ADMIN_STUDENTS.length;
  }, [form]);

  const filteredStudents = useMemo(() => {
    if (!studentSearch.trim()) return ADMIN_STUDENTS;
    const q = studentSearch.toLowerCase().trim();
    return ADMIN_STUDENTS.filter(
      (s) =>
        s.fullName.toLowerCase().includes(q) ||
        s.className.toLowerCase().includes(q) ||
        s.branch.toLowerCase().includes(q)
    );
  }, [studentSearch]);

  const stats = useMemo(() => {
    const total = history.length;
    const totalSent = history.reduce((s, n) => s + n.recipientsCount, 0);
    const totalOpened = history.reduce((s, n) => s + n.opened, 0);
    const totalClicked = history.reduce((s, n) => s + n.clicked, 0);
    const openRate = totalSent > 0 ? Math.round((totalOpened / totalSent) * 100) : 0;
    const clickRate = totalSent > 0 ? Math.round((totalClicked / totalSent) * 100) : 0;
    return { total, totalSent, openRate, clickRate };
  }, [history]);

  const handleTemplateSelect = (template) => {
    setForm({
      ...form,
      title: template.title,
      body: template.body,
    });
    toast.info('Shablon yuklandi');
  };

  const toggleChannel = (channelId) => {
    setForm((prev) => ({
      ...prev,
      channels: prev.channels.includes(channelId)
        ? prev.channels.filter((c) => c !== channelId)
        : [...prev.channels, channelId],
    }));
  };

  const toggleStudent = (studentId) => {
    setForm((prev) => ({
      ...prev,
      specificStudentIds: prev.specificStudentIds.includes(studentId)
        ? prev.specificStudentIds.filter((id) => id !== studentId)
        : [...prev.specificStudentIds, studentId],
    }));
  };

  const handleSend = () => {
    if (!form.title.trim()) {
      toast.error('Sarlavha majburiy');
      return;
    }
    if (!form.body.trim()) {
      toast.error('Xabar matni majburiy');
      return;
    }
    if (form.channels.length === 0) {
      toast.error('Kamida bitta kanal tanlansin');
      return;
    }
    if (form.audienceType === 'specific' && form.specificStudentIds.length === 0) {
      toast.error("Kamida bitta o'quvchi tanlansin");
      return;
    }

    setConfirmSend(true);
  };

  const confirmSendAction = () => {
    const newNotification = {
      id: `n-${Date.now()}`,
      title: form.title,
      body: form.body,
      type: form.type,
      audience:
        form.audienceType === 'all'
          ? "Barcha o'quvchilar"
          : form.audienceType === 'branch'
          ? form.branch
          : form.audienceType === 'class'
          ? form.class
          : form.audienceType === 'specific'
          ? `${form.specificStudentIds.length} ta o'quvchi`
          : form.audienceType === 'top'
          ? 'TOP 10'
          : 'Faol o\'quvchilar',
      recipientsCount: audienceCount,
      channels: form.channels,
      status: 'delivered',
      sentAt: new Date().toISOString(),
      opened: 0,
      clicked: 0,
    };

    setHistory((prev) => [newNotification, ...prev]);
    toast.success(
      `Xabar ${audienceCount} ta o'quvchiga yuborildi`
    );
    setForm({
      title: '',
      body: '',
      type: 'info',
      channels: ['app'],
      audienceType: 'all',
      branch: 'all',
      class: 'all',
      specificStudentIds: [],
    });
    setConfirmSend(false);
    setActiveTab('history');
  };

  const handleDeleteHistory = (id) => {
    setHistory((prev) => prev.filter((n) => n.id !== id));
    toast.success("Bildirishnoma o'chirildi");
  };

  const currentType = NOTIFICATION_TYPES.find((t) => t.id === form.type) || NOTIFICATION_TYPES[0];
  const TypeIcon = currentType.icon;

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
            Bildirishnomalar
          </h2>
          <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
            O'quvchilarga xabar yuboring va tarixni kuzatib boring
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
          }}
        >
          <StatCard
            icon={Bell}
            label="Jami yuborilgan"
            value={stats.total}
            sublabel="Oxirgi 30 kun"
            color="primary"
            index={0}
          />
          <StatCard
            icon={Users}
            label="Qabul qiluvchilar"
            value={stats.totalSent}
            sublabel="Barcha xabarlar bo'yicha"
            color="cyan"
            index={1}
          />
          <StatCard
            icon={Eye}
            label="Ochilish darajasi"
            value={`${stats.openRate}%`}
            sublabel="O'rtacha ko'rsatkich"
            trend={`+${Math.round(stats.openRate * 0.1)}%`}
            trendDirection="up"
            color="green"
            index={2}
          />
          <StatCard
            icon={TrendingUp}
            label="Bosish darajasi"
            value={`${stats.clickRate}%`}
            sublabel="CTA samaradorligi"
            color="gold"
            index={3}
          />
        </div>

        <div
          style={{
            display: 'flex',
            gap: '6px',
            background: 'rgba(21, 27, 46, 0.6)',
            padding: '6px',
            borderRadius: '14px',
            border: '1px solid rgba(148, 163, 184, 0.14)',
          }}
        >
          {[
            { id: 'compose', label: 'Yuborish', icon: Send },
            { id: 'history', label: 'Tarix', icon: History },
            { id: 'templates', label: 'Shablonlar', icon: Sparkles },
          ].map((tab) => {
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
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '7px',
                  padding: '10px 16px',
                  borderRadius: '10px',
                  background: active
                    ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.24) 0%, rgba(139, 92, 246, 0.14) 100%)'
                    : 'transparent',
                  color: active ? '#a5b4fc' : '#94a3b8',
                  border: active ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                <Icon size={16} />
                {tab.label}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'compose' && (
            <motion.div
              key="compose"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 380px)',
                  gap: '20px',
                }}
                className="notif-grid"
              >
                <Card padding="28px" animate={false}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      marginBottom: '20px',
                    }}
                  >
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
                        boxShadow: '0 8px 22px rgba(99, 102, 241, 0.4)',
                      }}
                    >
                      <Send size={20} />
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
                        Yangi bildirishnoma
                      </h3>
                      <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                        Xabar yozing va qabul qiluvchilarni tanlang
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          color: '#cbd5e1',
                          marginBottom: '8px',
                        }}
                      >
                        Xabar turi
                      </label>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {NOTIFICATION_TYPES.map((t) => {
                          const Icon = t.icon;
                          const active = form.type === t.id;
                          return (
                            <motion.button
                              key={t.id}
                              onClick={() => setForm({ ...form, type: t.id })}
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.97 }}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '8px 14px',
                                borderRadius: '10px',
                                background: active ? t.bg : 'rgba(21, 27, 46, 0.6)',
                                border: `1.5px solid ${active ? t.border : 'rgba(148, 163, 184, 0.14)'}`,
                                color: active ? t.color : '#94a3b8',
                                fontSize: '0.8125rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                              }}
                            >
                              <Icon size={14} />
                              {t.label}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <Input
                      label="Sarlavha"
                      value={form.title}
                      onChange={(e) => setForm({ ...form, title: e.target.value })}
                      placeholder="Masalan: Yangi dars qo'shildi"
                    />

                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          color: '#cbd5e1',
                          marginBottom: '8px',
                        }}
                      >
                        Xabar matni
                      </label>
                      <textarea
                        value={form.body}
                        onChange={(e) => setForm({ ...form, body: e.target.value })}
                        placeholder="Xabar mazmuni..."
                        rows={5}
                        style={{
                          width: '100%',
                          padding: '12px 14px',
                          borderRadius: '12px',
                          background: 'rgba(21, 27, 46, 0.75)',
                          border: '1px solid rgba(148, 163, 184, 0.22)',
                          color: '#f1f5f9',
                          fontSize: '0.875rem',
                          lineHeight: 1.55,
                          resize: 'vertical',
                          outline: 'none',
                          fontFamily: 'inherit',
                        }}
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          color: '#cbd5e1',
                          marginBottom: '8px',
                        }}
                      >
                        Yuborish kanallari
                      </label>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        {CHANNELS.map((ch) => {
                          const Icon = ch.icon;
                          const active = form.channels.includes(ch.id);
                          return (
                            <motion.button
                              key={ch.id}
                              onClick={() => toggleChannel(ch.id)}
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.97 }}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '9px 14px',
                                borderRadius: '10px',
                                background: active
                                  ? 'rgba(99, 102, 241, 0.18)'
                                  : 'rgba(21, 27, 46, 0.6)',
                                border: `1.5px solid ${active ? 'rgba(99, 102, 241, 0.5)' : 'rgba(148, 163, 184, 0.14)'}`,
                                color: active ? '#a5b4fc' : '#94a3b8',
                                fontSize: '0.8125rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                              }}
                            >
                              <Icon size={14} />
                              {ch.label}
                              {active && <CheckCircle2 size={12} />}
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          color: '#cbd5e1',
                          marginBottom: '8px',
                        }}
                      >
                        Qabul qiluvchilar
                      </label>
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
                        {[
                          { id: 'all', label: "Barcha o'quvchilar", icon: Users },
                          { id: 'active', label: "Faol o'quvchilar", icon: CheckCircle2 },
                          { id: 'top', label: 'TOP 10', icon: Trophy },
                          { id: 'branch', label: 'Filial bo\'yicha', icon: Filter },
                          { id: 'class', label: "Sinf bo'yicha", icon: BookOpen },
                          { id: 'specific', label: "Tanlab olish", icon: Eye },
                        ].map((aud) => {
                          const Icon = aud.icon;
                          const active = form.audienceType === aud.id;
                          return (
                            <motion.button
                              key={aud.id}
                              onClick={() => setForm({ ...form, audienceType: aud.id })}
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.97 }}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '8px 14px',
                                borderRadius: '10px',
                                background: active
                                  ? 'rgba(6, 182, 212, 0.18)'
                                  : 'rgba(21, 27, 46, 0.6)',
                                border: `1.5px solid ${active ? 'rgba(6, 182, 212, 0.5)' : 'rgba(148, 163, 184, 0.14)'}`,
                                color: active ? '#67e8f9' : '#94a3b8',
                                fontSize: '0.8125rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                              }}
                            >
                              <Icon size={14} />
                              {aud.label}
                            </motion.button>
                          );
                        })}
                      </div>

                      {form.audienceType === 'branch' && (
                        <div>
                          <select
                            value={form.branch}
                            onChange={(e) => setForm({ ...form, branch: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '12px 14px',
                              borderRadius: '12px',
                              background: 'rgba(21, 27, 46, 0.75)',
                              border: '1px solid rgba(148, 163, 184, 0.22)',
                              color: '#f1f5f9',
                              fontSize: '0.9375rem',
                              cursor: 'pointer',
                              outline: 'none',
                            }}
                          >
                            <option value="all">Filialni tanlang</option>
                            {BRANCHES.map((b) => (
                              <option key={b} value={b}>
                                {b}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {form.audienceType === 'class' && (
                        <div>
                          <select
                            value={form.class}
                            onChange={(e) => setForm({ ...form, class: e.target.value })}
                            style={{
                              width: '100%',
                              padding: '12px 14px',
                              borderRadius: '12px',
                              background: 'rgba(21, 27, 46, 0.75)',
                              border: '1px solid rgba(148, 163, 184, 0.22)',
                              color: '#f1f5f9',
                              fontSize: '0.9375rem',
                              cursor: 'pointer',
                              outline: 'none',
                            }}
                          >
                            <option value="all">Sinfni tanlang</option>
                            {CLASS_NAMES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {form.audienceType === 'specific' && (
                        <div
                          style={{
                            padding: '14px',
                            borderRadius: '12px',
                            background: 'rgba(21, 27, 46, 0.55)',
                            border: '1px solid rgba(148, 163, 184, 0.14)',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '8px',
                              padding: '8px 12px',
                              borderRadius: '10px',
                              background: 'rgba(15, 20, 34, 0.8)',
                              border: '1px solid rgba(148, 163, 184, 0.18)',
                              marginBottom: '10px',
                            }}
                          >
                            <Search size={14} color="#64748b" />
                            <input
                              type="text"
                              placeholder="O'quvchi qidirish..."
                              value={studentSearch}
                              onChange={(e) => setStudentSearch(e.target.value)}
                              style={{
                                flex: 1,
                                background: 'transparent',
                                border: 'none',
                                outline: 'none',
                                color: '#f1f5f9',
                                fontSize: '0.8125rem',
                              }}
                            />
                          </div>

                          <div
                            style={{
                              maxHeight: '220px',
                              overflowY: 'auto',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '6px',
                            }}
                          >
                            {filteredStudents.slice(0, 20).map((student) => {
                              const active = form.specificStudentIds.includes(student.id);
                              return (
                                <motion.button
                                  key={student.id}
                                  onClick={() => toggleStudent(student.id)}
                                  whileHover={{ x: 3 }}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    padding: '8px 10px',
                                    borderRadius: '9px',
                                    background: active
                                      ? 'rgba(99, 102, 241, 0.16)'
                                      : 'rgba(15, 20, 34, 0.5)',
                                    border: `1px solid ${active ? 'rgba(99, 102, 241, 0.45)' : 'rgba(148, 163, 184, 0.1)'}`,
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                  }}
                                >
                                  <div
                                    style={{
                                      width: '28px',
                                      height: '28px',
                                      borderRadius: '50%',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                                      color: '#fff',
                                      fontSize: '0.625rem',
                                      fontWeight: 700,
                                      flexShrink: 0,
                                    }}
                                  >
                                    {student.avatar}
                                  </div>
                                  <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#f1f5f9' }}>
                                      {student.fullName}
                                    </div>
                                    <div style={{ fontSize: '0.6875rem', color: '#64748b' }}>
                                      {student.className}
                                    </div>
                                  </div>
                                  {active && (
                                    <CheckCircle2 size={14} color="#a5b4fc" />
                                  )}
                                </motion.button>
                              );
                            })}
                          </div>

                          {form.specificStudentIds.length > 0 && (
                            <div
                              style={{
                                marginTop: '10px',
                                fontSize: '0.75rem',
                                color: '#a5b4fc',
                                fontWeight: 700,
                              }}
                            >
                              {form.specificStudentIds.length} ta tanlangan
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </Card>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <Card padding="24px" animate={false} glow="primary">
                    <h4
                      style={{
                        fontSize: '0.875rem',
                        fontWeight: 700,
                        color: '#94a3b8',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '14px',
                      }}
                    >
                      Oldindan ko'rish
                    </h4>

                    <motion.div
                      layout
                      style={{
                        padding: '16px',
                        borderRadius: '14px',
                        background: currentType.bg,
                        border: `1px solid ${currentType.border}`,
                        display: 'flex',
                        gap: '12px',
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
                          background: `${currentType.color}22`,
                          border: `1px solid ${currentType.color}55`,
                          color: currentType.color,
                          flexShrink: 0,
                        }}
                      >
                        <TypeIcon size={18} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: '0.9rem',
                            fontWeight: 700,
                            color: '#f1f5f9',
                            marginBottom: '4px',
                          }}
                        >
                          {form.title || 'Sarlavha...'}
                        </div>
                        <p
                          style={{
                            fontSize: '0.8125rem',
                            color: '#cbd5e1',
                            lineHeight: 1.5,
                            wordBreak: 'break-word',
                          }}
                        >
                          {form.body || 'Xabar matni...'}
                        </p>
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '5px',
                            marginTop: '10px',
                            fontSize: '0.6875rem',
                            color: '#94a3b8',
                            fontWeight: 600,
                          }}
                        >
                          <Clock size={11} />
                          Hozirgina
                        </div>
                      </div>
                    </motion.div>

                    <div
                      style={{
                        marginTop: '16px',
                        padding: '14px',
                        borderRadius: '12px',
                        background: 'rgba(99, 102, 241, 0.08)',
                        border: '1px solid rgba(99, 102, 241, 0.25)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Qabul qiluvchilar</span>
                        <span
                          style={{
                            fontSize: '1rem',
                            fontWeight: 800,
                            color: '#a5b4fc',
                            fontFamily: 'var(--font-display)',
                          }}
                        >
                          {audienceCount} ta
                        </span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Kanallar</span>
                        <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#67e8f9' }}>
                          {form.channels.length} ta
                        </span>
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      leftIcon={Send}
                      onClick={handleSend}
                      style={{ marginTop: '16px' }}
                    >
                      Yuborish
                    </Button>
                  </Card>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Card padding="24px" animate={false}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '18px',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <History size={18} color="#a5b4fc" />
                    <h3
                      style={{
                        fontSize: '1.0625rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      Yuborilgan bildirishnomalar
                    </h3>
                  </div>
                  <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                    Jami {history.length} ta
                  </span>
                </div>

                {history.length === 0 ? (
                  <div
                    style={{
                      padding: '48px 20px',
                      textAlign: 'center',
                      color: '#94a3b8',
                    }}
                  >
                    <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📭</div>
                    <p style={{ fontSize: '0.875rem' }}>
                      Hozircha bildirishnomalar yuborilmagan
                    </p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {history.map((notif, i) => {
                      const typeStyle =
                        NOTIFICATION_TYPES.find((t) => t.id === notif.type) ||
                        NOTIFICATION_TYPES[0];
                      const TypeI = typeStyle.icon;
                      const openRate = Math.round((notif.opened / notif.recipientsCount) * 100);

                      return (
                        <motion.div
                          key={notif.id}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3, delay: i * 0.05 }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '14px',
                            padding: '14px 16px',
                            borderRadius: '14px',
                            background: 'rgba(21, 27, 46, 0.55)',
                            border: '1px solid rgba(148, 163, 184, 0.1)',
                          }}
                        >
                          <div
                            style={{
                              width: '44px',
                              height: '44px',
                              borderRadius: '12px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              background: typeStyle.bg,
                              border: `1px solid ${typeStyle.border}`,
                              color: typeStyle.color,
                              flexShrink: 0,
                            }}
                          >
                            <TypeI size={18} />
                          </div>

                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div
                              style={{
                                fontSize: '0.9rem',
                                fontWeight: 700,
                                color: '#f1f5f9',
                                marginBottom: '3px',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {notif.title}
                            </div>
                            <div
                              style={{
                                fontSize: '0.75rem',
                                color: '#94a3b8',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                marginBottom: '6px',
                              }}
                            >
                              {notif.body}
                            </div>
                            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '0.6875rem', color: '#64748b', fontWeight: 600 }}>
                              <span>📤 {notif.recipientsCount} ta</span>
                              <span>👁️ {notif.opened} ({openRate}%)</span>
                              <span>🖱️ {notif.clicked}</span>
                              <span>📢 {notif.audience}</span>
                            </div>
                          </div>

                          <div style={{ textAlign: 'right', flexShrink: 0 }}>
                            <div
                              style={{
                                fontSize: '0.75rem',
                                color: '#94a3b8',
                                fontWeight: 600,
                                marginBottom: '6px',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {formatRelativeTime(notif.sentAt)}
                            </div>
                            <div style={{ display: 'flex', gap: '6px' }}>
                              <motion.button
                                onClick={() => setPreviewNotification(notif)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                title="Ko'rish"
                                style={{
                                  width: '30px',
                                  height: '30px',
                                  borderRadius: '8px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  background: 'rgba(6, 182, 212, 0.12)',
                                  border: '1px solid rgba(6, 182, 212, 0.35)',
                                  color: '#67e8f9',
                                  cursor: 'pointer',
                                }}
                              >
                                <Eye size={14} />
                              </motion.button>
                              <motion.button
                                onClick={() => handleDeleteHistory(notif.id)}
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                title="O'chirish"
                                style={{
                                  width: '30px',
                                  height: '30px',
                                  borderRadius: '8px',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  background: 'rgba(239, 68, 68, 0.12)',
                                  border: '1px solid rgba(239, 68, 68, 0.35)',
                                  color: '#fca5a5',
                                  cursor: 'pointer',
                                }}
                              >
                                <Trash2 size={14} />
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </Card>
            </motion.div>
          )}

          {activeTab === 'templates' && (
            <motion.div
              key="templates"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <Card padding="24px" animate={false}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
                  <Sparkles size={18} color="#c4b5fd" />
                  <h3
                    style={{
                      fontSize: '1.0625rem',
                      fontWeight: 700,
                      color: '#f1f5f9',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    Tayyor shablonlar
                  </h3>
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '18px' }}>
                  Shablonni bosing — xabar maydoni avtomatik to'ldiriladi
                </p>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '14px',
                  }}
                >
                  {NOTIFICATION_TEMPLATES.map((template, i) => (
                    <motion.div
                      key={template.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                      whileHover={{ y: -4 }}
                      onClick={() => handleTemplateSelect(template)}
                      style={{
                        padding: '16px',
                        borderRadius: '14px',
                        background: 'rgba(21, 27, 46, 0.65)',
                        border: '1px solid rgba(148, 163, 184, 0.14)',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(139, 92, 246, 0.5)';
                        e.currentTarget.style.background = 'rgba(30, 39, 64, 0.78)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.14)';
                        e.currentTarget.style.background = 'rgba(21, 27, 46, 0.65)';
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: 'rgba(139, 92, 246, 0.16)',
                            border: '1px solid rgba(139, 92, 246, 0.4)',
                            color: '#c4b5fd',
                          }}
                        >
                          <Gift size={16} />
                        </div>
                        <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f1f5f9' }}>
                          {template.title}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.8125rem', color: '#94a3b8', lineHeight: 1.5 }}>
                        {template.body}
                      </p>
                      <div
                        style={{
                          marginTop: '10px',
                          fontSize: '0.6875rem',
                          color: '#a5b4fc',
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                        }}
                      >
                        Ishlatish →
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Modal
        isOpen={confirmSend}
        onClose={() => setConfirmSend(false)}
        title="Yuborishni tasdiqlash"
        subtitle="Bu xabar barcha tanlangan qabul qiluvchilarga yuboriladi"
        size="sm"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={() => setConfirmSend(false)}>
              Bekor qilish
            </Button>
            <Button variant="primary" size="md" leftIcon={Send} onClick={confirmSendAction}>
              Yuborish
            </Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            style={{
              padding: '16px',
              borderRadius: '14px',
              background: currentType.bg,
              border: `1px solid ${currentType.border}`,
            }}
          >
            <div style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#f1f5f9', marginBottom: '6px' }}>
              {form.title}
            </div>
            <p style={{ fontSize: '0.8125rem', color: '#cbd5e1', lineHeight: 1.5 }}>
              {form.body}
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              padding: '14px',
              borderRadius: '12px',
              background: 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>Qabul qiluvchilar</span>
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#a5b4fc' }}>
                {audienceCount} ta
              </span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>Kanallar</span>
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#67e8f9' }}>
                {form.channels.length} ta
              </span>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={!!previewNotification}
        onClose={() => setPreviewNotification(null)}
        title={previewNotification?.title}
        subtitle={previewNotification?.audience}
        size="md"
      >
        {previewNotification && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                padding: '16px',
                borderRadius: '14px',
                background: 'rgba(21, 27, 46, 0.7)',
                border: '1px solid rgba(148, 163, 184, 0.14)',
              }}
            >
              <p style={{ fontSize: '0.9375rem', color: '#e2e8f0', lineHeight: 1.65 }}>
                {previewNotification.body}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
              <div
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(99, 102, 241, 0.14)',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1rem', fontWeight: 800, color: '#a5b4fc', fontFamily: 'var(--font-display)' }}>
                  {previewNotification.recipientsCount}
                </div>
                <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600 }}>
                  Yuborilgan
                </div>
              </div>

              <div
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(16, 185, 129, 0.14)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1rem', fontWeight: 800, color: '#6ee7b7', fontFamily: 'var(--font-display)' }}>
                  {previewNotification.opened}
                </div>
                <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600 }}>
                  Ochilgan
                </div>
              </div>

              <div
                style={{
                  padding: '12px',
                  borderRadius: '12px',
                  background: 'rgba(251, 191, 36, 0.14)',
                  border: '1px solid rgba(251, 191, 36, 0.4)',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '1rem', fontWeight: 800, color: '#fcd34d', fontFamily: 'var(--font-display)' }}>
                  {previewNotification.clicked}
                </div>
                <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600 }}>
                  Bosilgan
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(148, 163, 184, 0.08)',
                border: '1px solid rgba(148, 163, 184, 0.16)',
                fontSize: '0.8125rem',
                color: '#94a3b8',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <Clock size={14} />
              Yuborilgan vaqt: {formatRelativeTime(previewNotification.sentAt)}
            </div>
          </div>
        )}
      </Modal>

      <style>{`
        @media (max-width: 1024px) {
          .notif-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </PageTransition>
  );
};

export default Notifications;