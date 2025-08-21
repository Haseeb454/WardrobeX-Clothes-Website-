import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaInstagram, FaWhatsapp, FaFacebook, FaGoogle } from "react-icons/fa";

const Footer = () => {
  const navigate = useNavigate();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-to-tr from-[#160729] via-[#1a1a1a] to-[#0b212f] backdrop-blur-md text-gray-300 py-4 px-4 sm:px-6 md:px-12 lg:px-20 shadow-inner border-t border-gray-800 rounded-t-2xl">
      <div className="max-w-7xl mx-auto flex flex-col items-center space-y-4">
        
        {/* Logo */}
        <div
          onClick={() => {
            handleScrollToTop();
            navigate("/");
          }}
          className="cursor-pointer"
        >
          <img
            src="/Logo.png"
            alt="WardrobeX Logo"
            className="h-14 sm:h-16 w-auto object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Links */}
        <nav className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm sm:text-base font-medium text-center">
          <NavLink to="/shop" className="hover:text-white transition duration-200">
            Shop
          </NavLink>
          <NavLink to="/about" className="hover:text-white transition duration-200">
            About
          </NavLink>
          <NavLink to="/contact" className="hover:text-white transition duration-200">
            Contact
          </NavLink>
        </nav>

        {/* Social Icons */}
        <div className="flex gap-4 text-base text-gray-400">
          <a
            href="https://instagram.com/wardrobex"
            target="_blank"
            rel="noreferrer"
            className="text-pink-600 transition duration-300"
          >
            <FaInstagram />
          </a>
          <a
            href="https://wa.me/923123456789"
            target="_blank"
            rel="noreferrer"
            className="text-green-500 transition duration-300"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://facebook.com/wardrobex"
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 transition duration-300"
          >
            <FaFacebook />
          </a>
          <a
            href="mailto:support@wardrobex.com"
            className="text-red-400 transition duration-300"
          >
            <FaGoogle />
          </a>
        </div>
        <hr className="text-gray-700 w-[100%]"></hr>
        {/* Footer Note */}
        <p className="text-[11px] sm:text-xs text-gray-500 text-center pt-2">
          &copy; {new Date().getFullYear()} <span className="text-white">WardrobeX</span> — Style that Speaks, Comfort that Stays
        </p>
      </div>
    </footer>
  );
};

export default Footer;
