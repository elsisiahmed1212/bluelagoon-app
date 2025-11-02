import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as yup from 'yup';

const Signup = () => {
  // حالة بيانات النموذج
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // مخطط التحقق من الصحة باستخدام Yup
  const validationSchema = yup.object().shape({
    name: yup
      .string()
      .required('Full name is required')
      .min(2, 'Name must be at least 2 characters')
      .max(50, 'Name must not exceed 50 characters')
      .matches(/^[a-zA-Z\s]+$/, 'Name can only contain letters and spaces'),
    
    email: yup
      .string()
      .required('Email address is required')
      .email('Please enter a valid email address')
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Email format is invalid'),
    
    mobile: yup
      .string()
      .required('Mobile number is required')
      .matches(/^\d{9}$/, 'Mobile number must be 9 digits (without +971)')
      .test('valid-uae-number', 'Please enter a valid UAE mobile number', (value) => {
        if (!value) return false;
        // التحقق من أن الرقم يبدأ بأحد الأرقام المسموحة في الإمارات
        const validPrefixes = ['50', '52', '54', '55', '56', '58'];
        const prefix = value.substring(0, 2);
        return validPrefixes.includes(prefix);
      }),
    
    password: yup
      .string()
      .required('Password is required')
      .min(8, 'Password must be at least 8 characters')
      .max(20, 'Password must not exceed 20 characters')
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
        'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
      )
  });

  // معالجة تغيير الحقول
  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;

    // معالجة خاصة لحقل الجوال
    if (name === 'mobile') {
      // السماح فقط بالأرقام وإزالة أي شيء آخر
      processedValue = value.replace(/[^\d]/g, '').slice(0, 9);
    }

    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));

    // التحقق في الوقت الفعلي عند تغيير الحقل
    if (errors[name]) {
      validationSchema
        .validateAt(name, { [name]: processedValue })
        .then(() => {
          setErrors(prev => ({ ...prev, [name]: '' }));
        })
        .catch(err => {
          setErrors(prev => ({ ...prev, [name]: err.message }));
        });
    }
  };

  // معالجة إرسال النموذج
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // التحقق من جميع الحقول
      await validationSchema.validate(formData, { abortEarly: false });
      
      // إذا نجح التحقق، مسح الأخطاء
      setErrors({});
      
      // محاكاة عملية التسجيل
      setTimeout(() => {
        console.log('Form submitted successfully:', formData);
        alert('Account created successfully!');
        setIsLoading(false);
        
        // إعادة تعيين النموذج
        setFormData({
          name: '',
          email: '',
          mobile: '',
          password: ''
        });
      }, 1500);

    } catch (validationErrors) {
      // تجميع جميع الأخطاء
      const newErrors = {};
      if (validationErrors.inner) {
        validationErrors.inner.forEach(error => {
          newErrors[error.path] = error.message;
        });
      }
      setErrors(newErrors);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 to-blue-600 flex items-center justify-center p-3 sm:p-4">
      <div className="max-w-6xl w-full bg-white rounded-xl sm:rounded-2xl    -2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* اللوحة اليسرى */}
        <div className="md:w-1/2 bg-linear-to-br from-purple-600 to-blue-600 text-white p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="flex flex-col h-full">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">New Account</h1>
            <p className="text-blue-100 mb-6 sm:mb-8 text-base sm:text-lg">
              Start your journey with us today
            </p>
            
            <div className="space-y-3 sm:space-y-4 mt-6 sm:mt-8">
              <div className="flex items-center">
                <span className="mr-2 sm:mr-3">✓</span>
                <span className="text-sm sm:text-base">Create your personalized account</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2 sm:mr-3">✓</span>
                <span className="text-sm sm:text-base">Get started in less than 2 minutes</span>
              </div>
              <div className="flex items-center">
                <span className="mr-2 sm:mr-3">✓</span>
                <span className="text-sm sm:text-base">Join thousands of satisfied users</span>
              </div>
            </div>
          </div>
        </div>

        {/* اللوحة اليمنى - نموذج التسجيل */}
        <div className="md:w-1/2 p-6 sm:p-8 md:p-10 lg:p-12">
          <div className="flex flex-col h-full">
            
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-6 sm:mb-8">
              Create New Account
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6" noValidate>
              
              {/* حقل الاسم */}
              <div>
                <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all text-sm sm:text-base ${
                    errors.name 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-purple-600'
                  }`}
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1 flex items-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.name}
                  </p>
                )}
              </div>

              {/* حقل البريد الإلكتروني */}
              <div>
                <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all text-sm sm:text-base ${
                    errors.email 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-purple-600'
                  }`}
                  placeholder="example@email.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1 flex items-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.email}
                  </p>
                )}
              </div>

              {/* حقل الجوال */}
              <div>
                <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                  Mobile no *
                </label>
                <div className="flex">
                  <div className="flex items-center px-2 sm:px-3 border border-r-0 border-gray-300 rounded-l-lg bg-gray-50">
                    <span className="text-gray-600 text-sm sm:text-base">+971</span>
                  </div>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    className={`flex-1 px-3 sm:px-4 py-2 sm:py-3 border rounded-r-lg focus:ring-2 focus:border-transparent transition-all text-sm sm:text-base ${
                      errors.mobile 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-gray-300 focus:ring-purple-600'
                    }`}
                    placeholder="501234567"
                    maxLength={9}
                  />
                </div>
                {errors.mobile && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1 flex items-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.mobile}
                  </p>
                )}
                <p className="text-gray-500 text-xs mt-1">
                  Enter your 9-digit UAE mobile number (without +971)
                </p>
              </div>

              {/* حقل كلمة المرور */}
              <div>
                <label className="block text-gray-700 font-medium mb-1 sm:mb-2 text-sm sm:text-base">
                  Password *
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all text-sm sm:text-base ${
                    errors.password 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-purple-600'
                  }`}
                  placeholder="Enter your password"
                />
                {errors.password && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1 flex items-center">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.password}
                  </p>
                )}
                <p className="text-gray-500 text-xs mt-1">
                  Password must be 8-20 characters with uppercase, lowercase, number, and special character
                </p>
              </div>

              {/* زر التسجيل */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-2 sm:py-3 px-4 rounded-lg font-semibold text-white transition-all text-sm sm:text-base ${
                  isLoading 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-linear-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transform hover:-translate-y-0.5    -lg hover:   -xl'
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-2 sm:mr-3 h-4 w-4 sm:h-5 sm:w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating Account...
                  </span>
                ) : (
                  'Sign Up'
                )}
              </button>
            </form>

            {/* رابط تسجيل الدخول */}
            <div className="mt-4 sm:mt-6 text-center">
              <span className="text-gray-600 text-sm sm:text-base">
                Already have an account?{' '}
                <Link to={'/Login'} className="text-purple-600 hover:text-purple-800 font-medium transition-colors">
                  Login
                </Link>
              </span>
            </div>

            {/* عرض الأخطاء العامة */}
            {Object.keys(errors).length > 0 && (
              <div className="mt-3 sm:mt-4 p-2 sm:p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-xs sm:text-sm font-medium">
                  Please fix the errors above to continue
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;