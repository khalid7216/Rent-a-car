'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/cars', label: 'Browse' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5 bg-[#F5F0E8]/80 backdrop-blur-md border-b border-black/5">
        <div className="hidden md:flex gap-8 text-sm text-gray-600">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-[#1A1A1A] transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link href="/" className="text-base font-black tracking-tight text-[#1A1A1A]">
          RENT<span className="text-[#2563EB]">/</span>CAR
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link
            href="/cars"
            className="text-sm text-gray-600 hover:text-[#1A1A1A] transition-colors duration-300"
          >
            Sign In
          </Link>
          <Link
            href="/booking"
            className="bg-[#1A1A1A] text-white text-sm px-5 py-2.5 hover:bg-[#2563EB] transition-colors duration-300"
          >
            Book Now
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden relative z-10 w-8 h-8 flex flex-col items-center justify-center gap-1.5"
          aria-label="Toggle menu"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="w-5 h-[1.5px] bg-[#1A1A1A] block"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-5 h-[1.5px] bg-[#1A1A1A] block"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="w-5 h-[1.5px] bg-[#1A1A1A] block"
          />
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-[#F5F0E8] flex flex-col items-center justify-center gap-10 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-4xl font-bold tracking-tight text-[#1A1A1A] hover:text-[#2563EB] transition-colors"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Link
                href="/booking"
                onClick={() => setMenuOpen(false)}
                className="px-8 py-4 text-lg font-medium text-white bg-[#1A1A1A]"
              >
                Book a Car
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
