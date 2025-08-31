import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import coat from "../assets/nigeria-coat-of-arms.png";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // if scrolled more than 50px
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 justify-between flex transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-2" : "bg-white shadow-md py-6"
      }`}
    >
      <div className=" mx-auto px-6 flex flex-col ">
        {/* Logo / Brand */}
        <div className="flex items-center md:gap-8">
          <img
            className={`transition-all duration-300 ${
              scrolled ? "w-10 h-10" : "w-16 h-16"
            }`}
            src={coat}
            alt="Nigerian Coat of Arms"
          />
          <div className="mr-10 flex flex-col items-center">
            <p
              className={`font-bold transition-all duration-300 flex text-center ${
                scrolled ? "text-lg text-green-700" : "text-2xl text-green-600"
              }`}
            >
              FEDERAL MINISTRY OF EDUCATION
            </p>
            <p
            className={`font-bold transition-all duration-600 flex text-center ${
                scrolled ? "text-lg text-red-600 hidden" : "text-md text-red-600"
              }`}>Polytechnic Education & Allied Institutions Department</p>
              <div className="flex gap-2 justify-center  ">
                <Link to="/" className="text-gray-700 hover:text-blue-600">
                  Home |
                </Link>
                <Link to="/about" className="text-gray-700 hover:text-blue-600">
                  About |
                </Link>
                <Link to="/sponsors" className="text-gray-700 hover:text-blue-600">
                  Sponsors |
                </Link>
                <Link to="/contact" className="text-gray-700 hover:text-blue-600">
                  Contact
                </Link>
              </div>
          </div>
        </div>        
      </div>
    </nav>
  );
}
