import React, { useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { label: "Home", href: "#" },
  { label: "News", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Contact Us", href: "#" },
  { label: "Trending Posts", href: "#" },
  { label: "Terms and Conditions", href: "#" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full border-b border-gray-200 bg-white">
      {/* Upper Navbar */}
      <div className="flex items-center justify-between md:px-32 px-6 py-5">
        {/* Mobile: Hamburger on left */}
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="md:hidden flex items-center justify-center p-2 rounded hover:bg-gray-100"
        >
          <FiMenu size={20} />
        </button>

        {/* Left icons for md+ */}
        <div className="hidden md:flex items-center gap-4">
          <FiSearch size={18} className="cursor-pointer" />
          <FiMenu size={18} className="cursor-pointer" />
        </div>

        {/* Logo + Tagline (always centered visually) */}
        <div className="text-center md:ml-20 ml-0"> 
          <h1 className="text-3xl md:text-6xl font-light tracking-tight uppercase">
            Zenith<span className="font-extrabold">Craft</span>
          </h1> 
          <p className="text-[10px]  md:text-xs tracking-widest text-gray-500 mt-1">
            MULTIPURPOSE MAGAZINE AND BLOG THEME
          </p>
          </div>

        {/* Right social icons (hidden on small screens) */}
        <div className="hidden md:flex items-center gap-4">
          <FaFacebookF size={16} className="cursor-pointer hover:text-blue-600" />
          <FaTwitter size={16} className="cursor-pointer hover:text-sky-500" />
          <FaInstagram size={16} className="cursor-pointer hover:text-pink-500" />
          <FaYoutube size={16} className="cursor-pointer hover:text-red-600" />
        </div>
      </div>

      {/* Lower Navbar - desktop only */}
      <nav className="hidden md:flex items-center justify-center gap-10 border-t border-gray-100 py-3 text-sm uppercase tracking-wide">
        {navItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={item.label === "Home" ? "text-pink-600 font-semibold" : "hover:text-pink-600"}
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* MOBILE SLIDE-OUT MENU */}
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-opacity ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
        onClick={() => setOpen(false)}
        style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-[80%] max-w-xs bg-white shadow-xl transform transition-transform ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile menu"
      >
        <div className="flex items-center justify-between px-4 py-4 border-b">
          <div>
            <h2 className="text-lg font-semibold">Menu</h2>
          </div>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="p-2 rounded hover:bg-gray-100"
          >
            <FiX size={20} />
          </button>
        </div>

        <div className="px-4 py-6">
          {/* nav items */}
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium uppercase tracking-wide py-2 hover:text-pink-600"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* social icons below items */}
          <div className="mt-8 border-t pt-6">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Follow us</p>
            <div className="flex items-center gap-4">
              <a href="#" className="p-2 rounded hover:bg-gray-100" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="#" className="p-2 rounded hover:bg-gray-100" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className="p-2 rounded hover:bg-gray-100" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className="p-2 rounded hover:bg-gray-100" aria-label="Youtube">
                <FaYoutube />
              </a>
              <a href="#" className="p-2 rounded hover:bg-gray-100" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        {/* small footer inside drawer */}
        <div className="mt-auto px-4 py-4 border-t text-xs text-gray-400">
          © {new Date().getFullYear()} ZenithCraft
        </div>
      </aside>
    </header>
  );
};

export default Navbar;
