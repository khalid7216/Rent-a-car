'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function SearchBar() {
  const [location, setLocation] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [dropoffDate, setDropoffDate] = useState('');

  return (
    <section className="relative z-20 -mt-10 md:-mt-16">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#1A1A1A] p-6 md:p-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-end">
            <div className="md:col-span-4">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#F5F0E8]/40 mb-3">
                Pickup Location
              </label>
              <input
                type="text"
                placeholder="City, airport, or address"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent border-b border-[#F5F0E8]/20 pb-3 text-[#F5F0E8] text-sm placeholder:text-[#F5F0E8]/30 focus:outline-none focus:border-[#2563EB] transition-colors duration-300"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#F5F0E8]/40 mb-3">
                Pickup Date
              </label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full bg-transparent border-b border-[#F5F0E8]/20 pb-3 text-[#F5F0E8] text-sm focus:outline-none focus:border-[#2563EB] transition-colors duration-300 [color-scheme:dark]"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-[10px] tracking-[0.2em] uppercase text-[#F5F0E8]/40 mb-3">
                Drop-off Date
              </label>
              <input
                type="date"
                value={dropoffDate}
                onChange={(e) => setDropoffDate(e.target.value)}
                className="w-full bg-transparent border-b border-[#F5F0E8]/20 pb-3 text-[#F5F0E8] text-sm focus:outline-none focus:border-[#2563EB] transition-colors duration-300 [color-scheme:dark]"
              />
            </div>

            <div className="md:col-span-2">
              <Link
                href={`/cars${location ? `?location=${encodeURIComponent(location)}` : ''}`}
                className="block w-full px-6 py-4 text-sm font-medium text-center text-[#1A1A1A] bg-[#F5F0E8] hover:bg-[#2563EB] hover:text-[#F5F0E8] transition-all duration-300"
              >
                Search
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
