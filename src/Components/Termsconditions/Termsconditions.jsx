import React from 'react';
import { Link } from 'react-router-dom';

const Termsconditions = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-6 sm:py-8">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6">
        {/* مسار التنقل */}
        <nav className="mb-6 sm:mb-8">
          <ol className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-gray-600">
            <li>
              <Link to="/home" className="hover:text-blue-600 transition-colors duration-200">
                Home
              </Link>
            </li>
            <li className="flex items-center">
              <span className="mx-1 sm:mx-2 text-gray-400">→</span>
              <span className="text-blue-600 font-medium">Terms & Conditions</span>
            </li>
          </ol>
        </nav>

        {/* رأس الصفحة */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Terms and Conditions
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-2">
            Please read these terms and conditions carefully before using our website.
          </p>
        </div>

        {/* محتوى الشروط والأحكام */}
        <div className="bg-white rounded-xl sm:rounded-2xl    -lg overflow-hidden">
          <div className="p-4 sm:p-6 md:p-8 lg:p-12">
            {/* الاستخدام المقبول */}
            <section className="mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                Acceptable Use
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-3 sm:mb-4">
                Please feel free to explore our Website and, where available, contribute material to it, 
                such as questions, posts, ratings and reviews and multimedia content (e.g. pictures, videos).
              </p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-4 sm:mb-6">
                However, use of the Website and materials posted to it should not be illegal or offensive in any way. 
                You should be mindful not to:
              </p>
              <ul className="list-disc list-inside text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed space-y-2 sm:space-y-3 ml-3 sm:ml-4 mb-4 sm:mb-6">
                <li>Breach another person's right to privacy</li>
                <li>Infringe any intellectual property rights</li>
                <li>
                  Make statements that are defamatory (including towards Blue Lagoon Mineral Water Trading LLC), 
                  relate to pornography, are of a racist or xenophobic nature, promote hatred or incite to violence or disorder
                </li>
                <li>Upload files that contain viruses or may help to security issues</li>
                <li>Jeopardize the integrity of the website</li>
              </ul>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                Please note that Blue Lagoon Mineral Water Trading LLC may remove any content from the Website 
                that it believes may be illegal or offensive. Blue Lagoon Mineral Water Trading LLC reserves the right, 
                but not the obligation, to monitor or review the content you have submitted as well as to edit, 
                remove or refuse to post any content that Blue Lagoon Mineral Water Trading LLC deems in its sole 
                discretion to be inappropriate.
              </p>
            </section>

            {/* حماية البيانات */}
            <section className="mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                Data Protection
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                Our Privacy Notice applies to any personal data or material shared on this Website.
              </p>
            </section>

            {/* الملكية الفكرية */}
            <section className="mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                Intellectual Property
              </h2>
              
              <div className="mb-6 sm:mb-8">
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-800 mb-3 sm:mb-4">3.1. Content provided by Blue Lagoon</h3>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-3 sm:mb-4">
                  Intellectual property rights, including copyright and trademarks, in materials published 
                  by or on behalf of Blue Lagoon Mineral Water Trading LLC on the Website (e.g., text and images) 
                  are owned by Blue Lagoon Mineral Water Trading LLC on its licensors.
                </p>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                  You may reproduce extracts of the Website for your own private use (i.e. non-commercialized) 
                  provided that you keep intact and respect all intellectual property rights, including any 
                  copyright notice which may appear on such content.
                </p>
              </div>

              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-800 mb-3 sm:mb-4">3.2. Content provided by You</h3>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-3 sm:mb-4">
                  You represent to Blue Lagoon Mineral Water Trading LLC that you are either the author of the 
                  content that you contribute to this Website, or that you have the rights (or have been given 
                  permission by the rights holder) and are able to contribute such content (e.g. pictures, videos, 
                  music) to the Website.
                </p>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-3 sm:mb-4">
                  You agree that such content will be treated as non-confidential and you grant Blue Lagoon 
                  Mineral Water Trading LLC a royalty free, perpetual, worldwide license to use including to 
                  disclose, reproduce, transmit, publish, adapt or broadcast the content you provide for purposes 
                  relating to its business.
                </p>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                  Blue Lagoon Mineral Water Trading LLC may use the content for promotional, advertising and 
                  other purposes and you will not be entitled to any compensation for such use. Please note 
                  that Blue Lagoon Mineral Water Trading LLC is free to decide whether or not to use this content 
                  and that Blue Lagoon Mineral Water Trading LLC may already have developed similar content or 
                  have obtained such content from other sources, in which case all intellectual property rights 
                  in this content remains with Blue Lagoon Mineral Water Trading LLC and its licensors.
                </p>
              </div>
            </section>

            {/* المسؤولية */}
            <section className="mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                Liability
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-3 sm:mb-4">
                While Blue Lagoon Mineral Water Trading LLC uses all reasonable efforts to ensure the accuracy 
                of materials on our Website and to avoid disruptions, we are not responsible for inaccurate 
                information, disruptions, discontinuance or other events which may cause you damage, either 
                direct (e.g. computer failure) or indirect (e.g. loss of profit). Any reliance upon materials 
                on this Website shall be at your own risk.
              </p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-3 sm:mb-4">
                This Website may contain links to websites outside of Blue Lagoon Mineral Water Trading LLC. 
                Blue Lagoon Mineral Water Trading LLC has no control over such third-party websites, does not 
                necessarily endorse them and accepts no responsibility for them, including as to their content, 
                accuracy or function. As a result, we invite you to carefully review the legal notices of such 
                third-party websites, including keeping yourself informed of any changes to them.
              </p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                You may operate a third-party website and wish to link to this Website. In this case, 
                Blue Lagoon Mineral Water Trading LLC does not object to such linking provided that you do not 
                suggest in any way that you are affiliated with or endorsed by Blue Lagoon Mineral Water Trading LLC. 
                You must not use "framing" or similar practices, and must ensure that the link to the Website 
                opens in a new window.
              </p>
            </section>

            {/* اتصل بنا */}
            <section className="mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                Contact Us
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-3 sm:mb-4">
                This Website is operated by Blue Lagoon Mineral Water Trading LLC, P.O. Box: 34105, 
                Abu Dhabi, United Arab Emirates.
              </p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                If you have any question or comment regarding the Website, please feel free to contact us by email at{' '}
                <a href="mailto:info@bluelagoonmakers.ae" className="text-blue-600 hover:text-blue-800 underline text-sm sm:text-base md:text-lg lg:text-xl break-all">
                  info@bluelagoonmakers.ae
                </a>{' '}
                or UAE toll free: 800LAGOON (8005254666).
              </p>
            </section>

            {/* التغييرات */}
            <section className="mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                Changes
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                Blue Lagoon Mineral Water Trading LLC reserves the right to make changes to these terms of use. 
                Please refer to this page from time to time to review these terms of use and any new information. 
                We will notify you of any changes by posting the new or revised terms of use on this page. 
                These changes shall be effective immediately, after they are posted on this page.
              </p>
            </section>

            {/* القانون والاختصاص */}
            <section className="mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                Governing Law and Jurisdiction
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                The Website is intended for users from United Arab Emirates. Blue Lagoon Mineral Water Trading LLC 
                makes no representation that the products and the content of this Website are appropriate or 
                available in locations other than United Arab Emirates. You and Blue Lagoon Mineral Water Trading LLC 
                agree that any claim or dispute relating to the Website shall be governed by the law of the 
                United Arab Emirates and brought before the courts of Abu Dhabi, UAE.
              </p>
            </section>

            {/* السياسات ذات الصلة */}
            <section className="mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                Related Policies
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-blue-50 rounded-lg sm:rounded-xl p-4 sm:p-6 text-center hover:bg-blue-100 transition-colors duration-200">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 mb-2 sm:mb-3">Privacy Policy</h3>
                  <Link 
                    to="/privacy-policy" 
                    className="text-blue-600 hover:text-blue-800 font-medium underline text-sm sm:text-base md:text-lg"
                  >
                    View Privacy Policy
                  </Link>
                </div>
                <div className="bg-green-50 rounded-lg sm:rounded-xl p-4 sm:p-6 text-center hover:bg-green-100 transition-colors duration-200">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 mb-2 sm:mb-3">Return & Refund Policy</h3>
                  <Link 
                    to="/return-refund-policy" 
                    className="text-green-600 hover:text-green-800 font-medium underline text-sm sm:text-base md:text-lg"
                  >
                    View Return & Refund Policy
                  </Link>
                </div>
              </div>
            </section>

            {/* آخر تحديث */}
            <div className="bg-gray-50 rounded-lg sm:rounded-xl p-4 sm:p-6 mt-6 sm:mt-8">
              <p className="text-gray-700 text-center font-medium text-sm sm:text-base md:text-lg">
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

export default Termsconditions;