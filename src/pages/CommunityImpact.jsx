import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaFileAlt } from 'react-icons/fa';
import Leaderboard from '../components/Leaderboard';
import Rewards from '../components/Rewards';
import DepartmentChatbot from '../components/DepartmentChatbot';

const CommunityImpact = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-earth-green hover:text-earth-dark transition-colors mb-6 font-semibold"
          whileHover={{ x: -5 }}
        >
          <FaArrowLeft /> Back to Home
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-4">
            Community Impact
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Together we're building a sustainable future. Track progress, earn rewards, and make your voice heard.
          </p>
        </motion.div>

        {/* Complaint Filing Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex-1 text-white">
                  <h2 className="text-3xl font-bold mb-3">
                    📢 Report Community Issues
                  </h2>
                  <p className="text-lg opacity-90 mb-4">
                    File complaints about potholes, garbage, water leakage, and more. We'll route them to the right department automatically.
                  </p>
                  <ul className="space-y-2 text-sm opacity-80">
                    <li className="flex items-center gap-2">
                      <span className="text-yellow-300">✓</span>
                      Upload photos and videos
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-yellow-300">✓</span>
                      Automatic department routing
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-yellow-300">✓</span>
                      Track complaint status
                    </li>
                  </ul>
                </div>
                <motion.button
                  onClick={() => navigate('/complaints')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all flex items-center gap-3"
                >
                  <FaFileAlt />
                  File a Complaint
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Leaderboard Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-16"
        >
          <Leaderboard />
        </motion.div>

        {/* Rewards Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <Rewards />
        </motion.div>

        {/* Community Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-purple-500 to-indigo-600 rounded-3xl shadow-2xl p-12 text-white text-center"
        >
          <h2 className="text-4xl font-bold mb-6">Together We're Making a Difference!</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
              <p className="text-4xl font-bold mb-2">1,234</p>
              <p className="opacity-90">Complaints Resolved</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
              <p className="text-4xl font-bold mb-2">856</p>
              <p className="opacity-90">Trees Planted</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
              <p className="text-4xl font-bold mb-2">45%</p>
              <p className="opacity-90">Energy Saved</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6">
              <p className="text-4xl font-bold mb-2">10K+</p>
              <p className="opacity-90">Community Members</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Chatbot */}
      <DepartmentChatbot />
    </div>
  );
};

export default CommunityImpact;


