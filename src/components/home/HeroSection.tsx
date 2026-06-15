'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative bg-[#F5F0E8]">
      <div className="relative min-h-[85vh] overflow-hidden">
        <div className="absolute left-0 top-0 w-[55%] h-full">
          <img
            src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1400&q=90"
            alt="Luxury sports car"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#F5F0E8]" />
        </div>

        <div className="relative z-10 ml-auto w-[50%] min-h-[85vh] flex flex-col justify-center px-12 py-24">
          <motion.p
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-xs tracking-[0.3em] text-gray-400 mb-6"
          >
            PREMIUM FLEET &bull; EST. 2020
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
            className="text-5xl lg:text-7xl font-black leading-none mb-4 text-[#1A1A1A]"
          >
            Drive the<br />
            <span className="text-[#2563EB]">Extraordinary</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
            className="text-gray-600 text-lg mb-10 max-w-md leading-relaxed"
          >
            From executive sedans to exotic supercars — experience the road like never before with our hand-selected collection.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
            className="flex items-center gap-6"
          >
            <Link
              href="/cars"
              className="bg-[#1A1A1A] text-white px-8 py-4 text-sm font-medium hover:bg-[#2563EB] transition-colors duration-300"
            >
              Explore Fleet
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-[#1A1A1A]/60 underline underline-offset-4 hover:text-[#1A1A1A] transition-colors duration-300"
            >
              Our Story
            </Link>
          </motion.div>

          <div className="absolute bottom-10 right-8 bg-white border border-black/8 p-5 w-44 shadow-sm">
            <p className="text-4xl font-black text-[#1A1A1A]">4.9</p>
            <p className="text-xs text-gray-400 mt-1">Average Rating</p>
            <p className="text-xs text-gray-400">Across 2,000+ Rentals</p>
          </div>
        </div>
      </div>

      <div className="bg-[#1A1A1A] py-6 px-12">
        <div className="grid grid-cols-4 gap-6 items-end max-w-6xl mx-auto">
          <div>
            <label className="text-[10px] tracking-widest text-gray-400 uppercase">Pickup Location</label>
            <input
              type="text"
              placeholder="City, airport, or address"
              className="w-full bg-transparent border-b border-gray-600 text-white py-2 text-sm outline-none mt-2 placeholder:text-gray-500 focus:border-[#2563EB] transition-colors"
            />
          </div>
          <div>
            <label className="text-[10px] tracking-widest text-gray-400 uppercase">Pickup Date</label>
            <input
              type="date"
              className="w-full bg-transparent border-b border-gray-600 text-white py-2 text-sm outline-none mt-2 focus:border-[#2563EB] transition-colors [color-scheme:dark]"
            />
          </div>
          <div>
            <label className="text-[10px] tracking-widest text-gray-400 uppercase">Drop-off Date</label>
            <input
              type="date"
              className="w-full bg-transparent border-b border-gray-600 text-white py-2 text-sm outline-none mt-2 focus:border-[#2563EB] transition-colors [color-scheme:dark]"
            />
          </div>
          <Link
            href="/cars"
            className="bg-white text-black py-3 px-8 text-sm font-medium text-center hover:bg-[#2563EB] hover:text-white transition-colors duration-300 block"
          >
            Search
          </Link>
        </div>
      </div>
    </section>
  );
}
