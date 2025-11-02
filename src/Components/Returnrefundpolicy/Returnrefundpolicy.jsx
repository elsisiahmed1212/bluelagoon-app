import React from 'react';
import { Link } from 'react-router-dom';

const ReturnrefundPolicy = () => {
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
              <span className="text-blue-600 font-medium">Return & Refund Policy</span>
            </li>
          </ol>
        </nav>

        {/* رأس الصفحة */}
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Return & Refund Policy
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed px-2">
            Our commitment to your satisfaction with our products and services
          </p>
        </div>

        {/* محتوى السياسة */}
        <div className="bg-white rounded-xl sm:rounded-2xl    -lg overflow-hidden">
          <div className="p-4 sm:p-6 md:p-8 lg:p-12">
            {/* المقدمة */}
            <div className="mb-8 sm:mb-10 md:mb-12">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed mb-4 sm:mb-6">
                This return policy applies only if you bought our products through our authorized 
                Sales Representative or through our website (<span className="text-blue-600">bluelagoon.ae</span>). 
                If you bought our products at a retail store and would like to return or exchange it, 
                please contact that store directly.
              </p>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed">
                Blue Lagoon Water wants you to be totally happy with the products and services you receive from us. 
                Please check the products on delivery and report any damaged items within 24 hours. 
                Blue Lagoon Water may not be responsible for replacing any product if damage is reported after this time.
              </p>
            </div>

            {/* كيفية التقدم لاسترداد الأموال */}
            <section className="mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                How to apply for my refund?
              </h2>
              <div className="bg-blue-50 rounded-lg sm:rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
                <div className="flex items-start">
                  <div className="bg-blue-100 rounded-lg p-2 sm:p-3 mr-3 sm:mr-4 shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 mb-3 sm:mb-4">
                      Within <strong>24 Hours from Delivery</strong>, you can apply for refund by sending Email to:
                    </p>
                    <a 
                      href="mailto:refund@bluelagoon.ae" 
                      className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-blue-600 hover:text-blue-800 underline break-all"
                    >
                      refund@bluelagoon.ae
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3 sm:space-y-4">
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700">
                  Email to be includes:
                </p>
                <ul className="list-disc list-inside text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed space-y-2 sm:space-y-3 ml-3 sm:ml-4">
                  <li>Your name</li>
                  <li>Registered Mobile Number</li>
                  <li>Product to be returned</li>
                  <li>Date & Time purchased</li>
                  <li>Reason of refund request</li>
                </ul>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 mt-3 sm:mt-4">
                  You will get an Auto reply email confirming the receipt of refund request. Within two working days 
                  You will get a confirmation email with the shipping guidelines once the return request is approved. 
                  <span className="font-semibold text-red-600"> Shipping Charges May Apply.</span>
                </p>
              </div>
            </section>

            {/* الجدول الزمني للاسترداد */}
            <section className="mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                How soon will I get my refund?
              </h2>
              <div className="bg-green-50 rounded-lg sm:rounded-xl p-4 sm:p-6">
                <div className="flex items-start">
                  <div className="bg-green-100 rounded-lg p-2 sm:p-3 mr-3 sm:mr-4 shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 mb-3 sm:mb-4">
                      Once your return shipment is received and inspected, we will send you an email to notify you 
                      that we have received your returned item. We will also notify you of the approval or rejection of your refund.
                    </p>
                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 font-semibold">
                      If your request is approved, then your refund will be processed, and a credit will automatically 
                      be applied to your original method of payment, within <span className="text-green-600">10 working days</span>.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* المنتجات المؤهلة */}
            <section className="mb-8 sm:mb-10 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                Which Products / Items I Can Refund?
              </h2>
              
              {/* العناصر المؤهلة */}
              <div className="mb-6 sm:mb-8">
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-green-600 mb-3 sm:mb-4 flex items-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Eligible for Refund
                </h3>
                <div className="bg-green-50 rounded-lg sm:rounded-xl p-4 sm:p-6">
                  <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 font-semibold">
                    Unopened and unused Product can be returned.
                  </p>
                </div>
              </div>

              {/* العناصر غير المؤهلة */}
              <div>
                <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-red-600 mb-3 sm:mb-4 flex items-center">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Not Eligible for Refund
                </h3>
                <div className="bg-red-50 rounded-lg sm:rounded-xl p-4 sm:p-6">
                  <ul className="list-disc list-inside text-sm sm:text-base md:text-lg lg:text-xl text-gray-700 leading-relaxed space-y-2 sm:space-y-3">
                    <li>
                      <strong>Coupon Book/Coupons/Vouchers</strong> are non-transferable, non-refundable and 
                      valid for One Year from the date of purchase/issuance.
                    </li>
                    <li>
                      <strong>Free gifts or promotional items</strong> are not returnable!
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ملاحظات هامة */}
            <section className="mb-6 sm:mb-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 pb-3 sm:pb-4 border-b border-gray-200">
                Important Notes
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-yellow-50 rounded-lg sm:rounded-xl p-4 sm:p-6">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-600 mt-1 mr-2 sm:mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-yellow-800 mb-1 sm:mb-2">24-Hour Window</h3>
                      <p className="text-gray-700 text-sm sm:text-base">
                        Report any damaged items within 24 hours of delivery for replacement eligibility.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-purple-50 rounded-lg sm:rounded-xl p-4 sm:p-6">
                  <div className="flex items-start">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 mt-1 mr-2 sm:mr-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-purple-800 mb-1 sm:mb-2">Shipping Charges</h3>
                      <p className="text-gray-700 text-sm sm:text-base">
                        Please note that shipping charges may apply for return shipments.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* اتصل بالدعم */}
            <div className="bg-blue-50 rounded-lg sm:rounded-xl p-4 sm:p-6 mt-6 sm:mt-8">
              <div className="text-center">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-blue-900 mb-2 sm:mb-3">
                  Need Help with Your Return?
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-blue-800 mb-3 sm:mb-4">
                  Our customer support team is here to help you with any questions about returns and refunds.
                </p>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 justify-center">
                  <a 
                    href="mailto:refund@bluelagoon.ae"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-colors duration-200 text-sm sm:text-base"
                  >
                    Email Refund Team
                  </a>
                  <a 
                    href="tel:8005254666"
                    className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 sm:py-3 px-4 sm:px-6 rounded-lg transition-colors duration-200 text-sm sm:text-base"
                  >
                    Call 800-LAGOON
                  </a>
                </div>
              </div>
            </div>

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

export default ReturnrefundPolicy;