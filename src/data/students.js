export const STUDENTS = [
  { id: 1, firstName: 'Ibrohim', lastName: 'Boymuhammedov', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 4820, avatar: 'SR', completedLessons: 34 },
  { id: 2, firstName: 'Malika', lastName: 'Yusupova', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 4310, avatar: 'MY', completedLessons: 31 },
  { id: 3, firstName: 'Aziz', lastName: 'Karimov', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 4120, avatar: 'AK', completedLessons: 29 },
  { id: 4, firstName: 'Diyor', lastName: 'Toshmatov', className: 'Frontend-11', branch: 'Yunusobod filiali', coins: 3890, avatar: 'DT', completedLessons: 27 },
  { id: 5, firstName: 'Nilufar', lastName: 'Ergasheva', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 3640, avatar: 'NE', completedLessons: 25 },
  { id: 6, firstName: 'Javohir', lastName: 'Sultonov', className: 'Backend-08', branch: 'Mirzo Ulug\'bek filiali', coins: 3420, avatar: 'JS', completedLessons: 24 },
  { id: 7, firstName: 'Zilola', lastName: 'Abdullayeva', className: 'Frontend-11', branch: 'Yunusobod filiali', coins: 3180, avatar: 'ZA', completedLessons: 22 },
  { id: 8, firstName: 'Bekzod', lastName: 'Normatov', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 2970, avatar: 'BN', completedLessons: 21 },
  { id: 9, firstName: 'Shahzoda', lastName: 'Qodirova', className: 'Backend-08', branch: 'Mirzo Ulug\'bek filiali', coins: 2750, avatar: 'SQ', completedLessons: 19 },
  { id: 10, firstName: 'Otabek', lastName: 'Xolmatov', className: 'Frontend-11', branch: 'Yunusobod filiali', coins: 2540, avatar: 'OX', completedLessons: 18 },
  { id: 11, firstName: 'Kamola', lastName: 'Ismoilova', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 2340, avatar: 'KI', completedLessons: 17 },
  { id: 12, firstName: 'Rustam', lastName: 'Jo\'rayev', className: 'Backend-08', branch: 'Mirzo Ulug\'bek filiali', coins: 2150, avatar: 'RJ', completedLessons: 16 },
  { id: 13, firstName: 'Madina', lastName: 'Tursunova', className: 'Frontend-11', branch: 'Yunusobod filiali', coins: 1980, avatar: 'MT', completedLessons: 15 },
  { id: 14, firstName: 'Farrux', lastName: 'Bozorov', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 1820, avatar: 'FB', completedLessons: 14 },
  { id: 15, firstName: 'Sevinch', lastName: 'Rasulova', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 1650, avatar: 'SR', completedLessons: 13 },
  { id: 16, firstName: 'Ulug\'bek', lastName: 'Hamidov', className: 'Backend-08', branch: 'Mirzo Ulug\'bek filiali', coins: 1490, avatar: 'UH', completedLessons: 12 },
  { id: 17, firstName: 'Gulnora', lastName: 'Saidova', className: 'Frontend-11', branch: 'Yunusobod filiali', coins: 1340, avatar: 'GS', completedLessons: 11 },
  { id: 18, firstName: 'Doniyor', lastName: 'Ergashev', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 1210, avatar: 'DE', completedLessons: 10 },
  { id: 19, firstName: 'Laylo', lastName: 'Xudoyberdiyeva', className: 'Frontend-11', branch: 'Yunusobod filiali', coins: 1080, avatar: 'LX', completedLessons: 9 },
  { id: 20, firstName: 'Islom', lastName: 'Yusupov', className: 'Backend-08', branch: 'Mirzo Ulug\'bek filiali', coins: 950, avatar: 'IY', completedLessons: 8 },
  { id: 21, firstName: 'Dildora', lastName: 'Nazarova', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 820, avatar: 'DN', completedLessons: 7 },
  { id: 22, firstName: 'Sanjar', lastName: 'Aliyev', className: 'Frontend-11', branch: 'Yunusobod filiali', coins: 710, avatar: 'SA', completedLessons: 6 },
  { id: 23, firstName: 'Oysha', lastName: 'Rahmonova', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 590, avatar: 'OR', completedLessons: 5 },
  { id: 24, firstName: 'Temur', lastName: 'Saidov', className: 'Backend-08', branch: 'Mirzo Ulug\'bek filiali', coins: 460, avatar: 'TS', completedLessons: 4 },
  { id: 25, firstName: 'Nodira', lastName: 'Umarova', className: 'Frontend-11', branch: 'Yunusobod filiali', coins: 340, avatar: 'NU', completedLessons: 3 },
  { id: 26, firstName: 'Jasur', lastName: 'Xolikov', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 210, avatar: 'JX', completedLessons: 2 },
  { id: 27, firstName: 'Zarina', lastName: 'Eshonqulova', className: 'Frontend-12', branch: 'Chilonzor filiali', coins: 120, avatar: 'ZE', completedLessons: 1 },
];

export const CURRENT_STUDENT_ID = 3;

export const getCurrentStudentRank = (myCoins) => {
  const sorted = [...STUDENTS].sort((a, b) => b.coins - a.coins);
  const position = sorted.findIndex((s) => s.id === CURRENT_STUDENT_ID) + 1;
  return {
    position: position || sorted.length + 1,
    total: sorted.length,
    sorted,
  };
};

export const getRankedStudents = (myCoinsOverride = null) => {
  const students = STUDENTS.map((s) =>
    s.id === CURRENT_STUDENT_ID && myCoinsOverride !== null
      ? { ...s, coins: myCoinsOverride }
      : s
  );
  return [...students].sort((a, b) => b.coins - a.coins);
};