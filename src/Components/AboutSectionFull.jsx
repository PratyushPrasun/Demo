import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Team1 from '../assets/team1.jpg';
import Team2 from '../assets/team3.jpg';
import Team3 from '../assets/team2.jpg';

const teamMembers = [
  {
    name: 'Riya Sharma',
    role: 'UI/UX Designer',
    experience: '5+ Years Experience',
    bio: 'Leads the design strategy ensuring seamless and accessible digital journeys across all platforms.',
    image: Team1,
  },
  {
    name: 'Aman Patel',
    role: 'Frontend Developer',
    experience: '4+ Years Experience',
    bio: 'Creates modern, performant UIs using React, TailwindCSS, and animation libraries.',
    image: Team2,
  },
  {
    name: 'Sneha Verma',
    role: 'Project Manager',
    experience: '6+ Years Experience',
    bio: 'Coordinates cross-functional teams, ensuring timely delivery and stakeholder satisfaction.',
    image: Team3,
  },
];

const AboutSectionFull = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const modalRef = useRef();

  const handleClickOutside = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setSelectedImage(null);
    }
  };

  useEffect(() => {
    if (selectedImage) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectedImage]);

  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-red-950 text-white py-28 px-6 md:px-28 overflow-hidden">
      {/* Animated Background Glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-500 opacity-30 rounded-full blur-3xl animate-pulse -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-700 opacity-20 rounded-full blur-2xl animate-pulse -z-10" />

      {/* Header */}
      <motion.div
        className="max-w-6xl mx-auto text-center mb-24"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-5xl md:text-6xl font-extrabold text-red-500 mb-6">
          About <span className="text-white">DEMO</span>
        </h2>
        <div className="w-24 h-1 mx-auto bg-gradient-to-r from-red-500 to-pink-500 rounded-full mb-8" />
        <p className="text-gray-300 text-xl leading-relaxed max-w-3xl mx-auto">
          DEMO is a full-stack creative agency building modern, immersive, and scalable digital products for startups and enterprises.
        </p>
        <p className="text-gray-400 text-lg mt-6 max-w-4xl mx-auto">
          We blend design with development to build impactful solutions. Whether it’s a landing page, SaaS dashboard, mobile app, or enterprise tool – we shape ideas into real, functional, and aesthetic products.
        </p>
        <p className="text-gray-500 text-base mt-4 max-w-4xl mx-auto">
          Our mission is to empower clients through digital excellence. With experience in design systems, component architecture, micro animations, and user testing – we’re built for results.
        </p>
      </motion.div>

      {/* Team Grid */}
      <div className="grid md:grid-cols-3 gap-12 max-w-7xl mx-auto">
        {teamMembers.map((member, idx) => (
          <motion.div
            key={idx}
            className="relative group bg-white/10 backdrop-blur-md border border-gray-600 p-8 rounded-2xl shadow-2xl text-center hover:scale-105 transition-transform duration-300"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Glowing Gradient Ring on hover */}
            <div className="absolute inset-0 border-2 border-transparent rounded-2xl group-hover:border-red-500 group-hover:shadow-red-500/30 group-hover:shadow-xl transition-all duration-500 z-0" />

            <img
              src={member.image}
              alt={member.name}
              onClick={() => setSelectedImage(member.image)}
              className="w-28 h-28 mx-auto rounded-full object-cover border-4 border-red-500 shadow-lg mb-4 cursor-pointer relative z-10 "
            />
            <h3 className="text-2xl font-semibold relative z-10">{member.name}</h3>
            <p className="text-red-400 uppercase tracking-wide font-medium text-sm mb-1 z-10">{member.role}</p>
            <p className="text-gray-400 text-sm z-10">{member.experience}</p>
            <p className="text-gray-300 mt-3 text-sm z-10">{member.bio}</p>
          </motion.div>
        ))}
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 z-40" onClick={() => setSelectedImage(null)}></div>
            <motion.div
              ref={modalRef}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="w-full h-full max-w-6xl max-h-[90vh] overflow-hidden rounded-xl"
            >
              <img
                src={selectedImage}
                alt="Team Member Full View"
                className="w-full h-full object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default AboutSectionFull;
