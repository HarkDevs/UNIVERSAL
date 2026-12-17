export const ROLES = {
  STUDENT: 'student',
  ADMIN: 'admin',
};

export const STUDENT_CREDENTIALS = {
  phone: '+998670000000',
  password: '0000',
};

export const ADMIN_CREDENTIALS = {
  login: 'onlyadmin',
  password: '0000',
};

export const STORAGE_KEYS = {
  AUTH: 'universal_auth',
  COINS: 'universal_coins',
  COIN_HISTORY: 'universal_coin_history',
  COMPLETED_TASKS: 'universal_completed_tasks',
  PROFILE: 'universal_profile',
  SHOP_PURCHASES: 'universal_shop_purchases',
  NOTIFICATIONS: 'universal_notifications',
  SETTINGS: 'universal_settings',
};

export const DEFAULT_PROFILE = {
  firstName: 'Aziz',
  lastName: 'Karimov',
  phone: '+998 67 000 00 00',
  email: 'aziz.karimov@universal.uz',
  avatar: 'AK',
  className: 'Frontend-12',
  branch: 'Chilonzor filiali',
  joinedAt: '2024-09-15',
  bio: 'Frontend dasturchi bo\'lish yo\'lida. Har kuni yangi narsa o\'rganaman.',
};

export const DEFAULT_COINS = 250;

export const TASK_REWARDS = {
  EASY: 10,
  MEDIUM: 20,
  HARD: 35,
  BONUS: 50,
};

export const SHOP_CATEGORIES = {
  ALL: 'Barchasi',
  TECH: 'Texnika',
  EDUCATION: 'Ta\'lim',
  MERCH: 'Merch',
  CERTIFICATE: 'Sertifikat',
  BONUS: 'Bonus',
};

export const COIN_TYPE = {
  IN: 'in',
  OUT: 'out',
};

export const RANK_TIERS = [
  { name: 'Bronza', min: 0, max: 500, color: '#cd7f32', icon: '🥉' },
  { name: 'Kumush', min: 501, max: 1500, color: '#c0c0c0', icon: '🥈' },
  { name: 'Oltin', min: 1501, max: 3000, color: '#fbbf24', icon: '🥇' },
  { name: 'Platina', min: 3001, max: 6000, color: '#a78bfa', icon: '💎' },
  { name: 'Olmos', min: 6001, max: Infinity, color: '#06b6d4', icon: '💠' },
];

export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  INFO: 'info',
  WARNING: 'warning',
  COIN: 'coin',
};

export const ADMIN_SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Asosiy', path: '/admin/dashboard', icon: 'LayoutDashboard' },
  { id: 'students', label: 'O\'quvchilar', path: '/admin/students', icon: 'Users' },
  { id: 'statistics', label: 'Statistika', path: '/admin/statistics', icon: 'BarChart3' },
  { id: 'lessons', label: 'Darslar', path: '/admin/lessons', icon: 'BookOpen' },
  { id: 'shop', label: 'CoinShop', path: '/admin/shop', icon: 'ShoppingBag' },
  { id: 'notifications', label: 'Bildirishnomalar', path: '/admin/notifications', icon: 'Bell' },
  { id: 'settings', label: 'Sozlamalar', path: '/admin/settings', icon: 'Settings' },
];

export const STUDENT_NAV_ITEMS = [
  { id: 'home', label: 'Asosiy', path: '/student/home', icon: 'Home' },
  { id: 'lessons', label: 'Darsliklar', path: '/student/lessons', icon: 'BookOpen' },
  { id: 'shop', label: 'CoinShop', path: '/student/shop', icon: 'ShoppingBag' },
  { id: 'profile', label: 'Profil', path: '/student/profile', icon: 'User' },
  { id: 'about', label: 'Biz Haqimizda', path: '/student/about', icon: 'Info' },
];

export const COURSE_CATEGORIES = [
  { id: 'html', name: 'HTML Asoslari', color: '#e34f26', icon: 'Code2' },
  { id: 'css', name: 'CSS & Dizayn', color: '#1572b6', icon: 'Palette' },
  { id: 'js', name: 'JavaScript', color: '#f7df1e', icon: 'Braces' },
  { id: 'react', name: 'React JS', color: '#61dafb', icon: 'Atom' },
  { id: 'git', name: 'Git & GitHub', color: '#f05032', icon: 'GitBranch' },
  { id: 'backend', name: 'Backend & Node.js', color: '#339933', icon: 'Server' },
];

export const ANIMATION_DURATION = {
  FAST: 0.15,
  BASE: 0.25,
  SLOW: 0.4,
  SPRING: 0.5,
};

export const PAGE_ROUTES = {
  ROOT: '/',
  STUDENT_LOGIN: '/student/login',
  ADMIN_LOGIN: '/admin/login',
  STUDENT_HOME: '/student/home',
  STUDENT_LESSONS: '/student/lessons',
  STUDENT_LESSON_DETAIL: '/student/lessons/:categoryId/:lessonId',
  STUDENT_SHOP: '/student/shop',
  STUDENT_PROFILE: '/student/profile',
  STUDENT_ABOUT: '/student/about',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_STUDENTS: '/admin/students',
  ADMIN_STATISTICS: '/admin/statistics',
  ADMIN_SETTINGS: '/admin/settings',
  ADMIN_LESSONS: '/admin/lessons',
  ADMIN_SHOP: '/admin/shop',
  ADMIN_NOTIFICATIONS: '/admin/notifications',
};