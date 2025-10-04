import React from "react";
import Navbar from "../components_lite/Navbar";

// 👇 Import images from local folder
import amreshsirImg from "./amreshsir.jpg";
import ankitImg from "./Ankit.jpg";
import gauravImg from "./gaurav.jpg";
import ritikImg from "./ritik.jpg";
import contactImg from "./contact.jpg";

const Creator = () => {
  return (
    <div>
      <Navbar />

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center max-w-7xl mx-auto p-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">
          
          {/* -------- Image Section -------- */}
          <div className="flex justify-center">
            <img
              src={amreshsirImg}
              alt="Prime Hire Inc."
              className="h-80 w-full object-cover rounded-2xl shadow-lg border border-gray-200"
            />
          </div>

          {/* -------- Text Section -------- */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              About PhyJobs Hire Inc.
            </h1>
            <p className="text-gray-600 mb-4 leading-relaxed">
              <strong>PhiJobs</strong> is a leading workforce solutions
company, providing end-to-end services in recruitment, payroll
management, IT staffing, and permanent hiring. We help businesses
find the right talent efficiently and build high-performing teams.

            </p>
            <p className="text-gray-600 leading-relaxed">
              With offices in Kanpur and Noida, we serve clients nationwide,
              offering customized staffing and HR solutions that drive growth
              and innovation.
            </p>
          </div>
        </div>
      </div>

      <hr className="w-full border-gray-300 my-6" />

      {/* What We Do Section */}
      <div className="flex flex-col items-center justify-center max-w-7xl mx-auto p-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">

          {/* -------- Text Section -------- */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">What We Do</h2>
            <p className="text-gray-600 leading-relaxed">
              At <strong>PhiJobs</strong>, we provide end-to-end
workforce solutions to help businesses grow efficiently. Our
services include recruitment of top talent, payroll management, IT
and non-IT staffing, permanent hiring, and executive research. By
leveraging our expertise and technology-driven approach, we
simplify workforce operations, reduce administrative burden, and
create value for both clients and candidates.

            </p>
          </div>

          {/* -------- Image Section -------- */}
          <div className="flex justify-center">
            <img
              src={ankitImg}
              alt="What We Do"
              className="h-72 w-full object-cover rounded-2xl shadow-lg border border-gray-200"
            />
          </div>
        </div>
      </div>

      <hr className="w-full border-gray-300 my-6" />

      {/* Why Choose Us Section */}
      <div className="flex flex-col items-center justify-center max-w-7xl mx-auto p-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">

          {/* -------- Image Section -------- */}
          <div className="flex justify-center">
            <img
              src={gauravImg}
              alt="Why Choose Us"
              className="h-72 w-full object-cover rounded-2xl shadow-lg border border-gray-200"
            />
          </div>

          {/* -------- Text Section -------- */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Why Choose Us</h2>
            <div className="space-y-6">
              <div className="p-4 bg-white shadow-md rounded-lg hover:shadow-xl transition">
                <h3 className="font-semibold text-lg text-gray-700 mb-2">
                  Expert Recruitment
                </h3>
                <p className="text-gray-600 text-sm">
                  At PhiJobs, we specialize in finding the perfect fit for every role, ensuring long-term success. Our recruitment team uses advanced screening techniques to shortlist top talent efficiently. By combining human expertise with AI-driven insights, we make hiring faster and more accurate. PhiJobs connects employers with candidates who match both skills and organizational culture. Each recruitment process is customized according to the unique needs of the organization, focusing on quality over quantity. Our extensive network spans multiple industries, giving clients access to diverse talent pools. We maintain transparency and open communication throughout the hiring process. Continuous follow-up ensures that every placement remains successful and productive. By prioritizing a people-first approach, we help companies build high-performing teams efficiently and effectively.
                </p>
              </div>
              <div className="p-4 bg-white shadow-md rounded-lg hover:shadow-xl transition">
                <h3 className="font-semibold text-lg text-gray-700 mb-2">
                  Customized Solutions
                </h3>
                <p className="text-gray-600 text-sm">
                  At PhiJobs, we offer fully customized recruitment and staffing solutions tailored to meet the unique requirements of each client. Our team works closely with businesses to understand their culture, goals, and workforce needs, ensuring a perfect match for every position. We design flexible hiring strategies that can adapt to seasonal demands, project-based staffing, or long-term recruitment. By leveraging advanced technology and market insights, we streamline the hiring process while maintaining high-quality standards. Each solution is scalable, allowing companies of any size to benefit from our expertise. We also provide specialized support for executive searches, niche roles, and emerging talent, making sure no opportunity is missed. Our approach emphasizes efficiency, accuracy, and cost-effectiveness, reducing administrative burdens for HR teams.
                </p>
              </div>
              <div className="p-4 bg-white shadow-md rounded-lg hover:shadow-xl transition">
                <h3 className="font-semibold text-lg text-gray-700 mb-2">
                  Nationwide Presence
                </h3>
                <p className="text-gray-600 text-sm">
                  At PhiJobs, our nationwide presence ensures that we can serve businesses across every region of India efficiently. With strategically located offices and a strong network of recruitment specialists, we are able to tap into local talent pools while maintaining a consistent quality standard. This extensive reach allows us to quickly identify, attract, and deploy the right talent for your organization, whether it’s in metropolitan cities or emerging towns. We leverage our regional expertise to understand market trends, salary benchmarks, and candidate expectations, ensuring that clients receive optimal workforce solutions. Our nationwide operations also enable seamless coordination across multiple locations, supporting both small businesses and large enterprises with multi-city hiring requirements. By maintaining strong relationships with educational institutions, industry partners, and professional networks across the country, we provide access to a diverse and highly skilled talent pool.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="w-full border-gray-300 my-6" />

      {/* Contact Section */}
      <div className="flex flex-col items-center justify-center max-w-7xl mx-auto p-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full">

          {/* -------- Text Section -------- */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Us</h2>
            <p className="text-gray-600">
              📧 Email:{" "}
              <strong>
                <a href="mailto:contact@primehireinc.com">
                  contact@primehireinc.com
                </a>
              </strong>
            </p>
            <p className="text-gray-600">📞 Phone: +91 9161014555</p>
            <p className="text-gray-600 mt-2">
              🏢 Offices: HIG-1B, 1st floor, Chandra Vihar, Lakhanpur, Kanpur -
              208002 <br />
              D-41, C Block, Sector 59, Noida
            </p>
          </div>

          {/* -------- Image Section -------- */}
          <div className="flex justify-center">
            <img
              src={contactImg}
              alt="Contact Us"
              className="h-72 w-full object-cover rounded-2xl shadow-lg border border-gray-200"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Creator;
