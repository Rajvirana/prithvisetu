import { motion } from 'framer-motion';
import { useHome } from '../context/HomeContext';
import { FaLeaf, FaClock, FaLightbulb, FaSolarPanel, FaChartLine, FaBolt } from 'react-icons/fa';

const EnergyGoals = () => {
  const { homeData } = useHome();

  const generateGoals = () => {
    const goals = [];
    const { homeType, smartLevel, gadgets, residents, tracksConsumption, appliances } = homeData;

    // Calculate reduction percentage based on home characteristics
    let reductionTarget = 15;
    if (smartLevel === 'Not Smart') reductionTarget += 10;
    if (appliances.length > 3) reductionTarget += 5;
    if (residents > 4) reductionTarget += 5;

    // Goal 1: Monthly consumption reduction
    goals.push({
      icon: FaChartLine,
      title: `Reduce Monthly Consumption by ${reductionTarget}%`,
      description: `Based on your ${homeType} with ${residents} residents, aim to cut electricity usage by ${reductionTarget}% this month.`,
      priority: 'high',
      savings: `₹${Math.round(reductionTarget * 30)} per month`,
    });

    // Goal 2: Smart gadget recommendations
    if (smartLevel === 'Not Smart') {
      goals.push({
        icon: FaLightbulb,
        title: 'Upgrade to Smart Lighting',
        description: 'Install smart bulbs to automate lighting schedules and reduce energy waste. They can cut lighting costs by up to 60%.',
        priority: 'high',
        savings: '₹400-600 per month',
      });
    } else if (smartLevel === 'Semi Smart') {
      goals.push({
        icon: FaBolt,
        title: 'Complete Your Smart Home Setup',
        description: 'Add smart plugs and energy monitors to track and control all appliances remotely.',
        priority: 'medium',
        savings: '₹300-500 per month',
      });
    }

    // Goal 3: Smart timers for AC/Fans
    if (appliances.includes('AC') || gadgets.includes('Smart AC')) {
      goals.push({
        icon: FaClock,
        title: 'Use Smart Timers for AC/Fans',
        description: 'Set automatic schedules for your cooling appliances. Turn them off 30 minutes before leaving or sleeping.',
        priority: 'high',
        savings: '₹800-1200 per month',
      });
    }

    // Goal 4: LED lighting if not smart
    if (!gadgets.includes('Smart Lights') && smartLevel !== 'Fully Smart') {
      goals.push({
        icon: FaLightbulb,
        title: 'Switch to LED Lighting',
        description: 'Replace all traditional bulbs with LED lights. They use 75% less energy and last 25 times longer.',
        priority: 'medium',
        savings: '₹200-400 per month',
      });
    }

    // Goal 5: Peak hour awareness
    goals.push({
      icon: FaClock,
      title: 'Avoid Peak Hour Appliance Use',
      description: 'Run heavy appliances like washing machine, geyser during off-peak hours (after 10 PM or before 6 AM) to reduce load on the grid.',
      priority: 'medium',
      savings: '₹150-300 per month',
    });

    // Goal 6: Renewable energy
    if (homeType === 'Duplex' || homeType === '3 BHK') {
      goals.push({
        icon: FaSolarPanel,
        title: 'Consider Solar Panel Installation',
        description: 'With your home size, installing solar panels can generate 3-5 kW, potentially covering 60-80% of your electricity needs.',
        priority: 'medium',
        savings: '₹2000-3500 per month',
      });
    } else {
      goals.push({
        icon: FaSolarPanel,
        title: 'Explore Solar Water Heater',
        description: 'Install a solar water heater to eliminate geyser usage during daytime, reducing your electricity bill significantly.',
        priority: 'low',
        savings: '₹300-500 per month',
      });
    }

    // Goal 7: Energy monitoring
    if (!tracksConsumption) {
      goals.push({
        icon: FaChartLine,
        title: 'Start Tracking Energy Consumption',
        description: 'Install a smart energy meter to monitor real-time consumption and identify energy-hungry appliances.',
        priority: 'high',
        savings: 'Better awareness = 10-15% savings',
      });
    }

    // Goal 8: Appliance efficiency
    if (appliances.includes('Fridge')) {
      goals.push({
        icon: FaLeaf,
        title: 'Optimize Refrigerator Usage',
        description: 'Keep fridge temperature at 37-40°F, ensure door seals are tight, and avoid opening frequently.',
        priority: 'low',
        savings: '₹100-200 per month',
      });
    }

    return goals;
  };

  const goals = generateGoals();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'from-red-500 to-orange-500';
      case 'medium':
        return 'from-yellow-500 to-amber-500';
      case 'low':
        return 'from-green-500 to-emerald-500';
      default:
        return 'from-earth-dark to-earth-green';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'high':
        return { text: 'High Priority', color: 'bg-red-100 text-red-700' };
      case 'medium':
        return { text: 'Medium Priority', color: 'bg-yellow-100 text-yellow-700' };
      case 'low':
        return { text: 'Low Priority', color: 'bg-green-100 text-green-700' };
      default:
        return { text: 'Priority', color: 'bg-gray-100 text-gray-700' };
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h2 className="text-4xl font-bold text-gradient mb-4">
          Your Personalized Energy Goals
        </h2>
        <p className="text-gray-600 text-lg">
          Based on your home profile, here are tailored recommendations to reduce energy consumption
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map((goal, index) => {
          const Icon = goal.icon;
          const badge = getPriorityBadge(goal.priority);

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className={`h-2 bg-gradient-to-r ${getPriorityColor(goal.priority)}`} />
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${getPriorityColor(goal.priority)}`}>
                    <Icon className="text-2xl text-white" />
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badge.color}`}>
                    {badge.text}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {goal.title}
                </h3>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {goal.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <span className="text-sm font-medium text-gray-500">
                    Potential Savings
                  </span>
                  <span className="text-lg font-bold text-earth-green">
                    {goal.savings}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Total Potential Savings Summary */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 bg-gradient-to-br from-earth-dark to-earth-green rounded-3xl shadow-2xl p-8 text-white text-center"
      >
        <FaLeaf className="text-6xl mx-auto mb-4 opacity-80" />
        <h3 className="text-3xl font-bold mb-2">
          Start Your Sustainability Journey Today!
        </h3>
        <p className="text-lg opacity-90 mb-4">
          By implementing these goals, you could save ₹3,000-8,000 per month while reducing your carbon footprint
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-white text-earth-green px-8 py-3 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
        >
          Track My Progress
        </motion.button>
      </motion.div>
    </div>
  );
};

export default EnergyGoals;


