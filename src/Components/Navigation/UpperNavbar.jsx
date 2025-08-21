import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiPhoneCall } from "react-icons/fi";
import {
  FaFacebookF,
  FaInstagram,
  FaGoogle,
  FaShoppingBag,
  FaWhatsapp,
} from "react-icons/fa";

export default function UpperNavbar() {
  return (
    <motion.div
      className="w-full bg-gradient-to-r from-[#1e1e2f] via-[#1a1a27] to-[#111113] text-gray-100 text-sm px-4 sm:px-6 lg:px-12 py-2 shadow-md z-50"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0">
        {/* Contact Info */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-200 font-extralight">
          <FiPhoneCall className="text-indigo-400" size={16} />
          <span className="tracking-wide">
            Let’s Talk: <span>+92 320 588 9434</span>
          </span>
        </div>

        {/* Promo Message */}
        <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-100 font-extralight">
          <FaShoppingBag size={14} className="text-indigo-500" />
          <span>
            Free shipping on all orders over{" "}
            <span className="text-indigo-400 font-semibold">$100</span>
          </span>
        </div>

        {/* Social Icons + Auth */}
        <div className="flex items-center gap-4 text-xs sm:text-sm">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer hover:scale-110 transition-transform"
          >
            <FaFacebookF size={16} className="text-[#4267B2]" />
          </a>

          <a
            href="https://instagram.com/wardrobexofficial"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer hover:scale-110 transition-transform"
          >
            <FaInstagram size={16} className="text-[#E1306C]" />
          </a>

          <a
            href="https://wa.me/923205889434"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer hover:scale-110 transition-transform"
          >
            <FaWhatsapp size={17} className="text-green-500" />
          </a>

          <a
            href="mailto:wardrobex@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer hover:scale-110 transition-transform"
          >
            <FaGoogle size={16} className="text-[#DB4437]" />
          </a>

          {/* Auth Buttons */}
          <Link
            to="/login"
            className="bg-gradient-to-r from-gray-800 to-gray-600 text-white px-4 py-[6px] rounded-full font-medium shadow hover:opacity-90 transition"
          >
            Login
          </Link>
          <Link 
            to="/Signup"
            className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white px-4 py-[6px] rounded-full font-medium shadow hover:opacity-90 transition"
          >
            Signup
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
