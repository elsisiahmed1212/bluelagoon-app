import React from 'react';
import { Link } from 'react-router-dom';

const Privacypolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* مسار التنقل */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link to="/home" className="hover:text-blue-600 transition-colors duration-200">
                Home
              </Link>
            </li>
            <li className="flex items-center">
              <span className="mx-2 text-gray-400">→</span>
              <span className="text-blue-600 font-medium">Privacy Policy</span>
            </li>
          </ol>
        </nav>

        {/* رأس الصفحة */}
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Privacy Policy
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Your privacy is important to us. This policy explains how we collect, use, and protect your information.
          </p>
        </div>

        {/* محتوى سياسة الخصوصية */}
        <div className="bg-white rounded-2xl   -lg overflow-hidden">
          <div className="p-6 sm:p-8 md:p-12 lg:p-16">
            {/* المقدمة */}
            <div className="mb-12">
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6">
                This Privacy Policy governs your (the "User") use of the website for this Company: 
                <strong className="ml-1"> Blue Lagoon Mineral Water Trading LLC</strong> ("Blue Lagoon", "Our", "Us", "We"). 
                This page is intended to be used to inform the User of our policies with the use, 
                collection and disclosure of Personal Information, for who decided to use our website.
              </p>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                If you choose to use our Website, then you agree to the collection and use of information 
                in relation with this Privacy Policy. Your information that may be retained by us, is 
                solely intended for the provision of improvised experience. We will not use or share 
                your information with anyone, except as described in this Privacy Policy.
              </p>
            </div>

            {/* جمع المعلومات واستخدامها */}
            <section className="mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                INFORMATION COLLECTION AND USE
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                In order to serve you better with an enhanced oral engaging experience while using our Website, 
                we may require you to provide us with certain personally identifiable information, including 
                but not limited to your name, phone number, and postal address. The information that we collect 
                will be used to contact or identify you.
              </p>
            </section>

            {/* الأمان */}
            <section className="mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                SECURITY
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                We value your trust in providing us your Personal Information, thus we are striving to deploy 
                commercially acceptable means for its protection. However, it may be noted that no method of 
                transmission over the Internet, or method of electronic storage, is fully secure and reliable 
                and thus, we cannot guarantee its absolute security.
              </p>
            </section>

            {/* بيانات السجل */}
            <section className="mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                LOG DATA
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                We want to inform you that whenever you avail our Website, we collect information that your 
                browser shares with us, that is called Log Data. This Log Data may include information such 
                as your computer's Internet Protocol ("IP") address, browser version, pages of our Website 
                that you visit, the time and date of your visit, the time spent on those pages, including 
                other statistics.
              </p>
            </section>

            {/* مقدمي الخدمة */}
            <section className="mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                SERVICE PROVIDERS
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-4">
                We may employ third-party companies and individuals due to the following reasons:
              </p>
              <ul className="list-disc list-inside text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed space-y-2 ml-4">
                <li>To facilitate our service</li>
                <li>To provide the service on our behalf</li>
                <li>To perform other related services</li>
                <li>To assist us in analyzing how our Website is used</li>
              </ul>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mt-4">
                We want to inform you that these third parties may have access to your Personal Information, 
                in order to perform the tasks assigned to them on our behalf. However, they are obligated 
                not to disclose or use the information for any other purpose.
              </p>
            </section>

            {/* ملفات تعريف الارتباط */}
            <section className="mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                COOKIES
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                Cookies are files with a small amount of data that is commonly used as an anonymous unique 
                identifier. These are sent to your browser from the Website that you visit and are stored 
                on your device's memory. These "cookies" are used by our Website for the collection of 
                information and for the enhancement of our Website. You have the option to either accept 
                or refuse these cookies, and know when a cookie is being sent to your device. If you choose 
                to refuse our cookies, you may not be able to use some portions of our Website.
              </p>
            </section>

            {/* روابط لمواقع أخرى */}
            <section className="mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                LINKS TO OTHER WEBSITES
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                Our Website may contain links to other websites. If you click on a third-party link, you 
                will be directed to that website. Note that these external websites are not operated by us.
              </p>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mt-4">
                Therefore, we strongly advise you to review the Privacy Policy of such respective links or 
                websites. We have no control, and assume absolutely no responsibility/liability for the 
                services/policies of any third party links or websites, including but not limited to the 
                content, privacy policies, or practices of any such third-party websites or services.
              </p>
            </section>

            {/* خصوصية الأطفال */}
            <section className="mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                CHILDREN'S PRIVACY
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-4">
                Our services do not address anyone under the age of 18. We do not knowingly collect personal 
                identifiable information from children under 18. In the case we discover that a child under 
                18 has provided us with Personal Information, we immediately delete this form our servers.
              </p>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                If you are a parent or guardian and you are aware that your child has provided us with personal 
                information, please contact us so that we will be able to do necessary actions. We assume 
                absolutely no responsibility/liability for any breach of any such Personal Information whatsoever.
              </p>
            </section>

            {/* التغييرات على سياسة الخصوصية */}
            <section className="mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                CHANGES TO THIS PRIVACY POLICY
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
                We may update our Privacy Policy from time to time. Thus, we advise you to review this page 
                periodically for any changes. We will notify you of any changes by posting the new or contact 
                Privacy Policy on this page. These changes shall be effective immediately, after they are 
                posted on this page.
              </p>
            </section>

            {/* اتصل بنا */}
            <section className="mb-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-200">
                CONTACT US
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed mb-6">
                <strong>Blue Lagoon Mineral Water Trading LLC</strong> acts as "data controller" for the 
                personal data it processes in the framework of this Privacy Notice. If you have any questions 
                or comments regarding this Privacy Notice or Blue Lagoon Water personal data collection 
                practices, please contact us by:
              </p>
              
              {/* معلومات الاتصال */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mt-6">
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mt-1 mr-3 sm:mr-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-800 text-base sm:text-lg">UAE Toll Free:</p>
                      <p className="text-gray-700 text-base sm:text-lg">800LAGOON (8005254666)</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mt-1 mr-3 sm:mr-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-800 text-base sm:text-lg">Mobile:</p>
                      <p className="text-gray-700 text-base sm:text-lg">+971 55 828 8321</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mt-1 mr-3 sm:mr-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-800 text-base sm:text-lg">Email:</p>
                      <p className="text-gray-700 text-base sm:text-lg">info@bluelagoon.ae</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mt-1 mr-3 sm:mr-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-gray-800 text-base sm:text-lg">Address:</p>
                      <p className="text-gray-700 text-base sm:text-lg">
                        Blue Lagoon Mineral Water Trading LLC<br />
                        P.O.Box: 34105<br />
                        Abu Dhabi, United Arab Emirates
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* آخر تحديث */}
            <div className="bg-blue-50 rounded-xl p-4 sm:p-6 mt-8">
              <p className="text-blue-800 text-center font-medium text-base sm:text-lg">
                Last updated: {new Date().toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacypolicy;