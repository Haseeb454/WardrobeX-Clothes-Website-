import React from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate("/shop");
  };

  return (
    <>
      {/* Hero Section with Fixed Background */}
      <section
        className="min-h-screen bg-fixed bg-cover bg-center relative flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://static1.makeuseofimages.com/wordpress/wp-content/uploads/2011/11/free-clothing-online-thrift-store-featured.jpg')",
        }}
      >
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/40" />

        {/* Text Content */}
        <div className="relative z-10 text-center px-4 md:px-10 text-white max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            New Arrivals Just Dropped
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium mb-6">
            Flat{" "}
            <span className="text-pink-400 font-bold">30% OFF</span> on All
            Streetwear
          </p>
          <button
            onClick={handleShopNow}
            className="px-6 py-3 bg-gradient-to-r from-gray-600 to-pink-700 text-white rounded-full text-lg font-semibold shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
          >
            Shop Now
          </button>
        </div>
      </section>
    </>
  );
}
