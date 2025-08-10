import React from 'react';
import { motion } from 'framer-motion';
import { Star, Rocket, Shield, ThumbsUp } from 'lucide-react';

const testimonials = [
  {
    name: 'Aarav Mehta',
    position: 'Event Organizer',
    content: 'Truly outstanding! The team understood our needs perfectly. The website they built brought us massive traffic.',
  },
  {
    name: 'Nisha Sharma',
    position: 'Wedding Planner',
    content: 'Visually stunning and perfectly responsive! This platform is a game-changer for showcasing services.',
  },
  {
    name: 'Rohan Patel',
    position: 'Photographer',
    content: 'Simple booking process and amazing support. Clients find it easy to reach out to me!',
  },
  {
    name: 'Simran Kaur',
    position: 'Small Business Owner',
    content: 'Very professional and creative designs. My site looks premium thanks to their work.',
  },
  {
    name: 'Devansh Rao',
    position: 'Restaurant Manager',
    content: 'The menu and event booking sections are flawless. Easy to manage, great to look at.',
  },
];

const DemoPage = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-red-950 text-white py-24 px-6 md:px-20">
      {/* Hero Intro */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h1 className="text-5xl font-bold text-red-500 mb-4">Live Demo & Feedback</h1>
        <p className="text-gray-300 text-lg">
          Explore what we offer and hear from people who've already used our platform.
        </p>
      </motion.div>

      {/* Features */}
      <motion.div
        className="grid md:grid-cols-4 sm:grid-cols-2 gap-8 mb-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
      >
        {[
          { icon: <Rocket />, title: 'Fast Deployment', desc: 'Launch your digital space in no time.' },
          { icon: <Star />, title: 'Premium Design', desc: 'Eye-catching UI that users love.' },
          { icon: <Shield />, title: 'Secure & Stable', desc: 'We use best practices for data safety.' },
          { icon: <ThumbsUp />, title: 'User Friendly', desc: 'Easy for anyone to use and manage.' },
        ].map((feature, index) => (
          <motion.div
            key={index}
            className="bg-white/5 p-6 rounded-xl border border-gray-700 hover:shadow-xl transition-all"
            whileHover={{ scale: 1.05 }}
          >
            <div className="text-red-500 mb-4">{feature.icon}</div>
            <h4 className="text-xl font-semibold text-red-400 mb-2">{feature.title}</h4>
            <p className="text-sm text-gray-300">{feature.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Testimonials */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-center text-red-500 mb-10">What People Say</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className="bg-white/5 border border-gray-700 p-6 rounded-2xl shadow-xl"
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-sm text-gray-300 mb-4">"{t.content}"</p>
              <h4 className="text-lg font-semibold text-red-400">{t.name}</h4>
              <span className="text-sm text-gray-400">{t.position}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default DemoPage;
