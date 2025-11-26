import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHome } from '../context/HomeContext';
import { FaGift, FaLeaf, FaSeedling, FaRecycle, FaShoppingBag } from 'react-icons/fa';

const Rewards = () => {
  const { gamification } = useHome();
  const userPoints = gamification.points;
  const [redeemedRewards, setRedeemedRewards] = useState([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [redeemedReward, setRedeemedReward] = useState(null);

  const rewards = [
    {
      id: 1,
      name: 'Plant a Tree Kit',
      description: 'Complete kit with seeds, soil, and instructions to grow your own tree',
      points: 50,
      icon: '🌱',
      category: 'Nature',
      color: 'from-green-400 to-emerald-500',
    },
    {
      id: 2,
      name: 'Eco-Friendly Tote Bag',
      description: 'Reusable canvas bag made from organic cotton',
      points: 75,
      icon: '🛍️',
      category: 'Reusable',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      id: 3,
      name: 'Bamboo Cutlery Set',
      description: 'Travel-friendly set of bamboo spoon, fork, and chopsticks',
      points: 100,
      icon: '🥄',
      category: 'Reusable',
      color: 'from-amber-400 to-orange-500',
    },
    {
      id: 4,
      name: 'Solar Phone Charger',
      description: 'Portable solar-powered charger for your devices',
      points: 150,
      icon: '☀️',
      category: 'Energy',
      color: 'from-yellow-400 to-amber-500',
    },
    {
      id: 5,
      name: '₹500 Green Store Voucher',
      description: 'Voucher for eco-friendly products at partner stores',
      points: 200,
      icon: '🎁',
      category: 'Voucher',
      color: 'from-purple-400 to-indigo-500',
    },
    {
      id: 6,
      name: 'Compost Starter Kit',
      description: 'Everything you need to start composting at home',
      points: 120,
      icon: '♻️',
      category: 'Nature',
      color: 'from-green-500 to-teal-500',
    },
    {
      id: 7,
      name: 'Stainless Steel Water Bottle',
      description: 'Insulated bottle that keeps drinks cold for 24 hours',
      points: 90,
      icon: '🍶',
      category: 'Reusable',
      color: 'from-cyan-400 to-blue-500',
    },
    {
      id: 8,
      name: 'LED Bulbs Pack (5)',
      description: 'Energy-efficient LED bulbs to reduce electricity consumption',
      points: 110,
      icon: '💡',
      category: 'Energy',
      color: 'from-yellow-300 to-yellow-500',
    },
    {
      id: 9,
      name: 'Herb Garden Kit',
      description: 'Grow your own herbs at home with this complete kit',
      points: 80,
      icon: '🌿',
      category: 'Nature',
      color: 'from-lime-400 to-green-500',
    },
    {
      id: 10,
      name: '₹1000 Solar Store Voucher',
      description: 'Voucher for solar products and renewable energy items',
      points: 300,
      icon: '🎟️',
      category: 'Voucher',
      color: 'from-orange-400 to-red-500',
    },
  ];

  const handleRedeem = (reward) => {
    if (userPoints >= reward.points && !redeemedRewards.includes(reward.id)) {
      setRedeemedRewards([...redeemedRewards, reward.id]);
      setRedeemedReward(reward);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const canRedeem = (points) => userPoints >= points;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold text-gradient mb-4">
          🎁 Redeem Your Points
        </h2>
        <p className="text-gray-600 text-lg mb-4">
          Earn rewards by taking sustainable actions
        </p>
        <div className="inline-block bg-gradient-to-r from-earth-dark to-earth-green text-white px-8 py-4 rounded-2xl shadow-xl">
          <p className="text-sm opacity-90">Your Points</p>
          <p className="text-4xl font-bold">{userPoints}</p>
        </div>
      </motion.div>

      {/* Success Message */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-24 left-1/2 transform -translate-x-1/2 z-50 bg-green-500 text-white px-8 py-4 rounded-2xl shadow-2xl"
          >
            <p className="font-bold text-lg">✅ Reward Redeemed!</p>
            <p className="text-sm">{redeemedReward?.name} - {redeemedReward?.points} points</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rewards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rewards.map((reward, index) => {
          const isRedeemed = redeemedRewards.includes(reward.id);
          const hasEnoughPoints = canRedeem(reward.points);
          
          return (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: hasEnoughPoints && !isRedeemed ? 1.05 : 1 }}
              className={`relative bg-white rounded-2xl shadow-lg overflow-hidden border-2 transition-all ${
                isRedeemed
                  ? 'border-green-500 opacity-60'
                  : hasEnoughPoints
                  ? 'border-earth-light hover:shadow-2xl'
                  : 'border-gray-200'
              }`}
            >
              {/* Redeemed Badge */}
              {isRedeemed && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold z-10 shadow-lg">
                  ✓ Redeemed
                </div>
              )}

              {/* Icon */}
              <div className={`h-32 bg-gradient-to-br ${reward.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="text-6xl">{reward.icon}</div>
                <div className="absolute inset-0 bg-black/5" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-800 mb-2">{reward.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{reward.description}</p>

                {/* Points Required */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Points Required</p>
                    <p className="text-2xl font-bold text-earth-green">{reward.points}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    hasEnoughPoints ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {hasEnoughPoints ? 'Available' : 'Locked'}
                  </div>
                </div>

                {/* Redeem Button */}
                <motion.button
                  onClick={() => handleRedeem(reward)}
                  disabled={!hasEnoughPoints || isRedeemed}
                  whileHover={hasEnoughPoints && !isRedeemed ? { scale: 1.05 } : {}}
                  whileTap={hasEnoughPoints && !isRedeemed ? { scale: 0.95 } : {}}
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    isRedeemed
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : hasEnoughPoints
                      ? 'bg-gradient-to-r from-earth-dark to-earth-green text-white hover:shadow-xl'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isRedeemed ? 'Already Redeemed' : hasEnoughPoints ? 'Redeem Now' : `Need ${reward.points - userPoints} more points`}
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Info Banner */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-200 rounded-2xl p-6"
      >
        <h3 className="font-bold text-lg text-blue-900 mb-2">💡 How to Earn More Points?</h3>
        <ul className="space-y-2 text-blue-800">
          <li className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            Complete daily sustainability tasks
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            File and resolve community complaints
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            Use energy-efficient appliances
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            Participate in community challenges
          </li>
        </ul>
      </motion.div>
    </div>
  );
};

export default Rewards;

