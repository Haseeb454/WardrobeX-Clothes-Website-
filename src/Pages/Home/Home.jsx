import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import Shop from "../Shop/Shop";
import About from "../About/About";
import Contact from "../Contact/Contact";
import Footer from "../../Components/Footer";
import Hero from "../Hero.jsx/Hero";

export default function HomeSection() {
  return (
   <>
      <section
      className="relative min-h-screen -mt-16 flex items-center justify-end overflow-hidden"
    >
      {/* Background Image Layer */}
      <div
        className="absolute inset-0 bg-no-repeat bg-cover bg-center sm:bg-top z-0"
        style={{
          backgroundImage: "url('/Backgroundimg.jpg')",
        }}
      ></div>

      {/* Content Layer */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 text-black px-4 sm:px-8 md:px-12 lg:px-20 xl:px-28 max-w-xl w-full py-10"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold leading-snug sm:leading-tight mb-6 font-sans bg-gradient-to-r from-pink-600 via-gray-600 to-blue-600 text-transparent bg-clip-text">
          Fashion That Moves With You
        </h1>

        <p className="text-gray-600 text-base sm:text-lg md:text-[15px] mb-10">
          Discover timeless collections crafted for Men, Women & Kids.<br />
          Affordable fashion. Exceptional quality.
        </p>

        <NavLink
          to="/shop"
          className="inline-block bg-gradient-to-r from-gray-800 to-pink-700 text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition duration-300 relative bottom-3"
        >
          Explore Collection
        </NavLink>
      </motion.div>
    </section>
    <Hero/>
    <Shop/>
    <About/>
    <Contact/>
    <Footer/>
   </>
  );
}
