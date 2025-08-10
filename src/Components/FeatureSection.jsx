import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Code, ShieldCheck, Smartphone, LayoutDashboard, Sparkles, CloudUpload } from 'lucide-react';


const features = [
  {
    icon: <Code className="w-10 h-10 text-red-500" />,
    title: 'Modern Codebase',
    desc: 'Built with latest frameworks and libraries like React, Tailwind CSS, and Framer Motion for speed, maintainability, and performance.',
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-red-500" />,
    title: 'Secure by Design',
    desc: 'Implements security-first architecture to safeguard user data and prevent common vulnerabilities.',
  },
  {
    icon: <Smartphone className="w-10 h-10 text-red-500" />,
    title: 'Fully Responsive',
    desc: 'Optimized for mobile, tablet, and desktop – ensuring seamless experience on every screen.',
  },
  {
    icon: <LayoutDashboard className="w-10 h-10 text-red-500" />,
    title: 'Custom Dashboards',
    desc: 'Designs rich UI dashboards tailored to client needs – including charts, tables, filters, and analytics widgets.',
  },
  {
    icon: <Sparkles className="w-10 h-10 text-red-500" />,
    title: 'UI/UX Excellence',
    desc: 'Pixel-perfect and accessible interfaces that prioritize usability, consistency, and delight.',
  },
  {
    icon: <CloudUpload className="w-10 h-10 text-red-500" />,
    title: 'Cloud Ready',
    desc: 'Apps built for deployment on AWS, Vercel, or Firebase – with optimized CI/CD and hosting strategies.',
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative dark:bg-gradient-to-b from-red-950 via-black to-gray-900 text-white py-24 px-6 md:px-20 overflow-hidden">

      {/* Header */}
      <motion.div
        className="text-center mb-20 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-red-500 mb-4">Our Features</h2>
        <p className="text-gray-300 text-lg">
          We craft products that are fast, secure, scalable and visually stunning. Explore what sets us apart.
        </p>
      </motion.div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="bg-white/10 backdrop-blur-sm border border-gray-600 p-8 rounded-2xl shadow-2xl hover:scale-105 transition-all duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15, duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-300 text-sm">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
