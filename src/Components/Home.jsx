import React from 'react'
import HomeHero from './HomeHero'
import WelcomeSection from './Welcome'
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { Users, Code2, Globe2 } from 'lucide-react';

const Home = () => {
  return (
    <div>
      <HomeHero/>
      <WelcomeSection/>
      <section className="bg-black/30 backdrop-blur-md border-y border-gray-700 py-20 px-6 md:px-20 text-white">
      <motion.div
        className="max-w-5xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl font-bold mb-4 text-red-500">About Us</h2>
        <p className="text-gray-300 text-lg mb-8">
          At <span className="text-white font-semibold">DEMO</span>, we craft digital experiences that combine creativity and functionality.
          Our team of designers and developers bring your ideas to life through modern UI, smooth animations, and clean code.
        </p>
      </motion.div>

      {/* Subsections */}
      <div className="mt-10 grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {/* Mission */}
        <motion.div
          className="bg-black/40 backdrop-blur-lg p-6 rounded-xl shadow-md border border-gray-700"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Users className="w-10 h-10 text-red-500 mb-4" />
          <h3 className="text-2xl font-semibold mb-2 text-white">Our Mission</h3>
          <p className="text-gray-400">
            Empower businesses with stunning, responsive, and high-performing digital products that engage and convert users.
          </p>
        </motion.div>

        {/* Vision */}
        <motion.div
          className="bg-black/40 backdrop-blur-lg p-6 rounded-xl shadow-md border border-gray-700"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Globe2 className="w-10 h-10 text-red-500 mb-4" />
          <h3 className="text-2xl font-semibold mb-2 text-white">Our Vision</h3>
          <p className="text-gray-400">
            To become a global leader in delivering exceptional digital products that transform how users interact with the web.
          </p>
        </motion.div>

        {/* Values */}
        <motion.div
          className="bg-black/40 backdrop-blur-lg p-6 rounded-xl shadow-md border border-gray-700"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <Code2 className="w-10 h-10 text-red-500 mb-4" />
          <h3 className="text-2xl font-semibold mb-2 text-white">Our Values</h3>
          <p className="text-gray-400">
            Innovation, integrity, and a deep respect for design principles are what drive us to build top-notch solutions.
          </p>
        </motion.div>
      </div>

      {/* Read More Button */}
      <motion.div
        className="text-center mt-12"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
      >
        <NavLink
          to="/about"
          className="inline-block mt-4 px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-medium rounded-full transition-all duration-300"
        >
          Read More
        </NavLink>
      </motion.div>
    </section>
    </div>
  )
}

export default Home
