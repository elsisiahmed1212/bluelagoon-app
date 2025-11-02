import React, { useState } from 'react';
import { FaHistory, FaEye, FaTrophy, FaAward, FaCertificate, FaUsers, FaHome, FaMobile, FaFootballBall, FaSchool, FaThumbsUp, FaStar } from 'react-icons/fa';

const OurStory = () => {
  // حالة القسم النشط في التبويبات
  const [activeSection, setActiveSection] = useState('history');

  // بيانات الخط الزمني للأحداث التاريخية
  const timelineData = [
    {
      year: "Feb 2015",
      title: "Blue Lagoon Study Started",
      icon: FaHistory,
      color: "from-blue-500 to-cyan-500"
    },
    {
      year: "Apr 2016",
      title: "Blue Lagoon was born",
      icon: FaHistory,
      color: "from-green-500 to-emerald-500"
    },
    {
      year: "Dec 2016",
      title: "Emirates Quality Mark was awarded",
      icon: FaAward,
      color: "from-purple-500 to-pink-500"
    },
    {
      year: "Feb 2017",
      title: "ISO 9001:2015 Certified",
      subtitle: "9001-2015",
      icon: FaCertificate,
      color: "from-orange-500 to-red-500"
    },
    {
      year: "Feb 2017",
      title: "HACCP Certified",
      subtitle: "Hazard Analysis Critical Control Point",
      icon: FaCertificate,
      color: "from-teal-500 to-blue-500"
    },
    {
      year: "Mar 2017",
      title: "Sponsored EFF Annual Sport Meeting 2017",
      icon: FaTrophy,
      color: "from-yellow-500 to-orange-500"
    },
    {
      year: "Jan 2018",
      title: "Reached over 1000 homes",
      icon: FaHome,
      color: "from-indigo-500 to-purple-500"
    },
    {
      year: "Dec 2018",
      title: "Launched CRM platform",
      subtitle: "Digital transformation of business",
      icon: FaMobile,
      color: "from-pink-500 to-rose-500"
    },
    {
      year: "Nov 2019",
      title: "Blue Lagoon Football team was formed",
      icon: FaFootballBall,
      color: "from-green-500 to-lime-500"
    },
    {
      year: "Dec 2019",
      title: "Permitted for School Food Supply",
      icon: FaSchool,
      color: "from-blue-500 to-indigo-500"
    },
    {
      year: "Oct 2020",
      title: "Facebook page reached over 10,000 likes",
      icon: FaThumbsUp,
      color: "from-blue-600 to-cyan-600"
    },
    {
      year: "May 2021",
      title: "Reached over 10,000 homes",
      icon: FaUsers,
      color: "from-purple-600 to-pink-600"
    }
  ];

  // بيانات الرؤية والرسالة
  const visionMissionData = {
    vision: {
      title: "Our Vision",
      content: "To be recognized as a highly effective, efficient, professional and continuously developing water distribution company in Abu Dhabi and the Enterprise. Our goal is to be very easy to known and highly recommend for our excellent quality products and services across UAE. Simply to reach that Blue Lagoon water is the best Bethel Drinking Water Delivery Company in the UAE."
    },
    mission: {
      title: "Our Mission",
      content: "PROVIDE AN EFFECTIVE, EXCELLENT QUALITY AND HIGH STANDARDS PROGRAM CONDUCTIVE TO Ensuring water distribution and delivery within the UAE commercial and noncommercial business area and as well, with no energy nor moisture and clarity, segments rapidly over effectively outside UAE business space. Offering our existing and future clients the best water related services in terms of Customer Service Management, ensuring our customers voice it-hired and listened to. We want to keep our customers strong updated about our products, prices, special offers, vouchers and promotions. We aim to cater to every need of our customers and welcome any good advice and suggestion that can help us further assist them in a better way. We, the Blue Lagoon team, believe and build our products, service and customer service related services in a way that will deliver us on offer personalized service to our loyal customers. Provide our clients specialised services and consultancy in terms of water purchasing, delivery, distribution and related services. Our team of water consultants will make a presentation and client-oriented water offer considering the following criteria: corporate & non-composite client; company size; water consumption volume; & frequency, etc."
    }
  };

  return (
    <section className="py-20 bg-linear-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* رأس الصفحة */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            This is our story
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Let's have a look at our journey through the years
          </p>
          <div className="w-24 h-1 bg-linear-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        {/* أزرار التبويب للتنقل بين الأقسام */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl   -lg p-2 flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setActiveSection('history')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeSection === 'history'
                  ? 'bg-linear-to-r from-blue-500 to-cyan-500 text-white   -lg'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Our History
            </button>
            <button
              onClick={() => setActiveSection('vision')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeSection === 'vision'
                  ? 'bg-linear-to-r from-blue-500 to-cyan-500 text-white   -lg'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Our Vision
            </button>
            <button
              onClick={() => setActiveSection('mission')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeSection === 'mission'
                  ? 'bg-linear-to-r from-blue-500 to-cyan-500 text-white   -lg'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Our Mission
            </button>
          </div>
        </div>

        {/* قسم التاريخ - الخط الزمني */}
        {activeSection === 'history' && (
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12 flex items-center justify-center">
              <FaHistory className="mr-3 text-blue-500" />
              Our Journey Through Time
            </h2>
            
            {/* الخط الزمني */}
            <div className="relative">
              {/* خط التوصيل المركزي */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-linear-to-b from-blue-200 to-cyan-200 hidden md:block"></div>
              
              {/* عناصر الخط الزمني */}
              <div className="space-y-12">
                {timelineData.map((item, index) => (
                  <div
                    key={index}
                    className={`flex flex-col md:flex-row items-center w-full ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* محتوى الحدث */}
                    <div className={`w-full md:w-5/12 ${
                      index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'
                    } mb-4 md:mb-0`}>
                      <div className="bg-white rounded-2xl   -xl p-6 border border-gray-100 hover:  -2xl transition-all duration-300 transform hover:-translate-y-1">
                        <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-linear-to-r ${item.color} text-white mb-4`}>
                          <item.icon className="text-lg" />
                        </div>
                        <div className="text-sm font-semibold text-blue-600 mb-2">
                          {item.year}
                        </div>
                        <h3 className="text-lg font-bold text-gray-800 mb-2">
                          {item.title}
                        </h3>
                        {item.subtitle && (
                          <p className="text-gray-600 text-sm">
                            {item.subtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* نقطة الخط الزمني - تظهر فقط في الشاشات الكبيرة */}
                    <div className="hidden md:flex relative w-2/12 justify-center">
                      <div className={`w-6 h-6 rounded-full bg-linear-to-r ${item.color} border-4 border-white   -lg z-10`}></div>
                    </div>

                    {/* مساحة فارغة للتبادل الجانبي - للشاشات الكبيرة فقط */}
                    <div className="hidden md:block w-5/12"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* قسم الرؤية */}
        {activeSection === 'vision' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl   -2xl p-8 md:p-12 border border-gray-100">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-r from-blue-500 to-cyan-500 text-white mb-6">
                  <FaEye className="text-2xl" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  {visionMissionData.vision.title}
                </h2>
                <div className="w-20 h-1 bg-linear-to-r from-blue-500 to-cyan-500 mx-auto rounded-full"></div>
              </div>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed text-center">
                {visionMissionData.vision.content}
              </p>
            </div>
          </div>
        )}

        {/* قسم الرسالة */}
        {activeSection === 'mission' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl   -2xl p-8 md:p-12 border border-gray-100">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-linear-to-r from-green-500 to-emerald-500 text-white mb-6">
                  <FaStar className="text-2xl" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  {visionMissionData.mission.title}
                </h2>
                <div className="w-20 h-1 bg-linear-to-r from-green-500 to-emerald-500 mx-auto rounded-full"></div>
              </div>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed text-center">
                {visionMissionData.mission.content}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default OurStory;