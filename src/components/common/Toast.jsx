import { useContext } from 'react';
import { ToastContext } from '../../context/ToastContext';

const Toast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    return null;
  }

  return null;
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast ToastProvider ichida ishlatilishi kerak');
  }
  return context;
};

export default Toast;