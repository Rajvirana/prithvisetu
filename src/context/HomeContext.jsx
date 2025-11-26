import { createContext, useContext, useState } from 'react';

const HomeContext = createContext();

export const useHome = () => {
  const context = useContext(HomeContext);
  if (!context) {
    throw new Error('useHome must be used within HomeProvider');
  }
  return context;
};

export const HomeProvider = ({ children }) => {
  const [homeData, setHomeData] = useState({
    homeType: '',
    smartLevel: '',
    gadgets: [],
    residents: 0,
    tracksConsumption: false,
    appliances: [],
  });

  const [gamification, setGamification] = useState({
    points: 0,
    streak: 0,
    level: 'Eco Beginner',
    badges: [],
    completedTasks: [],
    dailyTasks: [
      { id: 1, text: 'Turn off lights when leaving room', points: 10, completed: false },
      { id: 2, text: 'Set smart timer for AC', points: 15, completed: false },
      { id: 3, text: 'Unplug unused devices', points: 10, completed: false },
      { id: 4, text: 'Use natural light during day', points: 10, completed: false },
      { id: 5, text: 'Monitor energy consumption', points: 5, completed: false },
    ],
    weeklyGoals: [
      { id: 1, text: 'Reduce consumption by 5%', progress: 0, target: 100 },
      { id: 2, text: 'Complete all daily tasks 5 times', progress: 0, target: 5 },
      { id: 3, text: 'Use smart gadgets efficiently', progress: 0, target: 100 },
    ],
  });

  const updateHomeData = (data) => {
    setHomeData((prev) => ({ ...prev, ...data }));
  };

  const completeTask = (taskId) => {
    setGamification((prev) => {
      const task = prev.dailyTasks.find((t) => t.id === taskId);
      if (task && !task.completed) {
        const newPoints = prev.points + task.points;
        const newLevel = calculateLevel(newPoints);
        const newBadges = checkNewBadges(newPoints, prev.completedTasks.length + 1);
        
        return {
          ...prev,
          points: newPoints,
          level: newLevel,
          badges: [...prev.badges, ...newBadges],
          dailyTasks: prev.dailyTasks.map((t) =>
            t.id === taskId ? { ...t, completed: true } : t
          ),
          completedTasks: [...prev.completedTasks, taskId],
        };
      }
      return prev;
    });
  };

  const updateStreak = () => {
    setGamification((prev) => ({
      ...prev,
      streak: prev.streak + 1,
    }));
  };

  const updateWeeklyProgress = (goalId, progress) => {
    setGamification((prev) => ({
      ...prev,
      weeklyGoals: prev.weeklyGoals.map((goal) =>
        goal.id === goalId ? { ...goal, progress } : goal
      ),
    }));
  };

  const calculateLevel = (points) => {
    if (points >= 500) return 'Eco Champion';
    if (points >= 300) return 'Eco Hero';
    if (points >= 150) return 'Eco Warrior';
    if (points >= 50) return 'Eco Enthusiast';
    return 'Eco Beginner';
  };

  const checkNewBadges = (points, tasksCompleted) => {
    const newBadges = [];
    if (points >= 50 && !gamification.badges.includes('First Steps')) {
      newBadges.push('First Steps');
    }
    if (points >= 100 && !gamification.badges.includes('Energy Saver')) {
      newBadges.push('Energy Saver');
    }
    if (tasksCompleted >= 10 && !gamification.badges.includes('Consistent')) {
      newBadges.push('Consistent');
    }
    if (points >= 300 && !gamification.badges.includes('Eco Master')) {
      newBadges.push('Eco Master');
    }
    return newBadges;
  };

  const resetDailyTasks = () => {
    setGamification((prev) => ({
      ...prev,
      dailyTasks: prev.dailyTasks.map((task) => ({ ...task, completed: false })),
    }));
  };

  const value = {
    homeData,
    updateHomeData,
    gamification,
    completeTask,
    updateStreak,
    updateWeeklyProgress,
    resetDailyTasks,
  };

  return <HomeContext.Provider value={value}>{children}</HomeContext.Provider>;
};


