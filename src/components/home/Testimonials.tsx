'use client';

import { motion } from 'framer-motion';
import { LuStar } from 'react-icons/lu';

const testimonials = [
  {
    quote: 'Rented the Aventador for a weekend getaway. The concierge delivered it to my hotel, explained every feature, and the return was just as seamless. Unforgettable experience.',
    author: 'James Mitchell',
    role: 'Business Executive',
    rating: 5,
  },
  {
    quote: 'I have rented from dozens of agencies worldwide. Nothing compares to the quality of service and the condition of their fleet. The Model S Plaid was immaculate.',
    author: 'Sarah Chen',
    role: 'Tech Entrepreneur',
    rating: 5,
  },
  {
    quote: 'Needed an SUV for a family road trip at the last minute. They had a Range Rover ready in under two hours. Child seats included, no extra charge.',
    author: 'David Okonkwo',
    role: 'Architect',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 md:py-40 bg-[#F5F0E8]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs tracking-[0.3em] text-gray-400 mb-4"
        >
          Testimonials
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#1A1A1A]"
        >
          What Our
          <br />
          <span className="text-[#2563EB]">Clients Say</span>
        </motion.h2>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              className="relative p-8 md:p-10 border border-black/10"
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <LuStar key={idx} size={14} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <blockquote className="text-sm md:text-base text-gray-500 leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-8 pt-6 border-t border-black/5">
                <p className="text-sm font-semibold text-[#1A1A1A]">{t.author}</p>
                <p className="text-xs text-gray-400 mt-0.5">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
