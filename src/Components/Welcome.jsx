import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import WelcomeImg from '../assets/Welcome.jpg';
import { NavLink } from 'react-router';

const WelcomeSection = () => {
  return (
    <section className="bg-gradient-to-r from-black via-gray-900 to-red-900 text-white py-20 px-6 md:px-20 overflow-hidden">
      <motion.div
        className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Left - Image */}
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src={WelcomeImg}
            alt="Welcome"
            className="w-full max-w-md rounded-xl shadow-lg"
          />
        </motion.div>

        {/* Right - Content */}
        <motion.div
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-red-400 mb-6">
            Welcome to{' '}
            <span className="text-white">
              <TypeAnimation
                sequence={['DEMO', 2000, 'Your Dream Project', 2000]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </span>
          </h2>

          <p className="text-gray-300 mb-6 text-lg leading-relaxed">
            We create blazing-fast websites, modern dashboards, and intuitive app designs that help your business grow online.
          </p>

          <ul className="space-y-3 text-gray-200 list-disc pl-5 mb-8">
            <li>Interactive and Responsive Layouts</li>
            <li>Conversion-Oriented Design Approach</li>
            <li>Animations, SEO & Mobile Optimization</li>
            <li>Trusted by 18,000+ customers</li>
          </ul>

          <NavLink to="/book"><button className="px-8 py-3 bg-red-600 hover:bg-red-500 rounded-full shadow-md transition-all text-white font-semibold">
            Start Your Project
          </button></NavLink>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default WelcomeSection;
