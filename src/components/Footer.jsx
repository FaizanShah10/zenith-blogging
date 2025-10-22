import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 text-gray-700">
      {/* Upper Section */}
      <div className="max-w-8xl mx-auto px-6 md:px-38 py-10 grid md:grid-cols-3 gap-10">
        {/* Column 1: Brand Info */}
        <div>
          <h2 className="text-3xl font-light tracking-tight uppercase">
            Zenith<span className="font-extrabold">Craft</span>
          </h2>
          <p className="text-xs tracking-widest text-gray-500 mt-1">
            MULTIPURPOSE MAGAZINE AND BLOG THEME
          </p>
          <p className="text-sm text-gray-500 mt-4 leading-relaxed">
            Explore stories, updates, and trending insights curated from across
            the world. Designed for readers who love clean and elegant
            experiences.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-3 mt-6">
            <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-blue-600 hover:text-white transition">
              <FaFacebookF size={16} />
            </div>
            <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-sky-500 hover:text-white transition">
              <FaTwitter size={16} />
            </div>
            <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-pink-500 hover:text-white transition">
              <FaInstagram size={16} />
            </div>
            <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-red-600 hover:text-white transition">
              <FaYoutube size={16} />
            </div>
            <div className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-300 hover:bg-blue-700 hover:text-white transition">
              <FaLinkedin size={16} />
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-lg font-semibold uppercase mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>
              <a href="#" className="hover:text-pink-600 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-600 transition">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-600 transition">
                Contact
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-600 transition">
                Trending Posts
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-pink-600 transition">
                Terms & Conditions
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Newsletter */}
        <div>
          <h3 className="text-lg font-semibold uppercase mb-4">Newsletter</h3>
          <p className="text-sm text-gray-500 mb-4">
            Subscribe to our newsletter for latest posts and exclusive content.
          </p>
          <form className="flex flex-col sm:flex-row items-center gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full sm:flex-1 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
            <button
              type="submit"
              className="px-5 py-2 bg-pink-600 text-white text-sm rounded-md hover:bg-pink-700 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-100 text-center py-4 text-xs text-gray-500">
        © {new Date().getFullYear()} ZenithCraft — All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
