import { RANK_TIERS } from './constants';

export const formatCoin = (value) => {
  if (value === null || value === undefined) return '0';
  return Number(value).toLocaleString('uz-UZ');
};

export const formatNumber = (value) => {
  if (value === null || value === undefined) return '0';
  if (value >= 1000000) return (value / 1000000).toFixed(1).replace('.0', '') + 'M';
  if (value >= 1000) return (value / 1000).toFixed(1).replace('.0', '') + 'K';
  return Number(value).toLocaleString('uz-UZ');
};

export const formatDate = (dateStr, withTime = false) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const base = `${day}.${month}.${year}`;
  if (!withTime) return base;
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${base} ${hours}:${minutes}`;
};

export const formatRelativeTime = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return 'Hozirgina';
  if (diff < 3600) return `${Math.floor(diff / 60)} daqiqa oldin`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} soat oldin`;
  if (diff < 604800) return `${Math.floor(diff / 86400)} kun oldin`;
  return formatDate(dateStr);
};

export const calcRank = (coinBalance) => {
  const balance = Number(coinBalance) || 0;
  for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
    if (balance >= RANK_TIERS[i].min) {
      return RANK_TIERS[i];
    }
  }
  return RANK_TIERS[0];
};

export const calcNextRank = (coinBalance) => {
  const balance = Number(coinBalance) || 0;
  for (let i = 0; i < RANK_TIERS.length; i++) {
    if (balance < RANK_TIERS[i].max) {
      return RANK_TIERS[i];
    }
  }
  return null;
};

export const calcRankProgress = (coinBalance) => {
  const balance = Number(coinBalance) || 0;
  const current = calcRank(balance);
  const next = calcNextRank(balance);
  if (!next || next.min === current.min) return 100;
  const range = next.min - current.min;
  const passed = balance - current.min;
  return Math.min(100, Math.round((passed / range) * 100));
};

export const getInitials = (firstName, lastName) => {
  const f = (firstName || '').trim();
  const l = (lastName || '').trim();
  return `${f.charAt(0)}${l.charAt(0)}`.toUpperCase() || 'U';
};

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 6) return 'Xayrli tun';
  if (hour < 12) return 'Xayrli tong';
  if (hour < 18) return 'Xayrli kun';
  return 'Xayrli kech';
};

export const calcProgress = (completed, total) => {
  if (!total || total === 0) return 0;
  return Math.min(100, Math.round((completed / total) * 100));
};

export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const shuffleArray = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export const clamp = (value, min, max) => {
  return Math.min(Math.max(value, min), max);
};

export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};

export const searchFilter = (items, query, fields) => {
  if (!query || !query.trim()) return items;
  const q = query.toLowerCase().trim();
  return items.filter((item) =>
    fields.some((field) => {
      const val = item[field];
      return val && String(val).toLowerCase().includes(q);
    })
  );
};

export const sortBy = (arr, key, direction = 'asc') => {
  const sorted = [...arr];
  sorted.sort((a, b) => {
    const av = a[key];
    const bv = b[key];
    if (typeof av === 'number' && typeof bv === 'number') {
      return direction === 'asc' ? av - bv : bv - av;
    }
    const as = String(av).toLowerCase();
    const bs = String(bv).toLowerCase();
    if (direction === 'asc') return as.localeCompare(bs);
    return bs.localeCompare(as);
  });
  return sorted;
};

export const getRankMedal = (position) => {
  if (position === 1) return '🥇';
  if (position === 2) return '🥈';
  if (position === 3) return '🥉';
  return `#${position}`;
};

export const pluralize = (count, singular, plural) => {
  return count === 1 ? singular : plural;
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

export const getWeekDays = () => {
  return ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];
};

export const getLastNDays = (n) => {
  const days = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    days.push(d);
  }
  return days;
};

export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};