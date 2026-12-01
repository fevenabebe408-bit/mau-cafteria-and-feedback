import React, { useState, useRef, useEffect } from 'react';
import Webcam from 'react-webcam';
import { useAuth } from './AuthContext';

// PAGE: UserManagement.js
const UserManagement = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    universityID: '',
    department: '',
    email: '',
    phone: '',
    photo: null,
    role: 'student',
  });
  
  const [errors, setErrors] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [lastCredentials, setLastCredentials] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, users } = useAuth();
  const [showCamera, setShowCamera] = useState(false);
  const webcamRef = useRef(null);

  // Real-time validation for each field
  const validateField = (name, value, formDataParam) => {
    let error = '';
    
    switch(name) {
      case 'fullName':
        if (!value.trim()) {
          error = 'Full name is required';
        } else if (value.trim().length < 3) {
          error = 'Full name must be at least 3 characters';
        } else if (!/^[a-zA-Z\s\-']+$/.test(value.trim())) {
          error = 'Full name can only contain letters, spaces, hyphens, and apostrophes';
        }
        break;
        
      case 'universityID':
        const cleanID = value.trim();
        if (!cleanID) {
          error = 'University ID is required';
        } else {
          // Enforce exactly 10 digits for University ID
          const uniPattern = /^\d{10}$/;
          if (!uniPattern.test(cleanID)) {
            error = 'University ID must be exactly 10 digits';
          }
        }
        break;
        
      case 'email':
        if (!value.trim()) {
          error = 'Email is required';
        } else {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value.trim())) {
            error = 'Please enter a valid email address (e.g., name@domain.com)';
          } else if (value.trim().length > 100) {
            error = 'Email must be less than 100 characters';
          }
        }
        break;
        
      case 'phone':
        if (!value.trim()) {
          error = 'Phone number is required';
        } else {
          // Require Ethiopian format: starts with +251 followed by 9 digits
          const phoneRegex = /^\+251\d{9}$/;
          if (!phoneRegex.test(value.trim())) {
            error = 'Phone must start with +251 followed by 9 digits (e.g. +251912345678)';
          }
        }
        break;
        
      case 'department':
        if (!value) {
          error = 'Please select a department';
        }
        break;
        
      case 'role':
        if (!value) {
          error = 'Please select a role';
        }
        break;
        
      default:
        break;
    }
    
    return error;
  };

  // Check for duplicates in real-time
  const checkDuplicate = async (field, value, currentFormData) => {
    if (!value || !users) return null;
    
    let searchValue = value.trim();
    
    if (field === 'username') {
      const username = currentFormData.role === 'student' 
        ? currentFormData.universityID?.trim()
        : currentFormData.fullName?.trim().replace(/\s+/g, '').toLowerCase();
      searchValue = username;
    }
    
    const existingUser = users.find(user => {
      if (field === 'username') {
        return user.username === searchValue;
      }
      return user[field] === searchValue;
    });
    
    if (existingUser) {
      const fieldName = field === 'universityID' ? 'University ID' : field;
      return `${fieldName} already exists. Please use a different one.`;
    }
    return null;
  };

  const handleFieldChange = async (e) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    setFormData(newFormData);
    
    // Validate the field
    const fieldError = validateField(name, value, newFormData);
    
    // Check for duplicates (except for current field being updated)
    let duplicateError = null;
    if (name === 'universityID' && value.trim()) {
      duplicateError = await checkDuplicate('universityID', value, newFormData);
    } else if (name === 'email' && value.trim()) {
      duplicateError = await checkDuplicate('email', value, newFormData);
    } else if (name === 'fullName' && newFormData.role !== 'student') {
      duplicateError = await checkDuplicate('username', newFormData.fullName, newFormData);
    }
    
    setFieldErrors(prev => ({
      ...prev,
      [name]: fieldError || duplicateError || ''
    }));
  };

  // Generate username based on role
  const generateUsername = (role, fullName, universityID) => {
    if (role === 'student') {
      return universityID?.trim() || '';
    } else {
      return fullName?.trim().replace(/\s+/g, '').toLowerCase() || '';
    }
  };

  const validateForm = async () => {
    const newErrors = {};
    
    // Check all required fields
    const fieldsToValidate = ['fullName', 'universityID', 'email', 'phone', 'department', 'role'];
    for (const field of fieldsToValidate) {
      const error = validateField(field, formData[field], formData);
      if (error) {
        newErrors[field] = error;
      }
    }
    
    // Check for duplicates before submission
    const username = generateUsername(formData.role, formData.fullName, formData.universityID);
    
    // Check username duplicate
    if (username) {
      const existingUsername = users?.find(user => user.username === username);
      if (existingUsername) {
        newErrors.username = 'Username already exists. Please use different information.';
      }
    }
    
    // Check university ID duplicate
    if (formData.universityID?.trim()) {
      const existingID = users?.find(user => user.universityID === formData.universityID.trim());
      if (existingID) {
        newErrors.universityID = 'University ID already registered.';
      }
    }
    
    // Check email duplicate
    if (formData.email?.trim()) {
      const existingEmail = users?.find(user => user.email === formData.email.trim());
      if (existingEmail) {
        newErrors.email = 'Email already registered. Please use a different email.';
      }
    }
    
    setErrors(newErrors);
    return newErrors;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Validate form
    const validationErrors = await validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setIsSubmitting(false);
      // Scroll to the first invalid field by name if present, otherwise find .error-message
      const firstKey = Object.keys(validationErrors)[0];
      const el = document.querySelector(`[name="${firstKey}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        const firstError = document.querySelector('.error-message');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    
    const cleanUniversityID = formData.universityID.trim();
    const username = generateUsername(formData.role, formData.fullName, cleanUniversityID);
    const password = cleanUniversityID;
    
    const result = await register({
      fullName: formData.fullName.trim(),
      username,
      password,
      role: formData.role,
      photo: formData.photo || null,
      active: true,
      universityID: cleanUniversityID,
      department: formData.department,
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      createdAt: new Date().toISOString()
    });
    
    if (result && result.success) {
      setErrors({});
      setFieldErrors({});
      setLastCredentials({ username, password });
      setFormData({ 
        fullName: '', 
        universityID: '', 
        department: '', 
        email: '', 
        phone: '', 
        photo: null, 
        role: 'student' 
      });
      
      // Show success message and auto-clear after 10 seconds
      setTimeout(() => {
        setLastCredentials(null);
      }, 10000);
    } else {
      setErrors({ submit: result && result.message ? result.message : 'Registration failed. Please try again.' });
      setLastCredentials(null);
    }
    
    setIsSubmitting(false);
  };

  // Input field styling based on errors
  const getInputClassName = (fieldName) => {
    const baseClass = "border p-2 rounded w-full";
    const hasError = fieldErrors[fieldName] || errors[fieldName];
    return `${baseClass} ${hasError ? 'border-red-500 bg-red-50' : 'border-gray-300 focus:border-blue-500'}`;
  };

  return (
    <div className="p-6 max-w-3xl mx-auto bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold border-b pb-2 mb-4">Student & User Registration</h2>
      
      {/* Success Message */}
      {lastCredentials && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          <strong className="text-lg">✅ Registration successful!</strong><br />
          <div className="mt-2">
            <strong>Username:</strong> <span className="font-mono bg-white px-2 py-1 rounded">{lastCredentials.username}</span><br />
            <strong>Password:</strong> <span className="font-mono bg-white px-2 py-1 rounded">{lastCredentials.password}</span>
          </div>
          <p className="text-sm mt-2 text-green-600">Please save these credentials. Password is your University ID.</p>
        </div>
      )}
      
      {/* General Error Message */}
      {errors.submit && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          {errors.submit}
        </div>
      )}
      
      <form className="grid grid-cols-1 md:grid-cols-2 gap-4" onSubmit={handleRegister}>
        {/* Full Name */}
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter full name"
            className={getInputClassName('fullName')}
            value={formData.fullName}
            onChange={handleFieldChange}
            required
          />
          {(fieldErrors.fullName || errors.fullName) && (
            <p className="text-red-500 text-xs mt-1 error-message">
              {fieldErrors.fullName || errors.fullName}
            </p>
          )}
        </div>
        
        {/* University ID */}
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-medium mb-1 text-gray-700">
            University ID <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="universityID"
            placeholder="e.g., mau123456 or 2024001"
            className={getInputClassName('universityID')}
            value={formData.universityID}
            onChange={handleFieldChange}
            required
          />
          {(fieldErrors.universityID || errors.universityID) && (
            <p className="text-red-500 text-xs mt-1 error-message">
              {fieldErrors.universityID || errors.universityID}
            </p>
          )}
          <p className="text-gray-500 text-xs mt-1">
            Format: Students: mau123456 or 2024001 | Staff/Admin: Any unique ID
          </p>
        </div>
        
        {/* Email */}
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            placeholder="name@university.edu"
            className={getInputClassName('email')}
            value={formData.email}
            onChange={handleFieldChange}
            required
          />
          {(fieldErrors.email || errors.email) && (
            <p className="text-red-500 text-xs mt-1 error-message">
              {fieldErrors.email || errors.email}
            </p>
          )}
        </div>
        
        {/* Phone Number */}
        <div className="col-span-2 md:col-span-1">
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            placeholder="+251 912 345678"
            className={getInputClassName('phone')}
            value={formData.phone}
            onChange={handleFieldChange}
            required
          />
          {(fieldErrors.phone || errors.phone) && (
            <p className="text-red-500 text-xs mt-1 error-message">
              {fieldErrors.phone || errors.phone}
            </p>
          )}
        </div>
        
        {/* Role */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Role <span className="text-red-500">*</span>
          </label>
          <select
            name="role"
            className={getInputClassName('role')}
            value={formData.role}
            onChange={handleFieldChange}
            required
          >
            <option value="student">Student</option>
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </select>
          {(fieldErrors.role || errors.role) && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.role || errors.role}</p>
          )}
        </div>
        
        {/* Department */}
        <div>
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Department <span className="text-red-500">*</span>
          </label>
          <select
            name="department"
            className={getInputClassName('department')}
            value={formData.department}
            onChange={handleFieldChange}
            required
          >
            <option value="">Select Department</option>
            <option value="CS">Computer Science (CS)</option>
            <option value="IT">Information Technology (IT)</option>
            <option value="SWE">Software Engineering (SWE)</option>
            <option value="Math">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Biology">Biology</option>
            <option value="Geology">Geology</option>
            <option value="Environmental Science">Environmental Science</option>
            <option value="Sociology">Sociology</option>
            <option value="Psychology">Psychology</option>
            <option value="History">History</option>
            <option value="Economics">Economics</option>
            <option value="Political Science">Political Science</option>
            <option value="Anthropology">Anthropology</option>
            <option value="Geography">Geography</option>
            <option value="Philosophy">Philosophy</option>
            <option value="Linguistics">Linguistics</option>
            <option value="Education">Education</option>
            <option value="Law">Law</option>
            <option value="Business">Business Administration</option>
            <option value="Engineering">Engineering</option>
            <option value="Medicine">Medicine</option>
          </select>
          {(fieldErrors.department || errors.department) && (
            <p className="text-red-500 text-xs mt-1">{fieldErrors.department || errors.department}</p>
          )}
        </div>
        
        {/* Photo Capture */}
        <div className="col-span-2">
          <label className="block text-sm font-medium mb-1 text-gray-700">
            Profile Photo <span className="text-gray-500">(optional)</span>
          </label>
          
          {!formData.photo && !showCamera && (
            <button
              type="button"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
              onClick={() => setShowCamera(true)}
            >
              📸 Open Camera
            </button>
          )}
          
          {showCamera && (
            <div className="text-center mb-4 p-4 border rounded-lg bg-gray-50">
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={{ facingMode: 'user' }}
                className="w-full rounded-lg mb-2"
              />
              <div className="flex gap-2 justify-center">
                <button
                  type="button"
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
                  onClick={() => {
                    const imageSrc = webcamRef.current.getScreenshot();
                    setFormData({ ...formData, photo: imageSrc });
                    setShowCamera(false);
                  }}
                >
                  Capture Photo
                </button>
                <button
                  type="button"
                  className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
                  onClick={() => setShowCamera(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
          
          {formData.photo && (
            <div className="text-center mb-4">
              <img 
                src={formData.photo} 
                alt="Profile" 
                className="w-32 h-32 object-cover rounded-full mx-auto border-4 border-blue-500"
              />
              <button
                type="button"
                className="mt-2 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
                onClick={() => setFormData({ ...formData, photo: null })}
              >
                Retake Photo
              </button>
            </div>
          )}
        </div>
        
        {/* Submit Button */}
        <div className="col-span-2">
          <button 
            type="submit" 
            className="w-full bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Registering...' : 'Register and Lock ID'}
          </button>
        </div>
      </form>
      
      {/* Validation Summary */}
      {(Object.keys(errors).length > 0 || Object.keys(fieldErrors).length > 0) && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-yellow-800 text-sm">
            ⚠️ Please fix the errors above before submitting.
          </p>
        </div>
      )}
    </div>
  );
};

export default UserManagement;