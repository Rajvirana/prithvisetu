import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useHome } from '../context/HomeContext';
import House3DFallback from '../components/House3DFallback';
import EnergyGoals from '../components/EnergyGoals';
import ProgressGamified from '../components/ProgressGamified';
import ErrorBoundary from '../components/ErrorBoundary';
import { FaHome, FaArrowLeft, FaUsers, FaBolt } from 'react-icons/fa';

const HomeModel = () => {
  const navigate = useNavigate();
  const { homeData, updateHomeData } = useHome();

  // If no data, use sample data for testing
  if (!homeData.homeType) {
    const sampleData = {
      homeType: '2 BHK',
      smartLevel: 'Semi Smart',
      gadgets: ['Smart Lights', 'Smart AC', 'Smart Plugs'],
      residents: 4,
      tracksConsumption: true,
      appliances: ['AC', 'Fridge', 'Washing Machine'],
    };
    updateHomeData(sampleData);
  }

  const getSmartLevelColor = () => {
    switch (homeData.smartLevel) {
      case 'Fully Smart':
        return 'from-green-500 to-emerald-500';
      case 'Semi Smart':
        return 'from-yellow-500 to-amber-500';
      case 'Not Smart':
        return 'from-red-500 to-orange-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const isUsingSampleData = homeData.homeType === '2 BHK' && homeData.smartLevel === 'Semi Smart' && homeData.residents === 4;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sample Data Banner */}
        {isUsingSampleData && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl p-6 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-bold mb-1">📊 Viewing Sample Data</p>
                <p className="text-sm opacity-90">
                  This is a demo with sample home data. Fill out the questionnaire to see your personalized dashboard!
                </p>
              </div>
              <motion.button
                onClick={() => navigate('/smart-home-questions')}
                className="bg-white text-blue-600 px-6 py-3 rounded-full font-bold whitespace-nowrap ml-4 hover:shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Fill Questionnaire →
              </motion.button>
            </div>
          </motion.div>
        )}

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
            Your Smart Home Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Visualize, optimize, and track your home's energy efficiency
          </p>
        </motion.div>

        {/* Home Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <FaHome className="text-3xl text-earth-green mb-3" />
            <p className="text-sm text-gray-500 mb-1">Home Type</p>
            <p className="text-2xl font-bold text-gray-800">{homeData.homeType}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getSmartLevelColor()} mb-3`} />
            <p className="text-sm text-gray-500 mb-1">Smart Level</p>
            <p className="text-2xl font-bold text-gray-800">{homeData.smartLevel}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <FaUsers className="text-3xl text-earth-green mb-3" />
            <p className="text-sm text-gray-500 mb-1">Residents</p>
            <p className="text-2xl font-bold text-gray-800">{homeData.residents} People</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-lg p-6"
          >
            <FaBolt className="text-3xl text-yellow-500 mb-3" />
            <p className="text-sm text-gray-500 mb-1">Smart Gadgets</p>
            <p className="text-2xl font-bold text-gray-800">{homeData.gadgets.length} Active</p>
          </motion.div>
        </div>

        {/* Home Model */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
            Your Home Visualization
          </h2>
          <ErrorBoundary componentName="Home Model">
            <House3DFallback />
          </ErrorBoundary>
        </motion.div>

        {/* Energy Goals Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-16"
        >
          <ErrorBoundary componentName="Energy Goals">
            <EnergyGoals />
          </ErrorBoundary>
        </motion.div>

        {/* Gamification Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <ErrorBoundary componentName="Progress Gamified">
            <ProgressGamified />
          </ErrorBoundary>
        </motion.div>
      </div>
    </div>
  );
};

export default HomeModel;

