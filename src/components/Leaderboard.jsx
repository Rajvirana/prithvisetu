import { motion } from 'framer-motion';
import { FaTrophy, FaMedal, FaAward } from 'react-icons/fa';

const Leaderboard = () => {
  // Mock leaderboard data
  const users = [
    { id: 1, name: 'Rahul Sharma', points: 850, level: 'Eco Champion', avatar: '👨' },
    { id: 2, name: 'Priya Patel', points: 720, level: 'Eco Hero', avatar: '👩' },
    { id: 3, name: 'Amit Kumar', points: 680, level: 'Eco Hero', avatar: '👨' },
    { id: 4, name: 'Sneha Desai', points: 540, level: 'Eco Warrior', avatar: '👩' },
    { id: 5, name: 'Vikram Singh', points: 490, level: 'Eco Warrior', avatar: '👨' },
    { id: 6, name: 'Anjali Gupta', points: 420, level: 'Eco Warrior', avatar: '👩' },
    { id: 7, name: 'Rohan Mehta', points: 380, level: 'Eco Enthusiast', avatar: '👨' },
    { id: 8, name: 'Kavita Joshi', points: 310, level: 'Eco Enthusiast', avatar: '👩' },
    { id: 9, name: 'Sanjay Reddy', points: 250, level: 'Eco Enthusiast', avatar: '👨' },
    { id: 10, name: 'Meera Nair', points: 180, level: 'Eco Beginner', avatar: '👩' },
  ];

  const getLevelColor = (level) => {
    const colors = {
      'Eco Champion': 'from-yellow-400 to-amber-500',
      'Eco Hero': 'from-purple-400 to-indigo-500',
      'Eco Warrior': 'from-green-400 to-emerald-500',
      'Eco Enthusiast': 'from-blue-400 to-cyan-500',
      'Eco Beginner': 'from-gray-400 to-gray-500',
    };
    return colors[level] || colors['Eco Beginner'];
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return { icon: FaTrophy, color: 'text-yellow-500', bg: 'bg-yellow-50' };
    if (rank === 2) return { icon: FaMedal, color: 'text-gray-400', bg: 'bg-gray-50' };
    if (rank === 3) return { icon: FaAward, color: 'text-amber-600', bg: 'bg-amber-50' };
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold text-gradient mb-4">
          🏆 Community Leaderboard
        </h2>
        <p className="text-gray-600 text-lg">
          Top contributors making a difference in sustainability
        </p>
      </motion.div>

      {/* Top 3 Podium */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-3 gap-4 mb-8"
      >
        {users.slice(0, 3).map((user, index) => {
          const actualRank = index + 1;
          const rankInfo = getRankIcon(actualRank);
          const RankIcon = rankInfo.icon;
          
          return (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className={`text-center ${index === 0 ? 'order-2' : index === 1 ? 'order-1' : 'order-3'}`}
            >
              <div className={`${rankInfo.bg} rounded-2xl p-6 shadow-lg ${index === 0 ? 'scale-110' : ''}`}>
                <RankIcon className={`${rankInfo.color} text-4xl mx-auto mb-3`} />
                <div className="text-5xl mb-3">{user.avatar}</div>
                <h3 className="font-bold text-gray-800 mb-1">{user.name}</h3>
                <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${getLevelColor(user.level)} text-white mb-2`}>
                  {user.level}
                </div>
                <p className="text-2xl font-bold text-earth-green">{user.points}</p>
                <p className="text-xs text-gray-500">points</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Full Leaderboard */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-white rounded-2xl shadow-xl overflow-hidden"
      >
        <div className="bg-gradient-to-r from-earth-dark to-earth-green p-4">
          <h3 className="text-white font-bold text-lg text-center">Full Rankings</h3>
        </div>
        
        <div className="divide-y divide-gray-100">
          {users.map((user, index) => {
            const rank = index + 1;
            const isTopThree = rank <= 3;
            const rankInfo = getRankIcon(rank);
            
            return (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                whileHover={{ backgroundColor: '#f0fdf4', scale: 1.02 }}
                className={`flex items-center gap-4 p-4 transition-all ${
                  isTopThree ? 'bg-gradient-to-r from-green-50 to-emerald-50' : ''
                }`}
              >
                {/* Rank */}
                <div className="w-12 text-center">
                  {rankInfo ? (
                    <rankInfo.icon className={`${rankInfo.color} text-2xl mx-auto`} />
                  ) : (
                    <span className="text-2xl font-bold text-gray-400">#{rank}</span>
                  )}
                </div>

                {/* Avatar */}
                <div className="text-4xl">{user.avatar}</div>

                {/* User Info */}
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800">{user.name}</h4>
                  <div className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold bg-gradient-to-r ${getLevelColor(user.level)} text-white mt-1`}>
                    {user.level}
                  </div>
                </div>

                {/* Points */}
                <div className="text-right">
                  <p className="text-2xl font-bold text-earth-green">{user.points}</p>
                  <p className="text-xs text-gray-500">points</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        <div className="bg-white rounded-xl p-4 text-center shadow-md">
          <p className="text-3xl font-bold text-earth-green">{users.length}</p>
          <p className="text-sm text-gray-600">Active Users</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-md">
          <p className="text-3xl font-bold text-blue-500">
            {users.reduce((sum, u) => sum + u.points, 0)}
          </p>
          <p className="text-sm text-gray-600">Total Points</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-md">
          <p className="text-3xl font-bold text-purple-500">
            {Math.round(users.reduce((sum, u) => sum + u.points, 0) / users.length)}
          </p>
          <p className="text-sm text-gray-600">Avg. Points</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center shadow-md">
          <p className="text-3xl font-bold text-orange-500">
            {users.filter(u => u.level.includes('Hero') || u.level.includes('Champion')).length}
          </p>
          <p className="text-sm text-gray-600">Champions</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Leaderboard;


