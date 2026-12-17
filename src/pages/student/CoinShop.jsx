import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Coins,
  ShoppingBag,
  Search,
  Sparkles,
  Package,
  CheckCircle2,
  Star,
  Gift,
  TrendingUp,
  History,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import ShopItem from '../../components/student/ShopItem';
import StatsMiniCard from '../../components/student/StatsMiniCard';
import Confetti from '../../components/common/Confetti';
import { useCoins } from '../../hooks/useCoins';
import { useToast } from '../../components/common/Toast';
import { SHOP_ITEMS, FEATURED_ITEMS } from '../../data/shopItems';
import { SHOP_CATEGORIES } from '../../utils/constants';
import { formatCoin } from '../../utils/helpers';

const CATEGORIES = [
  SHOP_CATEGORIES.ALL,
  SHOP_CATEGORIES.TECH,
  SHOP_CATEGORIES.EDUCATION,
  SHOP_CATEGORIES.MERCH,
  SHOP_CATEGORIES.CERTIFICATE,
  SHOP_CATEGORIES.BONUS,
];

const CATEGORY_COLORS = {
  [SHOP_CATEGORIES.ALL]: { bg: 'rgba(99, 102, 241, 0.16)', border: 'rgba(99, 102, 241, 0.4)', text: '#a5b4fc' },
  [SHOP_CATEGORIES.TECH]: { bg: 'rgba(6, 182, 212, 0.16)', border: 'rgba(6, 182, 212, 0.4)', text: '#67e8f9' },
  [SHOP_CATEGORIES.EDUCATION]: { bg: 'rgba(139, 92, 246, 0.16)', border: 'rgba(139, 92, 246, 0.4)', text: '#c4b5fd' },
  [SHOP_CATEGORIES.MERCH]: { bg: 'rgba(236, 72, 153, 0.16)', border: 'rgba(236, 72, 153, 0.4)', text: '#f9a8d4' },
  [SHOP_CATEGORIES.CERTIFICATE]: { bg: 'rgba(251, 191, 36, 0.16)', border: 'rgba(251, 191, 36, 0.4)', text: '#fcd34d' },
  [SHOP_CATEGORIES.BONUS]: { bg: 'rgba(16, 185, 129, 0.16)', border: 'rgba(16, 185, 129, 0.4)', text: '#6ee7b7' },
};

const CoinShop = () => {
  const { coins, purchases, purchaseItem, totalSpent } = useCoins();
  const toast = useToast();

  const [activeCategory, setActiveCategory] = useState(SHOP_CATEGORIES.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmItem, setConfirmItem] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showOnlyAffordable, setShowOnlyAffordable] = useState(false);

  const purchasedIds = useMemo(
    () => new Set(purchases.map((p) => p.itemId)),
    [purchases]
  );

  const filteredItems = useMemo(() => {
    let items = SHOP_ITEMS;

    if (activeCategory !== SHOP_CATEGORIES.ALL) {
      items = items.filter((i) => i.category === activeCategory);
    }

    if (showOnlyAffordable) {
      items = items.filter((i) => i.price <= coins);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      items = items.filter(
        (i) =>
          i.name.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q)
      );
    }

    return items;
  }, [activeCategory, searchQuery, showOnlyAffordable, coins]);

  const featuredItems = useMemo(
    () => FEATURED_ITEMS.filter((i) => !purchasedIds.has(i.id)),
    [purchasedIds]
  );

  const handleBuyClick = (item) => {
    if (coins < item.price) {
      toast.error('Coin yetarli emas!');
      return;
    }
    setConfirmItem(item);
  };

  const handleConfirmPurchase = () => {
    if (!confirmItem) return;

    const result = purchaseItem(confirmItem);
    if (result.success) {
      toast.success(`"${confirmItem.name}" sotib olindi! 🎉`);
      setConfirmItem(null);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2500);
    } else {
      toast.error(result.message || 'Xarid amalga oshmadi');
      setConfirmItem(null);
    }
  };

  const stats = useMemo(() => {
    const affordableCount = SHOP_ITEMS.filter((i) => i.price <= coins).length;
    const remainingToTop = Math.max(
      0,
      Math.max(...SHOP_ITEMS.map((i) => i.price)) - coins
    );
    return {
      total: SHOP_ITEMS.length,
      affordable: affordableCount,
      purchased: purchases.length,
      remainingToTop,
    };
  }, [coins, purchases]);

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
              'linear-gradient(135deg, rgba(251, 191, 36, 0.16) 0%, rgba(236, 72, 153, 0.1) 50%, rgba(139, 92, 246, 0.12) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(251, 191, 36, 0.35)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35), 0 0 40px rgba(251, 191, 36, 0.14)',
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
              background: 'radial-gradient(circle, rgba(251, 191, 36, 0.35) 0%, transparent 70%)',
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
                  background: 'rgba(251, 191, 36, 0.22)',
                  border: '1px solid rgba(251, 191, 36, 0.5)',
                  color: '#fcd34d',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}
              >
                <Sparkles size={13} />
                COIN SHOP
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '999px',
                  background: 'rgba(21, 27, 46, 0.85)',
                  border: '1px solid rgba(251, 191, 36, 0.45)',
                  color: '#fcd34d',
                  fontSize: '0.875rem',
                  fontWeight: 800,
                  fontFamily: 'var(--font-display)',
                }}
              >
                <Coins size={15} />
                {formatCoin(coins)} coin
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
              Coinlaringizni{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #fcd34d 0%, #f9a8d4 50%, #c4b5fd 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                sovg'alarga almashtiring
              </span>
            </h1>

            <p style={{ fontSize: '1rem', color: '#cbd5e1', maxWidth: '640px', lineHeight: 1.6 }}>
              Har bir dars va vazifa uchun coin oling. Yig'ilgan coinlarni turli sovg'alar, kurslar
              va sertifikatlarga almashtiring.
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
            icon={Coins}
            label="Hozirgi balans"
            value={formatCoin(coins)}
            sublabel="Xaridlar uchun mavjud"
            color="gold"
            index={0}
          />
          <StatsMiniCard
            icon={ShoppingBag}
            label="Sotib olingan"
            value={purchases.length}
            sublabel={`${stats.total} ta mahsulotdan`}
            color="green"
            index={1}
          />
          <StatsMiniCard
            icon={Package}
            label="Sotib olish mumkin"
            value={stats.affordable}
            sublabel="Hozirgi balansga mos"
            color="cyan"
            index={2}
          />
          <StatsMiniCard
            icon={TrendingUp}
            label="Sarflangan coin"
            value={formatCoin(totalSpent)}
            sublabel="Barcha xaridlar"
            color="pink"
            index={3}
          />
        </div>

        {featuredItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '16px',
              }}
            >
              <Star size={18} color="#fcd34d" fill="#fcd34d" />
              <h2
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.01em',
                }}
              >
                Tavsiya etilganlar
              </h2>
              <span
                style={{
                  padding: '3px 9px',
                  borderRadius: '999px',
                  background: 'rgba(251, 191, 36, 0.18)',
                  border: '1px solid rgba(251, 191, 36, 0.4)',
                  color: '#fcd34d',
                  fontSize: '0.6875rem',
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                Premium
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '18px',
              }}
            >
              {featuredItems.slice(0, 3).map((item, i) => (
                <ShopItem
                  key={item.id}
                  item={item}
                  canAfford={coins >= item.price}
                  isPurchased={purchasedIds.has(item.id)}
                  onBuy={handleBuyClick}
                  index={i}
                />
              ))}
            </div>
          </motion.div>
        )}

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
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
              <Gift size={18} color="#94a3b8" />
              <h2
                style={{
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.01em',
                }}
              >
                Barcha sovg'alar ({filteredItems.length})
              </h2>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                flexWrap: 'wrap',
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
                  minWidth: '240px',
                  flex: '1 1 240px',
                }}
              >
                <Search size={16} color="#64748b" />
                <input
                  type="text"
                  placeholder="Sovg'a nomini qidirish..."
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

              <motion.button
                onClick={() => setShowOnlyAffordable((v) => !v)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '10px 16px',
                  borderRadius: '12px',
                  background: showOnlyAffordable
                    ? 'rgba(16, 185, 129, 0.18)'
                    : 'rgba(21, 27, 46, 0.75)',
                  border: `1px solid ${showOnlyAffordable ? 'rgba(16, 185, 129, 0.5)' : 'rgba(148, 163, 184, 0.18)'}`,
                  color: showOnlyAffordable ? '#6ee7b7' : '#cbd5e1',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                }}
              >
                <CheckCircle2 size={15} />
                {showOnlyAffordable ? 'Faqat mos' : 'Faqat mos'}
              </motion.button>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '8px',
              overflowX: 'auto',
              paddingBottom: '4px',
              flexWrap: 'wrap',
            }}
            className="no-scrollbar"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              const c = CATEGORY_COLORS[cat] || CATEGORY_COLORS[SHOP_CATEGORIES.ALL];
              const count =
                cat === SHOP_CATEGORIES.ALL
                  ? SHOP_ITEMS.length
                  : SHOP_ITEMS.filter((i) => i.category === cat).length;

              return (
                <motion.button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '9px 16px',
                    borderRadius: '12px',
                    background: active ? c.bg : 'rgba(21, 27, 46, 0.6)',
                    border: `1px solid ${active ? c.border : 'rgba(148, 163, 184, 0.14)'}`,
                    color: active ? c.text : '#94a3b8',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {cat}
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
        </div>

        {filteredItems.length === 0 ? (
          <Card padding="48px 24px">
            <div style={{ textAlign: 'center', color: '#94a3b8' }}>
              <div style={{ fontSize: '3rem', marginBottom: '12px' }}>🎁</div>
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
              <p style={{ fontSize: '0.875rem', maxWidth: '360px', margin: '0 auto' }}>
                {showOnlyAffordable
                  ? "Hozirgi balansingizga mos sovg'a yo'q. Ko'proq coin yig'ing yoki filtrlarni o'zgartiring."
                  : "Qidiruv yoki toifani o'zgartirib ko'ring."}
              </p>
              {(showOnlyAffordable || searchQuery) && (
                <div style={{ marginTop: '16px' }}>
                  <Button
                    variant="ghost"
                    size="md"
                    onClick={() => {
                      setShowOnlyAffordable(false);
                      setSearchQuery('');
                      setActiveCategory(SHOP_CATEGORIES.ALL);
                    }}
                  >
                    Filtrlarni tozalash
                  </Button>
                </div>
              )}
            </div>
          </Card>
        ) : (
          <motion.div
            layout
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '20px',
            }}
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, i) => (
                <motion.div
                  key={item.id}
                  layout
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <ShopItem
                    item={item}
                    canAfford={coins >= item.price}
                    isPurchased={purchasedIds.has(item.id)}
                    onBuy={handleBuyClick}
                    index={i}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {purchases.length > 0 && (
          <Card padding="24px" animate={false}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '16px',
              }}
            >
              <History size={18} color="#94a3b8" />
              <h3
                style={{
                  fontSize: '1.0625rem',
                  fontWeight: 700,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-display)',
                }}
              >
                So'nggi xaridlar
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {purchases.slice(0, 5).map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: 'rgba(21, 27, 46, 0.55)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'rgba(16, 185, 129, 0.16)',
                      border: '1px solid rgba(16, 185, 129, 0.4)',
                      fontSize: '1.25rem',
                      flexShrink: 0,
                    }}
                  >
                    {p.itemIcon || '🎁'}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        marginBottom: '2px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {p.itemName}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                      {new Date(p.purchasedAt).toLocaleString('uz-UZ', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </div>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.875rem',
                      fontWeight: 700,
                      color: '#fca5a5',
                      fontFamily: 'var(--font-display)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    −{formatCoin(p.price)}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        )}
      </div>

      <Modal
        isOpen={!!confirmItem}
        onClose={() => setConfirmItem(null)}
        title="Xaridni tasdiqlash"
        subtitle="Bu amalni bekor qilib bo'lmaydi"
        size="sm"
        footer={
          <>
            <Button variant="ghost" size="md" onClick={() => setConfirmItem(null)}>
              Bekor qilish
            </Button>
            <Button variant="gold" size="md" leftIcon={Coins} onClick={handleConfirmPurchase}>
              Sotib olish
            </Button>
          </>
        }
      >
        {confirmItem && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '16px',
                borderRadius: '14px',
                background: 'rgba(21, 27, 46, 0.7)',
                border: '1px solid rgba(148, 163, 184, 0.16)',
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(148, 163, 184, 0.1)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  fontSize: '2rem',
                  flexShrink: 0,
                }}
              >
                {confirmItem.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: '#f1f5f9',
                    marginBottom: '4px',
                  }}
                >
                  {confirmItem.name}
                </div>
                <div style={{ fontSize: '0.8125rem', color: '#94a3b8', lineHeight: 1.4 }}>
                  {confirmItem.description}
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                padding: '14px 16px',
                borderRadius: '12px',
                background: 'rgba(99, 102, 241, 0.08)',
                border: '1px solid rgba(99, 102, 241, 0.25)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>Hozirgi balans</span>
                <span
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    color: '#fcd34d',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Coins size={14} />
                  {formatCoin(coins)}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>Mahsulot narxi</span>
                <span
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    color: '#fca5a5',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                >
                  <Coins size={14} />
                  −{formatCoin(confirmItem.price)}
                </span>
              </div>
              <div
                style={{
                  height: '1px',
                  background: 'rgba(148, 163, 184, 0.16)',
                  margin: '4px 0',
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#f1f5f9' }}>
                  Qolgan balans
                </span>
                <span
                  style={{
                    fontSize: '1.0625rem',
                    fontWeight: 800,
                    color: coins - confirmItem.price >= 0 ? '#6ee7b7' : '#fca5a5',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  <Coins size={15} />
                  {formatCoin(coins - confirmItem.price)}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.8125rem', color: '#94a3b8', textAlign: 'center' }}>
              Xaridni tasdiqlaysizmi? Bu amalni qaytarib bo'lmaydi.
            </p>
          </div>
        )}
      </Modal>

      <Confetti isActive={showConfetti} onComplete={() => setShowConfetti(false)} duration={2500} />
    </PageTransition>
  );
};

export default CoinShop;