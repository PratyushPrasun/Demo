import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail } from 'lucide-react';

const ContactPage = () => {
  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-red-950 text-white py-24 px-6 md:px-20 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-500 opacity-20 rounded-full blur-3xl animate-pulse -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-700 opacity-20 rounded-full blur-2xl animate-pulse -z-10" />

      {/* Heading */}
      <motion.div
        className="text-center max-w-3xl mx-auto mb-16"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h1 className="text-5xl font-bold text-red-500 mb-4">Contact Us</h1>
        <p className="text-gray-300 text-lg">
          Have questions, ideas or want to work with us? Let’s talk.
        </p>
      </motion.div>

      {/* Contact Content */}
      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
        {/* Contact Info */}
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-start gap-4">
            <MapPin className="text-red-500 w-6 h-6 mt-1" />
            <div>
              <h4 className="text-xl font-semibold">Our Office</h4>
              <p className="text-gray-300 text-sm">
                123 Creative Street, Innovation Hub, Mumbai, MH 400001
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="text-red-500 w-6 h-6 mt-1" />
            <div>
              <h4 className="text-xl font-semibold">Phone</h4>
              <p className="text-gray-300 text-sm">+91 98765 43210</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Mail className="text-red-500 w-6 h-6 mt-1" />
            <div>
              <h4 className="text-xl font-semibold">Email</h4>
              <p className="text-gray-300 text-sm">support@demoagency.com</p>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-gray-700 shadow-xl space-y-6"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          onSubmit={(e) => {
            e.preventDefault();
            alert('Form submission can be handled here!');
          }}
        >
          <div>
            <label htmlFor="name" className="text-sm font-medium block mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              required
              className="w-full px-4 py-3 bg-black/20 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label htmlFor="email" className="text-sm font-medium block mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              required
              className="w-full px-4 py-3 bg-black/20 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="subject" className="text-sm font-medium block mb-1">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              required
              className="w-full px-4 py-3 bg-black/20 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="What is this about?"
            />
          </div>

          <div>
            <label htmlFor="message" className="text-sm font-medium block mb-1">
              Message
            </label>
            <textarea
              id="message"
              rows="5"
              required
              className="w-full px-4 py-3 bg-black/20 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-400 hover:to-red-400 text-white font-bold py-3 px-6 rounded-full transition-all duration-300"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactPage;
