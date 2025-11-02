import React, { useState } from 'react';
import * as yup from 'yup';

const ForgotPassword = () => {
  // حالة النموذج والواجهة
  const [formData, setFormData] = useState({
    email: '',
    mobile: ''
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1); // 1: معلومات الاتصال، 2: التحقق، 3: كلمة المرور الجديدة
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // مخططات التحقق من الصحة لكل خطوة
  const getValidationSchema = (currentStep) => {
    if (currentStep === 1) {
      return yup.object().shape({
        email: yup
          .string()
          .test('email-or-mobile', 'Either email or mobile number is required', function(value) {
            const { mobile } = this.parent;
            // التأكد من إدخال أحد الحقلين على الأقل
            return !!(value || mobile);
          })
          .email('Please enter a valid email address'),
        
        mobile: yup
          .string()
          .test('email-or-mobile', 'Either email or mobile number is required', function(value) {
            const { email } = this.parent;
            // التأكد من إدخال أحد الحقلين على الأقل
            return !!(email || value);
          })
          .matches(/^\d{9}$/, 'Mobile number must be 9 digits (without +971)')
      });
    }
    
    if (currentStep === 2) {
      return yup.object().shape({
        verificationCode: yup
          .string()
          .required('Verification code is required')
          .matches(/^\d{6}$/, 'Verification code must be 6 digits')
      });
    }
    
    if (currentStep === 3) {
      return yup.object().shape({
        newPassword: yup
          .string()
          .required('Password is required')
          .min(8, 'Password must be at least 8 characters')
          .max(20, 'Password must not exceed 20 characters')
          .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
            'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character'
          ),
        confirmPassword: yup
          .string()
          .required('Please confirm your password')
          .oneOf([yup.ref('newPassword')], 'Passwords must match')
      });
    }
    
    return yup.object().shape({});
  };

  // معالجة تغيير الحقول في النموذج
  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;

    // تنظيف رقم الجوال - إزالة أي أحرف غير رقمية والحد إلى 9 أرقام
    if (name === 'mobile') {
      processedValue = value.replace(/[^\d]/g, '').slice(0, 9);
    }

    setFormData(prev => ({
      ...prev,
      [name]: processedValue
    }));

    // التحقق من الصحة في الوقت الحقيقي عند وجود أخطاء
    if (errors[name]) {
      const currentSchema = getValidationSchema(step);
      currentSchema
        .validateAt(name, { ...formData, [name]: processedValue })
        .then(() => {
          setErrors(prev => ({ ...prev, [name]: '' }));
        })
        .catch(err => {
          setErrors(prev => ({ ...prev, [name]: err.message }));
        });
    }
  };

  // معالجة تغيير كود التحقق
  const handleVerificationCodeChange = (e) => {
    const value = e.target.value.replace(/[^\d]/g, '').slice(0, 6);
    setVerificationCode(value);
    
    // التحقق من صحة الكود في الوقت الحقيقي
    if (errors.verificationCode) {
      const currentSchema = getValidationSchema(2);
      currentSchema
        .validateAt('verificationCode', { verificationCode: value })
        .then(() => {
          setErrors(prev => ({ ...prev, verificationCode: '' }));
        })
        .catch(err => {
          setErrors(prev => ({ ...prev, verificationCode: err.message }));
        });
    }
  };

  // معالجة تغيير كلمة المرور الجديدة
  const handleNewPasswordChange = (e) => {
    const value = e.target.value;
    setNewPassword(value);
    
    // التحقق من صحة كلمة المرور في الوقت الحقيقي
    if (errors.newPassword) {
      const currentSchema = getValidationSchema(3);
      currentSchema
        .validateAt('newPassword', { newPassword: value, confirmPassword })
        .then(() => {
          setErrors(prev => ({ ...prev, newPassword: '' }));
        })
        .catch(err => {
          setErrors(prev => ({ ...prev, newPassword: err.message }));
        });
    }
  };

  // معالجة تغيير تأكيد كلمة المرور
  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmPassword(value);
    
    // التحقق من تطابق كلمات المرور في الوقت الحقيقي
    if (errors.confirmPassword) {
      const currentSchema = getValidationSchema(3);
      currentSchema
        .validateAt('confirmPassword', { newPassword, confirmPassword: value })
        .then(() => {
          setErrors(prev => ({ ...prev, confirmPassword: '' }));
        })
        .catch(err => {
          setErrors(prev => ({ ...prev, confirmPassword: err.message }));
        });
    }
  };

  // معالجة إرسال النموذج
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const currentSchema = getValidationSchema(step);
      
      // الخطوة 1: إرسال طلب استعادة كلمة المرور
      if (step === 1) {
        await currentSchema.validate(formData, { abortEarly: false });
        setErrors({});
        
        // محاكاة إرسال كود التحقق
        setTimeout(() => {
          setIsLoading(false);
          setStep(2);
          alert('Verification code has been sent to your email/mobile');
        }, 1500);
      }
      // الخطوة 2: التحقق من كود التفعيل
      else if (step === 2) {
        await currentSchema.validate({ verificationCode }, { abortEarly: false });
        setErrors({});
        
        // محاكاة التحقق من الكود
        setTimeout(() => {
          setIsLoading(false);
          setStep(3);
        }, 1000);
      }
      // الخطوة 3: تعيين كلمة المرور الجديدة
      else if (step === 3) {
        await currentSchema.validate({ newPassword, confirmPassword }, { abortEarly: false });
        setErrors({});
        
        // محاكاة تغيير كلمة المرور
        setTimeout(() => {
          setIsLoading(false);
          alert('Password has been reset successfully!');
        }, 1500);
      }
    } catch (validationErrors) {
      // معالجة أخطاء التحقق من الصحة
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

  // العودة إلى الخطوة السابقة
  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    }
  };

  // إعادة إرسال كود التحقق
  const handleResendCode = () => {
    alert('Verification code has been resent!');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-600 to-blue-600 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl overflow-hidden">
        <div className="p-8">
          {/* زر العودة - يظهر فقط في الخطوات بعد الأولى */}
          {step > 1 && (
            <button
              onClick={handleBack}
              className="flex items-center text-purple-600 hover:text-purple-800 mb-6 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
          )}

          {/* عنوان الصفحة */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Reset Password</h1>
            <p className="text-gray-600">
              {step === 1 && "Enter your email or mobile number to receive a verification code"}
              {step === 2 && "Enter the 6-digit code sent to your email/mobile"}
              {step === 3 && "Create your new password"}
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {/* الخطوة 1: إدخال البريد الإلكتروني أو رقم الجوال */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all ${
                      errors.email 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-gray-300 focus:ring-purple-600'
                    }`}
                    placeholder="example@email.com"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="text-center">
                  <span className="text-gray-500">OR</span>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Mobile Number
                  </label>
                  <div className="flex">
                    <div className="flex items-center px-3 border border-r-0 border-gray-300 rounded-l-lg bg-gray-50">
                      <span className="text-gray-600">+971</span>
                    </div>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      className={`flex-1 px-4 py-3 border rounded-r-lg focus:ring-2 focus:border-transparent transition-all ${
                        errors.mobile 
                          ? 'border-red-500 focus:ring-red-500' 
                          : 'border-gray-300 focus:ring-purple-600'
                      }`}
                      placeholder="501234567"
                      maxLength={9}
                    />
                  </div>
                  {errors.mobile && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.mobile}
                    </p>
                  )}
                </div>

                {/* رسالة الخطأ العامة */}
                {(errors.email && errors.email.includes('required')) && (
                  <p className="text-red-500 text-sm text-center">
                    Please enter either email or mobile number
                  </p>
                )}
              </div>
            )}

            {/* الخطوة 2: إدخال كود التحقق */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Verification Code
                  </label>
                  <input
                    type="text"
                    value={verificationCode}
                    onChange={handleVerificationCodeChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all text-center text-xl tracking-widest ${
                      errors.verificationCode 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-gray-300 focus:ring-purple-600'
                    }`}
                    placeholder="000000"
                    maxLength={6}
                  />
                  {errors.verificationCode && (
                    <p className="text-red-500 text-sm mt-1 flex items-center justify-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.verificationCode}
                    </p>
                  )}
                </div>

                {/* زر إعادة إرسال الكود */}
                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleResendCode}
                    className="text-purple-600 hover:text-purple-800 font-medium transition-colors"
                  >
                    Resend Code
                  </button>
                </div>
              </div>
            )}

            {/* الخطوة 3: إدخال كلمة المرور الجديدة */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={handleNewPasswordChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all ${
                      errors.newPassword 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-gray-300 focus:ring-purple-600'
                    }`}
                    placeholder="Enter new password"
                  />
                  {errors.newPassword && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.newPassword}
                    </p>
                  )}
                  {/* تلميحات متطلبات كلمة المرور */}
                  <p className="text-gray-500 text-xs mt-1">
                    Password must be 8-20 characters with uppercase, lowercase, number, and special character
                  </p>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={handleConfirmPasswordChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:border-transparent transition-all ${
                      errors.confirmPassword 
                        ? 'border-red-500 focus:ring-red-500' 
                        : 'border-gray-300 focus:ring-purple-600'
                    }`}
                    placeholder="Confirm new password"
                  />
                  {errors.confirmPassword && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.confirmPassword}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* زر الإرسال الرئيسي */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-all mt-6 ${
                isLoading 
                  ? 'bg-gray-400 cursor-not-allowed' 
                  : 'bg-linear-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transform hover:-translate-y-0.5 '
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {step === 1 && 'Sending Code...'}
                  {step === 2 && 'Verifying...'}
                  {step === 3 && 'Resetting Password...'}
                </span>
              ) : (
                <>
                  {step === 1 && 'Send Verification Code'}
                  {step === 2 && 'Verify Code'}
                  {step === 3 && 'Reset Password'}
                </>
              )}
            </button>
          </form>

          {/* رابط العودة لتسجيل الدخول */}
          <div className="mt-6 text-center">
            <span className="text-gray-600">
              Remember your password?{' '}
              <a href="/login" className="text-purple-600 hover:text-purple-800 font-medium transition-colors">
                Back to Login
              </a>
            </span>
          </div>

          {/* شريط التقدم */}
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Step {step} of 3</span>
              <span className="text-sm text-gray-600">{Math.round((step / 3) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;