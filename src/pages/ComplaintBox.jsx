import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { getDepartment, validateComplaint } from '../utils/departmentRouter';
import { FaArrowLeft, FaCamera, FaVideo, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';

const ComplaintBox = () => {
  const navigate = useNavigate();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    category: '',
    description: '',
    location: '',
    photos: [],
    videos: [],
  });
  const [errors, setErrors] = useState({});
  const [assignedDepartment, setAssignedDepartment] = useState(null);

  const categories = [
    'Potholes',
    'Garbage',
    'Water leakage',
    'Street lights',
    'Electricity',
    'Illegal dumping',
    'Others',
  ];

  const handleFileChange = (e, type) => {
    const files = Array.from(e.target.files);
    if (type === 'photos') {
      setFormData({ ...formData, photos: [...formData.photos, ...files] });
    } else {
      setFormData({ ...formData, videos: [...formData.videos, ...files] });
    }
  };

  const removeFile = (index, type) => {
    if (type === 'photos') {
      setFormData({
        ...formData,
        photos: formData.photos.filter((_, i) => i !== index),
      });
    } else {
      setFormData({
        ...formData,
        videos: formData.videos.filter((_, i) => i !== index),
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validation = validateComplaint(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Get department assignment
    const department = getDepartment(formData.category);
    setAssignedDepartment(department);
    
    // Mock submission - in real app, send to API
    console.log('Complaint submitted:', formData);
    console.log('Assigned to:', department);
    
    setSubmitted(true);
    setErrors({});
  };

  const handleNewComplaint = () => {
    setSubmitted(false);
    setFormData({
      category: '',
      description: '',
      location: '',
      photos: [],
      videos: [],
    });
    setAssignedDepartment(null);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-2xl p-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <FaCheckCircle className="text-8xl text-green-500 mx-auto mb-6" />
            </motion.div>
            
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Complaint Submitted Successfully!
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Your complaint has been received and will be addressed soon.
            </p>

            {/* Department Info */}
            <div className={`${assignedDepartment.color} rounded-2xl p-6 mb-8`}>
              <div className="text-5xl mb-3">{assignedDepartment.icon}</div>
              <h3 className="font-bold text-lg mb-2">Assigned To:</h3>
              <p className="text-2xl font-bold mb-2">{assignedDepartment.department}</p>
              <p className="text-sm opacity-80">
                Estimated Response Time: {assignedDepartment.estimatedTime}
              </p>
            </div>

            {/* Complaint Details */}
            <div className="bg-gray-50 rounded-2xl p-6 text-left mb-8">
              <h4 className="font-bold text-gray-800 mb-4">Complaint Details:</h4>
              <div className="space-y-2 text-gray-600">
                <p><strong>Category:</strong> {formData.category}</p>
                <p><strong>Location:</strong> {formData.location}</p>
                <p><strong>Description:</strong> {formData.description}</p>
                <p><strong>Photos:</strong> {formData.photos.length} uploaded</p>
                <p><strong>Videos:</strong> {formData.videos.length} uploaded</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 justify-center">
              <motion.button
                onClick={handleNewComplaint}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-earth-dark to-earth-green text-white px-8 py-3 rounded-xl font-semibold shadow-lg"
              >
                Submit Another Complaint
              </motion.button>
              <motion.button
                onClick={() => navigate('/community-impact')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-earth-green text-earth-green px-8 py-3 rounded-xl font-semibold"
              >
                Back to Community
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 pt-20 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/community-impact')}
          className="flex items-center gap-2 text-earth-green hover:text-earth-dark transition-colors mb-6 font-semibold"
          whileHover={{ x: -5 }}
        >
          <FaArrowLeft /> Back to Community
        </motion.button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-5xl font-bold text-gradient mb-4">
            📢 File a Complaint
          </h1>
          <p className="text-xl text-gray-600">
            Report issues in your community and we'll route them to the right department
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-2xl p-8 space-y-6"
        >
          {/* Category */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Problem Category *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-earth-green transition-colors ${
                errors.category ? 'border-red-500' : 'border-gray-200'
              }`}
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
          </div>

          {/* Location */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              <FaMapMarkerAlt className="inline mr-2" />
              Location *
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Enter the location of the problem"
              className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-earth-green transition-colors ${
                errors.location ? 'border-red-500' : 'border-gray-200'
              }`}
            />
            {errors.location && <p className="text-red-500 text-sm mt-1">{errors.location}</p>}
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe the issue in detail..."
              rows={5}
              className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:border-earth-green transition-colors resize-none ${
                errors.description ? 'border-red-500' : 'border-gray-200'
              }`}
            />
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
            <p className="text-gray-500 text-sm mt-1">
              {formData.description.length} characters (minimum 10)
            </p>
          </div>

          {/* Photos Upload */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              <FaCamera className="inline mr-2" />
              Upload Photos (Optional)
            </label>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => handleFileChange(e, 'photos')}
              className="hidden"
              id="photo-upload"
            />
            <label
              htmlFor="photo-upload"
              className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl cursor-pointer transition-colors font-semibold"
            >
              Choose Photos
            </label>
            {formData.photos.length > 0 && (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {formData.photos.map((file, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeFile(index, 'photos')}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Videos Upload */}
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              <FaVideo className="inline mr-2" />
              Upload Videos (Optional)
            </label>
            <input
              type="file"
              accept="video/*"
              multiple
              onChange={(e) => handleFileChange(e, 'videos')}
              className="hidden"
              id="video-upload"
            />
            <label
              htmlFor="video-upload"
              className="inline-block bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-3 rounded-xl cursor-pointer transition-colors font-semibold"
            >
              Choose Videos
            </label>
            {formData.videos.length > 0 && (
              <div className="mt-4 space-y-2">
                {formData.videos.map((file, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                    <span className="text-sm text-gray-700">{file.name}</span>
                    <button
                      type="button"
                      onClick={() => removeFile(index, 'videos')}
                      className="text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-gradient-to-r from-earth-dark to-earth-green text-white py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
          >
            Submit Complaint
          </motion.button>
        </motion.form>
      </div>
    </div>
  );
};

export default ComplaintBox;


