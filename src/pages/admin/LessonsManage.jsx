import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Search,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Copy,
  Filter,
  ChevronDown,
  Coins,
  Clock,
  ListChecks,
  CheckCircle2,
  X,
  Layers,
  Save,
  BarChart3,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import StatCard from '../../components/admin/StatCard';
import { useToast } from '../../components/common/Toast';
import { COURSE_CATEGORIES } from '../../utils/constants';
import { LESSONS_BY_CATEGORY, getCategoryStats, getTotalLessonsCount, getTotalTasksCount } from '../../data/lessons';
import { formatNumber, formatCoin } from '../../utils/helpers';

const LEVELS = ["Boshlang'ich", "O'rta", "Yuqori"];

const LEVEL_COLORS = {
  "Boshlang'ich": { bg: 'rgba(16, 185, 129, 0.16)', border: 'rgba(16, 185, 129, 0.4)', text: '#6ee7b7' },
  "O'rta": { bg: 'rgba(251, 191, 36, 0.16)', border: 'rgba(251, 191, 36, 0.4)', text: '#fcd34d' },
  "Yuqori": { bg: 'rgba(239, 68, 68, 0.16)', border: 'rgba(239, 68, 68, 0.4)', text: '#fca5a5' },
};

const LessonsManage = () => {
  const toast = useToast();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingLesson, setEditingLesson] = useState(null);
  const [deletingLesson, setDeletingLesson] = useState(null);
  const [previewLesson, setPreviewLesson] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const [newLessonForm, setNewLessonForm] = useState({
    categoryId: COURSE_CATEGORIES[0].id,
    title: '',
    description: '',
    duration: 15,
    level: "Boshlang'ich",
    content: '',
  });

  const allLessons = useMemo(() => {
    const result = [];
    Object.entries(LESSONS_BY_CATEGORY).forEach(([categoryId, lessons]) => {
      const cat = COURSE_CATEGORIES.find((c) => c.id === categoryId);
      lessons.forEach((lesson) => {
        result.push({
          ...lesson,
          categoryId,
          categoryName: cat?.name || categoryId,
          categoryColor: cat?.color || '#6366f1',
        });
      });
    });
    return result;
  }, []);

  const filteredLessons = useMemo(() => {
    let result = [...allLessons];

    if (selectedCategory !== 'all') {
      result = result.filter((l) => l.categoryId === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q)
      );
    }

    return result;
  }, [allLessons, selectedCategory, searchQuery]);

  const totalLessons = getTotalLessonsCount();
  const totalTasks = getTotalTasksCount();
  const totalDuration = allLessons.reduce((s, l) => s + (l.duration || 0), 0);

  const handleCreateLesson = () => {
    if (!newLessonForm.title.trim()) {
      toast.error('Dars nomi majburiy');
      return;
    }
    if (!newLessonForm.description.trim()) {
      toast.error('Tavsif majburiy');
      return;
    }
    toast.success(`"${newLessonForm.title}" darsi yaratildi`);
    setShowCreateForm(false);
    setNewLessonForm({
      categoryId: COURSE_CATEGORIES[0].id,
      title: '',
      description: '',
      duration: 15,
      level: "Boshlang'ich",
      content: '',
    });
  };

  const handleDeleteLesson = () => {
    if (!deletingLesson) return;
    toast.success(`"${deletingLesson.title}" darsi o'chirildi`);
    setDeletingLesson(null);
  };

  const handleDuplicate = (lesson) => {
    toast.success(`"${lesson.title}" darsidan nusxa olindi`);
  };

  return (
    <PageTransition>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <div>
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
              Darslarni boshqarish
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
              Jami {totalLessons} ta dars — qo'shish, tahrirlash, o'chirish
            </p>
          </div>

          <Button
            variant="primary"
            size="md"
            leftIcon={Plus}
            onClick={() => setShowCreateForm(true)}
          >
            Yangi dars
          </Button>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
          }}
        >
          <StatCard
            icon={BookOpen}
            label="Jami darslar"
            value={totalLessons}
            color="primary"
            index={0}
          />
          <StatCard
            icon={ListChecks}
            label="Jami vazifalar"
            value={totalTasks}
            color="cyan"
            index={1}
          />
          <StatCard
            icon={Clock}
            label="Umumiy davomiylik"
            value={`${totalDuration} daq`}
            color="purple"
            index={2}
          />
          <StatCard
            icon={Layers}
            label="Bo'limlar"
            value={COURSE_CATEGORIES.length}
            color="green"
            index={3}
          />
        </div>

        <div
          style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 14px',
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
              placeholder="Dars nomini qidirish..."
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
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{ color: '#64748b', cursor: 'pointer' }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <motion.button
              onClick={() => setSelectedCategory('all')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '9px 14px',
                borderRadius: '11px',
                background:
                  selectedCategory === 'all'
                    ? 'rgba(99, 102, 241, 0.2)'
                    : 'rgba(21, 27, 46, 0.6)',
                border: `1px solid ${selectedCategory === 'all' ? 'rgba(99, 102, 241, 0.45)' : 'rgba(148, 163, 184, 0.14)'}`,
                color: selectedCategory === 'all' ? '#a5b4fc' : '#94a3b8',
                fontSize: '0.8125rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Barchasi ({allLessons.length})
            </motion.button>
            {COURSE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              const count = (LESSONS_BY_CATEGORY[cat.id] || []).length;
              return (
                <motion.button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '9px 14px',
                    borderRadius: '11px',
                    background: active ? `${cat.color}22` : 'rgba(21, 27, 46, 0.6)',
                    border: `1px solid ${active ? `${cat.color}88` : 'rgba(148, 163, 184, 0.14)'}`,
                    color: active ? cat.color : '#94a3b8',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {cat.name} ({count})
                </motion.button>
              );
            })}
          </div>
        </div>

        {filteredLessons.length === 0 ? (
          <Card padding="48px 24px">
            <div style={{ textAlign: 'center', color: '#94a3b8' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>📚</div>
              <h3
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  marginBottom: '8px',
                }}
              >
                Darslar topilmadi
              </h3>
              <p style={{ fontSize: '0.875rem', marginBottom: '16px' }}>
                Filtr yoki qidiruvni o'zgartirib ko'ring
              </p>
            </div>
          </Card>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {filteredLessons.map((lesson, i) => {
              const tasksCount = lesson.tasks?.length || 0;
              const totalCoins = (lesson.tasks || []).reduce((s, t) => s + (t.reward || 0), 0);
              const levelStyle = LEVEL_COLORS[lesson.level] || LEVEL_COLORS["Boshlang'ich"];

              return (
                <motion.div
                  key={`${lesson.categoryId}-${lesson.id}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    background: 'rgba(21, 27, 46, 0.55)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(30, 39, 64, 0.78)';
                    e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(21, 27, 46, 0.55)';
                    e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.1)';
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
                      background: `${lesson.categoryColor}22`,
                      border: `1px solid ${lesson.categoryColor}55`,
                      color: lesson.categoryColor,
                      fontSize: '1rem',
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {lesson.categoryName.charAt(0)}
                  </div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '4px',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.9rem',
                          fontWeight: 700,
                          color: '#f1f5f9',
                        }}
                      >
                        {lesson.title}
                      </span>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                          background: `${lesson.categoryColor}22`,
                          border: `1px solid ${lesson.categoryColor}55`,
                          color: lesson.categoryColor,
                        }}
                      >
                        {lesson.categoryName}
                      </span>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.6875rem',
                          fontWeight: 700,
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase',
                          background: levelStyle.bg,
                          border: `1px solid ${levelStyle.border}`,
                          color: levelStyle.text,
                        }}
                      >
                        {lesson.level}
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: '#94a3b8',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        marginBottom: '8px',
                      }}
                    >
                      {lesson.description}
                    </div>

                    <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.75rem',
                          color: '#94a3b8',
                          fontWeight: 600,
                        }}
                      >
                        <Clock size={12} />
                        {lesson.duration} daq
                      </div>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.75rem',
                          color: '#94a3b8',
                          fontWeight: 600,
                        }}
                      >
                        <ListChecks size={12} />
                        {tasksCount} vazifa
                      </div>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.75rem',
                          color: '#fcd34d',
                          fontWeight: 700,
                        }}
                      >
                        <Coins size={12} />
                        {formatCoin(totalCoins)}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
                    <motion.button
                      onClick={() => setPreviewLesson(lesson)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title="Ko'rish"
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '9px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(6, 182, 212, 0.12)',
                        border: '1px solid rgba(6, 182, 212, 0.35)',
                        color: '#67e8f9',
                        cursor: 'pointer',
                      }}
                    >
                      <Eye size={15} />
                    </motion.button>
                    <motion.button
                      onClick={() => setEditingLesson(lesson)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title="Tahrirlash"
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '9px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(99, 102, 241, 0.12)',
                        border: '1px solid rgba(99, 102, 241, 0.35)',
                        color: '#a5b4fc',
                        cursor: 'pointer',
                      }}
                    >
                      <Edit3 size={15} />
                    </motion.button>
                    <motion.button
                      onClick={() => handleDuplicate(lesson)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title="Nusxa olish"
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '9px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(139, 92, 246, 0.12)',
                        border: '1px solid rgba(139, 92, 246, 0.35)',
                        color: '#c4b5fd',
                        cursor: 'pointer',
                      }}
                    >
                      <Copy size={15} />
                    </motion.button>
                    <motion.button
                      onClick={() => setDeletingLesson(lesson)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      title="O'chirish"
                      style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '9px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(239, 68, 68, 0.12)',
                        border: '1px solid rgba(239, 68, 68, 0.35)',
                        color: '#fca5a5',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={15} />
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      <Modal
        isOpen={showCreateForm}
        onClose={() => setShowCreateForm(false)}
        title="Yangi dars yaratish"
        subtitle="Barcha majburiy maydonlarni to'ldiring"
        size="lg"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={() => setShowCreateForm(false)}>
              Bekor qilish
            </Button>
            <Button variant="primary" size="md" leftIcon={Save} onClick={handleCreateLesson}>
              Yaratish
            </Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
              Bo'lim
            </label>
            <select
              value={newLessonForm.categoryId}
              onChange={(e) =>
                setNewLessonForm({ ...newLessonForm, categoryId: e.target.value })
              }
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(21, 27, 46, 0.75)',
                border: '1px solid rgba(148, 163, 184, 0.22)',
                color: '#f1f5f9',
                fontSize: '0.9375rem',
                fontWeight: 500,
                cursor: 'pointer',
                outline: 'none',
              }}
            >
              {COURSE_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Dars nomi"
            value={newLessonForm.title}
            onChange={(e) =>
              setNewLessonForm({ ...newLessonForm, title: e.target.value })
            }
            placeholder="Masalan: HTML asoslari"
          />

          <Input
            label="Tavsif"
            value={newLessonForm.description}
            onChange={(e) =>
              setNewLessonForm({ ...newLessonForm, description: e.target.value })
            }
            placeholder="Dars haqida qisqacha..."
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <Input
              label="Davomiylik (daqiqa)"
              type="number"
              value={newLessonForm.duration}
              onChange={(e) =>
                setNewLessonForm({
                  ...newLessonForm,
                  duration: Number(e.target.value) || 0,
                })
              }
              placeholder="15"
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
                Daraja
              </label>
              <select
                value={newLessonForm.level}
                onChange={(e) =>
                  setNewLessonForm({ ...newLessonForm, level: e.target.value })
                }
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'rgba(21, 27, 46, 0.75)',
                  border: '1px solid rgba(148, 163, 184, 0.22)',
                  color: '#f1f5f9',
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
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
              Nazariya (matn)
            </label>
            <textarea
              value={newLessonForm.content}
              onChange={(e) =>
                setNewLessonForm({ ...newLessonForm, content: e.target.value })
              }
              placeholder="Darsning to'liq nazariy qismi..."
              rows={6}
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
        </div>
      </Modal>

      <Modal
        isOpen={!!previewLesson}
        onClose={() => setPreviewLesson(null)}
        title="Darsni ko'rish"
        subtitle={previewLesson?.categoryName}
        size="lg"
      >
        {previewLesson && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <h3
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  marginBottom: '6px',
                  fontFamily: 'var(--font-display)',
                }}
              >
                {previewLesson.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
                {previewLesson.description}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <div
                style={{
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: `${previewLesson.categoryColor}22`,
                  border: `1px solid ${previewLesson.categoryColor}55`,
                  color: previewLesson.categoryColor,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                {previewLesson.categoryName}
              </div>
              <div
                style={{
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: 'rgba(148, 163, 184, 0.14)',
                  border: '1px solid rgba(148, 163, 184, 0.28)',
                  color: '#cbd5e1',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                {previewLesson.level}
              </div>
              <div
                style={{
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: 'rgba(6, 182, 212, 0.14)',
                  border: '1px solid rgba(6, 182, 212, 0.4)',
                  color: '#67e8f9',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                }}
              >
                {previewLesson.duration} daqiqa
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#94a3b8',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: '8px',
                }}
              >
                Nazariya
              </div>
              <div
                style={{
                  padding: '16px',
                  borderRadius: '12px',
                  background: 'rgba(15, 20, 34, 0.7)',
                  border: '1px solid rgba(148, 163, 184, 0.12)',
                  fontSize: '0.8125rem',
                  color: '#e2e8f0',
                  lineHeight: 1.65,
                  whiteSpace: 'pre-wrap',
                  maxHeight: '280px',
                  overflowY: 'auto',
                }}
              >
                {previewLesson.content}
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: '#94a3b8',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: '8px',
                }}
              >
                Vazifalar ({previewLesson.tasks?.length || 0})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {(previewLesson.tasks || []).map((task, i) => (
                  <div
                    key={task.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'rgba(21, 27, 46, 0.55)',
                      border: '1px solid rgba(148, 163, 184, 0.1)',
                    }}
                  >
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'rgba(99, 102, 241, 0.2)',
                        color: '#a5b4fc',
                        fontSize: '0.6875rem',
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </div>
                    <span style={{ flex: 1, fontSize: '0.8125rem', color: '#cbd5e1', fontWeight: 600 }}>
                      {task.title}
                    </span>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px',
                        fontSize: '0.75rem',
                        color: '#fcd34d',
                        fontWeight: 700,
                      }}
                    >
                      <Coins size={11} />+{task.reward}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={!!editingLesson}
        onClose={() => setEditingLesson(null)}
        title="Darsni tahrirlash"
        subtitle={editingLesson?.title}
        size="md"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={() => setEditingLesson(null)}>
              Bekor qilish
            </Button>
            <Button
              variant="primary"
              size="md"
              leftIcon={Save}
              onClick={() => {
                toast.success("Dars muvaffaqiyatli saqlandi");
                setEditingLesson(null);
              }}
            >
              Saqlash
            </Button>
          </>
        }
      >
        {editingLesson && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <Input
              label="Dars nomi"
              value={editingLesson.title}
              onChange={(e) =>
                setEditingLesson({ ...editingLesson, title: e.target.value })
              }
            />
            <Input
              label="Tavsif"
              value={editingLesson.description}
              onChange={(e) =>
                setEditingLesson({ ...editingLesson, description: e.target.value })
              }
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
              <strong style={{ color: '#a5b4fc' }}>Eslatma:</strong> Bu demo
              rejimda ishlaydi. Haqiqiy tizimda o'zgarishlar serverga saqlanadi.
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={!!deletingLesson}
        onClose={() => setDeletingLesson(null)}
        title="Darsni o'chirish"
        size="sm"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={() => setDeletingLesson(null)}>
              Bekor qilish
            </Button>
            <Button variant="danger" size="md" leftIcon={Trash2} onClick={handleDeleteLesson}>
              Ha, o'chirish
            </Button>
          </>
        }
      >
        {deletingLesson && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div
              style={{
                padding: '14px',
                borderRadius: '12px',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                color: '#fecaca',
                fontSize: '0.875rem',
                lineHeight: 1.5,
              }}
            >
              <strong>"{deletingLesson.title}"</strong> darsini o'chirmoqchimisiz?
              Bu amalni qaytarib bo'lmaydi.
            </div>
            <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
              Darsdagi {deletingLesson.tasks?.length || 0} ta vazifa ham o'chiriladi.
            </p>
          </div>
        )}
      </Modal>
    </PageTransition>
  );
};

export default LessonsManage;