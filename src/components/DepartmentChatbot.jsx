import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { detectDepartment } from '../utils/departmentRouter';
import { FaRobot, FaTimes, FaPaperPlane } from 'react-icons/fa';

const DepartmentChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your Community Assistant 🤖\n\nTell me about your issue and I'll help you find the right department!",
      sender: 'bot',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
    };
    setMessages([...messages, userMessage]);

    // Detect department
    const department = detectDepartment(input);
    
    // Add bot response
    setTimeout(() => {
      const botMessage = {
        id: messages.length + 2,
        text: `Based on your message, I recommend contacting:\n\n${department.icon} **${department.department}**\n\nEstimated response time: ${department.estimatedTime}\n\nWould you like to file a complaint with this department?`,
        sender: 'bot',
        department,
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);

    setInput('');
  };

  const handleQuickOption = (option) => {
    setInput(option);
    setTimeout(() => handleSend(), 100);
  };

  const quickOptions = [
    'Pothole on main road',
    'Garbage not collected',
    'Street light not working',
    'Water pipe leaking',
  ];

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 bg-gradient-to-r from-earth-dark to-earth-green text-white p-5 rounded-full shadow-2xl z-50 hover:shadow-3xl transition-all"
          >
            <FaRobot className="text-3xl" />
            <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full animate-pulse" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-earth-dark to-earth-green text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FaRobot className="text-2xl" />
                <div>
                  <h3 className="font-bold">Community Assistant</h3>
                  <p className="text-xs opacity-80">Online • Ready to help</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <FaTimes />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-earth-dark to-earth-green text-white'
                        : 'bg-white shadow-md text-gray-800'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-line">{message.text}</p>
                    {message.department && (
                      <div className={`mt-3 p-3 rounded-xl ${message.department.color}`}>
                        <p className="text-2xl text-center">{message.department.icon}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Options */}
            {messages.length <= 2 && (
              <div className="px-4 py-2 bg-white border-t">
                <p className="text-xs text-gray-500 mb-2">Quick options:</p>
                <div className="flex flex-wrap gap-2">
                  {quickOptions.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickOption(option)}
                      className="text-xs bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 bg-white border-t flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Describe your issue..."
                className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-xl focus:border-earth-green focus:outline-none"
              />
              <motion.button
                onClick={handleSend}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="bg-gradient-to-r from-earth-dark to-earth-green text-white p-3 rounded-xl"
              >
                <FaPaperPlane />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default DepartmentChatbot;


