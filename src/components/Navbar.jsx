import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import coat from "../assets/nigeria-coat-of-arms.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Sponsors", path: "/sponsors" },
    { name: "Contact", path: "/contact" },
  ];

  const linkClass = (path) =>
    location.pathname === path
      ? "text-green-700 font-semibold"
      : "text-slate-700 hover:text-green-600";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg py-2"
            : "bg-white py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* LEFT */}
            <div className="flex items-center gap-3">
              <img
                src={coat}
                alt="Nigeria Coat of Arms"
                className={`transition-all duration-500 object-contain ${
                  scrolled
                    ? "w-10 h-10 md:w-12 md:h-12"
                    : "w-14 h-14 md:w-16 md:h-16"
                }`}
              />

              <div className="flex flex-col md:flex-row md:items-center md:gap-4">
                <h1
                  className={`font-bold leading-tight transition-all duration-500 text-center ${
                    scrolled
                      ? "text-sm md:text-lg text-green-700"
                      : "text-sm md:text-xl text-green-700"
                  }`}
                >
                  FEDERAL MINISTRY OF EDUCATION
                </h1>

                <p
                  className={` md:block text-red-600 transition-all duration-500 text-center ${
                    scrolled ? "text-xs" : "text-sm"
                  }`}
                >
                  Polytechnic Education & Allied Institutions Department
                </p>
              </div>
            </div>

            {/* DESKTOP MENU */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`${linkClass(
                    link.path
                  )} transition-all duration-300 relative group`}
                >
                  {link.name}

                  <span
                    className={`absolute left-0 -bottom-2 h-[2px] bg-green-600 transition-all duration-300 ${
                      location.pathname === link.path
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* MOBILE BUTTON */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-green-700 text-2xl pl-4 focus:outline-none"
            >
              {mobileOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white border-t border-slate-100 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-6 py-4 border-b border-slate-100 transition ${
                  location.pathname === link.path
                    ? "bg-green-50 text-green-700 font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* SPACER */}
      <div className="h-24 md:h-28" />
    </>
  );
}