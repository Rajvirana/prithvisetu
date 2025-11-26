import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import EcoProductCard from '../components/EcoProductCard';
import { FaArrowLeft, FaSearch, FaFilter } from 'react-icons/fa';

const EcoMarketplace = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceFilter, setPriceFilter] = useState('All');

  // Product database
  const products = [
    // Energy-Efficient Appliances
    {
      id: 1,
      name: 'Inverter Refrigerator',
      description: 'Save up to 40% energy with advanced cooling technology. 5-star rated for efficiency.',
      price: 28999,
      category: 'Energy-Efficient Appliances',
      badge: 'Low Energy',
      rating: 4.5,
      emoji: '❄️',
      features: ['40% energy savings', '5-star BEE rating', '10-year warranty']
    },
    {
      id: 2,
      name: 'Smart Inverter AC',
      description: 'AI-powered cooling with energy monitoring. Reduce bills by 50%.',
      price: 35999,
      category: 'Energy-Efficient Appliances',
      badge: 'Low Energy',
      rating: 4.7,
      emoji: '❄️',
      features: ['AI temperature control', 'WiFi enabled', 'Energy monitor']
    },
    {
      id: 3,
      name: 'LED Smart Bulbs (Pack of 10)',
      description: 'Color-changing LED bulbs with app control. 90% less energy than traditional bulbs.',
      price: 1499,
      category: 'Energy-Efficient Appliances',
      badge: 'Low Energy',
      rating: 4.3,
      emoji: '💡',
      features: ['90% energy saving', 'Smart app control', '25,000 hour lifespan']
    },
    {
      id: 4,
      name: 'Smart Power Strip',
      description: 'Monitor and control multiple devices. Auto shut-off saves phantom power.',
      price: 2499,
      category: 'Energy-Efficient Appliances',
      badge: 'Low Energy',
      rating: 4.4,
      emoji: '🔌',
      features: ['6 outlets', 'Energy monitoring', 'Remote control']
    },
    {
      id: 5,
      name: 'Solar LED Lamp',
      description: 'Portable solar-powered lamp. Perfect for outdoor and emergency use.',
      price: 799,
      category: 'Energy-Efficient Appliances',
      badge: 'Solar',
      rating: 4.2,
      emoji: '🏮',
      features: ['Solar powered', '8-hour backup', 'Waterproof']
    },

    // Thrift & Reuse Stores
    {
      id: 6,
      name: 'Refurbished Laptop',
      description: 'Professionally refurbished laptop. Like new performance at 50% off.',
      price: 18999,
      category: 'Thrift & Reuse',
      badge: 'Recycled',
      rating: 4.1,
      emoji: '💻',
      features: ['6-month warranty', 'Tested & certified', 'Eco-friendly']
    },
    {
      id: 7,
      name: 'Upcycled Wooden Desk',
      description: 'Handcrafted from reclaimed wood. Each piece is unique and sustainable.',
      price: 8999,
      category: 'Thrift & Reuse',
      badge: 'Recycled',
      rating: 4.6,
      emoji: '🪑',
      features: ['100% reclaimed wood', 'Handcrafted', 'Unique design']
    },
    {
      id: 8,
      name: 'Recycled Fabric Clothing Set',
      description: 'Stylish clothing made from recycled plastic bottles. Comfortable and eco-conscious.',
      price: 1999,
      category: 'Thrift & Reuse',
      badge: 'Recycled',
      rating: 4.4,
      emoji: '👕',
      features: ['Made from 12 bottles', 'Soft & durable', 'Machine washable']
    },
    {
      id: 9,
      name: 'Pre-Owned Bookshelf',
      description: 'Solid wood bookshelf in excellent condition. Reduce, reuse, redecorate!',
      price: 3499,
      category: 'Thrift & Reuse',
      badge: 'Recycled',
      rating: 4.0,
      emoji: '📚',
      features: ['Solid wood', 'Excellent condition', '5 shelves']
    },

    // Green Living Essentials
    {
      id: 10,
      name: 'Bamboo Toothbrush Set',
      description: 'Biodegradable bamboo toothbrushes. Replace plastic with sustainable bamboo.',
      price: 299,
      category: 'Green Living',
      badge: 'Eco-Friendly',
      rating: 4.5,
      emoji: '🦷',
      features: ['100% biodegradable', 'Soft bristles', 'Pack of 4']
    },
    {
      id: 11,
      name: 'Compost Bin Kit',
      description: 'Turn kitchen waste into nutrient-rich compost. Reduce landfill waste.',
      price: 1899,
      category: 'Green Living',
      badge: 'Eco-Friendly',
      rating: 4.6,
      emoji: '♻️',
      features: ['Easy to use', 'Odor-free', 'Includes starter mix']
    },
    {
      id: 12,
      name: 'Reusable Water Bottles Set',
      description: 'BPA-free stainless steel bottles. Keep drinks cold for 24 hours.',
      price: 899,
      category: 'Green Living',
      badge: 'Eco-Friendly',
      rating: 4.7,
      emoji: '🍶',
      features: ['Stainless steel', '24hr cold', 'Leak-proof']
    },
    {
      id: 13,
      name: 'Zero-Waste Kitchen Kit',
      description: 'Complete kit with reusable bags, containers, and utensils. Say goodbye to single-use plastic.',
      price: 1499,
      category: 'Green Living',
      badge: 'Eco-Friendly',
      rating: 4.8,
      emoji: '🥄',
      features: ['15-piece set', 'Dishwasher safe', 'Lifetime warranty']
    },
    {
      id: 14,
      name: 'Organic Cotton Towels',
      description: 'Soft, absorbent towels made from 100% organic cotton. No harmful chemicals.',
      price: 1299,
      category: 'Green Living',
      badge: 'Eco-Friendly',
      rating: 4.3,
      emoji: '🛁',
      features: ['GOTS certified', 'Ultra soft', 'Set of 3']
    },

    // Smart & Renewable Devices
    {
      id: 15,
      name: 'Residential Solar Panel Kit',
      description: '5kW solar panel system. Generate your own clean energy and reduce bills by 80%.',
      price: 85000,
      category: 'Smart & Renewable',
      badge: 'Solar',
      rating: 4.9,
      emoji: '☀️',
      features: ['5kW output', '25-year warranty', 'Net metering ready']
    },
    {
      id: 16,
      name: 'Smart Energy Meter',
      description: 'Real-time energy monitoring with mobile app. Identify power-hungry devices instantly.',
      price: 3999,
      category: 'Smart & Renewable',
      badge: 'Low Energy',
      rating: 4.5,
      emoji: '📊',
      features: ['Real-time monitoring', 'Mobile app', 'Usage alerts']
    },
    {
      id: 17,
      name: 'Solar Water Heater',
      description: 'Eliminate electricity costs for hot water. Eco-friendly and reliable.',
      price: 28000,
      category: 'Smart & Renewable',
      badge: 'Solar',
      rating: 4.6,
      emoji: '🚿',
      features: ['100L capacity', 'No electricity', '5-year warranty']
    },
    {
      id: 18,
      name: 'Wind Turbine (Small)',
      description: 'Generate clean energy from wind. Perfect for off-grid applications.',
      price: 42000,
      category: 'Smart & Renewable',
      badge: 'Eco-Friendly',
      rating: 4.4,
      emoji: '💨',
      features: ['400W output', 'Low wind start', 'Durable design']
    },
  ];

  // Filter logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesPrice = priceFilter === 'All' || 
                        (priceFilter === 'Under ₹1000' && product.price < 1000) ||
                        (priceFilter === 'Under ₹5000' && product.price < 5000) ||
                        (priceFilter === 'Under ₹10000' && product.price < 10000) ||
                        (priceFilter === 'Above ₹10000' && product.price >= 10000);
    
    return matchesSearch && matchesCategory && matchesPrice;
  });

  const categories = ['All', 'Energy-Efficient Appliances', 'Thrift & Reuse', 'Green Living', 'Smart & Renewable'];
  const priceRanges = ['All', 'Under ₹1000', 'Under ₹5000', 'Under ₹10000', 'Above ₹10000'];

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

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gradient mb-4">
            Eco-Friendly Marketplace
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover sustainable alternatives for a cleaner future. Shop green, live green! 🌱
          </p>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-6 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-earth-green focus:outline-none transition-colors"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <FaFilter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-earth-green focus:outline-none transition-colors appearance-none cursor-pointer"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Price Filter */}
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">₹</span>
              <select
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-earth-green focus:outline-none transition-colors appearance-none cursor-pointer"
              >
                {priceRanges.map(range => (
                  <option key={range} value={range}>{range}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Filters Display */}
          <div className="mt-4 flex flex-wrap gap-2">
            {searchQuery && (
              <span className="bg-earth-light/30 text-earth-dark px-3 py-1 rounded-full text-sm">
                Search: "{searchQuery}"
              </span>
            )}
            {selectedCategory !== 'All' && (
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                Category: {selectedCategory}
              </span>
            )}
            {priceFilter !== 'All' && (
              <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                Price: {priceFilter}
              </span>
            )}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <p className="text-gray-600">
            Showing <span className="font-bold text-earth-green">{filteredProducts.length}</span> sustainable products
          </p>
        </motion.div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <EcoProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">No products found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-earth-dark to-earth-green rounded-3xl shadow-2xl p-12 text-white text-center"
        >
          <h2 className="text-4xl font-bold mb-4">Join the Green Revolution! 🌍</h2>
          <p className="text-lg mb-6 opacity-90">
            Every eco-friendly purchase makes a difference. Together, we can build a sustainable future.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
              <p className="text-3xl font-bold">{products.length}+</p>
              <p className="text-sm opacity-80">Eco Products</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
              <p className="text-3xl font-bold">100%</p>
              <p className="text-sm opacity-80">Sustainable</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-3">
              <p className="text-3xl font-bold">50%</p>
              <p className="text-sm opacity-80">Energy Savings</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default EcoMarketplace;


