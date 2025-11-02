import React, { useState } from 'react';
import { FaPhone, FaMapMarkerAlt, FaEnvelope, FaGlobe, FaDownload, FaApple, FaGooglePlay, FaCheck } from 'react-icons/fa';
import * as yup from 'yup';
import { FaPlayCircle } from 'react-icons/fa';

// تعريف مخطط التحقق من صحة البيانات باستخدام Yup
const contactSchema = yup.object().shape({
  name: yup
    .string()
    .required('Name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name must be less than 50 characters')
    .matches(/^[a-zA-Z\s]*$/, 'Name can only contain letters and spaces'),

  email: yup
    .string()
    .required('Email is required')
    .email('Please enter a valid email address'),

  subject: yup
    .string()
    .required('Subject is required')
    .min(5, 'Subject must be at least 5 characters')
    .max(100, 'Subject must be less than 100 characters'),

  contactNo: yup
    .string()
    .required('Contact number is required')
    .matches(/^[0-9+\-\s()]*$/, 'Contact number can only contain numbers, spaces, and + - ( )')
    .min(8, 'Contact number must be at least 8 digits')
    .max(15, 'Contact number must be less than 15 digits'),

  message: yup
    .string()
    .required('Message is required')
    .min(10, 'Message must be at least 10 characters')
    .max(500, 'Message must be less than 500 characters'),

  acceptTerms: yup
    .boolean()
    .oneOf([true], 'You must accept the terms and conditions')
    .required('You must accept the terms and conditions')
});

const Contactus = () => {
  // حالة تخزين بيانات النموذج
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    contactNo: '',
    message: '',
    acceptTerms: false
  });

  // حالات التطبيق
  const [errors, setErrors] = useState({}); // أخطاء التحقق
  const [touched, setTouched] = useState({}); // الحقول التي تم لمسها
  const [isSubmitting, setIsSubmitting] = useState(false); // حالة الإرسال

  // دالة معالجة تغيير القيم في الحقول
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // التحقق الفوري عند التغيير إذا كان الحقل قد تم لمسه
    if (touched[name]) {
      validateField(name, type === 'checkbox' ? checked : value);
    }
  };

  // دالة معالجة فقدان التركيز من الحقل
  const handleBlur = (e) => {
    const { name, value, type, checked } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, type === 'checkbox' ? checked : value);
  };

  // دالة التحقق من صحة حقل معين
  const validateField = async (fieldName, value) => {
    try {
      await contactSchema.validateAt(fieldName, { ...formData, [fieldName]: value });
      setErrors(prev => ({ ...prev, [fieldName]: '' }));
    } catch (error) {
      setErrors(prev => ({ ...prev, [fieldName]: error.message }));
    }
  };

  // دالة التحقق من صحة النموذج كامل
  const validateForm = async () => {
    try {
      await contactSchema.validate(formData, { abortEarly: false });
      setErrors({});
      return true;
    } catch (error) {
      const newErrors = {};
      error.inner.forEach(err => {
        newErrors[err.path] = err.message;
      });
      setErrors(newErrors);
      return false;
    }
  };

  // دالة معالجة إرسال النموذج
  const handleSubmit = async (e) => {
    e.preventDefault();

    // وضع جميع الحقول كملموسة لعرض الأخطاء
    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const isValid = await validateForm();

    if (isValid) {
      setIsSubmitting(true);
      try {
        // محاكاة إرسال البيانات إلى الخادم
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log('Form submitted successfully:', formData);
        alert('Message sent successfully!');

        // إعادة تعيين النموذج بعد الإرسال الناجح
        setFormData({
          name: '',
          email: '',
          subject: '',
          contactNo: '',
          message: '',
          acceptTerms: false
        });
        setTouched({});
        setErrors({});
      } catch (error) {
        console.error('Submission error:', error);
        alert('Failed to send message. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // دالة للحصول على كلاسات CSS المناسبة للحقل
  const getInputClassName = (fieldName) => {
    const baseClasses = "w-full px-4 py-3 border rounded-xl focus:ring-2 focus:border-transparent transition-all duration-200";

    if (errors[fieldName] && touched[fieldName]) {
      return `${baseClasses} border-red-300 focus:ring-red-500 bg-red-50`; // حالة الخطأ
    } else if (touched[fieldName] && !errors[fieldName]) {
      return `${baseClasses} border-green-300 focus:ring-green-500 bg-green-50`; // حالة النجاح
    }

    return `${baseClasses} border-gray-300 focus:ring-blue-500`; // الحالة الافتراضية
  };
  return (
    <section className="min-h-screen bg-linear-to-br from-blue-50 via-white to-cyan-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* قسم فيديو اليوتيوب */}
        <div className="mb-12">
          <div className="bg-white rounded-2xl p-6 border border-gray-100">
            <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-xl overflow-hidden">
              <iframe
                src="https://www.youtube.com/embed/RKMNM_m7aO0"
                title="Blue Lagoon Introduction Video"
                className="w-full h-64 md:h-96 lg:h-[500px]"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        {/* قسم العنوان الرئيسي */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Feel Free to <span className="text-blue-600">contact us</span> !
          </h1>

          {/* قسم الهوتلاين */}
          <div className="bg-white rounded-2xl  p-8 max-w-2xl mx-auto mb-12 border border-blue-100">
            <div className="text-center">
              <div className="flex items-center justify-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <FaPhone className="text-blue-600 text-2xl" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-700 mb-2">Customer Hotline</h2>
              <div className="flex items-center justify-center space-x-3 mb-4">
                <span className="text-3xl font-bold text-blue-600">LAGOON</span>
              </div>
              <div className="text-4xl font-bold text-gray-800 bg-linear-to-r from-blue-500 to-cyan-500 bg-clip-text">
                800524666
              </div>
            </div>
          </div>
        </div>

        {/* الشبكة الرئيسية للمحتوى */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* العمود الأيسر - معلومات الاتصال وتطبيق الهاتف */}
          <div className="lg:col-span-1 space-y-8">
            {/* بطاقة معلومات الاتصال */}
            <div className="bg-white rounded-2xl  p-6 border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <div className="w-2 h-8 bg-blue-500 rounded-full mr-3"></div>
                Contact Us
              </h3>

              <div className="space-y-4">
                {/* العنوان */}
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full shrink-0">
                    <FaMapMarkerAlt className="text-blue-600 text-lg" />
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    M5, Building 148, opposite ADSM,<br />
                    Comiche Area, Abu Dhabi, UAE.
                  </p>
                </div>

                {/* رقم الهاتف */}
                <div className="flex items-center space-x-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <FaPhone className="text-green-600 text-lg" />
                  </div>
                  <span className="text-gray-700 font-semibold">800524666</span>
                </div>

                {/* البريد الإلكتروني */}
                <div className="flex items-center space-x-4">
                  <div className="bg-red-100 p-3 rounded-full">
                    <FaEnvelope className="text-red-600 text-lg" />
                  </div>
                  <span className="text-gray-700">info@bluelogoon.ae</span>
                </div>

                {/* الموقع الإلكتروني */}
                <div className="flex items-center space-x-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <FaGlobe className="text-purple-600 text-lg" />
                  </div>
                  <span className="text-gray-700">https://bluelogoon.ae</span>
                </div>
              </div>
            </div>

            {/* بطاقة تحميل التطبيق */}
            <div className="bg-linear-to-br from-blue-500 to-cyan-500 rounded-2xl  p-6 text-white">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <FaDownload className="mr-3" />
                Download App
              </h3>

              <div className="space-y-4">
                {/* زر جوجل بلاي */}
                <button className="w-full bg-white text-gray-800 rounded-xl p-4 flex items-center justify-center space-x-3 hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 ">
                  <FaGooglePlay className="text-green-500 text-2xl" />
                  <div className="text-left">
                    <div className="text-xs text-gray-500">Get it on</div>
                    <div className="font-bold">Google Play</div>
                  </div>
                </button>

                {/* زر آب ستور */}
                <button className="w-full bg-white text-gray-800 rounded-xl p-4 flex items-center justify-center space-x-3 hover:bg-gray-50 transition-all duration-200 transform hover:scale-105 ">
                  <FaApple className="text-gray-800 text-2xl" />
                  <div className="text-left">
                    <div className="text-xs text-gray-500">Download on the</div>
                    <div className="font-bold">App Store</div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* العمود الأيمن - نموذج الاتصال */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* الصف الأول من الحقول */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* حقل الاسم */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={getInputClassName('name')}
                      placeholder="Enter your full name"
                    />
                    {errors.name && touched.name && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* حقل البريد الإلكتروني */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={getInputClassName('email')}
                      placeholder="Enter your email address"
                    />
                    {errors.email && touched.email && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* الصف الثاني من الحقول */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* حقل الموضوع */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={getInputClassName('subject')}
                      placeholder="Enter message subject"
                    />
                    {errors.subject && touched.subject && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* حقل رقم الاتصال */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Contact No *
                    </label>
                    <input
                      type="tel"
                      name="contactNo"
                      value={formData.contactNo}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={getInputClassName('contactNo')}
                      placeholder="Enter your contact number"
                    />
                    {errors.contactNo && touched.contactNo && (
                      <p className="text-red-500 text-sm mt-1 flex items-center">
                        <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                        {errors.contactNo}
                      </p>
                    )}
                  </div>
                </div>

                {/* حقل الرسالة */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows="5"
                    className={getInputClassName('message')}
                    placeholder="Enter your message..."
                  />
                  {errors.message && touched.message && (
                    <p className="text-red-500 text-sm mt-1 flex items-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      {errors.message}
                    </p>
                  )}
                  {/* عداد الأحرف */}
                  <div className="text-right text-sm text-gray-500 mt-1">
                    {formData.message.length}/500 characters
                  </div>
                </div>

                {/* شروط وأحكام */}
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    name="acceptTerms"
                    checked={formData.acceptTerms}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="mt-1 w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <label className="text-sm text-gray-700">
                    Accept terms and conditions
                  </label>
                </div>
                {errors.acceptTerms && touched.acceptTerms && (
                  <p className="text-red-500 text-sm flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                    {errors.acceptTerms}
                  </p>
                )}

                {/* زر إرسال النموذج */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-linear-to-r from-blue-600 to-cyan-600 text-white py-4 px-6 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Sending Message...
                    </div>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contactus;