import { motion } from 'framer-motion';
import { FaLeaf, FaBolt, FaRecycle, FaSolarPanel } from 'react-icons/fa';

const EcoProductCard = ({ product, index }) => {
  const getBadgeInfo = (badge) => {
    const badges = {
      'Low Energy': { icon: FaBolt, color: 'bg-yellow-100 text-yellow-700', iconColor: 'text-yellow-600' },
      'Recycled': { icon: FaRecycle, color: 'bg-green-100 text-green-700', iconColor: 'text-green-600' },
      'Solar': { icon: FaSolarPanel, color: 'bg-orange-100 text-orange-700', iconColor: 'text-orange-600' },
      'Eco-Friendly': { icon: FaLeaf, color: 'bg-emerald-100 text-emerald-700', iconColor: 'text-emerald-600' },
    };
    return badges[badge] || badges['Eco-Friendly'];
  };

  const badgeInfo = product.badge ? getBadgeInfo(product.badge) : null;
  const BadgeIcon = badgeInfo?.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -10,
        rotateY: 2,
        transition: { duration: 0.3 }
      }}
      className="group relative"
    >
      <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 right-4 z-10">
            <div className={`${badgeInfo.color} px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-md`}>
              <BadgeIcon className={badgeInfo.iconColor} />
              {product.badge}
            </div>
          </div>
        )}

        {/* Image */}
        <div className="relative h-48 bg-gradient-to-br from-green-50 to-emerald-50 overflow-hidden">
          {product.image ? (
            <img 
              src={product.image} 
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">
              {product.emoji || '🌱'}
            </div>
          )}
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-earth-green transition-colors">
            {product.name}
          </h3>
          
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {product.description}
          </p>

          {/* Price and Rating */}
          <div className="flex items-center justify-between mb-4">
            {product.price && (
              <div className="text-2xl font-bold text-earth-green">
                ₹{product.price.toLocaleString()}
              </div>
            )}
            {product.rating && (
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <span className="text-yellow-500">⭐</span>
                <span className="font-semibold">{product.rating}</span>
              </div>
            )}
          </div>

          {/* Features */}
          {product.features && product.features.length > 0 && (
            <div className="mb-4 space-y-1">
              {product.features.slice(0, 2).map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-gray-600">
                  <span className="text-earth-green">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex-1 bg-gradient-to-r from-earth-dark to-earth-green text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-xl transition-all"
            >
              Buy Now
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 border-2 border-earth-green text-earth-green rounded-xl font-semibold hover:bg-earth-green hover:text-white transition-all"
            >
              Details
            </motion.button>
          </div>
        </div>

        {/* Decorative element */}
        <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-earth-light/10 to-transparent rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
      </div>
    </motion.div>
  );
};

export default EcoProductCard;


