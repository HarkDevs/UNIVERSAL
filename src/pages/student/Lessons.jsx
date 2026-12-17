import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Search, Filter, Coins, Clock, TrendingUp, Award } from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import CategoryCard from '../../components/student/CategoryCard';
import StatsMiniCard from '../../components/student/StatsMiniCard';
import { useCoins } from '../../hooks/useCoins';
import { COURSE_CATEGORIES } from '../../utils/constants';
import { LESSONS_BY_CATEGORY, getCategoryStats } from '../../data/lessons';
import { formatCoin } from '../../utils/helpers';

const Lessons = () => {
  const navigate = useNavigate();
  const { completedTasks } = useCoins();
  const [searchQuery, setSearchQuery] = useState('');

  const categoryData = useMemo(() => {
    return COURSE_CATEGORIES.map((cat) => {
      const lessons = LESSONS_BY_CATEGORY[cat.id] || [];
      const stats = getCategoryStats(cat.id);

      const completedLessons = lessons.filter((lesson) => {
        const tasks = lesson.tasks || [];
        if (tasks.length === 0) return false;
        return tasks.every((t) => completedTasks.includes(t.id));
      }).length;

      return {
        category: cat,
        ...stats,
        completedLessons,
        totalLessons: lessons.length,
      };
    });
  }, [completedTasks]);

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return categoryData;
    const q = searchQuery.toLowerCase().trim();
    return categoryData.filter((c) =>
      c.category.name.toLowerCase().includes(q)
    );
  }, [categoryData, searchQuery]);

  const overallStats = useMemo(() => {
    const totalLessons = categoryData.reduce((s, c) => s + c.totalLessons, 0);
    const totalCompleted = categoryData.reduce((s, c) => s + c.completedLessons, 0);
    const totalCoins = categoryData.reduce((s, c) => s + c.totalCoins, 0);
    const totalDuration = categoryData.reduce((s, c) => s + c.totalDuration, 0);
    return { totalLessons, totalCompleted, totalCoins, totalDuration };
  }, [categoryData]);

  return (
    <PageTransition>
      <div
        className="container"
        style={{
          paddingTop: '32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '28px',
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
              'linear-gradient(135deg, rgba(99, 102, 241, 0.18) 0%, rgba(139, 92, 246, 0.1) 50%, rgba(6, 182, 212, 0.1) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.3), 0 0 40px rgba(99, 102, 241, 0.14)',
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

          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: '999px',
                background: 'rgba(99, 102, 241, 0.2)',
                border: '1px solid rgba(99, 102, 241, 0.4)',
                color: '#a5b4fc',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.04em',
                alignSelf: 'flex-start',
              }}
            >
              <BookOpen size={13} />
              DARSLIKLAR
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
              Bilim olish yo'lini{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #a5b4fc 0%, #67e8f9 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                tanlang
              </span>
            </h1>

            <p style={{ fontSize: '1rem', color: '#cbd5e1', maxWidth: '640px', lineHeight: 1.6 }}>
              Har bir bo'lim alohida darslar, amaliy vazifalar va coin mukofotlaridan iborat.
              O'zingizga mos yo'nalishni tanlang va o'rganishni boshlang.
            </p>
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
            icon={BookOpen}
            label="Jami darslar"
            value={overallStats.totalLessons}
            sublabel={`${overallStats.totalCompleted} ta tugatilgan`}
            color="primary"
            index={0}
          />
          <StatsMiniCard
            icon={Coins}
            label="Mavjud coinlar"
            value={formatCoin(overallStats.totalCoins)}
            sublabel="Barcha vazifalarni bajarsangiz"
            color="gold"
            index={1}
          />
          <StatsMiniCard
            icon={Clock}
            label="Umumiy davomiylik"
            value={`${overallStats.totalDuration} daq`}
            sublabel="O'rtacha {taxminan}"
            color="cyan"
            index={2}
          />
          <StatsMiniCard
            icon={Award}
            label="Bo'limlar"
            value={categoryData.length}
            sublabel="Har birida alohida yo'nalish"
            color="purple"
            index={3}
          />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Filter size={18} color="#94a3b8" />
            <span
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                color: '#94a3b8',
              }}
            >
              Bo'limlar ({filteredCategories.length})
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 16px',
              borderRadius: '12px',
              background: 'rgba(21, 27, 46, 0.75)',
              border: '1px solid rgba(148, 163, 184, 0.18)',
              minWidth: '280px',
              flex: '1 1 280px',
              maxWidth: '420px',
            }}
          >
            <Search size={16} color="#64748b" />
            <input
              type="text"
              placeholder="Bo'lim nomini qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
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
        </div>

        {filteredCategories.length === 0 ? (
          <Card padding="48px 24px">
            <div style={{ textAlign: 'center', color: '#94a3b8' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🔍</div>
              <h3
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  marginBottom: '8px',
                }}
              >
                Hech narsa topilmadi
              </h3>
              <p style={{ fontSize: '0.875rem' }}>Boshqa so'z bilan qidirib ko'ring</p>
            </div>
          </Card>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '20px',
            }}
          >
            {filteredCategories.map((item, i) => (
              <CategoryCard
                key={item.category.id}
                category={item.category}
                lessonCount={item.totalLessons}
                completedLessons={item.completedLessons}
                totalCoins={item.totalCoins}
                onClick={() =>
                  navigate(`/student/lessons/${item.category.id}`)
                }
                index={i}
              />
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{
            padding: '24px',
            borderRadius: '20px',
            background:
              'linear-gradient(135deg, rgba(16, 185, 129, 0.12) 0%, rgba(6, 182, 212, 0.08) 100%)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(16, 185, 129, 0.18)',
              border: '1px solid rgba(16, 185, 129, 0.45)',
              color: '#6ee7b7',
              flexShrink: 0,
            }}
          >
            <TrendingUp size={22} />
          </div>
          <div style={{ flex: 1, minWidth: '240px' }}>
            <h3
              style={{
                fontSize: '1rem',
                fontWeight: 700,
                color: '#f1f5f9',
                marginBottom: '4px',
                fontFamily: 'var(--font-display)',
              }}
            >
              Qanday o'rganish samarali?
            </h3>
            <p style={{ fontSize: '0.875rem', color: '#cbd5e1', lineHeight: 1.55 }}>
              Har bir darsni diqqat bilan o'qing, vazifalarni albatta bajaring va amaliyot qiling.
              Ketma-ketlikni buzmang — bilim mustahkam bo'lishi uchun.
            </p>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Lessons;