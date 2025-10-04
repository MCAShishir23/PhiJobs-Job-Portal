import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Services Section */}
        <div>
          <h3 className="font-bold text-xl mb-4 border-b-2 border-blue-500 inline-block pb-1">
            Services
          </h3>
          <ul className="space-y-2 mt-4">
            <li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">Payroll Management</li>
            <li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">General Staffing</li>
            <li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">Permanent Hiring</li>
            <li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">IT Staffing</li>
            <li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">Executive Research</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="font-bold text-xl mb-4 border-b-2 border-blue-500 inline-block pb-1">
            Contact Us
          </h3>
          <div className="mt-4 space-y-2">
            <p>Email: <a href="mailto:contact@primehireinc.com" className="text-blue-400 hover:underline">contact@primehireinc.com</a></p>
            <p>Phone: <a href="tel:+919161014555" className="text-blue-400 hover:underline">+91 9161014555</a></p>
            <p>Address 1: HIG-1B, 1st floor, Chandra Vihar, Lakhanpur, Kanpur - 208002</p>
            <p>Address 2: D-41, C Block, Sector 59, Noida</p>
          </div>
        </div>

        {/* Legal Section */}
        <div>
          <h3 className="font-bold text-xl mb-4 border-b-2 border-blue-500 inline-block pb-1">
            Legal
          </h3>
          <ul className="space-y-2 mt-4">
            <li>
              <Link to="/PrivacyPolicy" className="text-blue-400 hover:underline transition-colors duration-300">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/TermsofService" className="text-blue-400 hover:underline transition-colors duration-300">Terms of Service</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-400 space-y-1">
        <p>© 2025 Prime Hire Inc. All rights reserved.</p>
        <p>
          Powered by <a href="https://www.linkedin.com/in/shishir-srivastava-9aa807271/" className="text-blue-400 hover:underline">Shishir Srivastava</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
