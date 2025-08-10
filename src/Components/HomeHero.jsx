import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from '../assets/hero.png';
import Hero1 from '../assets/hero1.jpg';
import Hero2 from '../assets/hero2.jpg';
import Hero3 from '../assets/hero3.jpg';
import { NavLink } from 'react-router';

const images = [Hero1, Hero2, Hero3];
const titles = ['Websites', 'App Designs', 'Dashboards'];

const HomeHero = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="relative min-h-[500px] md:min-h-[500px] flex flex-col md:flex-row items-center justify-between overflow-hidden px-6 md:px-20 md:py-12  mt-20"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${Hero})` }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0"></div>

      {/* Left Text Section */}
      <motion.div
        className="z-20 max-w-xl text-white"
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="text-red-600 text-xl font-semibold mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          18,000+ TRUST CUSTOMERS
        </motion.div>
        <h1 className="text-5xl font-bold leading-tight mb-4">
          Discover Your Dream{' '}
          <AnimatePresence mode="wait">
            <motion.span
              key={titles[current]}
              className="text-red-500 inline-block"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.4 }}
            >
              {titles[current]}
            </motion.span>
          </AnimatePresence>
        </h1>
        <p className="text-gray-200 text-lg mb-6">
          Modern, responsive real estate template designed to showcase properties elegantly and attract potential buyers effortlessly.
        </p>
        <motion.div
          className="flex gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
         <NavLink to="feature"> <button className="bg-gray-900 text-white px-6 py-3 rounded-full text-lg hover:scale-105 transition-transform">
            Explore
          </button></NavLink>
          <NavLink to="/demos">
          <button className="relative border-2 border-red-500 text-red-500 px-6 py-3 rounded-full text-lg hover:bg-red-100 transition-all duration-500 ease-in-out transform">
            Demos
          </button></NavLink>
        </motion.div>
      </motion.div>

      {/* Right Image Carousel */}
      <div className="relative w-[500px] h-[350px] mt-10 md:mt-0 hidden md:block z-20">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[current]}
            src={images[current]}
            alt={titles[current]}
            className="absolute w-full h-full object-cover rounded-xl shadow-lg"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.6 }}
          />
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default HomeHero;
