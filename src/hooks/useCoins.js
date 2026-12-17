import { useContext } from 'react';
import { CoinContext } from '../context/CoinContext';

export const useCoins = () => {
  const context = useContext(CoinContext);

  if (!context) {
    throw new Error('useCoins CoinProvider ichida ishlatilishi kerak');
  }

  return context;
};