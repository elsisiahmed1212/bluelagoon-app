import React, { useState } from 'react';
import { Link } from 'react-router-dom'

const Career = () => {
  // بيانات الوظائف المتاحة
  const [jobs] = useState([
    {
      id: 1,
      title: "Secretary cum Sales Coordinator",
      requirements: [
        "Organizational skills and detail oriented",
        "Ability to work under pressure and meet deadlines",
        "Written and verbal communication skills",
        "Proficient in Microsoft office including Outlook and business communication software"
      ]
    },
    {
      id: 2,
      title: "Area Sales Manager",
      requirements: [
        "B5/MS degree in business administration or a related field",
        "Excellent mentoring, coaching and people management skills"
      ]
    },
    {
      id: 3,
      title: "Business Development Executive",
      requirements: [
        "Degree in marketing, business administration, or similar",
        "Excellent written and verbal communication",
        "Great networking skills",
        "Resourceful, with outstanding research skills"
      ]
    },
    {
      id: 4,
      title: "Sales Representative",
      requirements: [
        "Experience in sales and marketing field",
        "Excellent communication and negotiation skills",
        "Ability to achieve sales targets",
        "Flexible and able to travel between areas"
      ]
    },
    {
      id: 5,
      title: "Digital Marketing Specialist",
      requirements: [
        "Experience in digital marketing and social media",
        "Knowledge of digital advertising platforms",
        "Ability to analyze data and performance reports",
        "Creative and committed to keeping up with latest trends"
      ]
    },
    {
      id: 6,
      title: "Human Resources Manager",
      requirements: [
        "Degree in human resources management or related field",
        "Experience in recruitment and talent management",
        "Knowledge of labor laws and regulations",
        "Excellent communication and problem-solving skills"
      ]
    }
  ]);

  // دالة التعامل مع تقديم الطلب للوظيفة
  const handleApply = (jobTitle) => {
    alert(`Applying for position: ${jobTitle}`);
    // TODO: إضافة منطق التقديم الفعلي هنا
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* مسار التنقل (Breadcrumb) */}
        <nav className="mb-12">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link to='/home' className="hover:text-blue-600 transition-colors duration-200">Home</Link>
            </li>
            <li className="flex items-center">
              <span className="mx-2 text-gray-400">→</span>
              <span className="text-blue-600 font-medium">Career</span>
            </li>
          </ol>
        </nav>

        {/* قسم العنوان الرئيسي */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Available Job Opportunities
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join our exceptional team and discover job opportunities that match your skills and experience. 
            We are looking for creative talents to contribute to our company's growth.
          </p>
        </div>

        {/* شبكة عرض الوظائف */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {jobs.map((job) => (
            <div 
              key={job.id} 
              className="bg-white rounded-2xl  transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              <div className="p-8">
                {/* عنوان الوظيفة */}
                <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">
                  {job.title}
                </h3>
                
                {/* قائمة المتطلبات */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">Requirements:</h4>
                  <ul className="space-y-3">
                    {job.requirements.map((requirement, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-500 mr-3 mt-1">•</span>
                        <span className="text-gray-700 leading-relaxed">{requirement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* زر التقديم للوظيفة */}
                <button
                  onClick={() => handleApply(job.title)}
                  className="w-full bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 "
                >
                  Apply for this Position
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* قسم معلومات إضافية عن الشركة */}
        <div className="bg-white rounded-2xl  p-8 border border-gray-100">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Why Join Our Team?
            </h2>
            <p className="text-gray-600 text-lg max-w-4xl mx-auto mb-8">
              We offer a stimulating work environment, continuous growth opportunities, and competitive benefits to develop your career path.
            </p>
            
            {/* مزايا العمل في الشركة */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💼</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Flexible Work Environment</h3>
                <p className="text-gray-600">Flexible work system that supports work-life balance</p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📈</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Continuous Development</h3>
                <p className="text-gray-600">Training and development programs to enhance your skills</p>
              </div>
              
              <div className="text-center p-6">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Supportive Team</h3>
                <p className="text-gray-600">Collaborative environment with professional and supportive team</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;