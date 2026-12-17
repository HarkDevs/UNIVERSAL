import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Coins,
  BookOpen,
  Trophy,
  TrendingUp,
  PlayCircle,
  ArrowRight,
  Sparkles,
  Target,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatsMiniCard from '../../components/student/StatsMiniCard';
import { useAuth } from '../../hooks/useAuth';
import { useCoins } from '../../hooks/useCoins';
import { COURSE_CATEGORIES } from '../../utils/constants';
import { LESSONS_BY_CATEGORY } from '../../data/lessons';
import { getRankedStudents, CURRENT_STUDENT_ID } from '../../data/students';
import {
  formatCoin,
  getGreeting,
  calcRank,
  calcRankProgress,
  calcNextRank,
} from '../../utils/helpers';

const Home = () => {
  const navigate = useNavigate();
  const { profile } = useAuth();
  const { coins, completedTasks, history } = useCoins();

  const greeting = getGreeting();
  const rankTier = calcRank(coins);
  const nextRank = calcNextRank(coins);
  const rankProgress = calcRankProgress(coins);

  const totalLessons = useMemo(() => {
    return COURSE_CATEGORIES.reduce(
      (sum, cat) => sum + (LESSONS_BY_CATEGORY[cat.id]?.length || 0),
      0
    );
  }, []);

  const totalTasks = useMemo(() => {
    return COURSE_CATEGORIES.reduce((sum, cat) => {
      const lessons = LESSONS_BY_CATEGORY[cat.id] || [];
      return sum + lessons.reduce((s, l) => s + (l.tasks?.length || 0), 0);
    }, 0);
  }, []);

  const completedCount = completedTasks.length;
  const overallProgress = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  const myPosition = useMemo(() => {
    const ranked = getRankedStudents(coins);
    const idx = ranked.findIndex((s) => s.id === CURRENT_STUDENT_ID);
    return idx + 1;
  }, [coins]);

  const totalStudents = getRankedStudents().length;

  const continueLesson = useMemo(() => {
    for (const cat of COURSE_CATEGORIES) {
      const lessons = LESSONS_BY_CATEGORY[cat.id] || [];
      for (const lesson of lessons) {
        const tasks = lesson.tasks || [];
        const done = tasks.filter((t) => completedTasks.includes(t.id)).length;
        if (done < tasks.length) {
          return { category: cat, lesson };
        }
      }
    }
    return null;
  }, [completedTasks]);

  const recentHistory = history.slice(0, 4);

  return (
    <PageTransition>
      <div className="container" style={{ paddingTop: '32px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'relative',
            padding: '32px',
            borderRadius: '26px',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.12) 50%, rgba(6, 182, 212, 0.12) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35), 0 0 40px rgba(99, 102, 241, 0.18)',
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
              position: 'absolute',
              bottom: '-40%',
              left: '-5%',
              width: '260px',
              height: '260px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: 'rgba(99, 102, 241, 0.2)',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  color: '#a5b4fc',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}
              >
                <Sparkles size={13} />
                {rankTier.icon} {rankTier.name} daraja
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  color: '#6ee7b7',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                <TrendingUp size={13} />
                #{myPosition} / {totalStudents} reyting
              </span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.03em',
                lineHeight: 1.15,
                color: '#f1f5f9',
              }}
            >
              {greeting},{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #a5b4fc 0%, #67e8f9 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {profile.firstName}!
              </span>
            </h1>

            <p style={{ fontSize: '1rem', color: '#cbd5e1', maxWidth: '560px', lineHeight: 1.6 }}>
              Bugun yangi narsa o'rganishga tayyormisiz? Sizning progressIngiz{' '}
              <strong style={{ color: '#a5b4fc' }}>{overallProgress}%</strong> ni tashkil etmoqda.
            </p>

            {nextRank && (
              <div style={{ maxWidth: '420px' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '8px',
                    fontSize: '0.8125rem',
                  }}
                >
                  <span style={{ color: '#cbd5e1', fontWeight: 600 }}>
                    Keyingi daraja: <strong style={{ color: '#fcd34d' }}>{nextRank.icon} {nextRank.name}</strong>
                  </span>
                  <span style={{ color: '#94a3b8', fontWeight: 600 }}>
                    {rankProgress}%
                  </span>
                </div>
                <div
                  style={{
                    height: '8px',
                    borderRadius: '999px',
                    background: 'rgba(148, 163, 184, 0.14)',
                    overflow: 'hidden',
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${rankProgress}%` }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      height: '100%',
                      borderRadius: '999px',
                      background: 'linear-gradient(90deg, #fbbf24 0%, #f59e0b 100%)',
                      boxShadow: '0 0 16px rgba(251, 191, 36, 0.6)',
                    }}
                  />
                </div>
              </div>
            )}

            {continueLesson && (
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '4px' }}>
                <Button
                  variant="primary"
                  size="lg"
                  leftIcon={PlayCircle}
                  rightIcon={ArrowRight}
                  onClick={() =>
                    navigate(
                      `/student/lessons/${continueLesson.category.id}/${continueLesson.lesson.id}`
                    )
                  }
                >
                  Davom etish: {continueLesson.lesson.title}
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  leftIcon={BookOpen}
                  onClick={() => navigate('/student/lessons')}
                >
                  Barcha darslar
                </Button>
              </div>
            )}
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
            sublabel="Sovg'alarga almashtiring"
            color="gold"
            index={0}
          />
          <StatsMiniCard
            icon={CheckCircle2}
            label="Bajarilgan vazifalar"
            value={completedCount}
            sublabel={`${totalTasks} ta vazifadan`}
            trend={overallProgress > 0 ? `${overallProgress}%` : null}
            trendDirection="up"
            color="green"
            index={1}
          />
          <StatsMiniCard
            icon={Trophy}
            label="Reytingdagi o'rningiz"
            value={`#${myPosition}`}
            sublabel={`${totalStudents} o'quvchi ichida`}
            trend={myPosition <= 3 ? 'TOP 3' : null}
            trendDirection="up"
            color="cyan"
            index={2}
          />
          <StatsMiniCard
            icon={Target}
            label="Umumiy progress"
            value={`${overallProgress}%`}
            sublabel={`${totalLessons} ta dars mavjud`}
            color="primary"
            index={3}
          />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
            gap: '20px',
          }}
          className="home-grid"
        >
          <Card padding="26px" animate={false}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '18px',
              }}
            >
              <div>
                <h3
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    fontFamily: 'var(--font-display)',
                    letterSpacing: '-0.01em',
                    marginBottom: '4px',
                  }}
                >
                  So'nggi coin tranzaksiyalari
                </h3>
                <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                  Oxirgi {recentHistory.length} ta amal
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                rightIcon={ArrowRight}
                onClick={() => navigate('/student/profile')}
              >
                Barchasi
              </Button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {recentHistory.length === 0 ? (
                <div
                  style={{
                    padding: '32px 20px',
                    textAlign: 'center',
                    color: '#94a3b8',
                    fontSize: '0.875rem',
                  }}
                >
                  Hozircha tranzaksiyalar yo'q
                </div>
              ) : (
                recentHistory.map((h, i) => {
                  const isIn = h.type === 'in';
                  return (
                    <motion.div
                      key={h.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        padding: '12px 14px',
                        borderRadius: '12px',
                        background: 'rgba(21, 27, 46, 0.55)',
                        border: '1px solid rgba(148, 163, 184, 0.1)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '10px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            background: isIn
                              ? 'rgba(16, 185, 129, 0.16)'
                              : 'rgba(239, 68, 68, 0.16)',
                            color: isIn ? '#6ee7b7' : '#fca5a5',
                            flexShrink: 0,
                          }}
                        >
                          {isIn ? '↓' : '↑'}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <div
                            style={{
                              fontSize: '0.875rem',
                              fontWeight: 600,
                              color: '#f1f5f9',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                            }}
                          >
                            {h.reason}
                          </div>
                          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                            {new Date(h.createdAt).toLocaleString('uz-UZ', {
                              day: '2-digit',
                              month: '2-digit',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </div>
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: '0.9375rem',
                          fontWeight: 800,
                          color: isIn ? '#6ee7b7' : '#fca5a5',
                          fontFamily: 'var(--font-display)',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {isIn ? '+' : '−'}
                        {formatCoin(h.amount)}
                      </div>
                    </motion.div>
                  );
                })
              )}
            </div>
          </Card>

          <Card padding="26px" animate={false} glow="gold">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'linear-gradient(135deg, rgba(251, 191, 36, 0.22) 0%, rgba(245, 158, 11, 0.14) 100%)',
                  border: '1.5px solid rgba(251, 191, 36, 0.5)',
                  color: '#fcd34d',
                }}
              >
                <Coins size={22} />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Jami coin
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fcd34d', fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
                  {formatCoin(coins)}
                </div>
              </div>
            </div>

            <p style={{ fontSize: '0.8125rem', color: '#94a3b8', lineHeight: 1.55, marginBottom: '16px' }}>
              Ko'proq coin yig'ib, CoinShop'dan ajoyib sovg'alarga almashtiring!
            </p>

            <Button
              variant="gold"
              size="md"
              fullWidth
              rightIcon={ArrowRight}
              onClick={() => navigate('/student/shop')}
            >
              CoinShop'ga o'tish
            </Button>
          </Card>
        </div>

        <Card padding="26px" animate={false}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '18px',
              gap: '14px',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.01em',
                  marginBottom: '4px',
                }}
              >
                Kurs bo'limlari
              </h3>
              <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
                Har bir bo'limda amaliy darslar va vazifalar
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              rightIcon={ArrowRight}
              onClick={() => navigate('/student/lessons')}
            >
              Barchasi
            </Button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '14px',
            }}
          >
            {COURSE_CATEGORIES.map((cat, i) => {
              const lessons = LESSONS_BY_CATEGORY[cat.id] || [];
              const tasksCount = lessons.reduce((s, l) => s + (l.tasks?.length || 0), 0);
              const done = lessons.reduce((s, l) => {
                return s + (l.tasks || []).filter((t) => completedTasks.includes(t.id)).length;
              }, 0);
              const pct = tasksCount > 0 ? Math.round((done / tasksCount) * 100) : 0;

              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  whileHover={{ y: -3 }}
                  onClick={() => navigate('/student/lessons')}
                  style={{
                    padding: '16px',
                    borderRadius: '14px',
                    background: `linear-gradient(150deg, ${cat.color}18 0%, rgba(21, 27, 46, 0.7) 100%)`,
                    border: `1px solid ${cat.color}44`,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: `${cat.color}22`,
                        border: `1px solid ${cat.color}55`,
                        color: cat.color,
                        fontSize: '1rem',
                        fontWeight: 700,
                      }}
                    >
                      {cat.name.charAt(0)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f1f5f9' }}>
                        {cat.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                        {lessons.length} dars
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      height: '5px',
                      borderRadius: '999px',
                      background: 'rgba(148, 163, 184, 0.14)',
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.9, delay: 0.2 + i * 0.06 }}
                      style={{
                        height: '100%',
                        borderRadius: '999px',
                        background: `linear-gradient(90deg, ${cat.color} 0%, ${cat.color}88 100%)`,
                      }}
                    />
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: 600 }}>
                    {pct}% tugatilgan
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Card>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .home-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </PageTransition>
  );
};

export default Home;