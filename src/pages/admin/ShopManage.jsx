import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Search,
  Plus,
  Edit3,
  Trash2,
  Eye,
  Coins,
  Package,
  Star,
  TrendingUp,
  X,
  Save,
  Filter,
  Sparkles,
  BarChart3,
  Layers,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Modal from '../../components/common/Modal';
import StatCard from '../../components/admin/StatCard';
import { useToast } from '../../components/common/Toast';
import { SHOP_ITEMS } from '../../data/shopItems';
import { SHOP_CATEGORIES } from '../../utils/constants';
import { formatNumber, formatCoin } from '../../utils/helpers';

const CATEGORY_LIST = [
  { id: SHOP_CATEGORIES.ALL, label: 'Barchasi', color: '#6366f1' },
  { id: SHOP_CATEGORIES.TECH, label: 'Texnika', color: '#06b6d4' },
  { id: SHOP_CATEGORIES.EDUCATION, label: "Ta'lim", color: '#8b5cf6' },
  { id: SHOP_CATEGORIES.MERCH, label: 'Merch', color: '#ec4899' },
  { id: SHOP_CATEGORIES.CERTIFICATE, label: 'Sertifikat', color: '#fbbf24' },
  { id: SHOP_CATEGORIES.BONUS, label: 'Bonus', color: '#10b981' },
];

const ShopManage = () => {
  const toast = useToast();

  const [selectedCategory, setSelectedCategory] = useState(SHOP_CATEGORIES.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [previewItem, setPreviewItem] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const [newItemForm, setNewItemForm] = useState({
    name: '',
    description: '',
    price: 1000,
    category: SHOP_CATEGORIES.TECH,
    icon: '🎁',
    stock: 10,
    featured: false,
    badge: '',
  });

  const filteredItems = useMemo(() => {
    let result = [...SHOP_ITEMS];

    if (selectedCategory !== SHOP_CATEGORIES.ALL) {
      result = result.filter((i) => i.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      );
    }

    return result;
  }, [selectedCategory, searchQuery]);

  const stats = useMemo(() => {
    const total = SHOP_ITEMS.length;
    const featured = SHOP_ITEMS.filter((i) => i.featured).length;
    const lowStock = SHOP_ITEMS.filter((i) => i.stock <= 5).length;
    const totalValue = SHOP_ITEMS.reduce((s, i) => s + i.price * i.stock, 0);
    const avgPrice = Math.round(
      SHOP_ITEMS.reduce((s, i) => s + i.price, 0) / total
    );
    return { total, featured, lowStock, totalValue, avgPrice };
  }, []);

  const handleCreate = () => {
    if (!newItemForm.name.trim()) {
      toast.error('Mahsulot nomi majburiy');
      return;
    }
    if (!newItemForm.description.trim()) {
      toast.error('Tavsif majburiy');
      return;
    }
    if (newItemForm.price <= 0) {
      toast.error("Narx 0 dan katta bo'lishi kerak");
      return;
    }
    toast.success(`"${newItemForm.name}" mahsuloti yaratildi`);
    setShowCreateForm(false);
    setNewItemForm({
      name: '',
      description: '',
      price: 1000,
      category: SHOP_CATEGORIES.TECH,
      icon: '🎁',
      stock: 10,
      featured: false,
      badge: '',
    });
  };

  const handleDelete = () => {
    if (!deletingItem) return;
    toast.success(`"${deletingItem.name}" mahsuloti o'chirildi`);
    setDeletingItem(null);
  };

  const ICON_OPTIONS = ['📱', '💻', '🎧', '⌨️', '🖱️', '🎓', '📚', '📖', '👕', '👚', '☕', '🎒', '🏆', '📜', '💡', '📝', '🎤', '🪙', '🎁', '🎮'];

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
              CoinShop mahsulotlari
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#94a3b8' }}>
              Jami {stats.total} ta mahsulot — narx, zaxira va kategoriyalarni boshqaring
            </p>
          </div>

          <Button
            variant="primary"
            size="md"
            leftIcon={Plus}
            onClick={() => setShowCreateForm(true)}
          >
            Yangi mahsulot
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
            icon={ShoppingBag}
            label="Jami mahsulotlar"
            value={stats.total}
            color="primary"
            index={0}
          />
          <StatCard
            icon={Star}
            label="Tanlangan (featured)"
            value={stats.featured}
            sublabel="Bosh sahifada ko'rinadi"
            color="gold"
            index={1}
          />
          <StatCard
            icon={Package}
            label="Kam zaxira"
            value={stats.lowStock}
            sublabel="5 dona yoki kamroq"
            trend={stats.lowStock > 0 ? 'Diqqat' : null}
            trendDirection="down"
            color="orange"
            index={2}
          />
          <StatCard
            icon={Coins}
            label="Umumiy qiymat"
            value={formatNumber(stats.totalValue)}
            sublabel={`O'rtacha narx: ${formatCoin(stats.avgPrice)}`}
            color="cyan"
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
              placeholder="Mahsulot nomini qidirish..."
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
            {CATEGORY_LIST.map((cat) => {
              const active = selectedCategory === cat.id;
              const count =
                cat.id === SHOP_CATEGORIES.ALL
                  ? SHOP_ITEMS.length
                  : SHOP_ITEMS.filter((i) => i.category === cat.id).length;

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
                    background: active
                      ? `${cat.color}22`
                      : 'rgba(21, 27, 46, 0.6)',
                    border: `1px solid ${active ? `${cat.color}88` : 'rgba(148, 163, 184, 0.14)'}`,
                    color: active ? cat.color : '#94a3b8',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {cat.label} ({count})
                </motion.button>
              );
            })}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <Card padding="48px 24px">
            <div style={{ textAlign: 'center', color: '#94a3b8' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🛒</div>
              <h3
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  marginBottom: '8px',
                }}
              >
                Mahsulotlar topilmadi
              </h3>
              <p style={{ fontSize: '0.875rem' }}>
                Filtr yoki qidiruvni o'zgartirib ko'ring
              </p>
            </div>
          </Card>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '16px',
            }}
          >
            {filteredItems.map((item, i) => {
              const catColor =
                CATEGORY_LIST.find((c) => c.id === item.category)?.color ||
                '#6366f1';

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                  whileHover={{ y: -4 }}
                  style={{
                    position: 'relative',
                    padding: '18px',
                    borderRadius: '18px',
                    background: item.featured
                      ? 'linear-gradient(150deg, rgba(251, 191, 36, 0.12) 0%, rgba(21, 27, 46, 0.85) 100%)'
                      : 'rgba(21, 27, 46, 0.65)',
                    border: item.featured
                      ? '1px solid rgba(251, 191, 36, 0.4)'
                      : '1px solid rgba(148, 163, 184, 0.14)',
                    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.25)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div
                      style={{
                        width: '56px',
                        height: '56px',
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.75rem',
                        background: 'rgba(148, 163, 184, 0.08)',
                        border: '1px solid rgba(148, 163, 184, 0.18)',
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          marginBottom: '4px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <span
                          style={{
                            padding: '2px 8px',
                            borderRadius: '999px',
                            fontSize: '0.625rem',
                            fontWeight: 700,
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                            background: `${catColor}22`,
                            border: `1px solid ${catColor}55`,
                            color: catColor,
                          }}
                        >
                          {item.category}
                        </span>
                        {item.badge && (
                          <span
                            style={{
                              padding: '2px 8px',
                              borderRadius: '999px',
                              fontSize: '0.625rem',
                              fontWeight: 700,
                              letterSpacing: '0.04em',
                              textTransform: 'uppercase',
                              background: 'rgba(251, 191, 36, 0.22)',
                              border: '1px solid rgba(251, 191, 36, 0.5)',
                              color: '#fcd34d',
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                        {item.featured && (
                          <Star size={12} color="#fcd34d" fill="#fcd34d" />
                        )}
                      </div>

                      <div
                        style={{
                          fontSize: '0.9375rem',
                          fontWeight: 700,
                          color: '#f1f5f9',
                          marginBottom: '4px',
                          lineHeight: 1.3,
                        }}
                      >
                        {item.name}
                      </div>
                      <p
                        style={{
                          fontSize: '0.75rem',
                          color: '#94a3b8',
                          lineHeight: 1.45,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '10px',
                      paddingTop: '10px',
                      borderTop: '1px solid rgba(148, 163, 184, 0.1)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '1rem',
                        fontWeight: 800,
                        color: '#fcd34d',
                        fontFamily: 'var(--font-display)',
                      }}
                    >
                      <Coins size={15} />
                      {formatCoin(item.price)}
                    </div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: item.stock <= 5 ? '#fca5a5' : '#94a3b8',
                      }}
                    >
                      <Package size={12} />
                      {item.stock} dona
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    <motion.button
                      onClick={() => setPreviewItem(item)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        flex: 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '5px',
                        padding: '8px 10px',
                        borderRadius: '10px',
                        background: 'rgba(6, 182, 212, 0.12)',
                        border: '1px solid rgba(6, 182, 212, 0.35)',
                        color: '#67e8f9',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      <Eye size={13} />
                      Ko'rish
                    </motion.button>
                    <motion.button
                      onClick={() => setEditingItem(item)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        flex: 1,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '5px',
                        padding: '8px 10px',
                        borderRadius: '10px',
                        background: 'rgba(99, 102, 241, 0.12)',
                        border: '1px solid rgba(99, 102, 241, 0.35)',
                        color: '#a5b4fc',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      <Edit3 size={13} />
                      Tahrirlash
                    </motion.button>
                    <motion.button
                      onClick={() => setDeletingItem(item)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      style={{
                        width: '36px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '8px',
                        borderRadius: '10px',
                        background: 'rgba(239, 68, 68, 0.12)',
                        border: '1px solid rgba(239, 68, 68, 0.35)',
                        color: '#fca5a5',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={13} />
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        <Card padding="24px" animate={false}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '11px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(139, 92, 246, 0.16)',
                border: '1px solid rgba(139, 92, 246, 0.4)',
                color: '#c4b5fd',
              }}
            >
              <BarChart3 size={18} />
            </div>
            <div>
              <h3
                style={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-display)',
                }}
              >
                Kategoriyalar bo'yicha taqsimot
              </h3>
              <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                Mahsulotlar soni va umumiy qiymat
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '12px',
            }}
          >
            {CATEGORY_LIST.filter((c) => c.id !== SHOP_CATEGORIES.ALL).map((cat) => {
              const items = SHOP_ITEMS.filter((i) => i.category === cat.id);
              const total = items.reduce((s, i) => s + i.price, 0);
              return (
                <div
                  key={cat.id}
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    background: `linear-gradient(150deg, ${cat.color}14 0%, rgba(21, 27, 46, 0.7) 100%)`,
                    border: `1px solid ${cat.color}40`,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '8px' }}>
                    <div
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        background: cat.color,
                        boxShadow: `0 0 8px ${cat.color}`,
                      }}
                    />
                    <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#f1f5f9' }}>
                      {cat.label}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Soni</span>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: cat.color }}>
                      {items.length}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Qiymat</span>
                    <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#fcd34d' }}>
                      {formatNumber(total)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      <Modal
        isOpen={showCreateForm}
        onClose={() => setShowCreateForm(false)}
        title="Yangi mahsulot yaratish"
        subtitle="CoinShop uchun yangi sovg'a"
        size="md"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={() => setShowCreateForm(false)}>
              Bekor qilish
            </Button>
            <Button variant="primary" size="md" leftIcon={Save} onClick={handleCreate}>
              Yaratish
            </Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <Input
            label="Mahsulot nomi"
            value={newItemForm.name}
            onChange={(e) => setNewItemForm({ ...newItemForm, name: e.target.value })}
            placeholder="Masalan: iPhone 15 Pro"
          />

          <Input
            label="Tavsif"
            value={newItemForm.description}
            onChange={(e) => setNewItemForm({ ...newItemForm, description: e.target.value })}
            placeholder="Mahsulot haqida qisqacha..."
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <Input
              label="Narx (coin)"
              type="number"
              value={newItemForm.price}
              onChange={(e) =>
                setNewItemForm({ ...newItemForm, price: Number(e.target.value) || 0 })
              }
            />
            <Input
              label="Zaxira (dona)"
              type="number"
              value={newItemForm.stock}
              onChange={(e) =>
                setNewItemForm({ ...newItemForm, stock: Number(e.target.value) || 0 })
              }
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
              Kategoriya
            </label>
            <select
              value={newItemForm.category}
              onChange={(e) => setNewItemForm({ ...newItemForm, category: e.target.value })}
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
              {CATEGORY_LIST.filter((c) => c.id !== SHOP_CATEGORIES.ALL).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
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
              Ikonka
            </label>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                padding: '12px',
                borderRadius: '12px',
                background: 'rgba(21, 27, 46, 0.55)',
                border: '1px solid rgba(148, 163, 184, 0.14)',
              }}
            >
              {ICON_OPTIONS.map((icon) => {
                const active = newItemForm.icon === icon;
                return (
                  <motion.button
                    key={icon}
                    onClick={() => setNewItemForm({ ...newItemForm, icon })}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.92 }}
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                      background: active ? 'rgba(99, 102, 241, 0.24)' : 'rgba(148, 163, 184, 0.08)',
                      border: `1.5px solid ${active ? 'rgba(99, 102, 241, 0.6)' : 'rgba(148, 163, 184, 0.16)'}`,
                      cursor: 'pointer',
                    }}
                  >
                    {icon}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <label
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 14px',
                borderRadius: '12px',
                background: 'rgba(21, 27, 46, 0.55)',
                border: '1px solid rgba(148, 163, 184, 0.14)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={newItemForm.featured}
                onChange={(e) =>
                  setNewItemForm({ ...newItemForm, featured: e.target.checked })
                }
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <span style={{ fontSize: '0.875rem', color: '#cbd5e1', fontWeight: 600 }}>
                Tanlangan (featured)
              </span>
            </label>

            <Input
              label="Badge (ixtiyoriy)"
              value={newItemForm.badge}
              onChange={(e) => setNewItemForm({ ...newItemForm, badge: e.target.value })}
              placeholder="YANGI, TOP, PREMIUM..."
            />
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={!!previewItem}
        onClose={() => setPreviewItem(null)}
        title="Mahsulot tafsilotlari"
        subtitle={previewItem?.category}
        size="md"
      >
        {previewItem && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '18px',
                borderRadius: '16px',
                background: 'rgba(21, 27, 46, 0.7)',
                border: '1px solid rgba(148, 163, 184, 0.14)',
              }}
            >
              <div
                style={{
                  width: '76px',
                  height: '76px',
                  borderRadius: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '2.5rem',
                  background: 'rgba(148, 163, 184, 0.1)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  flexShrink: 0,
                }}
              >
                {previewItem.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3
                  style={{
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    marginBottom: '6px',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  {previewItem.name}
                </h3>
                <p style={{ fontSize: '0.8125rem', color: '#94a3b8', lineHeight: 1.5 }}>
                  {previewItem.description}
                </p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
              <div
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  background: 'rgba(251, 191, 36, 0.14)',
                  border: '1px solid rgba(251, 191, 36, 0.4)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '1.0625rem',
                    fontWeight: 800,
                    color: '#fcd34d',
                    fontFamily: 'var(--font-display)',
                    marginBottom: '2px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Coins size={14} />
                  {formatCoin(previewItem.price)}
                </div>
                <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600 }}>
                  Narx
                </div>
              </div>

              <div
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  background:
                    previewItem.stock <= 5
                      ? 'rgba(239, 68, 68, 0.14)'
                      : 'rgba(16, 185, 129, 0.14)',
                  border: `1px solid ${previewItem.stock <= 5 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(16, 185, 129, 0.4)'}`,
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '1.0625rem',
                    fontWeight: 800,
                    color: previewItem.stock <= 5 ? '#fca5a5' : '#6ee7b7',
                    fontFamily: 'var(--font-display)',
                    marginBottom: '2px',
                  }}
                >
                  {previewItem.stock}
                </div>
                <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600 }}>
                  Zaxira
                </div>
              </div>

              <div
                style={{
                  padding: '14px',
                  borderRadius: '12px',
                  background: 'rgba(99, 102, 241, 0.14)',
                  border: '1px solid rgba(99, 102, 241, 0.4)',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 800,
                    color: '#a5b4fc',
                    fontFamily: 'var(--font-display)',
                    marginBottom: '2px',
                  }}
                >
                  {previewItem.category}
                </div>
                <div style={{ fontSize: '0.6875rem', color: '#94a3b8', fontWeight: 600 }}>
                  Kategoriya
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {previewItem.featured && (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: 'rgba(251, 191, 36, 0.18)',
                    border: '1px solid rgba(251, 191, 36, 0.45)',
                    color: '#fcd34d',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                  }}
                >
                  <Star size={12} fill="#fcd34d" />
                  Tanlangan
                </div>
              )}
              {previewItem.badge && (
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    padding: '6px 12px',
                    borderRadius: '999px',
                    background: 'rgba(139, 92, 246, 0.18)',
                    border: '1px solid rgba(139, 92, 246, 0.45)',
                    color: '#c4b5fd',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                  }}
                >
                  <Sparkles size={12} />
                  {previewItem.badge}
                </div>
              )}
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={!!editingItem}
        onClose={() => setEditingItem(null)}
        title="Mahsulotni tahrirlash"
        subtitle={editingItem?.name}
        size="md"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={() => setEditingItem(null)}>
              Bekor qilish
            </Button>
            <Button
              variant="primary"
              size="md"
              leftIcon={Save}
              onClick={() => {
                toast.success("Mahsulot saqlandi");
                setEditingItem(null);
              }}
            >
              Saqlash
            </Button>
          </>
        }
      >
        {editingItem && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <Input
              label="Mahsulot nomi"
              value={editingItem.name}
              onChange={(e) =>
                setEditingItem({ ...editingItem, name: e.target.value })
              }
            />
            <Input
              label="Tavsif"
              value={editingItem.description}
              onChange={(e) =>
                setEditingItem({ ...editingItem, description: e.target.value })
              }
            />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <Input
                label="Narx (coin)"
                type="number"
                value={editingItem.price}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    price: Number(e.target.value) || 0,
                  })
                }
              />
              <Input
                label="Zaxira (dona)"
                type="number"
                value={editingItem.stock}
                onChange={(e) =>
                  setEditingItem({
                    ...editingItem,
                    stock: Number(e.target.value) || 0,
                  })
                }
              />
            </div>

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
              <strong style={{ color: '#a5b4fc' }}>Eslatma:</strong> Demo rejimda
              ishlaydi. Haqiqiy tizimda o'zgarishlar serverga saqlanadi.
            </div>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={!!deletingItem}
        onClose={() => setDeletingItem(null)}
        title="Mahsulotni o'chirish"
        size="sm"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={() => setDeletingItem(null)}>
              Bekor qilish
            </Button>
            <Button variant="danger" size="md" leftIcon={Trash2} onClick={handleDelete}>
              Ha, o'chirish
            </Button>
          </>
        }
      >
        {deletingItem && (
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
              <strong>"{deletingItem.name}"</strong> mahsulotini o'chirmoqchimisiz?
            </div>
            <p style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>
              Agar o'quvchilar bu mahsulotni sotib olgan bo'lsa, ularning xaridlari
              tarixida saqlanib qoladi.
            </p>
          </div>
        )}
      </Modal>
    </PageTransition>
  );
};

export default ShopManage;