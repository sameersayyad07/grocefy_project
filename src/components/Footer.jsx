import React from "react";
import { FaEnvelope, FaPhone, FaInstagram, FaFacebook, FaWhatsapp, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-800 py-8 mt-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">

        
        <div>
          <h1 className="text-2xl font-bold text-black">
            Gr<span className="text-orange-500">o</span>cify
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Bred for a high content of beneficial substances.<br />
            Our products are all fresh and healthy.
          </p>
          <p className="mt-4 text-sm text-gray-500">2025 © All Rights Reserved</p>
        </div>

      
        <div>
          <h2 className="font-semibold mb-3">Contact Us</h2>
          <p className="flex items-center justify-center md:justify-start gap-2 text-gray-700">
            <FaEnvelope /> <a href="mailto:contact@grocify.com" className="hover:text-orange-500">contact@grocify.com</a>
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 mt-2 text-gray-700">
            <FaPhone /> <a href="tel:+1234567890" className="hover:text-orange-500">+1 (234) 567-890</a>
          </p>
        </div>

      
        <div>
          <h2 className="font-semibold mb-3">Follow Us</h2>
          <div className="flex justify-center md:justify-start gap-5 text-2xl text-gray-700">
            <a href="https://www.instagram.com" target="_blank"  className="hover:text-orange-500"><FaInstagram /></a>
            <a href="https://www.facebook.com" target="_blank" className="hover:text-orange-500"><FaFacebook /></a>
            <a href="https://www.whatsapp.com" target="_blank"  className="hover:text-orange-500"><FaWhatsapp /></a>
            <a href="https://www.linkedin.com" target="_blank" className="hover:text-orange-500"><FaLinkedin /></a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
