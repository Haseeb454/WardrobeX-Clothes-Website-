import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X, ShoppingCart } from "lucide-react";
import { useCart } from "../../Context/CartContext"; // ✅ Correct path & import

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { cartItems } = useCart(); // ✅ CartContext se data

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeInOut" },
    },
  };

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? "text-blue-200"
      : "text-white hover:text-indigo-400 transition-all text-medium font-light";

  return (
    <motion.nav
      className={`bg-gradient-to-r from-[#1f1f2f] via-[#15151d] to-[#0e0e10] shadow-md 
        mt-1 mx-auto transition-all duration-300 
        ${isOpen ? "w-full md:w-[85%] lg:w-[70%] xl:w-[65%] 2xl:w-[60%] rounded-none" : "w-[95%] sm:w-[90%] md:w-[85%] lg:w-[70%] xl:w-[65%] 2xl:w-[60%] rounded-full "}`}
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-15 ">
          
          {/* Desktop View */}
          <div className="hidden md:flex items-center justify-evenly w-full flex-wrap">
            <NavLink to="/" className={navLinkStyle}>HOME</NavLink>
            <NavLink to="/about" className={navLinkStyle}>ABOUT</NavLink>

            {/* Center Logo */}
            <NavLink to="/" className="mx-6 lg:mx-10">
              <img
                src="/Logo.png"
                alt="WardrobeX Logo"
                className="h-35 w-auto object-contain"
              />
            </NavLink>

            <NavLink to="/shop" className={navLinkStyle}>SHOP</NavLink>
            <NavLink to="/contact" className={navLinkStyle}>CONTACT</NavLink>

            {/* Cart Icon */}
            <NavLink to="/cart" className="relative text-white ml-4">
              <ShoppingCart size={22} />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                  {cartItems.length}
                </span>
              )}
            </NavLink>
          </div>

          {/* Mobile View Toggle */}
          <div className="md:hidden w-full flex items-center justify-between">
            <NavLink to="/">
              <img
                src="/Logo.png"
                alt="WardrobeX"
                className="h-14 w-auto object-cover"
              />
            </NavLink>
            <div className="flex items-center gap-4">
              {/* Mobile Cart Icon */}
              <NavLink to="/cart" className="relative text-white">
                <ShoppingCart size={22} />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                    {cartItems.length}
                  </span>
                )}
              </NavLink>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white focus:outline-none"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <motion.div
          className="md:hidden bg-gradient-to-b from-[#1f1f2f] via-[#15151d] to-[#0e0e10] px-4 py-6 flex flex-col items-center space-y-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <NavLink to="/" className={navLinkStyle} onClick={() => setIsOpen(false)}>Home</NavLink>
          <NavLink to="/about" className={navLinkStyle} onClick={() => setIsOpen(false)}>About</NavLink>
          <NavLink to="/shop" className={navLinkStyle} onClick={() => setIsOpen(false)}>Shop</NavLink>
          <NavLink to="/contact" className={navLinkStyle} onClick={() => setIsOpen(false)}>Contact</NavLink>
        </motion.div>
      )}
    </motion.nav>
  );
}
