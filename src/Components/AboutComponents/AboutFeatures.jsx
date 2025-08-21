import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import {
  Shirt,
  Sparkles,
  Truck,
  Undo2,
  Leaf,
  Headphones,
} from "lucide-react";

import "swiper/css";

const features = [
  {
    text: "Affordable & Trendy Styles",
    icon: <Shirt className="w-6 h-6 text-indigo-600" />,
  },
  {
    text: "Premium Fabric Quality",
    icon: <Sparkles className="w-6 h-6 text-purple-600" />,
  },
  {
    text: "Fast & Reliable Delivery",
    icon: <Truck className="w-6 h-6 text-pink-600" />,
  },
  {
    text: "Easy Return & Exchange",
    icon: <Undo2 className="w-6 h-6 text-yellow-500" />,
  },
  {
    text: "Eco-friendly Packaging",
    icon: <Leaf className="w-6 h-6 text-green-600" />,
  },
  {
    text: "24/7 Customer Support",
    icon: <Headphones className="w-6 h-6 text-blue-600" />,
  },
];

export default function AboutFeaturesSlider() {
  return (
    <section className="py-16 px-6 sm:px-12 md:px-20 bg-[#E9E9E9]">
      <h3 className="text-3xl sm:text-4xl font-bold text-center mb-10 bg-gradient-to-r from-purple-800 via-yellow-800 to-gray-600 bg-clip-text text-transparent">
        Why Choose WardrobeX?
      </h3>

      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 1500, disableOnInteraction: false }}
        spaceBetween={10}
        loop={true}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 1.5 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="max-w-5xl mx-auto"
      >
        {features.map((feature, index) => (
          <SwiperSlide key={index}>
            <div className="h-36 sm:h-40 md:h-35 flex flex-col items-center justify-center px-4 text-center bg-gray-100 rounded-xl shadow hover:shadow-md transition duration-300">
              <div className="mb-3">{feature.icon}</div>
              <p className="text-gray-800 font-medium text-sm sm:text-base">
                {feature.text}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
