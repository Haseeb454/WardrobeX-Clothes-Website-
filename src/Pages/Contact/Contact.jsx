import React from "react";
import { FaInstagram, FaWhatsapp, FaFacebook, FaGoogle } from "react-icons/fa";

const Contact = () => {
  return (
    <section className="min-h-screen px-4 py-16 flex items-center justify-center relative bottom-10 ">
      <div className="w-full max-w-7xl bg-[#191924] backdrop-blur-xl shadow-3xl rounded-4xl px-6 sm:px-10 py-10 md:py-14 lg:px-14">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Contact Us
          </h2>
          <p className="text-gray-300 text-base md:text-lg">
            We'd love to hear from you!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form className="space-y-6">
            <div>
              <label className="text-sm text-gray-200 font-semibold mb-1 block">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 rounded-2xl bg-white/20 text-white border border-gray-500 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <div>
              <label className="text-sm text-gray-200 font-semibold mb-1 block">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full p-3 rounded-2xl bg-white/20 text-white border border-gray-500 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
              />
            </div>

            <div>
              <label className="text-sm text-gray-200 font-semibold mb-1 block">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Type your message here..."
                className="w-full p-3 rounded-lg bg-white/20 text-white border border-gray-500 placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white"
              ></textarea>
            </div>

            <div className="text-center">
              <button
                className="bg-white text-[#191924] px-8 py-3 rounded-full shadow-xl hover:bg-gray-100 duration-300 font-semibold"
              >
                Send Message
              </button>
            </div>
          </form>

          {/* Store Info */}
          <div className="flex flex-col justify-between space-y-8 text-white">
            <div>
              <h3 className="text-xl font-semibold mb-3">Store Details</h3>
              <p className="text-gray-300 mb-1">
                📧 Email: support@wardrobex.com
              </p>
              <p className="text-gray-300 mb-1">
                📞 Phone: +92 312 3456789
              </p>
              <p className="text-gray-300">📍 Lahore, Pakistan</p>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
              <div className="flex flex-wrap gap-4 text-2xl">
                <a
                  href="https://instagram.com/wardrobex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-pink-500 hover:scale-110 transition"
                >
                  <FaInstagram />
                </a>
                <a
                  href="https://wa.me/923123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-500 hover:scale-110 transition"
                >
                  <FaWhatsapp />
                </a>
                <a
                  href="https://facebook.com/wardrobex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-500 hover:scale-110 transition"
                >
                  <FaFacebook />
                </a>
                <a
                  href="mailto:support@wardrobex.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-red-500 hover:scale-110 transition"
                >
                  <FaGoogle />
                </a>
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-xl overflow-hidden border border-gray-600 shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13611.095136448437!2d74.34362020000001!3d31.5203691!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391905b60db4d5c5%3A0xe11f6d3aa962bd91!2sLahore%2C%20Pakistan!5e0!3m2!1sen!2s!4v1625486192115!5m2!1sen!2s"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="WardrobeX Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
