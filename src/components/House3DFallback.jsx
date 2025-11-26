import { motion } from 'framer-motion';
import { useHome } from '../context/HomeContext';
import { FaHome, FaLightbulb, FaSnowflake, FaPlug, FaTachometerAlt, FaWind } from 'react-icons/fa';

const House3DFallback = () => {
  const { homeData } = useHome();

  const gadgetIcons = {
    'Smart Lights': { icon: FaLightbulb, color: 'text-yellow-500', bg: 'bg-yellow-100' },
    'Smart AC': { icon: FaSnowflake, color: 'text-blue-500', bg: 'bg-blue-100' },
    'Smart Fan': { icon: FaWind, color: 'text-cyan-500', bg: 'bg-cyan-100' },
    'Smart Plugs': { icon: FaPlug, color: 'text-green-500', bg: 'bg-green-100' },
    'Smart Meter': { icon: FaTachometerAlt, color: 'text-purple-500', bg: 'bg-purple-100' },
  };

  const getRoomLayout = () => {
    switch (homeData.homeType) {
      case '1 BHK':
        return ['Bedroom', 'Kitchen'];
      case '2 BHK':
        return ['Bedroom 1', 'Bedroom 2', 'Living Room', 'Kitchen'];
      case '3 BHK':
        return ['Bedroom 1', 'Bedroom 2', 'Bedroom 3', 'Living Room', 'Kitchen'];
      case 'Duplex':
        return ['Living Room (Ground)', 'Kitchen (Ground)', 'Bedroom 1 (First Floor)', 'Bedroom 2 (First Floor)'];
      default:
        return ['Room'];
    }
  };

  const rooms = getRoomLayout();

  return (
    <div className="space-y-6">
      {/* Home Layout Diagram */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-green-200">
        <div className="flex items-center justify-center mb-6">
          <FaHome className="text-5xl text-earth-green" />
        </div>
        <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {homeData.homeType} Layout
        </h3>

        {/* Rooms Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 border-2 border-earth-light shadow-md hover:shadow-lg transition-all"
            >
              <div className="text-center">
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-earth-light to-earth-green rounded-lg flex items-center justify-center">
                  <FaHome className="text-white text-xl" />
                </div>
                <p className="font-semibold text-gray-800">{room}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {index === 0 ? 'Main gadgets here' : ''}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Smart Gadgets List */}
        {homeData.gadgets && homeData.gadgets.length > 0 && homeData.gadgets[0] !== 'None' && (
          <div className="bg-white rounded-xl p-6 border-2 border-green-200">
            <h4 className="font-bold text-gray-800 mb-4 text-center">
              🔌 Your Smart Gadgets
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {homeData.gadgets.map((gadget, index) => {
                const gadgetInfo = gadgetIcons[gadget];
                if (!gadgetInfo) return null;
                const Icon = gadgetInfo.icon;

                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className={`${gadgetInfo.bg} rounded-lg p-4 text-center hover:scale-105 transition-transform`}
                  >
                    <Icon className={`${gadgetInfo.color} text-3xl mx-auto mb-2`} />
                    <p className="text-xs font-medium text-gray-700">{gadget}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Appliances */}
        {homeData.appliances && homeData.appliances.length > 0 && (
          <div className="mt-6 bg-white rounded-xl p-6 border-2 border-blue-200">
            <h4 className="font-bold text-gray-800 mb-3 text-center">
              ⚡ Heavy Appliances
            </h4>
            <div className="flex flex-wrap justify-center gap-2">
              {homeData.appliances.map((appliance, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.05 }}
                  className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium"
                >
                  {appliance}
                </motion.span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Home Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 text-center border-2 border-gray-100">
          <p className="text-3xl font-bold text-earth-green">{rooms.length}</p>
          <p className="text-sm text-gray-600">Total Rooms</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center border-2 border-gray-100">
          <p className="text-3xl font-bold text-blue-500">{homeData.gadgets?.filter(g => g !== 'None').length || 0}</p>
          <p className="text-sm text-gray-600">Smart Devices</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center border-2 border-gray-100">
          <p className="text-3xl font-bold text-purple-500">{homeData.appliances?.length || 0}</p>
          <p className="text-sm text-gray-600">Appliances</p>
        </div>
        <div className="bg-white rounded-xl p-4 text-center border-2 border-gray-100">
          <p className="text-3xl font-bold text-orange-500">{homeData.residents}</p>
          <p className="text-sm text-gray-600">Residents</p>
        </div>
      </div>
    </div>
  );
};

export default House3DFallback;

