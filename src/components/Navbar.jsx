"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname(); // Bortoman URL path janar jonno

  // Nav links data
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Destinations", href: "/destinations" },
    { name: "My Bookings", href: "/bookings" },
    { name: "Admin", href: "/admin" },
  ];

  return (
    <div className="navbar bg-base-100 border-b border-gray-200 px-4 sm:px-8 sticky top-0 z-50">
      {/* Mobile Menu */}
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 font-medium"
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={
                    pathname === link.href ? "text-primary font-bold" : ""
                  }
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-1 font-medium text-gray-700">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`relative hover:text-blue-600 transition-all ${
                    pathname === link.href
                      ? "text-blue-700 font-bold after:content-[''] after:absolute after:bottom-0 after:left-3 after:right-3 after:h-[2px] after:bg-blue-700"
                      : ""
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Logo (Center) */}
      <div className="navbar-center">
        <Link
          href="/"
          className="text-2xl font-bold text-blue-700 tracking-tight"
        >
          Wanderlust
        </Link>
      </div>

      {/* Right Side */}
      <div className="navbar-end gap-2">
        <div className="hidden md:flex items-center gap-1 px-3 cursor-pointer hover:bg-gray-50 py-2 rounded-lg transition-all border border-transparent hover:border-gray-200">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
            />
          </svg>
          <span className="font-medium text-gray-800">Profile</span>
        </div>

        <Link
          href="/signup"
          className="btn btn-primary btn-sm normal-case font-semibold px-5 text-white"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
