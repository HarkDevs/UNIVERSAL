import { STUDENT_CREDENTIALS, ADMIN_CREDENTIALS } from './constants';

export const normalizePhone = (phone) => {
  if (!phone) return '';
  return phone.replace(/[\s\-()]/g, '');
};

export const isValidPhone = (phone) => {
  if (!phone) return false;
  const normalized = normalizePhone(phone);
  return /^\+?\d{9,15}$/.test(normalized);
};

export const isValidPassword = (password) => {
  if (!password) return false;
  return password.length >= 4;
};

export const validateStudentLogin = (phone, password) => {
  const errors = {};

  if (!phone || !phone.trim()) {
    errors.phone = 'Telefon raqamni kiriting';
  } else if (!isValidPhone(phone)) {
    errors.phone = 'Telefon raqam noto\'g\'ri formatda';
  }

  if (!password || !password.trim()) {
    errors.password = 'Parolni kiriting';
  } else if (!isValidPassword(password)) {
    errors.password = 'Parol kamida 4 belgidan iborat bo\'lishi kerak';
  }

  const normalized = normalizePhone(phone);
  const expected = normalizePhone(STUDENT_CREDENTIALS.phone);

  if (Object.keys(errors).length === 0) {
    if (normalized !== expected) {
      errors.phone = 'Telefon raqam topilmadi';
    } else if (password !== STUDENT_CREDENTIALS.password) {
      errors.password = 'Parol noto\'g\'ri';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateAdminLogin = (login, password) => {
  const errors = {};

  if (!login || !login.trim()) {
    errors.login = 'Loginni kiriting';
  }

  if (!password || !password.trim()) {
    errors.password = 'Parolni kiriting';
  }

  if (Object.keys(errors).length === 0) {
    if (login.trim().toLowerCase() !== ADMIN_CREDENTIALS.login) {
      errors.login = 'Login topilmadi';
    } else if (password !== ADMIN_CREDENTIALS.password) {
      errors.password = 'Parol noto\'g\'ri';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const formatPhoneInput = (value) => {
  if (!value) return '';
  const digits = value.replace(/\D/g, '');
  if (digits.length === 0) return '';

  const cleaned = digits.startsWith('998') ? digits : `998${digits}`;
  const parts = [];

  if (cleaned.length > 0) parts.push('+' + cleaned.slice(0, 3));
  if (cleaned.length > 3) parts.push(cleaned.slice(3, 5));
  if (cleaned.length > 5) parts.push(cleaned.slice(5, 8));
  if (cleaned.length > 8) parts.push(cleaned.slice(8, 10));
  if (cleaned.length > 10) parts.push(cleaned.slice(10, 12));

  return parts.join(' ').trim();
};

export const formatPhoneDisplay = (phone) => {
  const normalized = normalizePhone(phone);
  if (normalized.length === 12 && normalized.startsWith('998')) {
    return `+998 ${normalized.slice(3, 5)} ${normalized.slice(5, 8)} ${normalized.slice(8, 10)} ${normalized.slice(10, 12)}`;
  }
  return phone;
};

export const isValidEmail = (email) => {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isNotEmpty = (value) => {
  return value !== null && value !== undefined && String(value).trim().length > 0;
};