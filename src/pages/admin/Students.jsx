import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Search,
  Filter,
  Plus,
  Download,
  ChevronDown,
  ArrowUpDown,
  X,
  CheckCircle2,
  Clock,
  Ban,
  UserCheck,
  UserX,
  Coins,
  BookOpen,
  TrendingUp,
  Layers,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatCard from '../../components/admin/StatCard';
import StudentRow from '../../components/admin/StudentRow';
import StudentModal from '../../components/admin/StudentModal';
import { useToast } from '../../components/common/Toast';
import {
  ADMIN_STUDENTS,
  BRANCHES,
  CLASS_NAMES,
  STATUS_LABELS,
  STATUS_COLORS,
  getTotalStats,
} from '../../data/adminStudents';
import { formatNumber } from '../../utils/helpers';

const SORT_FIELDS = [
  { id: 'fullName', label: 'Ism' },
  { id: 'coins', label: 'Coin' },
  { id: 'completedLessons', label: 'Darslar' },
  { id: 'averageScore', label: 'Ball' },
  { id: 'attendanceRate', label: 'Davomat' },
];

const STATUS_FILTERS = [
  { id: 'all', label: 'Barchasi', icon: Users },
  { id: 'active', label: 'Faol', icon: UserCheck },
  { id: 'inactive', label: 'Nofaol', icon: Clock },
  { id: 'blocked', label: 'Bloklangan', icon: Ban },
];

const Students = () => {
  const toast = useToast();

  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState('all');
  const [classFilter, setClassFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortField, setSortField] = useState('coins');
  const [sortDirection, setSortDirection] = useState('desc');
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const stats = useMemo(() => getTotalStats(), []);

  const filteredStudents = useMemo(() => {
    let result = [...ADMIN_STUDENTS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (s) =>
          s.fullName.toLowerCase().includes(q) ||
          s.phone.toLowerCase().includes(q) ||
          s.email.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q)
      );
    }

    if (branchFilter !== 'all') {
      result = result.filter((s) => s.branch === branchFilter);
    }

    if (classFilter !== 'all') {
      result = result.filter((s) => s.className === classFilter);
    }

    if (statusFilter !== 'all') {
      result = result.filter((s) => s.status === statusFilter);
    }

    result.sort((a, b) => {
      const av = a[sortField];
      const bv = b[sortField];
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortDirection === 'asc' ? av - bv : bv - av;
      }
      const as = String(av).toLowerCase();
      const bs = String(bv).toLowerCase();
      return sortDirection === 'asc' ? as.localeCompare(bs) : bs.localeCompare(as);
    });

    return result;
  }, [searchQuery, branchFilter, classFilter, statusFilter, sortField, sortDirection]);

  const activeFilterCount = [
    branchFilter !== 'all',
    classFilter !== 'all',
    statusFilter !== 'all',
  ].filter(Boolean).length;

  const clearFilters = () => {
    setBranchFilter('all');
    setClassFilter('all');
    setStatusFilter('all');
    setSearchQuery('');
  };

  const handleSortSelect = (field) => {
    if (field === sortField) {
      setSortDirection((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
    setShowSortDropdown(false);
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Ism', 'Sinf', 'Filial', 'Telefon', 'Coin', 'Darslar', 'Holat'];
    const rows = filteredStudents.map((s) => [
      s.id,
      s.fullName,
      s.className,
      s.branch,
      s.phone,
      s.coins,
      `${s.completedLessons}/${s.totalLessons}`,
      STATUS_LABELS[s.status],
    ]);
    const csvContent =
      '\uFEFF' + [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `oquvchilar-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('CSV fayl yuklab olindi');
  };

  const currentSortLabel =
    SORT_FIELDS.find((f) => f.id === sortField)?.label || 'Saralash';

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
              O'quvchilar boshqaruvi
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
              Jami {ADMIN_STUDENTS.length} ta o'quvchi — qidiruv, filtr va boshqarish
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Button
              variant="ghost"
              size="md"
              leftIcon={Download}
              onClick={handleExportCSV}
            >
              CSV yuklab olish
            </Button>
            <Button
              variant="primary"
              size="md"
              leftIcon={Plus}
              onClick={() => toast.info("Yangi o'quvchi qo'shish tez orada")}
            >
              Yangi o'quvchi
            </Button>
          </div>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
          }}
        >
          <StatCard
            icon={Users}
            label="Jami o'quvchilar"
            value={stats.total}
            color="primary"
            index={0}
          />
          <StatCard
            icon={UserCheck}
            label="Faol"
            value={stats.active}
            sublabel={`${Math.round((stats.active / stats.total) * 100)}% tashkil etadi`}
            color="green"
            index={1}
          />
          <StatCard
            icon={Clock}
            label="Nofaol"
            value={stats.inactive}
            color="orange"
            index={2}
          />
          <StatCard
            icon={Ban}
            label="Bloklangan"
            value={stats.blocked}
            color="pink"
            index={3}
          />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
          }}
        >
          {STATUS_FILTERS.map((filter) => {
            const Icon = filter.icon;
            const active = statusFilter === filter.id;
            const count =
              filter.id === 'all'
                ? ADMIN_STUDENTS.length
                : ADMIN_STUDENTS.filter((s) => s.status === filter.id).length;

            return (
              <motion.button
                key={filter.id}
                onClick={() => setStatusFilter(filter.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '9px 15px',
                  borderRadius: '12px',
                  background: active
                    ? 'rgba(99, 102, 241, 0.2)'
                    : 'rgba(21, 27, 46, 0.6)',
                  border: `1px solid ${active ? 'rgba(99, 102, 241, 0.5)' : 'rgba(148, 163, 184, 0.14)'}`,
                  color: active ? '#a5b4fc' : '#94a3b8',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                <Icon size={14} />
                {filter.label}
                <span
                  style={{
                    padding: '2px 7px',
                    borderRadius: '999px',
                    background: active
                      ? 'rgba(255, 255, 255, 0.14)'
                      : 'rgba(148, 163, 184, 0.14)',
                    fontSize: '0.6875rem',
                    fontWeight: 800,
                  }}
                >
                  {count}
                </span>
              </motion.button>
            );
          })}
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
              placeholder="Ism, telefon, email yoki ID..."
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
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#64748b',
                  cursor: 'pointer',
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          <motion.button
            onClick={() => setShowFilters((v) => !v)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 14px',
              borderRadius: '12px',
              background: showFilters
                ? 'rgba(99, 102, 241, 0.16)'
                : 'rgba(21, 27, 46, 0.75)',
              border: `1px solid ${showFilters ? 'rgba(99, 102, 241, 0.45)' : 'rgba(148, 163, 184, 0.18)'}`,
              color: showFilters ? '#a5b4fc' : '#cbd5e1',
              fontSize: '0.8125rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            <Filter size={14} />
            Filtrlar
            {activeFilterCount > 0 && (
              <span
                style={{
                  padding: '2px 7px',
                  borderRadius: '999px',
                  background: 'rgba(99, 102, 241, 0.35)',
                  color: '#c7d2fe',
                  fontSize: '0.6875rem',
                  fontWeight: 800,
                }}
              >
                {activeFilterCount}
              </span>
            )}
          </motion.button>

          <div style={{ position: 'relative' }}>
            <motion.button
              onClick={() => setShowSortDropdown((v) => !v)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 14px',
                borderRadius: '12px',
                background: 'rgba(21, 27, 46, 0.75)',
                border: '1px solid rgba(148, 163, 184, 0.18)',
                color: '#cbd5e1',
                fontSize: '0.8125rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <ArrowUpDown size={14} />
              {currentSortLabel}
              <ChevronDown
                size={14}
                style={{
                  transition: 'transform 0.2s',
                  transform: showSortDropdown ? 'rotate(180deg)' : 'rotate(0)',
                }}
              />
            </motion.button>

            <AnimatePresence>
              {showSortDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute',
                    top: '52px',
                    right: 0,
                    minWidth: '200px',
                    background: 'rgba(17, 23, 38, 0.98)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(148, 163, 184, 0.2)',
                    borderRadius: '14px',
                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.5)',
                    padding: '8px',
                    zIndex: 50,
                  }}
                >
                  {SORT_FIELDS.map((field) => {
                    const active = sortField === field.id;
                    return (
                      <button
                        key={field.id}
                        onClick={() => handleSortSelect(field.id)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '9px 12px',
                          borderRadius: '9px',
                          background: active
                            ? 'rgba(99, 102, 241, 0.16)'
                            : 'transparent',
                          color: active ? '#a5b4fc' : '#cbd5e1',
                          fontSize: '0.8125rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          textAlign: 'left',
                        }}
                        onMouseEnter={(e) => {
                          if (!active) {
                            e.currentTarget.style.background =
                              'rgba(148, 163, 184, 0.08)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!active) {
                            e.currentTarget.style.background = 'transparent';
                          }
                        }}
                      >
                        {field.label}
                        {active && (
                          <span
                            style={{
                              fontSize: '0.6875rem',
                              color: '#a5b4fc',
                              fontWeight: 800,
                            }}
                          >
                            {sortDirection === 'asc' ? '↑' : '↓'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {activeFilterCount > 0 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={clearFilters}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '10px 14px',
                borderRadius: '12px',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                color: '#fca5a5',
                fontSize: '0.8125rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <X size={14} />
              Tozalash
            </motion.button>
          )}
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              style={{ overflow: 'hidden' }}
            >
              <Card padding="20px" animate={false}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '14px',
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#94a3b8',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '8px',
                      }}
                    >
                      Filial
                    </label>
                    <select
                      value={branchFilter}
                      onChange={(e) => setBranchFilter(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        background: 'rgba(21, 27, 46, 0.75)',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        color: '#f1f5f9',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                        outline: 'none',
                      }}
                    >
                      <option value="all">Barchasi</option>
                      {BRANCHES.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      style={{
                        display: 'block',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#94a3b8',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '8px',
                      }}
                    >
                      Sinf
                    </label>
                    <select
                      value={classFilter}
                      onChange={(e) => setClassFilter(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        background: 'rgba(21, 27, 46, 0.75)',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        color: '#f1f5f9',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                        outline: 'none',
                      }}
                    >
                      <option value="all">Barchasi</option>
                      {CLASS_NAMES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <Card padding="20px" animate={false}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '16px',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={16} color="#94a3b8" />
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#cbd5e1' }}>
                {filteredStudents.length} ta natija
              </span>
            </div>
            <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
              Saralash: <strong style={{ color: '#a5b4fc' }}>{currentSortLabel}</strong>{' '}
              {sortDirection === 'asc' ? '↑' : '↓'}
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2.2fr 1.2fr 1fr 1fr 1fr 0.8fr 60px',
              alignItems: 'center',
              gap: '16px',
              padding: '0 18px 12px 18px',
              borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
              marginBottom: '10px',
            }}
            className="students-header"
          >
            {['O\'quvchi', 'Sinf / Filial', 'Coin', 'Darslar', 'Davomat', 'Holat', ''].map(
              (h, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    color: '#64748b',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    textAlign: i === 6 ? 'right' : 'left',
                  }}
                >
                  {h}
                </div>
              )
            )}
          </div>

          {filteredStudents.length === 0 ? (
            <div
              style={{
                padding: '48px 20px',
                textAlign: 'center',
                color: '#94a3b8',
              }}
            >
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🔍</div>
              <h3
                style={{
                  fontSize: '1.0625rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  marginBottom: '6px',
                }}
              >
                O'quvchilar topilmadi
              </h3>
              <p style={{ fontSize: '0.875rem', marginBottom: '16px' }}>
                Filtr yoki qidiruvni o'zgartirib ko'ring
              </p>
              <Button variant="ghost" size="md" onClick={clearFilters}>
                Filtrlarni tozalash
              </Button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {filteredStudents.map((student, i) => (
                <StudentRow
                  key={student.id}
                  student={student}
                  onView={(s) => setSelectedStudent(s)}
                  index={i}
                />
              ))}
            </div>
          )}
        </Card>
      </div>

      <StudentModal
        student={selectedStudent}
        isOpen={!!selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />

      <style>{`
        @media (max-width: 1024px) {
          .students-header {
            display: none !important;
          }
        }
      `}</style>
    </PageTransition>
  );
};

export default Students;