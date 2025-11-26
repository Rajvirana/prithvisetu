import { motion } from 'framer-motion';
import { useHome } from '../context/HomeContext';
import { FaTrophy, FaMedal, FaFire, FaStar, FaCheck } from 'react-icons/fa';

const ProgressGamified = () => {
  const { gamification, completeTask } = useHome();
  const { points, streak, level, badges, dailyTasks, weeklyGoals } = gamification;

  const getLevelProgress = () => {
    const levels = [
      { name: 'Eco Beginner', min: 0, max: 50 },
      { name: 'Eco Enthusiast', min: 50, max: 150 },
      { name: 'Eco Warrior', min: 150, max: 300 },
      { name: 'Eco Hero', min: 300, max: 500 },
      { name: 'Eco Champion', min: 500, max: 1000 },
    ];

    const currentLevel = levels.find((l) => l.name === level);
    if (!currentLevel) return 0;

    const progress = ((points - currentLevel.min) / (currentLevel.max - currentLevel.min)) * 100;
    return Math.min(progress, 100);
  };

  const badgeEmojis = {
    'First Steps': '👣',
    'Energy Saver': '⚡',
    'Consistent': '🎯',
    'Eco Master': '🌟',
    'Week Warrior': '📅',
    'Month Champion': '🏆',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-gradient mb-4">
          Your Eco Journey Progress
        </h2>
        <p className="text-gray-600 text-lg">
          Complete daily tasks and track your sustainability achievements
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Level & Points Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 bg-gradient-to-br from-earth-dark to-earth-green rounded-3xl shadow-2xl p-8 text-white"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-3xl font-bold mb-2">{level}</h3>
              <p className="text-green-100 text-lg">{points} Eco Points</p>
            </div>
            <FaTrophy className="text-6xl opacity-80" />
          </div>

          {/* Level Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-green-100">Level Progress</span>
              <span className="text-sm font-medium text-green-100">{Math.round(getLevelProgress())}%</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-4 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-yellow-400 to-yellow-200 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${getLevelProgress()}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* Streak */}
          <div className="flex items-center gap-4 bg-white/10 rounded-2xl p-4">
            <div className="flex items-center gap-2">
              <FaFire className="text-3xl text-orange-400" />
              <div>
                <p className="text-2xl font-bold">{streak} Days</p>
                <p className="text-sm text-green-100">Current Streak</p>
              </div>
            </div>
            <div className="flex-1 text-right">
              <p className="text-sm text-green-100">Keep going! 🎉</p>
            </div>
          </div>
        </motion.div>

        {/* Badges Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-3xl shadow-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <FaMedal className="text-3xl text-yellow-500" />
            <h3 className="text-2xl font-bold text-gray-800">Badges</h3>
          </div>

          {badges.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No badges yet</p>
              <p className="text-sm text-gray-400">Complete tasks to earn your first badge!</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4">
              {badges.map((badge, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.1, type: 'spring' }}
                  className="text-center"
                >
                  <div className="text-4xl mb-2">{badgeEmojis[badge] || '🏅'}</div>
                  <p className="text-xs text-gray-600 font-medium">{badge}</p>
                </motion.div>
              ))}
            </div>
          )}

          {/* Next Badge Preview */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-500 mb-2">Next Badge</p>
            <div className="flex items-center gap-3">
              <div className="text-3xl opacity-50">⚡</div>
              <div>
                <p className="font-semibold text-gray-700">Energy Saver</p>
                <p className="text-xs text-gray-500">Earn 100 points</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Daily Tasks */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-3xl shadow-2xl p-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Today's Tasks</h3>
          <span className="text-sm text-gray-500">
            {dailyTasks.filter((t) => t.completed).length}/{dailyTasks.length} completed
          </span>
        </div>

        <div className="space-y-3">
          {dailyTasks.map((task) => (
            <motion.div
              key={task.id}
              whileHover={{ scale: 1.02 }}
              className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                task.completed
                  ? 'bg-green-50 border-green-200'
                  : 'bg-gray-50 border-gray-200 hover:border-earth-light'
              }`}
            >
              <div className="flex items-center gap-4 flex-1">
                <button
                  onClick={() => !task.completed && completeTask(task.id)}
                  disabled={task.completed}
                  className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-green-500 border-green-500'
                      : 'border-gray-300 hover:border-earth-green'
                  }`}
                >
                  {task.completed && <FaCheck className="text-white text-sm" />}
                </button>
                <span
                  className={`font-medium ${
                    task.completed ? 'text-gray-500 line-through' : 'text-gray-800'
                  }`}
                >
                  {task.text}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FaStar className="text-yellow-500" />
                <span className="font-bold text-earth-green">+{task.points}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Weekly Goals */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-3xl shadow-2xl p-8"
      >
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Weekly Goals</h3>

        <div className="space-y-6">
          {weeklyGoals.map((goal) => (
            <div key={goal.id}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-700">{goal.text}</span>
                <span className="text-sm font-semibold text-earth-green">
                  {goal.progress}/{goal.target}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-earth-dark to-earth-green rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(goal.progress / goal.target) * 100}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Motivational Call-to-Action */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl shadow-2xl p-8 text-white text-center"
      >
        <FaStar className="text-6xl mx-auto mb-4 opacity-80" />
        <h3 className="text-3xl font-bold mb-2">Keep Up the Great Work!</h3>
        <p className="text-lg opacity-90 mb-6">
          You're making a real difference in creating a sustainable future. Every small action counts!
        </p>
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
            <p className="text-2xl font-bold">{points}</p>
            <p className="text-sm opacity-80">Total Points</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
            <p className="text-2xl font-bold">{badges.length}</p>
            <p className="text-sm opacity-80">Badges Earned</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
            <p className="text-2xl font-bold">{streak}</p>
            <p className="text-sm opacity-80">Day Streak</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProgressGamified;


