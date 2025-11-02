import React, { useState } from 'react';
import * as yup from 'yup';
import { Link } from 'react-router-dom';

const Login = () => {
  // حالة النموذج
  const [formData, setFormData] = useState({
    mobile: '',
    password: '',
    rememberMe: false
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // مخطط التحقق من الصحة
  const validationSchema = yup.object().shape({
    mobile: yup
      .string()
      .required('Mobile number is required')
      .matches(/^\+971\s?\d{2}\s?\d{7,8}$/, 'Mobile number must be in format: +971XX XXXXXXX')
      .test('valid-uae-number', 'Please enter a valid UAE mobile number', (value) => {
        if (!value) return false;
        const cleanNumber = value.replace(/\s/g, '');
        return cleanNumber.startsWith('+971') && cleanNumber.length === 13;
      }),
    password: yup
      .string()
      .required('Password is required')
      .min(6, 'Password must be at least 6 characters')
      .max(20, 'Password must not exceed 20 characters'),
    rememberMe: yup.boolean()
  });

  // معالجة تغيير الحقول
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    // التحقق في الوقت الفعلي عند وجود أخطاء
    if (errors[name]) {
      validationSchema
        .validateAt(name, { [name]: newValue })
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
      
      // مسح الأخطاء إذا نجح التحقق
      setErrors({});
      
      // محاكاة عملية تسجيل الدخول
      setTimeout(() => {
        alert('Login successful!');
        setIsLoading(false);
      }, 1500);

    } catch (validationErrors) {
      // تجميع الأخطاء وعرضها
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

  // تنسيق رقم الجوال تلقائياً
  const handleMobileChange = (e) => {
    let value = e.target.value.replace(/[^\d+]/g, '');
    
    // التأكد من بداية الرقم بـ +971
    if (!value.startsWith('+971')) {
      if (value.startsWith('971')) {
        value = '+' + value;
      } else if (value.startsWith('0')) {
        value = '+971' + value.slice(1);
      } else if (value.length > 0 && !value.startsWith('+')) {
        value = '+971' + value;
      }
    }

    // إضافة مسافات للتنسيق
    if (value.length > 5) {
      value = value.replace(/(\+971)(\d{2})(\d+)/, '$1 $2 $3');
    }

    handleChange({
      target: {
        name: 'mobile',
        value: value
      }
    });
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 to-blue-500 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* القسم الأيسر - الترحيب */}
          <div className="md:w-1/2 bg-linear-to-br from-purple-600 to-blue-500 text-white p-8 flex flex-col justify-center items-center text-center">
            <div className="text-4xl font-bold mb-6">Welcome</div>
            <h2 className="text-2xl font-semibold mb-4">Welcome Back</h2>
            <p className="mb-8 opacity-90">Sign in to access your account and enjoy all features</p>
          </div>

          {/* القسم الأيمن - نموذج تسجيل الدخول */}
          <div className="md:w-1/2 p-8">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-gray-800">Sign In</h1>
              <Link to={'/Signup'} className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                Create Account
              </Link>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* حقل رقم الجوال */}
              <div className="mb-6">
                <label htmlFor="mobile" className="block text-gray-700 font-medium mb-2">
                  Mobile Number *
                </label>
                <input
                  type="text"
                  id="mobile"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleMobileChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all ${
                    errors.mobile 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-purple-500'
                  }`}
                  placeholder="+971 XX XXXXXXX"
                  required
                  maxLength={15}
                />
                {errors.mobile && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.mobile}
                  </p>
                )}
              </div>

              {/* حقل كلمة المرور */}
              <div className="mb-6">
                <label htmlFor="password" className="block text-gray-700 font-medium mb-2">
                  Password *
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all ${
                    errors.password 
                      ? 'border-red-500 focus:ring-red-500' 
                      : 'border-gray-300 focus:ring-purple-500'
                  }`}
                  placeholder="Enter your password"
                  required
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.password}
                  </p>
                )}
              </div>

              {/* تذكرني واستعادة كلمة المرور */}
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 mr-2"
                  />
                  <label htmlFor="rememberMe" className="text-gray-700">
                    Remember Me
                  </label>
                </div> 
                <Link to={'/ForgotPassword'} className="text-purple-600 font-medium hover:text-purple-700 transition-colors">
                  Forgot Password?
                </Link>
              </div>

              {/* زر تسجيل الدخول */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-all ${
                  isLoading 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-linear-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600 transform hover:-translate-y-0.5'
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing In...
                  </span>
                ) : (
                  'Sign In'
                )}
              </button>
            </form>

            {/* عرض الأخطاء العامة */}
            {Object.keys(errors).length > 0 && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-600 text-sm font-medium">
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

export default Login;