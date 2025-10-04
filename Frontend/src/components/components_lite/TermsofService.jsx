import React from "react";

const TermsOfService = () => {
  return (
    <div className="bg-gray-100 min-h-screen py-12 px-4 md:px-16 space-y-16">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Terms and Conditions
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
          Please read our Terms and Conditions carefully to understand your rights and responsibilities while using our services.
        </p>
      </div>

      {/* Section with Image 1 */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <img
          src="https://media.istockphoto.com/id/1398468748/photo/terms-and-conditions-concept.jpg?s=2048x2048&w=is&k=20&c=RC56pAT5CyrMUCkGKykQ-I5Bze5_TGXNBAPH5pbyiC8="
          alt="Terms Concept"
          className="w-full md:w-1/2 rounded-xl shadow-lg"
        />
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">1. Introduction</h2>
          <p className="text-gray-600">
            Welcome to PhiJobs Job Portal. These Terms and Conditions govern your
            use of our website. By accessing or using our website, you agree to comply with these terms.
          </p>
        </div>
      </div>

      {/* Section with Image 2 */}
      <div className="flex flex-col md:flex-row items-center gap-8 md:flex-row-reverse">
        <img
          src="https://media.istockphoto.com/id/1021383254/photo/reading-terms-and-conditions.jpg?s=2048x2048&w=is&k=20&c=4UORX38aAOhXOxtuJNNTSQkmtt05NS7yWno7Njdf1-E="
          alt="Reading Terms"
          className="w-full md:w-1/2 rounded-xl shadow-lg"
        />
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">2. Acceptance of Terms</h2>
          <p className="text-gray-600">
            By using our website, you confirm that you accept these Terms and Conditions
            and that you agree to comply with them. If you do not agree with any part of these terms, you must not use our website.
          </p>
        </div>
      </div>

      {/* Section with Image 3 */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <img
          src="https://media.istockphoto.com/id/964856218/photo/general-data-protection-regulation-gdpr-closeup-smartphone-message-with-button-review-privacy.jpg?s=2048x2048&w=is&k=20&c=LKkP7oT77_qh7ZYL4Vuqs2Gd4P7_LgMP3eChHyqQKL4="
          alt="Privacy & GDPR"
          className="w-full md:w-1/2 rounded-xl shadow-lg"
        />
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">3. Changes to Terms</h2>
          <p className="text-gray-600">
            We reserve the right to modify these Terms and Conditions at any time. 
            Any changes will be effective immediately upon posting on this page.
            Your continued use of the website after any changes constitutes your acceptance of the new Terms and Conditions.
          </p>
        </div>
      </div>

      {/* Section with Image 4 */}
      <div className="flex flex-col md:flex-row items-center gap-8 md:flex-row-reverse">
        <img
          src="https://media.istockphoto.com/id/2197755929/vector/a-man-offers-to-another-illustration-for-terms-and-conditions.jpg?s=2048x2048&w=is&k=20&c=lAtNnuOBMOxUPdziYob0aoB-AYECa6i245Jx-KeP9c8="
          alt="Agreement Illustration"
          className="w-full md:w-1/2 rounded-xl shadow-lg"
        />
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">4. User Responsibilities</h2>
          <p className="text-gray-600">
            You agree to use the website only for lawful purposes and in a way that
            does not infringe the rights of, restrict, or inhibit anyone else's use
            and enjoyment of the website.
          </p>
        </div>
      </div>

      {/* Video Section */}
      <div className="flex flex-col md:flex-row items-center gap-8">
        <video
          src="https://media.istockphoto.com/id/1668935326/video/animation-of-businessman-tick-in-the-checkbox-and-signing-on-a-terms-conditions-document-form.mp4?s=mp4-640x640-is&k=20&c=j89HZC1zR9AK85ncqkhzhd0bN-9W433yOiC_TcUhBcI="
          controls
          className="w-full md:w-1/2 rounded-xl shadow-lg"
        />
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">5. Intellectual Property</h2>
          <p className="text-gray-600">
            All content, trademarks, and other intellectual property on the website
            are owned by or licensed to PhiJobs Job Portal. You may not reproduce,
            distribute, or create derivative works from any content without our
            express written permission.
          </p>
        </div>
      </div>

      {/* Additional Video Section */}
      <div className="flex flex-col md:flex-row items-center gap-8 md:flex-row-reverse">
        <video
          src="https://media.istockphoto.com/id/1310242702/video/businessman-gives-a-pen-and-paper-to-sign-business-documents.mp4?s=mp4-640x640-is&k=20&c=TEziBU_beBU5WWGB4kb_MB5oobMEZNpesMRGDetn0oA="
          controls
          className="w-full md:w-1/2 rounded-xl shadow-lg"
        />
        <div className="md:w-1/2 space-y-4">
          <h2 className="text-2xl font-semibold text-gray-800">6. Limitation of Liability</h2>
          <p className="text-gray-600">
            To the fullest extent permitted by law, PhiJobs Job Portal shall not be
            liable for any direct, indirect, incidental, special, consequential, or
            punitive damages arising from your use of the website.
          </p>
        </div>
      </div>

      {/* Final Section */}
      <div className="bg-white p-8 rounded-xl shadow-lg space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800">7. Governing Law</h2>
        <p className="text-gray-600">
          These Terms and Conditions shall be governed by and construed in
          accordance with the laws of India. Any disputes arising in
          connection with these terms shall be subject to the exclusive
          jurisdiction of the courts of India.
        </p>

        <h2 className="text-2xl font-semibold text-gray-800">8. Contact Information</h2>
        <p className="text-gray-600">
          If you have any questions about these Terms and Conditions, please
          contact us at <a href="mailto:contact@primehireinc.com" className="text-blue-500 hover:underline">contact@primehireinc.com</a>.
        </p>
      </div>
    </div>
  );
};

export default TermsOfService;
