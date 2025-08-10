import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin } from 'lucide-react';

const BookNow = () => {
  return (
    <section className="relative bg-gradient-to-b from-black via-gray-900 to-red-950 text-white min-h-screen py-24 px-6 md:px-20 overflow-hidden">
      {/* Glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-500/20 rounded-full blur-3xl animate-pulse -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-700/20 rounded-full blur-2xl animate-pulse -z-10" />

      {/* Header */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-bold text-red-500 mb-4">Book Your Spot Now</h1>
        <p className="text-gray-300 text-lg">
          Secure your place for events, services, or consultations with ease.
        </p>
      </motion.div>

      {/* Form Section */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 bg-white/5 backdrop-blur-md border border-gray-700 rounded-2xl p-8 shadow-2xl">
        {/* Info */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-semibold text-red-400 mb-2">Why Book With Us?</h2>
            <p className="text-sm text-gray-300">
              We ensure top-tier experiences, whether you're planning a wedding, business event, or private session. Our expert team handles every detail.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <CalendarDays className="text-red-500 w-6 h-6" />
            <p className="text-sm text-gray-300">Flexible booking dates</p>
          </div>
          <div className="flex items-center gap-4">
            <Clock className="text-red-500 w-6 h-6" />
            <p className="text-sm text-gray-300">Quick confirmations</p>
          </div>
          <div className="flex items-center gap-4">
            <MapPin className="text-red-500 w-6 h-6" />
            <p className="text-sm text-gray-300">On-location or remote options</p>
          </div>
        </div>

        {/* Booking Form */}
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            alert('Your booking request has been submitted!');
          }}
        >
          <div>
            <label htmlFor="name" className="text-sm font-medium">Full Name</label>
            <input
              type="text"
              id="name"
              required
              placeholder="John Doe"
              className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500"
            />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <input
              type="email"
              id="email"
              required
              placeholder="you@example.com"
              className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-red-500"
            />
          </div>
          <div>
            <label htmlFor="service" className="text-sm font-medium">Service Type</label>
            <select
              id="service"
              required
              className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-md text-white"
            >
              <option value="">-- Select --</option>
              <option>Wedding</option>
              <option>Corporate Event</option>
              <option>Birthday</option>
              <option>Photoshoot</option>
              <option>Custom Booking</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Date</label>
              <input
                type="date"
                required
                className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-md text-white"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Time</label>
              <input
                type="time"
                required
                className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-md text-white"
              />
            </div>
          </div>
          <div>
            <label htmlFor="notes" className="text-sm font-medium">Special Requests</label>
            <textarea
              id="notes"
              rows="4"
              className="w-full px-4 py-3 bg-black/30 border border-gray-600 rounded-md text-white placeholder-gray-400"
              placeholder="Tell us more about your requirements..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-400 hover:to-red-400 text-white font-bold py-3 px-6 rounded-full transition-all duration-300"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </section>
  );
};

export default BookNow;
