import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useHome } from '../context/HomeContext';
import { FaHome, FaLightbulb, FaSnowflake, FaPlug, FaTachometerAlt, FaUsers, FaChartLine } from 'react-icons/fa';
import { IoMdCheckmark } from 'react-icons/io';

const SmartHomeQuestions = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const { updateHomeData } = useHome();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    homeType: '',
    smartLevel: '',
    gadgets: [],
    residents: 0,
    tracksConsumption: false,
    appliances: [],
  });

  const questions = [
    {
      id: 'homeType',
      question: 'Which type of home do you have?',
      icon: FaHome,
      options: ['1 BHK', '2 BHK', '3 BHK', 'Duplex'],
      type: 'single',
    },
    {
      id: 'smartLevel',
      question: 'Is your home a smart home?',
      icon: FaLightbulb,
      options: ['Fully Smart', 'Semi Smart', 'Not Smart'],
      type: 'single',
    },
    {
      id: 'gadgets',
      question: 'Which smart gadgets do you use?',
      icon: FaPlug,
      options: ['Smart Lights', 'Smart AC', 'Smart Fan', 'Smart Plugs', 'Smart Meter', 'None'],
      type: 'multiple',
    },
    {
      id: 'residents',
      question: 'How many people live in your home?',
      icon: FaUsers,
      type: 'number',
      min: 1,
      max: 20,
    },
    {
      id: 'tracksConsumption',
      question: 'Do you track monthly electricity consumption?',
      icon: FaChartLine,
      options: ['Yes', 'No'],
      type: 'single',
    },
    {
      id: 'appliances',
      question: 'Any heavy appliances?',
      icon: FaSnowflake,
      options: ['AC', 'Geyser', 'Heater', 'Washing Machine', 'Fridge'],
      type: 'multiple',
    },
  ];

  const handleOptionSelect = (option) => {
    const question = questions[currentStep];
    if (question.type === 'single') {
      if (question.id === 'tracksConsumption') {
        setFormData({ ...formData, [question.id]: option === 'Yes' });
      } else {
        setFormData({ ...formData, [question.id]: option });
      }
    } else if (question.type === 'multiple') {
      const currentValues = formData[question.id];
      if (option === 'None') {
        setFormData({ ...formData, [question.id]: ['None'] });
      } else {
        const filteredValues = currentValues.filter((v) => v !== 'None');
        if (currentValues.includes(option)) {
          setFormData({
            ...formData,
            [question.id]: filteredValues.filter((v) => v !== option),
          });
        } else {
          setFormData({ ...formData, [question.id]: [...filteredValues, option] });
        }
      }
    }
  };

  const handleNumberChange = (value) => {
    const question = questions[currentStep];
    setFormData({ ...formData, [question.id]: parseInt(value) || 0 });
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Submit form
      updateHomeData(formData);
      navigate('/home-model');
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate('/');
    }
  };

  const isStepValid = () => {
    const question = questions[currentStep];
    const value = formData[question.id];
    
    if (question.type === 'single') {
      return value !== '' && value !== undefined;
    } else if (question.type === 'multiple') {
      return value.length > 0;
    } else if (question.type === 'number') {
      return value > 0;
    }
    return false;
  };

  const currentQuestion = questions[currentStep];
  const Icon = currentQuestion.icon;
  const progress = ((currentStep + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pt-20 pb-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {currentStep + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium text-earth-green">
              {Math.round(progress)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-earth-dark to-earth-green rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
          >
            {/* Icon and Question */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-earth-dark to-earth-green rounded-full mb-6"
              >
                <Icon className="text-4xl text-white" />
              </motion.div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                {currentQuestion.question}
              </h2>
            </div>

            {/* Options */}
            <div className="space-y-4 mb-8">
              {currentQuestion.type === 'number' ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center justify-center"
                >
                  <input
                    type="number"
                    min={currentQuestion.min}
                    max={currentQuestion.max}
                    value={formData[currentQuestion.id] || ''}
                    onChange={(e) => handleNumberChange(e.target.value)}
                    className="w-32 text-center text-4xl font-bold text-earth-green border-2 border-earth-light rounded-xl px-4 py-4 focus:outline-none focus:ring-4 focus:ring-earth-light focus:border-earth-green transition-all"
                    placeholder="0"
                  />
                </motion.div>
              ) : (
                <div className={`grid ${currentQuestion.type === 'multiple' ? 'grid-cols-2' : 'grid-cols-1'} gap-4`}>
                  {currentQuestion.options.map((option, index) => {
                    const isSelected =
                      currentQuestion.type === 'single'
                        ? formData[currentQuestion.id] === option || 
                          (currentQuestion.id === 'tracksConsumption' && 
                           ((option === 'Yes' && formData[currentQuestion.id] === true) ||
                            (option === 'No' && formData[currentQuestion.id] === false)))
                        : formData[currentQuestion.id].includes(option);

                    return (
                      <motion.button
                        key={option}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                        onClick={() => handleOptionSelect(option)}
                        className={`relative p-6 rounded-xl border-2 font-semibold text-lg transition-all duration-300 ${
                          isSelected
                            ? 'border-earth-green bg-gradient-to-br from-earth-light/30 to-earth-green/20 text-earth-dark shadow-lg scale-105'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-earth-light hover:shadow-md'
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {isSelected && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-3 right-3 w-8 h-8 bg-earth-green rounded-full flex items-center justify-center"
                          >
                            <IoMdCheckmark className="text-white text-xl" />
                          </motion.div>
                        )}
                        {option}
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 gap-4">
              <motion.button
                onClick={handleBack}
                className="px-8 py-3 rounded-full border-2 border-gray-300 text-gray-700 font-semibold hover:border-gray-400 hover:shadow-md transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {currentStep === 0 ? 'Back to Home' : 'Back'}
              </motion.button>

              <motion.button
                onClick={handleNext}
                disabled={!isStepValid()}
                className={`px-8 py-3 rounded-full font-semibold transition-all ${
                  isStepValid()
                    ? 'bg-gradient-to-r from-earth-dark to-earth-green text-white hover:shadow-xl'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
                whileHover={isStepValid() ? { scale: 1.05 } : {}}
                whileTap={isStepValid() ? { scale: 0.95 } : {}}
              >
                {currentStep === questions.length - 1 ? 'Generate My Home' : 'Next'}
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Step Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-2 mt-8"
        >
          {questions.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentStep
                  ? 'w-8 bg-earth-green'
                  : index < currentStep
                  ? 'w-2 bg-earth-green'
                  : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default SmartHomeQuestions;


