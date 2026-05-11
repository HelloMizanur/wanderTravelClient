import Link from "next/link";
import React from "react";
import { FaXTwitter, FaLinkedin, FaInstagram } from "react-icons/fa6";
const Footer = () => {
  return (
    <footer className="footer p-10 bg-[#0a0e14] text-gray-400 flex flex-col items-center">
      {/* Top Section: Logo & Tagline */}
      <div className="w-full max-w-7xl">
        <h2 className="text-4xl font-bold text-white mb-2">Wanderlast</h2>
        <p className="text-sm mb-10">
          Your gateway to extraordinary travel experiences around the world.
        </p>

        {/* Middle Section: Grid Links */}
        <div className="footer grid-cols-1 md:grid-cols-4 gap-8 w-full border-t border-gray-800 pt-10">
          {/* Newsletter Section */}
          <div>
            <span className="footer-title text-white opacity-100">
              NEWSLETTER
            </span>
            <p className="text-xs mb-4">
              Subscribe for exclusive travel deals and inspiration.
            </p>
            <div className="relative w-full max-w-xs">
              <input
                type="text"
                placeholder="Enter email"
                className="input input-bordered w-full bg-transparent border-gray-700 focus:border-white text-white pr-10"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-2">
            <span className="footer-title text-white opacity-100">
              QUICK LINKS
            </span>
            <Link href="/" className="link link-hover text-xs">
              Home
            </Link>
            <Link href="/destinations" className="link link-hover text-xs">
              Destinations
            </Link>
            <Link href="/bookings" className="link link-hover text-xs">
              My Bookings
            </Link>
            <Link href="/profile" className="link link-hover text-xs">
              My Profile
            </Link>
          </div>

          {/* Support Section */}
          <div className="flex flex-col gap-2">
            <span className="footer-title text-white opacity-100">SUPPORT</span>
            <a className="link link-hover text-xs">Help Center</a>
            <a className="link link-hover text-xs">Terms of Service</a>
            <a className="link link-hover text-xs">Privacy Policy</a>
          </div>

          {/* Contact Us Section */}
          <div className="flex flex-col gap-2">
            <span className="footer-title text-white opacity-100">
              CONTACT US
            </span>
            <p className="text-xs">788 901 1622</p>
            <p className="text-xs">info@wanderland.com</p>
          </div>
        </div>

        {/* Bottom Section: Copyright & Socials */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center mt-16 border-t border-gray-800 pt-6 gap-4">
          <p className="text-[10px]">© 2026 Wanderlust. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="hover:text-white transition-colors cursor-pointer">
              <FaXTwitter size={18} />
            </a>
            <a className="hover:text-white transition-colors cursor-pointer">
              <FaLinkedin size={18} />
            </a>
            <a className="hover:text-white transition-colors cursor-pointer">
              <FaInstagram size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
