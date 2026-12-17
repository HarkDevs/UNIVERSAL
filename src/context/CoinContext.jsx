import { createContext, useState, useCallback, useEffect, useMemo } from 'react';
import { STORAGE_KEYS, DEFAULT_COINS, COIN_TYPE } from '../utils/constants';
import { generateId } from '../utils/helpers';

export const CoinContext = createContext(null);

export const CoinProvider = ({ children }) => {
  const [coins, setCoins] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.COINS);
      if (stored !== null) {
        const parsed = JSON.parse(stored);
        return typeof parsed === 'number' ? parsed : DEFAULT_COINS;
      }
    } catch {
      // xato
    }
    return DEFAULT_COINS;
  });

  const [history, setHistory] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.COIN_HISTORY);
      if (stored) return JSON.parse(stored);
    } catch {
      // xato
    }
    return [
      {
        id: generateId(),
        type: COIN_TYPE.IN,
        amount: 100,
        reason: 'Ro\'yxatdan o\'tganlik bonusi',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: generateId(),
        type: COIN_TYPE.IN,
        amount: 150,
        reason: 'Birinchi darsni tugatish',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ];
  });

  const [completedTasks, setCompletedTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.COMPLETED_TASKS);
      if (stored) return JSON.parse(stored);
    } catch {
      // xato
    }
    return [];
  });

  const [purchases, setPurchases] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SHOP_PURCHASES);
      if (stored) return JSON.parse(stored);
    } catch {
      // xato
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COINS, JSON.stringify(coins));
    } catch {
      // xato
    }
  }, [coins]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COIN_HISTORY, JSON.stringify(history));
    } catch {
      // xato
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COMPLETED_TASKS, JSON.stringify(completedTasks));
    } catch {
      // xato
    }
  }, [completedTasks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SHOP_PURCHASES, JSON.stringify(purchases));
    } catch {
      // xato
    }
  }, [purchases]);

  const addCoins = useCallback((amount, reason) => {
    const safeAmount = Math.max(0, Number(amount) || 0);
    if (safeAmount === 0) return;

    setCoins((prev) => prev + safeAmount);
    setHistory((prev) => [
      {
        id: generateId(),
        type: COIN_TYPE.IN,
        amount: safeAmount,
        reason: reason || 'Coin qo\'shildi',
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  }, []);

  const spendCoins = useCallback((amount, reason) => {
    const safeAmount = Math.max(0, Number(amount) || 0);
    if (safeAmount === 0) return { success: false, message: 'Noto\'g\'ri miqdor' };

    let result = { success: false, message: 'Coin yetarli emas' };

    setCoins((prev) => {
      if (prev < safeAmount) {
        result = { success: false, message: 'Coin yetarli emas' };
        return prev;
      }
      result = { success: true, message: 'Muvaffaqiyatli' };
      return prev - safeAmount;
    });

    if (result.success) {
      setHistory((prev) => [
        {
          id: generateId(),
          type: COIN_TYPE.OUT,
          amount: safeAmount,
          reason: reason || 'Xarid',
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
    }

    return result;
  }, []);

  const completeTask = useCallback((taskId, reward, reason) => {
    if (completedTasks.includes(taskId)) {
      return { success: false, message: 'Bu vazifa allaqachon bajarilgan' };
    }

    setCompletedTasks((prev) => [...prev, taskId]);
    setCoins((prev) => prev + (Number(reward) || 0));
    setHistory((prev) => [
      {
        id: generateId(),
        type: COIN_TYPE.IN,
        amount: Number(reward) || 0,
        reason: reason || 'Vazifa bajarildi',
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);

    return { success: true, message: 'Tabriklaymiz!' };
  }, [completedTasks]);

  const isTaskCompleted = useCallback(
    (taskId) => completedTasks.includes(taskId),
    [completedTasks]
  );

  const purchaseItem = useCallback((item) => {
    if (!item || !item.id) {
      return { success: false, message: 'Noto\'g\'ri mahsulot' };
    }

    if (coins < item.price) {
      return { success: false, message: 'Coin yetarli emas' };
    }

    setCoins((prev) => prev - item.price);
    setHistory((prev) => [
      {
        id: generateId(),
        type: COIN_TYPE.OUT,
        amount: item.price,
        reason: `Xarid: ${item.name}`,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
    setPurchases((prev) => [
      {
        id: generateId(),
        itemId: item.id,
        itemName: item.name,
        itemIcon: item.icon,
        price: item.price,
        purchasedAt: new Date().toISOString(),
      },
      ...prev,
    ]);

    return { success: true, message: 'Xarid muvaffaqiyatli!' };
  }, [coins]);

  const resetCoins = useCallback(() => {
    setCoins(DEFAULT_COINS);
    setHistory([]);
    setCompletedTasks([]);
    setPurchases([]);
  }, []);

  const totalEarned = useMemo(
    () => history.filter((h) => h.type === COIN_TYPE.IN).reduce((sum, h) => sum + h.amount, 0),
    [history]
  );

  const totalSpent = useMemo(
    () => history.filter((h) => h.type === COIN_TYPE.OUT).reduce((sum, h) => sum + h.amount, 0),
    [history]
  );

  const value = useMemo(
    () => ({
      coins,
      history,
      completedTasks,
      purchases,
      totalEarned,
      totalSpent,
      addCoins,
      spendCoins,
      completeTask,
      isTaskCompleted,
      purchaseItem,
      resetCoins,
    }),
    [
      coins,
      history,
      completedTasks,
      purchases,
      totalEarned,
      totalSpent,
      addCoins,
      spendCoins,
      completeTask,
      isTaskCompleted,
      purchaseItem,
      resetCoins,
    ]
  );

  return <CoinContext.Provider value={value}>{children}</CoinContext.Provider>;
};