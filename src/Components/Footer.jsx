import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black/30 backdrop-blur-md border-t border-gray-700 text-white pt-12 pb-6 px-6 md:px-20 text-lg">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl font-bold text-red-500 mb-4">DEMO</h2>
          <p className="text-sm text-gray-400">
            We craft beautiful digital experiences that blend creativity with functionality.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><NavLink to="/" className="hover:text-red-400">Home</NavLink></li>
            <li><NavLink to="/about" className="hover:text-red-400">About</NavLink></li>
            <li><NavLink to="/feature" className="hover:text-red-400">Features</NavLink></li>
            <li><NavLink to="/contact" className="hover:text-red-400">Contact</NavLink></li>
            <li><NavLink to="/feature" className="hover:text-red-400">Feature</NavLink></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact</h3>
          <p className="text-sm text-gray-300">123 Creative Street, Mumbai, India</p>
          <p className="text-sm text-gray-300 mt-1">Email: support@demoagency.com</p>
          <p className="text-sm text-gray-300">Phone: +91 98765 43210</p>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a href="#" className="text-gray-300 hover:text-red-400"><Facebook /></a>
            <a href="#" className="text-gray-300 hover:text-red-400"><Twitter /></a>
            <a href="#" className="text-gray-300 hover:text-red-400"><Instagram /></a>
            <a href="#" className="text-gray-300 hover:text-red-400"><Linkedin /></a>
          </div>
        </div>
      </div>

      {/* Divider and Copyright */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} DEMO. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
