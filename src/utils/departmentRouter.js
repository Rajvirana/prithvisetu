// Department routing system for complaints

const departmentMappings = {
  'Potholes': {
    department: 'Public Works Department',
    icon: '🛣️',
    color: 'bg-orange-100 text-orange-700',
    estimatedTime: '5-7 days',
  },
  'Garbage': {
    department: 'Municipal Corporation',
    icon: '🗑️',
    color: 'bg-green-100 text-green-700',
    estimatedTime: '2-3 days',
  },
  'Water leakage': {
    department: 'Water Supply Department',
    icon: '💧',
    color: 'bg-blue-100 text-blue-700',
    estimatedTime: '3-5 days',
  },
  'Street lights': {
    department: 'Electricity Board',
    icon: '💡',
    color: 'bg-yellow-100 text-yellow-700',
    estimatedTime: '4-6 days',
  },
  'Electricity': {
    department: 'Electricity Board',
    icon: '⚡',
    color: 'bg-yellow-100 text-yellow-700',
    estimatedTime: '2-4 days',
  },
  'Illegal dumping': {
    department: 'Environmental Department',
    icon: '🌳',
    color: 'bg-emerald-100 text-emerald-700',
    estimatedTime: '5-7 days',
  },
  'Others': {
    department: 'General Grievance Cell',
    icon: '📋',
    color: 'bg-gray-100 text-gray-700',
    estimatedTime: '7-10 days',
  },
};

// Get department info based on category
export const getDepartment = (category) => {
  return departmentMappings[category] || departmentMappings['Others'];
};

// Chatbot keyword matching
const keywordMappings = {
  'road': 'Potholes',
  'pothole': 'Potholes',
  'street': 'Potholes',
  'highway': 'Potholes',
  'crack': 'Potholes',
  
  'garbage': 'Garbage',
  'trash': 'Garbage',
  'waste': 'Garbage',
  'litter': 'Garbage',
  'dustbin': 'Garbage',
  'dump': 'Garbage',
  
  'water': 'Water leakage',
  'leak': 'Water leakage',
  'pipe': 'Water leakage',
  'tap': 'Water leakage',
  'drainage': 'Water leakage',
  
  'light': 'Street lights',
  'lamp': 'Street lights',
  'bulb': 'Street lights',
  'streetlight': 'Street lights',
  
  'electricity': 'Electricity',
  'power': 'Electricity',
  'electric': 'Electricity',
  'current': 'Electricity',
  'blackout': 'Electricity',
  
  'illegal': 'Illegal dumping',
  'dumping': 'Illegal dumping',
  'unauthorized': 'Illegal dumping',
  'pollution': 'Illegal dumping',
};

// Detect department from user message
export const detectDepartment = (message) => {
  const lowerMessage = message.toLowerCase();
  
  // Check for keyword matches
  for (const [keyword, category] of Object.entries(keywordMappings)) {
    if (lowerMessage.includes(keyword)) {
      return getDepartment(category);
    }
  }
  
  // Default to Others
  return getDepartment('Others');
};

// Get all available departments
export const getAllDepartments = () => {
  return Object.entries(departmentMappings).map(([category, info]) => ({
    category,
    ...info,
  }));
};

// Validate complaint data
export const validateComplaint = (complaintData) => {
  const errors = {};
  
  if (!complaintData.category) {
    errors.category = 'Please select a problem category';
  }
  
  if (!complaintData.description || complaintData.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters';
  }
  
  if (!complaintData.location || complaintData.location.trim().length < 5) {
    errors.location = 'Please provide a valid location';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export default {
  getDepartment,
  detectDepartment,
  getAllDepartments,
  validateComplaint,
};


