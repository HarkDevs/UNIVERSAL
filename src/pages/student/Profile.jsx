import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  Calendar,
  Coins,
  Trophy,
  TrendingUp,
  Award,
  Edit3,
  Save,
  X,
  BookOpen,
  CheckCircle2,
  History,
  ArrowDownLeft,
  ArrowUpRight,
  Crown,
  Target,
  Zap,
  Users,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import ProgressBar from '../../components/common/ProgressBar';
import StatsMiniCard from '../../components/student/StatsMiniCard';
import RankingRow from '../../components/student/RankingRow';
import CoinHistoryItem from '../../components/student/CoinHistoryItem';
import { useAuth } from '../../hooks/useAuth';
import { useCoins } from '../../hooks/useCoins';
import { useToast } from '../../components/common/Toast';
import { getRankedStudents, CURRENT_STUDENT_ID } from '../../data/students';
import {
  formatCoin,
  formatDate,
  getInitials,
  calcRank,
  calcRankProgress,
  calcNextRank,
} from '../../utils/helpers';

const Profile = () => {
  const { profile, updateProfile } = useAuth();
  const { coins, history, purchases, completedTasks, totalEarned, totalSpent } = useCoins();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState('stats');
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState(profile);
  const [errors, setErrors] = useState({});

  const rankTier = calcRank(coins);
  const nextRank = calcNextRank(coins);
  const rankProgress = calcRankProgress(coins);

  const ranked = useMemo(() => getRankedStudents(coins), [coins]);
  const myPosition = useMemo(() => {
    const idx = ranked.findIndex((s) => s.id === CURRENT_STUDENT_ID);
    return idx === -1 ? ranked.length : idx + 1;
  }, [ranked]);

  const topRanking = useMemo(() => ranked.slice(0, 10), [ranked]);

  const historyIn = useMemo(() => history.filter((h) => h.type === 'in'), [history]);
  const historyOut = useMemo(() => history.filter((h) => h.type === 'out'), [history]);

  const myStudentData = ranked.find((s) => s.id === CURRENT_STUDENT_ID);

  const handleEditOpen = () => {
    setEditForm(profile);
    setErrors({});
    setEditOpen(true);
  };

  const handleEditClose = () => {
    setEditOpen(false);
    setErrors({});
  };

  const handleSave = () => {
    const newErrors = {};
    if (!editForm.firstName?.trim()) newErrors.firstName = 'Ism majburiy';
    if (!editForm.lastName?.trim()) newErrors.lastName = 'Familiya majburiy';
    if (!editForm.email?.trim()) {
      newErrors.email = 'Email majburiy';
    } else if (!/^\S+@\S+\.\S+$/.test(editForm.email)) {
      newErrors.email = "Email noto'g'ri formatda";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Forma xatolarini tuzating');
      return;
    }

    updateProfile({
      ...editForm,
      avatar: getInitials(editForm.firstName, editForm.lastName),
    });
    toast.success("Profil muvaffaqiyatli yangilandi!");
    setEditOpen(false);
  };

  const tabs = [
    { id: 'stats', label: 'Statistika', icon: Target },
    { id: 'ranking', label: 'Reyting', icon: Trophy },
    { id: 'history', label: 'Coin tarixi', icon: History },
  ];

  return (
    <PageTransition>
      <div
        className="container"
        style={{
          paddingTop: '32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'relative',
            padding: '32px',
            borderRadius: '26px',
            background:
              'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.12) 50%, rgba(6, 182, 212, 0.1) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35), 0 0 40px rgba(99, 102, 241, 0.16)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-40%',
              right: '-10%',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '24px',
              flexWrap: 'wrap',
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              style={{
                position: 'relative',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: '104px',
                  height: '104px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
                  color: '#ffffff',
                  fontSize: '2.25rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-display)',
                  border: '4px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0 12px 32px rgba(99, 102, 241, 0.45)',
                }}
              >
                {profile.avatar}
              </div>
              <div
                style={{
                  position: 'absolute',
                  bottom: '-4px',
                  right: '-4px',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: rankTier.color,
                  border: '3px solid var(--bg-primary)',
                  color: '#0a0e1a',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  boxShadow: `0 0 16px ${rankTier.color}88`,
                }}
              >
                {rankTier.icon}
              </div>
            </motion.div>

            <div style={{ flex: 1, minWidth: '240px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  marginBottom: '10px',
                  flexWrap: 'wrap',
                }}
              >
                <h1
                  style={{
                    fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                    fontWeight: 800,
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '-0.025em',
                    color: '#f1f5f9',
                  }}
                >
                  {profile.firstName} {profile.lastName}
                </h1>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={Edit3}
                  onClick={handleEditOpen}
                >
                  Tahrirlash
                </Button>
              </div>

              {profile.bio && (
                <p
                  style={{
                    fontSize: '0.9375rem',
                    color: '#cbd5e1',
                    lineHeight: 1.6,
                    marginBottom: '16px',
                    maxWidth: '600px',
                  }}
                >
                  {profile.bio}
                </p>
              )}

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(21, 27, 46, 0.75)',
                    border: '1px solid rgba(148, 163, 184, 0.16)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: '#cbd5e1',
                  }}
                >
                  <Phone size={13} />
                  {profile.phone}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(21, 27, 46, 0.75)',
                    border: '1px solid rgba(148, 163, 184, 0.16)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: '#cbd5e1',
                  }}
                >
                  <Mail size={13} />
                  {profile.email}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(99, 102, 241, 0.14)',
                    border: '1px solid rgba(99, 102, 241, 0.35)',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    color: '#a5b4fc',
                  }}
                >
                  <GraduationCap size={13} />
                  {profile.className}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(6, 182, 212, 0.14)',
                    border: '1px solid rgba(6, 182, 212, 0.35)',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    color: '#67e8f9',
                  }}
                >
                  <MapPin size={13} />
                  {profile.branch}
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    background: 'rgba(148, 163, 184, 0.1)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: '#94a3b8',
                  }}
                >
                  <Calendar size={13} />
                  {formatDate(profile.joinedAt)} dan beri
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '18px',
          }}
        >
          <StatsMiniCard
            icon={Coins}
            label="Coin balans"
            value={formatCoin(coins)}
            sublabel="Sarflashga tayyor"
            color="gold"
            index={0}
          />
          <StatsMiniCard
            icon={Trophy}
            label="Reytingdagi o'rin"
            value={`#${myPosition}`}
            sublabel={`${ranked.length} o'quvchi ichida`}
            trend={myPosition <= 3 ? 'TOP 3' : myPosition <= 10 ? 'TOP 10' : null}
            trendDirection="up"
            color="cyan"
            index={1}
          />
          <StatsMiniCard
            icon={CheckCircle2}
            label="Bajarilgan vazifalar"
            value={completedTasks.length}
            sublabel="Umumiy hisobda"
            color="green"
            index={2}
          />
          <StatsMiniCard
            icon={Award}
            label="Daraja"
            value={rankTier.name}
            sublabel={`${rankTier.icon} ${rankTier.min}+ coin`}
            color="purple"
            index={3}
          />
        </div>

        <Card padding="24px" animate={false} glow="gold">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              marginBottom: '14px',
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
                background: 'rgba(251, 191, 36, 0.16)',
                border: '1.5px solid rgba(251, 191, 36, 0.4)',
                color: '#fcd34d',
                fontSize: '1.5rem',
              }}
            >
              {rankTier.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Joriy darajangiz
              </div>
              <div
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 800,
                  color: '#fcd34d',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.02em',
                }}
              >
                {rankTier.name}
              </div>
            </div>
            {nextRank && (
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Keyingi daraja
                </div>
                <div
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#cbd5e1',
                    fontFamily: 'var(--font-display)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  {nextRank.icon} {nextRank.name}
                </div>
              </div>
            )}
          </div>
          <ProgressBar value={rankProgress} height={10} color="gold" showLabel labelPosition="right" glow />
          {nextRank && (
            <p style={{ fontSize: '0.8125rem', color: '#94a3b8', marginTop: '10px' }}>
              Keyingi darajaga{' '}
              <strong style={{ color: '#fcd34d' }}>
                {formatCoin(Math.max(0, nextRank.min - coins))}
              </strong>{' '}
              coin qoldi
            </p>
          )}
        </Card>

        <div
          style={{
            display: 'flex',
            gap: '8px',
            background: 'rgba(21, 27, 46, 0.6)',
            padding: '6px',
            borderRadius: '14px',
            border: '1px solid rgba(148, 163, 184, 0.14)',
            overflowX: 'auto',
          }}
          className="no-scrollbar"
        >
          {tabs.map((tab) => {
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
                  minWidth: '120px',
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
          {activeTab === 'stats' && (
            <motion.div
              key="stats"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '18px',
              }}
            >
              <Card padding="22px" animate={false}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '11px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(16, 185, 129, 0.14)',
                      border: '1px solid rgba(16, 185, 129, 0.4)',
                      color: '#6ee7b7',
                    }}
                  >
                    <ArrowDownLeft size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Jami olingan
                    </div>
                    <div
                      style={{
                        fontSize: '1.375rem',
                        fontWeight: 800,
                        color: '#6ee7b7',
                        fontFamily: 'var(--font-display)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      +{formatCoin(totalEarned)}
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                  {historyIn.length} ta tranzaksiya
                </p>
              </Card>

              <Card padding="22px" animate={false}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '11px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(239, 68, 68, 0.14)',
                      border: '1px solid rgba(239, 68, 68, 0.4)',
                      color: '#fca5a5',
                    }}
                  >
                    <ArrowUpRight size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Jami sarflangan
                    </div>
                    <div
                      style={{
                        fontSize: '1.375rem',
                        fontWeight: 800,
                        color: '#fca5a5',
                        fontFamily: 'var(--font-display)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      −{formatCoin(totalSpent)}
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                  {historyOut.length} ta tranzaksiya
                </p>
              </Card>

              <Card padding="22px" animate={false}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '11px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(6, 182, 212, 0.14)',
                      border: '1px solid rgba(6, 182, 212, 0.4)',
                      color: '#67e8f9',
                    }}
                  >
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Tugatilgan darslar
                    </div>
                    <div
                      style={{
                        fontSize: '1.375rem',
                        fontWeight: 800,
                        color: '#67e8f9',
                        fontFamily: 'var(--font-display)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {myStudentData?.completedLessons || 0}
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                  Sinf: {profile.className}
                </p>
              </Card>

              <Card padding="22px" animate={false}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '12px',
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '11px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(236, 72, 153, 0.14)',
                      border: '1px solid rgba(236, 72, 153, 0.4)',
                      color: '#f9a8d4',
                    }}
                  >
                    <TrendingUp size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Sotib olingan sovg'alar
                    </div>
                    <div
                      style={{
                        fontSize: '1.375rem',
                        fontWeight: 800,
                        color: '#f9a8d4',
                        fontFamily: 'var(--font-display)',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {purchases.length}
                    </div>
                  </div>
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                  CoinShop'dan
                </p>
              </Card>
            </motion.div>
          )}

          {activeTab === 'ranking' && (
            <motion.div
              key="ranking"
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
                    gap: '10px',
                    marginBottom: '6px',
                  }}
                >
                  <Users size={18} color="#a5b4fc" />
                  <h3
                    style={{
                      fontSize: '1.125rem',
                      fontWeight: 700,
                      color: '#f1f5f9',
                      fontFamily: 'var(--font-display)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    Eng yaxshi 10 o'quvchi
                  </h3>
                </div>
                <p style={{ fontSize: '0.8125rem', color: '#94a3b8', marginBottom: '18px' }}>
                  Sizning o'rningiz: <strong style={{ color: '#a5b4fc' }}>#{myPosition}</strong> ({ranked.length} o'quvchi ichida)
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {topRanking.map((student, i) => (
                    <RankingRow
                      key={student.id}
                      student={student}
                      position={i + 1}
                      isCurrentUser={student.id === CURRENT_STUDENT_ID}
                      index={i}
                    />
                  ))}

                  {myPosition > 10 && myStudentData && (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '10px',
                          padding: '8px 0',
                          color: '#64748b',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                        }}
                      >
                        <div style={{ flex: 1, height: '1px', background: 'rgba(148, 163, 184, 0.15)' }} />
                        Sizning natijangiz
                        <div style={{ flex: 1, height: '1px', background: 'rgba(148, 163, 184, 0.15)' }} />
                      </div>
                      <RankingRow
                        student={myStudentData}
                        position={myPosition}
                        isCurrentUser
                        index={0}
                      />
                    </>
                  )}
                </div>
              </Card>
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
                        fontSize: '1.125rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        fontFamily: 'var(--font-display)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      Coin tranzaksiyalar tarixi
                    </h3>
                  </div>
                  <span
                    style={{
                      fontSize: '0.8125rem',
                      color: '#94a3b8',
                      fontWeight: 600,
                    }}
                  >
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
                    <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📊</div>
                    <p style={{ fontSize: '0.875rem' }}>
                      Hozircha tranzaksiyalar mavjud emas
                    </p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {history.map((item, i) => (
                      <CoinHistoryItem key={item.id} item={item} index={i} />
                    ))}
                  </div>
                )}
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Modal
        isOpen={editOpen}
        onClose={handleEditClose}
        title="Profilni tahrirlash"
        subtitle="Ma'lumotlaringizni yangilang"
        size="md"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={handleEditClose} leftIcon={X}>
              Bekor qilish
            </Button>
            <Button variant="primary" size="md" onClick={handleSave} leftIcon={Save}>
              Saqlash
            </Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <Input
              label="Ism"
              value={editForm.firstName || ''}
              onChange={(e) =>
                setEditForm({ ...editForm, firstName: e.target.value })
              }
              error={errors.firstName || ''}
              placeholder="Ismingiz"
            />
            <Input
              label="Familiya"
              value={editForm.lastName || ''}
              onChange={(e) =>
                setEditForm({ ...editForm, lastName: e.target.value })
              }
              error={errors.lastName || ''}
              placeholder="Familiyangiz"
            />
          </div>

          <Input
            label="Email"
            type="email"
            value={editForm.email || ''}
            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
            error={errors.email || ''}
            placeholder="email@example.com"
            icon={Mail}
          />

          <Input
            label="Bio"
            value={editForm.bio || ''}
            onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
            placeholder="O'zingiz haqingizda qisqacha..."
          />

          <div
            style={{
              padding: '12px 14px',
              borderRadius: '12px',
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px dashed rgba(99, 102, 241, 0.35)',
              fontSize: '0.8125rem',
              color: '#cbd5e1',
              lineHeight: 1.5,
            }}
          >
            <strong style={{ color: '#a5b4fc' }}>Eslatma:</strong> Sinf va filial
            administrator tomonidan belgilanadi. O'zgartirish uchun admin bilan bog'laning.
          </div>
        </div>
      </Modal>
    </PageTransition>
  );
};

export default Profile;