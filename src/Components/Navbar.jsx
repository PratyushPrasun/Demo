import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import Logo from '../assets/logo.png';     

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const drawerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeDrawer = () => setIsOpen(false);

  const navItems = [
    { path: '/', label: 'HOME' },
    { path: '/about', label: 'ABOUT' }, 
    { path: '/feature', label: 'FEATURES' }, 
    { path: '/demos', label: 'TESTIMONIALS' }, 
    { path: '/contact', label: 'CONTACT US' },
  ];

  return (
    <header data-aos="fade-down" className="fixed top-0 z-50 left-0 right-0">
      <div className="shadow-xl bg-black/30 backdrop-blur-md border-b border-gray-600">
        <div className="flex items-center justify-between px-4 md:px-8 py-3">
          <NavLink to="/" className="flex items-center space-x-2 text-white font-bold text-xl">
            <img src={Logo} alt="Logo" className="h-10 w-auto object-contain" />
            DEMO
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex space-x-8 items-center">
            {navItems.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                onClick={closeDrawer}
                className={({ isActive }) =>
                  `text-lg font-medium transition-all duration-300
                  ${isActive ? "text-red-600 underline underline-offset-4 scale-105" : "text-white"}
                  hover:text-red-600 hover:scale-105 hover:underline`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Button */}
          <div className="hidden lg:flex">
            <NavLink
              to="/book"
              className="px-5 py-2 rounded-full text-white font-semibold shadow-md bg-gradient-to-r from-red-600 to-red-400 hover:from-white hover:to-white hover:text-red-600 transition-all duration-300"
            >
              Book Now
            </NavLink>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white/90 focus:outline-none">
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          ref={drawerRef}
          data-aos="fade-down"
          className="absolute top-20 right-4 w-[75%] rounded-2xl bg-black/60 backdrop-blur-xl p-6 shadow-2xl flex flex-col items-center space-y-5 lg:hidden"
        >
          {navItems.map(({ path, label }) => (
            <NavLink
              key={path}
              to={path}
              onClick={closeDrawer}
              className={({ isActive }) =>
                `text-lg font-medium transition-all duration-300 
                ${isActive ? "text-red-600 underline scale-105" : "text-gray-200"}
                hover:text-red-600 hover:scale-105`
              }
            >
              {label}
            </NavLink>
          ))}

          <NavLink
            to="/book"
            onClick={closeDrawer}
            className="mt-4 px-6 py-2 w-full text-center rounded-full text-white font-semibold shadow-md bg-gradient-to-r from-red-600 to-red-400 hover:from-white hover:to-white hover:text-red-600 transition-all duration-300"
          >
            Book Your Event
          </NavLink>
        </div>
      )}
    </header>
  );
};

export default Navbar;
