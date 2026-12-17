import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Target,
  Users,
  Award,
  BookOpen,
  Coins,
  Trophy,
  Code2,
  Rocket,
  Heart,
  Globe,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  GraduationCap,
  Zap,
  CheckCircle2,
  Star,
  TrendingUp,
  Shield,
} from 'lucide-react';
import PageTransition from '../../components/common/PageTransition';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import StatsMiniCard from '../../components/student/StatsMiniCard';

const About = () => {
  const navigate = useNavigate();

  const stats = [
    { icon: Users, label: "O'quvchilar", value: '248+', color: 'primary' },
    { icon: BookOpen, label: 'Darslar', value: '35+', color: 'cyan' },
    { icon: GraduationCap, label: 'Bitiruvchilar', value: '180+', color: 'green' },
    { icon: Award, label: 'Sertifikatlar', value: '320+', color: 'gold' },
  ];

  const values = [
    {
      icon: Target,
      title: 'Natijaga yo\'naltirilgan',
      description:
        "Har bir o'quvchi kursni tugatib, real loyihalarni mustaqil yarata oladigan darajaga chiqadi. Biz faqat nazariya o'rgatmaymiz — amaliyot birinchi o'rinda.",
      color: '#6366f1',
    },
    {
      icon: Heart,
      title: "Do'stona muhit",
      description:
        "O'quvchilar bir-biriga yordam beradi, mentorlar har doim yonida. Bu yerda savol berishdan uyalmaysiz — bu o'rganishning tabiiy qismi.",
      color: '#ec4899',
    },
    {
      icon: Zap,
      title: 'Zamonaviy texnologiyalar',
      description:
        "Kurs dasturi har yili yangilanadi. Biz faqat ish bozorida talab qilinadigan texnologiyalarni o'rgatamiz — React, Node.js, TypeScript, Docker va boshqalar.",
      color: '#fbbf24',
    },
    {
      icon: Shield,
      title: 'Sifat kafolati',
      description:
        "Har bir dars ekspert dasturchilar tomonidan tekshiriladi. Kursni tugatganingizda siz nafaqat bilim, balki ishonchga ega bo'lasiz.",
      color: '#10b981',
    },
  ];

  const features = [
    {
      icon: Coins,
      title: 'Coin tizimi',
      description: 'Har bir vazifa uchun coin oling va sovg\'alarga almashtiring',
      color: '#fbbf24',
    },
    {
      icon: Trophy,
      title: 'Reyting va musobaqa',
      description: "Boshqa o'quvchilar bilan bellashing, TOP 10 ga kiring",
      color: '#06b6d4',
    },
    {
      icon: Code2,
      title: 'Amaliy loyihalar',
      description: "Har bo'limda real loyihalar yarating va portfolioingizni to'ldiring",
      color: '#6366f1',
    },
    {
      icon: Rocket,
      title: 'Tez o\'rganish',
      description: "Bosqichma-bosqich darslar, aniq maqsadlar, tushunarli tushuntirishlar",
      color: '#ec4899',
    },
    {
      icon: Star,
      title: 'Mentor yordami',
      description: "Savollaringizga javob olish uchun mentorlar doim tayyor",
      color: '#8b5cf6',
    },
    {
      icon: TrendingUp,
      title: 'Progress kuzatuvi',
      description: "O'z natijalaringizni real vaqtda kuzatib boring",
      color: '#10b981',
    },
  ];

  const timeline = [
    {
      year: '2019',
      title: 'UNIVERSAL IT Academy tashkil topdi',
      description: "Kichik ofisda 3 nafar o'qituvchi va 15 nafar o'quvchi bilan boshlandi.",
    },
    {
      year: '2021',
      title: 'Birinchi filial ochildi',
      description: "Yunusobod filiali ishga tushdi. O'quvchilar soni 100 dan oshdi.",
    },
    {
      year: '2023',
      title: "Onlayn platforma ishga tushdi",
      description: "Endi barcha darslar, vazifalar va reyting tizimi onlayn mavjud.",
    },
    {
      year: '2024',
      title: "Bugungi kun",
      description: "3 ta filial, 248+ faol o'quvchi, 180+ bitiruvchi va doimiy o'sish.",
    },
  ];

  const contactInfo = [
    { icon: Phone, label: 'Telefon', value: '+998 67 000 00 00', color: '#06b6d4' },
    { icon: Mail, label: 'Email', value: 'info@universal.uz', color: '#8b5cf6' },
    { icon: MapPin, label: 'Manzil', value: 'Toshkent, Chilonzor filiali', color: '#ec4899' },
    { icon: Clock, label: 'Ish vaqti', value: 'Dush–Shan: 9:00–20:00', color: '#fbbf24' },
  ];

  return (
    <PageTransition>
      <div
        className="container"
        style={{
          paddingTop: '32px',
          paddingBottom: '40px',
          display: 'flex',
          flexDirection: 'column',
          gap: '32px',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'relative',
            padding: '48px 32px',
            borderRadius: '28px',
            background:
              'linear-gradient(135deg, rgba(99, 102, 241, 0.22) 0%, rgba(139, 92, 246, 0.14) 50%, rgba(6, 182, 212, 0.12) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.35), 0 0 48px rgba(99, 102, 241, 0.18)',
            overflow: 'hidden',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: '-40%',
              left: '-10%',
              width: '360px',
              height: '360px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(99, 102, 241, 0.35) 0%, transparent 70%)',
              filter: 'blur(50px)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '-40%',
              right: '-10%',
              width: '360px',
              height: '360px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(6, 182, 212, 0.3) 0%, transparent 70%)',
              filter: 'blur(50px)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{
                width: '84px',
                height: '84px',
                borderRadius: '22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
                color: '#ffffff',
                fontSize: '2.5rem',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                boxShadow: '0 12px 32px rgba(99, 102, 241, 0.45)',
              }}
            >
              U
            </motion.div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '7px 14px',
                borderRadius: '999px',
                background: 'rgba(99, 102, 241, 0.2)',
                border: '1px solid rgba(99, 102, 241, 0.4)',
                color: '#a5b4fc',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.05em',
              }}
            >
              <Sparkles size={13} />
              BIZ HAQIMIZDA
            </div>

            <h1
              style={{
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
                color: '#f1f5f9',
                maxWidth: '720px',
              }}
            >
              Kelajakni{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #a5b4fc 0%, #67e8f9 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                kod bilan
              </span>{' '}
              quramiz
            </h1>

            <p
              style={{
                fontSize: '1.0625rem',
                color: '#cbd5e1',
                maxWidth: '640px',
                lineHeight: 1.6,
              }}
            >
              UNIVERSAL IT Academy — O'zbekistondagi zamonaviy IT ta'lim markazi. Bizning
              maqsadimiz — har bir o'quvchini ish bozorida raqobatbardosh dasturchiga aylantirish.
            </p>
          </div>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '18px',
          }}
        >
          {stats.map((s, i) => (
            <StatsMiniCard
              key={i}
              icon={s.icon}
              label={s.label}
              value={s.value}
              color={s.color}
              index={i}
            />
          ))}
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              textAlign: 'center',
              marginBottom: '24px',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.02em',
                color: '#f1f5f9',
                marginBottom: '8px',
              }}
            >
              Bizning qadriyatlarimiz
            </h2>
            <p style={{ fontSize: '0.9375rem', color: '#94a3b8' }}>
              Bizni boshqalardan ajratib turadigan 4 ta asosiy tamoyil
            </p>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '18px',
            }}
          >
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                  style={{
                    position: 'relative',
                    padding: '24px',
                    borderRadius: '20px',
                    background: `linear-gradient(150deg, ${v.color}18 0%, rgba(21, 27, 46, 0.85) 100%)`,
                    backdropFilter: 'blur(18px)',
                    WebkitBackdropFilter: 'blur(18px)',
                    border: `1px solid ${v.color}44`,
                    boxShadow: '0 8px 28px rgba(0, 0, 0, 0.28)',
                    overflow: 'hidden',
                    transition: 'box-shadow 0.25s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = `0 16px 48px rgba(0, 0, 0, 0.4), 0 0 32px ${v.color}55`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 28px rgba(0, 0, 0, 0.28)';
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '-30%',
                      right: '-15%',
                      width: '140px',
                      height: '140px',
                      borderRadius: '50%',
                      background: `radial-gradient(circle, ${v.color}40 0%, transparent 70%)`,
                      filter: 'blur(24px)',
                      pointerEvents: 'none',
                    }}
                  />

                  <div style={{ position: 'relative' }}>
                    <div
                      style={{
                        width: '52px',
                        height: '52px',
                        borderRadius: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: `${v.color}22`,
                        border: `1.5px solid ${v.color}66`,
                        color: v.color,
                        boxShadow: `0 0 20px ${v.color}33`,
                        marginBottom: '16px',
                      }}
                    >
                      <Icon size={24} />
                    </div>

                    <h3
                      style={{
                        fontSize: '1.125rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        marginBottom: '8px',
                        fontFamily: 'var(--font-display)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {v.title}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.6 }}>
                      {v.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              textAlign: 'center',
              marginBottom: '24px',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.02em',
                color: '#f1f5f9',
                marginBottom: '8px',
              }}
            >
              Nega aynan biz?
            </h2>
            <p style={{ fontSize: '0.9375rem', color: '#94a3b8' }}>
              Platformamizning eng yaxshi xususiyatlari
            </p>
          </motion.div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '16px',
            }}
          >
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  whileHover={{ y: -4 }}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '14px',
                    padding: '18px',
                    borderRadius: '16px',
                    background: 'rgba(21, 27, 46, 0.65)',
                    border: '1px solid rgba(148, 163, 184, 0.14)',
                    transition: 'all 0.2s ease',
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
                      background: `${f.color}22`,
                      border: `1px solid ${f.color}55`,
                      color: f.color,
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4
                      style={{
                        fontSize: '0.9375rem',
                        fontWeight: 700,
                        color: '#f1f5f9',
                        marginBottom: '5px',
                      }}
                    >
                      {f.title}
                    </h4>
                    <p style={{ fontSize: '0.8125rem', color: '#94a3b8', lineHeight: 1.55 }}>
                      {f.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <Card padding="32px" animate={false}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              textAlign: 'center',
              marginBottom: '28px',
            }}
          >
            <h2
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.02em',
                color: '#f1f5f9',
                marginBottom: '8px',
              }}
            >
              Bizning yo'limiz
            </h2>
            <p style={{ fontSize: '0.9375rem', color: '#94a3b8' }}>
              2019-yildan bugungi kungacha
            </p>
          </motion.div>

          <div
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '16px',
                  padding: '18px',
                  borderRadius: '16px',
                  background: 'rgba(21, 27, 46, 0.55)',
                  border: '1px solid rgba(148, 163, 184, 0.12)',
                }}
              >
                <div
                  style={{
                    minWidth: '68px',
                    height: '68px',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(139, 92, 246, 0.14) 100%)',
                    border: '1.5px solid rgba(99, 102, 241, 0.45)',
                    color: '#a5b4fc',
                    fontSize: '1rem',
                    fontWeight: 800,
                    fontFamily: 'var(--font-display)',
                    flexShrink: 0,
                  }}
                >
                  {item.year}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h4
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: '#f1f5f9',
                      marginBottom: '6px',
                      fontFamily: 'var(--font-display)',
                    }}
                  >
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: '#94a3b8', lineHeight: 1.55 }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        <Card padding="32px" animate={false}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <div style={{ textAlign: 'center' }}>
              <h2
                style={{
                  fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                  fontWeight: 800,
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '-0.02em',
                  color: '#f1f5f9',
                  marginBottom: '8px',
                }}
              >
                Bog'lanish
              </h2>
              <p style={{ fontSize: '0.9375rem', color: '#94a3b8' }}>
                Savollaringiz bormi? Biz bilan bog'laning
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '14px',
              }}
            >
              {contactInfo.map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.08 }}
                    whileHover={{ y: -3 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '16px',
                      borderRadius: '14px',
                      background: `linear-gradient(150deg, ${c.color}14 0%, rgba(21, 27, 46, 0.7) 100%)`,
                      border: `1px solid ${c.color}40`,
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
                        background: `${c.color}22`,
                        border: `1px solid ${c.color}55`,
                        color: c.color,
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.6875rem',
                          color: '#94a3b8',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          marginBottom: '2px',
                        }}
                      >
                        {c.label}
                      </div>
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
                        {c.value}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </Card>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            position: 'relative',
            padding: '36px',
            borderRadius: '24px',
            background:
              'linear-gradient(135deg, rgba(99, 102, 241, 0.22) 0%, rgba(139, 92, 246, 0.14) 50%, rgba(6, 182, 212, 0.12) 100%)',
            border: '1px solid rgba(99, 102, 241, 0.4)',
            boxShadow: '0 12px 40px rgba(0, 0, 0, 0.3), 0 0 32px rgba(99, 102, 241, 0.16)',
            overflow: 'hidden',
            textAlign: 'center',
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
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.35) 0%, transparent 70%)',
              filter: 'blur(40px)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #06b6d4 100%)',
                color: '#ffffff',
                boxShadow: '0 10px 28px rgba(99, 102, 241, 0.45)',
              }}
            >
              <Rocket size={28} />
            </div>

            <h2
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.02em',
                color: '#f1f5f9',
                maxWidth: '560px',
              }}
            >
              Bugun o'rganishni boshlang!
            </h2>

            <p
              style={{
                fontSize: '0.9375rem',
                color: '#cbd5e1',
                maxWidth: '560px',
                lineHeight: 1.6,
              }}
            >
              Darslarni ko'rib chiqing, vazifalarni bajaring, coin yig'ing va o'z
              kelajagingizni quring. Har bir katta sayohat birinchi qadamdan boshlanadi.
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '4px' }}>
              <Button
                variant="primary"
                size="lg"
                rightIcon={ArrowRight}
                onClick={() => navigate('/student/lessons')}
              >
                Darsliklarni ko'rish
              </Button>
              <Button
                variant="secondary"
                size="lg"
                leftIcon={Coins}
                onClick={() => navigate('/student/shop')}
              >
                CoinShop
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default About;