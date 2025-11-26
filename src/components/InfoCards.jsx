import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { FaLeaf, FaSolarPanel, FaUsers, FaArrowRight } from 'react-icons/fa';

const InfoCards = () => {
  const { t } = useTranslation();

  const cards = [
    {
      icon: FaLeaf,
      titleKey: 'cards.card1.title',
      descKey: 'cards.card1.desc',
      color: 'from-green-400 to-emerald-500',
    },
    {
      icon: FaSolarPanel,
      titleKey: 'cards.card2.title',
      descKey: 'cards.card2.desc',
      color: 'from-teal-400 to-cyan-500',
    },
    {
      icon: FaUsers,
      titleKey: 'cards.card3.title',
      descKey: 'cards.card3.desc',
      color: 'from-lime-400 to-green-500',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="info-cards" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
            {t('cards.title')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-earth-dark to-earth-light mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {cards.map((card, index) => {
            // Make all three cards clickable
            const isClickable = index === 0 || index === 1 || index === 2;
            const CardWrapper = isClickable ? Link : 'div';
            const linkPath = index === 0 ? '/smart-home-questions' : index === 1 ? '/eco-marketplace' : index === 2 ? '/community-impact' : '';
            const wrapperProps = isClickable ? { to: linkPath } : {};
            const ctaText = index === 0 ? 'Start Your Journey' : index === 1 ? 'Explore Products' : index === 2 ? 'Join Community' : '';

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                className="relative group"
              >
                <CardWrapper {...wrapperProps} className="block">
                  <div className={`bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 overflow-hidden ${isClickable ? 'cursor-pointer' : ''}`}>
                    {/* Background Gradient on Hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                    
                    {/* Icon */}
                    <div className="relative mb-6">
                      <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${card.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <card.icon className="text-3xl text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative">
                      <h3 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-earth-green transition-colors duration-300">
                        {t(card.titleKey)}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {t(card.descKey)}
                      </p>
                    </div>

                    {/* Click to Start indicator for clickable cards */}
                    {isClickable && (
                      <div className="relative mt-6 flex items-center justify-center gap-2 text-earth-green font-semibold group-hover:gap-4 transition-all">
                        <span>{ctaText}</span>
                        <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                      </div>
                    )}

                    {/* Decorative Element */}
                    <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-earth-light/20 to-transparent rounded-full blur-xl group-hover:scale-150 transition-transform duration-500" />
                  </div>
                </CardWrapper>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional Decorative Elements */}
        <div className="mt-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="inline-flex items-center space-x-2 text-earth-green"
          >
            <span className="text-2xl">🌍</span>
            <span className="text-xl font-semibold">Together for a Sustainable Future</span>
            <span className="text-2xl">🌱</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default InfoCards;

