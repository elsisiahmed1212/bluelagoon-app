import React from 'react';
import { NavLink, Link } from 'react-router-dom'
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaHeart,
  FaHistory,
  FaBriefcase,
  FaBlog,
  FaShieldAlt,
  FaFileContract,
  FaUndo,
  FaCcVisa,
  FaCcMastercard,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-linear-to-br from-gray-900 via-blue-900 to-purple-900 text-white py-16">
      <div className="container mx-auto px-6">

        {/* المحتوى الرئيسي للفوتر */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-12">

          {/* القسم الأيسر - العلامة التجارية ووسائل التواصل الاجتماعي */}
          <div className="flex flex-col items-start">
            {/* شعار الشركة */}
            <h3 className="text-2xl font-bold mb-8 text-blue-300 border-b-2 border-blue-500 pb-3 flex items-center">
              <span className="bg-blue-500 p-2 rounded-lg mr-3">
                🌊
              </span>
              Blue Lagoon
            </h3>

            {/* وصف الشركة */}
            <p className="text-gray-300 mb-6 text-xl font-light italic">Premium Water</p>

            {/* روابط وسائل التواصل الاجتماعي */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-blue-200 mb-4">
                Follow Us
              </h4>
              <div className="flex space-x-3">
                {[
                  { icon: FaFacebookF, color: 'bg-blue-600 hover:bg-blue-500', href: 'https://www.facebook.com/blueLagoonUAE/', target: '_blank' },
                  { icon: FaInstagram, color: 'bg-pink-600 hover:bg-pink-500', href: 'https://www.instagram.com/BLUELAGOONUAE', target: '_blank' },
                  { icon: FaYoutube, color: 'bg-red-600 hover:bg-red-500', href: 'https://www.youtube.com/channel/UCUs46yGr-cwpMkDviDwKWIQ', target: '_blank' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${social.color} p-3 rounded-full text-white transform hover:scale-110 transition-all duration-300 `}
                  >
                    <social.icon className="text-lg" />
                  </a>
                ))}
              </div>
            </div>

            {/* طرق الدفع المتاحة */}
            <div className="flex space-x-4 mb-8">
              <div className="bg-white p-4 rounded-xl  transform hover:scale-110 transition-all duration-300">
                <FaCcVisa className="text-blue-600 text-3xl" />
              </div>
              <div className="bg-white p-4 rounded-xl  transform hover:scale-110 transition-all duration-300 ">
                <FaCcMastercard className="text-red-600 text-3xl" />
              </div>
            </div>

            {/* شهادة جودة المياه */}
            <div className="bg-linear-to-r from-blue-500 to-purple-600 p-4 rounded-2xl text-center transform hover:scale-105 transition-transform duration-300">
              <div className="text-3xl mb-2">💎</div>
              <p className="text-white font-bold text-sm">PREMIUM QUALITY</p>
              <p className="text-blue-100 text-xs">CERTIFIED WATER</p>
            </div>
          </div>

          {/* القسم الأيمن - الروابط ومعلومات الاتصال */}
          <div className="flex flex-col md:flex-row gap-12 md:gap-20">

            {/* قسم الروابط المفيدة */}
            <div className="flex flex-col">
              <h3 className="text-2xl font-bold mb-8 text-blue-300 border-b-2 border-blue-500 pb-3 flex items-center">
                <span className="bg-blue-500 p-2 rounded-lg mr-3">
                  🔗
                </span>
                Useful Links
              </h3>

              <div className="flex flex-col space-y-8">
                {/* روابط الصفحات الرئيسية */}
                <div>
                  <ul className="flex flex-col space-y-3">
                    <li>
                      <Link to="home" className="text-gray-300 hover:text-blue-300 transition-all duration-300 flex items-center group transform hover:translate-x-2">
                        <FaHistory className="text-blue-400 mr-3 group-hover:text-blue-300 transition-colors" />
                        <span className="border-b border-transparent group-hover:border-blue-300">
                          HOME
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to="ourstory" className="text-gray-300 hover:text-blue-300 transition-all duration-300 flex items-center group transform hover:translate-x-2">
                        <FaHistory className="text-blue-400 mr-3 group-hover:text-blue-300 transition-colors" />
                        <span className="border-b border-transparent group-hover:border-blue-300">
                          OUR STORY
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to="Career" className="text-gray-300 hover:text-blue-300 transition-all duration-300 flex items-center group transform hover:translate-x-2">
                        <FaBriefcase className="text-blue-400 mr-3 group-hover:text-blue-300 transition-colors" />
                        <span className="border-b border-transparent group-hover:border-blue-300">
                          CAREER
                        </span>
                      </Link>
                    </li>
                  </ul>
                </div>

                {/* روابط السياسات والشروط */}
                <div>
                  <ul className="flex flex-col space-y-3">
                    <li>
                      <Link to="PrivacyPolicy" className="text-gray-300 hover:text-blue-300 transition-all duration-300 flex items-center group transform hover:translate-x-2">
                        <FaShieldAlt className="text-blue-400 mr-3 group-hover:text-blue-300 transition-colors" />
                        <span className="border-b border-transparent group-hover:border-blue-300">
                          PRIVACY POLICY
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to="Termsconditions" className="text-gray-300 hover:text-blue-300 transition-all duration-300 flex items-center group transform hover:translate-x-2">
                        <FaFileContract className="text-blue-400 mr-3 group-hover:text-blue-300 transition-colors" />
                        <span className="border-b border-transparent group-hover:border-blue-300">
                          TERMS & CONDITIONS
                        </span>
                      </Link>
                    </li>
                    <li>
                      <Link to="Returnrefundpolicy" className="text-gray-300 hover:text-blue-300 transition-all duration-300 flex items-center group transform hover:translate-x-2">
                        <FaUndo className="text-blue-400 mr-3 group-hover:text-blue-300 transition-colors" />
                        <span className="border-b border-transparent group-hover:border-blue-300">
                          REFUND POLICY
                        </span>
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* قسم معلومات الاتصال */}
            <div className="flex flex-col">
              <h3 className="text-2xl font-bold mb-8 text-blue-300 border-b-2 border-blue-500 pb-3 flex items-center">
                <span className="bg-blue-500 p-2 rounded-lg mr-3">
                  💧
                </span>
                Contact Information
              </h3>

              <div className="flex flex-col space-y-6">
                {/* العنوان */}
                <div className="flex items-start space-x-4 group">
                  <div className="bg-blue-500 p-3 rounded-full group-hover:bg-blue-400 transition-colors duration-300">
                    <FaMapMarkerAlt className="text-white text-lg" />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-gray-300 leading-relaxed font-medium">
                      M5, Building 148, opposite ADSM,
                    </p>
                    <p className="text-gray-300 leading-relaxed font-medium">
                      Comiche Area, Abu Dhabi, UAE.
                    </p>
                  </div>
                </div>

                {/* معلومات الاتصال */}
                <div className="flex flex-col space-y-4">
                  {/* رقم الهاتف */}
                  <a href="tel:+971800524666" className="flex items-center space-x-4 group transform hover:translate-x-2 transition-all duration-300">
                    <div className="bg-green-500 p-3 rounded-full group-hover:bg-green-400 transition-colors">
                      <FaPhone className="text-white" />
                    </div>
                    <span className="text-gray-300 font-medium group-hover:text-green-300 transition-colors">
                      +971800524666
                    </span>
                  </a>

                  {/* البريد الإلكتروني */}
                  <a href="mailto:info@bluelagoon.de" className="flex items-center space-x-4 group transform hover:translate-x-2 transition-all duration-300">
                    <div className="bg-red-500 p-3 rounded-full group-hover:bg-red-400 transition-colors">
                      <FaEnvelope className="text-white" />
                    </div>
                    <span className="text-gray-300 font-medium group-hover:text-red-300 transition-colors">
                      info@bluelagoon.ae
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* القسم السفلي - حقوق النشر والمصمم */}
        <div className="border-t border-blue-700 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            {/* حقوق النشر */}
            <div className="flex items-center space-x-2">
              <p className="text-gray-400 font-medium">
                © 2025-2030 All Rights Reserved.
              </p>
            </div>

            {/* معلومات المصمم */}
            <div className="flex items-center space-x-2 bg-gray-800 px-4 py-2 rounded-full">
              <FaHeart className="text-red-500 animate-pulse" />
              <p className="text-gray-300 text-sm">
                Designed by <span className="text-blue-300 font-bold">intello.ae</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;