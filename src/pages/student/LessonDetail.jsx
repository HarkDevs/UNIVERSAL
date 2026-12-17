import { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Clock,
  ListChecks,
  Coins,
  CheckCircle2,
  PlayCircle,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Lightbulb,
  Award,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import LessonCard from '../../components/student/LessonCard';
import TaskItem from '../../components/student/TaskItem';
import Confetti from '../../components/common/Confetti';
import { useCoins } from '../../hooks/useCoins';
import { useToast } from '../../components/common/Toast';
import { COURSE_CATEGORIES } from '../../utils/constants';
import { LESSONS_BY_CATEGORY, getLessonById } from '../../data/lessons';
import { formatCoin } from '../../utils/helpers';

const LessonDetail = () => {
  const { categoryId, lessonId } = useParams();
  const navigate = useNavigate();
  const { completedTasks, completeTask } = useCoins();
  const toast = useToast();

  const [showConfetti, setShowConfetti] = useState(false);

  const category = useMemo(
    () => COURSE_CATEGORIES.find((c) => c.id === categoryId),
    [categoryId]
  );

  const lessons = useMemo(
    () => LESSONS_BY_CATEGORY[categoryId] || [],
    [categoryId]
  );

  const lesson = useMemo(
    () => (lessonId ? getLessonById(categoryId, lessonId) : null),
    [categoryId, lessonId]
  );

  const lessonIndex = useMemo(
    () => (lesson ? lessons.findIndex((l) => l.id === lesson.id) : -1),
    [lessons, lesson]
  );

  const prevLesson = lessonIndex > 0 ? lessons[lessonIndex - 1] : null;
  const nextLesson =
    lessonIndex >= 0 && lessonIndex < lessons.length - 1
      ? lessons[lessonIndex + 1]
      : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [lessonId, categoryId]);

  if (!category) {
    return (
      <PageTransition>
        <div className="container" style={{ paddingTop: '48px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', color: '#f1f5f9', marginBottom: '16px' }}>
            Bo'lim topilmadi
          </h1>
          <Button variant="primary" leftIcon={ArrowLeft} onClick={() => navigate('/student/lessons')}>
            Darsliklarga qaytish
          </Button>
        </div>
      </PageTransition>
    );
  }

  if (!lessonId) {
    const completedCount = lessons.filter((l) => {
      const tasks = l.tasks || [];
      return tasks.length > 0 && tasks.every((t) => completedTasks.includes(t.id));
    }).length;

    const totalTasks = lessons.reduce((s, l) => s + (l.tasks?.length || 0), 0);
    const totalCoins = lessons.reduce(
      (s, l) => s + (l.tasks || []).reduce((ts, t) => ts + (t.reward || 0), 0),
      0
    );

    return (
      <PageTransition>
        <div
          className="container"
          style={{
            paddingTop: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          <Link
            to="/student/lessons"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: '#94a3b8',
              alignSelf: 'flex-start',
              transition: 'color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#cbd5e1')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
          >
            <ArrowLeft size={15} />
            Barcha bo'limlar
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              position: 'relative',
              padding: '32px',
              borderRadius: '24px',
              background: `linear-gradient(135deg, ${category.color}22 0%, rgba(21, 27, 46, 0.85) 55%, rgba(17, 23, 38, 0.9) 100%)`,
              border: `1px solid ${category.color}55`,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-40%',
                right: '-10%',
                width: '300px',
                height: '300px',
                borderRadius: '50%',
                background: `radial-gradient(circle, ${category.color}44 0%, transparent 70%)`,
                filter: 'blur(40px)',
                pointerEvents: 'none',
              }}
            />

            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: `${category.color}22`,
                  border: `1px solid ${category.color}66`,
                  color: category.color,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  alignSelf: 'flex-start',
                }}
              >
                <BookOpen size={13} />
                BO'LIM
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
                {category.name}
              </h1>

              <p style={{ fontSize: '1rem', color: '#cbd5e1', maxWidth: '640px', lineHeight: 1.6 }}>
                {category.description ||
                  `${lessons.length} ta dars — boshlang'ichdan yuqori darajagacha. Har bir dars amaliy vazifalar bilan mustahkamlanadi.`}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginTop: '4px',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    background: 'rgba(21, 27, 46, 0.7)',
                    border: '1px solid rgba(148, 163, 184, 0.16)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: '#cbd5e1',
                  }}
                >
                  <BookOpen size={14} />
                  {lessons.length} dars
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    background: 'rgba(21, 27, 46, 0.7)',
                    border: '1px solid rgba(148, 163, 184, 0.16)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    color: '#cbd5e1',
                  }}
                >
                  <ListChecks size={14} />
                  {totalTasks} vazifa
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    background: 'rgba(251, 191, 36, 0.14)',
                    border: '1px solid rgba(251, 191, 36, 0.4)',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    color: '#fcd34d',
                  }}
                >
                  <Coins size={14} />
                  {formatCoin(totalCoins)} coin
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.14)',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    color: '#6ee7b7',
                  }}
                >
                  <Award size={14} />
                  {completedCount}/{lessons.length} tugatilgan
                </div>
              </div>
            </div>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '18px',
            }}
          >
            {lessons.map((l, i) => {
              const tasks = l.tasks || [];
              const completedCountLocal = tasks.filter((t) =>
                completedTasks.includes(t.id)
              ).length;
              const isCompleted =
                tasks.length > 0 && completedCountLocal === tasks.length;

              return (
                <LessonCard
                  key={l.id}
                  lesson={l}
                  categoryColor={category.color}
                  isCompleted={isCompleted}
                  completedTasksCount={completedCountLocal}
                  index={i}
                  onClick={() =>
                    navigate(`/student/lessons/${categoryId}/${l.id}`)
                  }
                />
              );
            })}
          </div>
        </div>
      </PageTransition>
    );
  }

  if (!lesson) {
    return (
      <PageTransition>
        <div className="container" style={{ paddingTop: '48px', textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', color: '#f1f5f9', marginBottom: '16px' }}>
            Dars topilmadi
          </h1>
          <Button
            variant="primary"
            leftIcon={ArrowLeft}
            onClick={() => navigate(`/student/lessons/${categoryId}`)}
          >
            Bo'limga qaytish
          </Button>
        </div>
      </PageTransition>
    );
  }

  const tasks = lesson.tasks || [];
  const completedInLesson = tasks.filter((t) => completedTasks.includes(t.id)).length;
  const totalInLesson = tasks.length;
  const allDone = totalInLesson > 0 && completedInLesson === totalInLesson;
  const progressPercent =
    totalInLesson > 0 ? Math.round((completedInLesson / totalInLesson) * 100) : 0;
  const totalReward = tasks.reduce((s, t) => s + (t.reward || 0), 0);

  const handleTaskComplete = (task) => {
    const result = completeTask(task.id, task.reward, task.title);
    if (result.success) {
      toast.coin(`+${task.reward} coin — "${task.title}" bajarildi!`);
      const willBeAllDone =
        completedInLesson + 1 === totalInLesson;
      if (willBeAllDone) {
        setTimeout(() => {
          setShowConfetti(true);
          toast.success(`Dars tugatildi! 🎉 +${formatCoin(task.reward)} coin`);
        }, 400);
      }
    }
  };

  return (
    <PageTransition>
      <div
        className="container"
        style={{
          paddingTop: '24px',
          paddingBottom: '40px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.8125rem',
            fontWeight: 600,
            color: '#64748b',
            flexWrap: 'wrap',
          }}
        >
          <Link
            to="/student/lessons"
            style={{ color: '#94a3b8', transition: 'color 0.15s' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#cbd5e1')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
          >
            Darsliklar
          </Link>
          <ChevronRight size={14} />
          <Link
            to={`/student/lessons/${categoryId}`}
            style={{ color: '#94a3b8', transition: 'color 0.15s' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#cbd5e1')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#94a3b8')}
          >
            {category.name}
          </Link>
          <ChevronRight size={14} />
          <span style={{ color: category.color }}>{lesson.title}</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'relative',
            padding: '28px',
            borderRadius: '22px',
            background: `linear-gradient(135deg, ${category.color}22 0%, rgba(21, 27, 46, 0.85) 55%, rgba(17, 23, 38, 0.9) 100%)`,
            border: `1px solid ${category.color}55`,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-40%',
              right: '-10%',
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: `radial-gradient(circle, ${category.color}44 0%, transparent 70%)`,
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '5px 11px',
                  borderRadius: '999px',
                  background: `${category.color}22`,
                  border: `1px solid ${category.color}66`,
                  color: category.color,
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                {category.name}
              </span>
              <span
                style={{
                  padding: '5px 11px',
                  borderRadius: '999px',
                  background: 'rgba(148, 163, 184, 0.14)',
                  border: '1px solid rgba(148, 163, 184, 0.28)',
                  color: '#cbd5e1',
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                {lesson.level}
              </span>
              {allDone && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '5px 11px',
                    borderRadius: '999px',
                    background: 'rgba(16, 185, 129, 0.18)',
                    border: '1px solid rgba(16, 185, 129, 0.45)',
                    color: '#6ee7b7',
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                  }}
                >
                  <CheckCircle2 size={12} />
                  Tugatilgan
                </span>
              )}
            </div>

            <h1
              style={{
                fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.025em',
                lineHeight: 1.2,
                color: '#f1f5f9',
              }}
            >
              {lesson.title}
            </h1>

            <p style={{ fontSize: '0.9375rem', color: '#cbd5e1', lineHeight: 1.6 }}>
              {lesson.description}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 13px',
                  borderRadius: '10px',
                  background: 'rgba(21, 27, 46, 0.7)',
                  border: '1px solid rgba(148, 163, 184, 0.16)',
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: '#cbd5e1',
                }}
              >
                <Clock size={14} />
                {lesson.duration} daqiqa
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 13px',
                  borderRadius: '10px',
                  background: 'rgba(251, 191, 36, 0.14)',
                  border: '1px solid rgba(251, 191, 36, 0.4)',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  color: '#fcd34d',
                }}
              >
                <Coins size={14} />
                +{formatCoin(totalReward)} coin
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '7px 13px',
                  borderRadius: '10px',
                  background: 'rgba(99, 102, 241, 0.14)',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  color: '#a5b4fc',
                }}
              >
                <ListChecks size={14} />
                {completedInLesson}/{totalInLesson} vazifa
              </div>
            </div>

            {totalInLesson > 0 && (
              <div>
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
                    Dars progressi
                  </span>
                  <span style={{ color: category.color, fontWeight: 700 }}>
                    {progressPercent}%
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
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                      height: '100%',
                      borderRadius: '999px',
                      background: allDone
                        ? 'linear-gradient(90deg, #10b981, #06b6d4)'
                        : `linear-gradient(90deg, ${category.color}, ${category.color}88)`,
                      boxShadow: `0 0 16px ${category.color}88`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </motion.div>

        <Card padding="28px" animate={false}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(99, 102, 241, 0.16)',
                border: '1px solid rgba(99, 102, 241, 0.4)',
                color: '#a5b4fc',
              }}
            >
              <BookOpen size={18} />
            </div>
            <h2
              style={{
                fontSize: '1.25rem',
                fontWeight: 700,
                color: '#f1f5f9',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.015em',
              }}
            >
              Nazariya
            </h2>
          </div>

          <div
            style={{
              padding: '20px',
              borderRadius: '14px',
              background: 'rgba(15, 20, 34, 0.7)',
              border: '1px solid rgba(148, 163, 184, 0.12)',
              color: '#e2e8f0',
              fontSize: '0.9375rem',
              lineHeight: 1.75,
              whiteSpace: 'pre-wrap',
              fontFamily: 'var(--font-body)',
            }}
          >
            {lesson.content}
          </div>
        </Card>

        <Card padding="28px" animate={false} glow={allDone ? 'green' : null}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
              marginBottom: '20px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(251, 191, 36, 0.16)',
                  border: '1px solid rgba(251, 191, 36, 0.4)',
                  color: '#fcd34d',
                }}
              >
                <ListChecks size={18} />
              </div>
              <h2
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.015em',
                }}
              >
                Vazifalar
              </h2>
            </div>

            {allDone ? (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  background: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(16, 185, 129, 0.45)',
                  color: '#6ee7b7',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                }}
              >
                <CheckCircle2 size={14} />
                Barcha vazifalar bajarilgan
              </span>
            ) : (
              <span
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: '#94a3b8',
                }}
              >
                {completedInLesson}/{totalInLesson} bajarildi
              </span>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {tasks.map((task, i) => (
              <TaskItem
                key={task.id}
                task={task}
                isCompleted={completedTasks.includes(task.id)}
                onComplete={handleTaskComplete}
                index={i}
              />
            ))}
          </div>

          {allDone && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                marginTop: '20px',
                padding: '18px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.16) 0%, rgba(6, 182, 212, 0.12) 100%)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '13px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(16, 185, 129, 0.22)',
                  border: '1px solid rgba(16, 185, 129, 0.5)',
                  color: '#6ee7b7',
                  flexShrink: 0,
                }}
              >
                <Sparkles size={22} />
              </div>
              <div style={{ flex: 1 }}>
                <h4
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    marginBottom: '4px',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  Ajoyib ish! 🎉
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#cbd5e1' }}>
                  Siz bu darsni to'liq tugatdingiz. Davom eting!
                </p>
              </div>
            </motion.div>
          )}
        </Card>

        <div
          style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
          }}
        >
          {prevLesson ? (
            <Button
              variant="ghost"
              leftIcon={ChevronLeft}
              onClick={() =>
                navigate(`/student/lessons/${categoryId}/${prevLesson.id}`)
              }
            >
              {prevLesson.title.length > 32
                ? prevLesson.title.slice(0, 32) + '...'
                : prevLesson.title}
            </Button>
          ) : (
            <div />
          )}

          {nextLesson ? (
            <Button
              variant="primary"
              rightIcon={ChevronRight}
              onClick={() =>
                navigate(`/student/lessons/${categoryId}/${nextLesson.id}`)
              }
            >
              Keyingi: {nextLesson.title.length > 28
                ? nextLesson.title.slice(0, 28) + '...'
                : nextLesson.title}
            </Button>
          ) : (
            <Button
              variant="success"
              rightIcon={ArrowRight}
              onClick={() => navigate(`/student/lessons/${categoryId}`)}
            >
              Bo'limga qaytish
            </Button>
          )}
        </div>
      </div>

      <Confetti isActive={showConfetti} onComplete={() => setShowConfetti(false)} duration={2800} />
    </PageTransition>
  );
};

export default LessonDetail;