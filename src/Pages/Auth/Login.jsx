import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Footer from "../../Components/Footer";

export default function Login() {
  return (
    <>
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 rounded-3xl shadow-2xl bg-gradient-to-br from-[#1f1f3b] via-[#2c1a3e] to-[#1f1f3b] border border-[#2d2d4f]"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Welcome Back
        </h2>

        <form className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-[#151524] text-white border border-[#3b3b5c] rounded-3xl focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-[#151524] text-white border border-[#3b3b5c] rounded-3xl focus:outline-none focus:ring-2 focus:ring-violet-500 placeholder-gray-500"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-violet-800 via-fuchsia-800 to-pink-500 text-white font-semibold rounded-3xl hover:opacity-90 transition"
          >
            Log In
          </motion.button>
        </form>

        <p className="text-sm text-gray-400 mt-6 text-center">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-pink-400 font-medium hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
    <Footer/>
    </>
  );
}
