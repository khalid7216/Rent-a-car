'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const stats = [
  { value: '2,000+', label: 'Rentals Completed' },
  { value: '4.9', label: 'Average Rating' },
  { value: '50+', label: 'Car Models' },
  { value: '5', label: 'City Locations' },
];

const values = [
  {
    title: 'Curation Over Quantity',
    description: 'We maintain a compact, meticulously selected fleet rather than hundreds of mediocre vehicles. Every car meets our stringent quality standards before it reaches you.',
  },
  {
    title: 'Transparency First',
    description: 'The price you see is the price you pay. No surprise fees, no hidden charges, no upsells at the counter. Honest pricing, always.',
  },
  {
    title: 'White-Glove Service',
    description: 'From delivery to your doorstep to 24/7 concierge support, we treat every rental as a premium experience. Your time matters.',
  },
  {
    title: 'Sustainability Matters',
    description: 'Our fleet includes hybrid and electric options. We offset carbon emissions for every rental and partner with eco-conscious suppliers.',
  },
];

export default function AboutPage() {
  return (
    <main className="pt-28 pb-20 bg-[#F5F0E8]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs tracking-[0.3em] text-gray-400 mb-4">About Us</p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#1A1A1A]">
            Redefining
            <br />
            <span className="text-[#2563EB]">Car Rental</span>
          </h1>
        </motion.div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="aspect-[4/3] bg-cover bg-center"
              style={{ backgroundImage: 'url(https://picsum.photos/800/600?random=50)' }}
            />
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="text-sm md:text-base text-gray-500 leading-relaxed"
            >
              Founded in 2020, RENT/CAR was built on a simple belief: renting a car should be as exceptional as the drive itself. We saw an industry filled with hidden fees, outdated processes, and uninspired fleets — so we built something different.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-sm md:text-base text-gray-500 leading-relaxed mt-6"
            >
              Today, we operate a hand-selected fleet of over 50 vehicles across five categories, serving discerning drivers who demand more from their rental experience. Every car is maintained to showroom condition, every booking handled with personal attention.
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 border-t border-black/10 pt-12 md:pt-16"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="md:text-center md:border-r border-black/10 last:border-0">
              <p className="text-3xl md:text-5xl font-black text-[#1A1A1A]">{stat.value}</p>
              <p className="mt-2 text-xs tracking-wider uppercase text-gray-400">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        <div className="mt-24 md:mt-32">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.3em] text-gray-400 mb-4"
          >
            Our Values
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#1A1A1A]"
          >
            What We
            <br />
            <span className="text-[#2563EB]">Stand For</span>
          </motion.h2>

          <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                className="p-8 md:p-10 border border-black/10 hover:border-[#2563EB]/20 transition-all duration-500"
              >
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#2563EB]/60">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="text-xl font-semibold text-[#1A1A1A] mt-4">{v.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mt-3">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div id="contact" className="mt-24 md:mt-32">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs tracking-[0.3em] text-gray-400 mb-4"
          >
            Get in Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#1A1A1A]"
          >
            Let&rsquo;s
            <br />
            <span className="text-[#2563EB]">Connect</span>
          </motion.h2>

          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16">
            <div className="lg:col-span-5">
              <div className="space-y-8">
                <div>
                  <h4 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-2">Email</h4>
                  <p className="text-sm text-[#1A1A1A]">hello@rentcar.com</p>
                </div>
                <div>
                  <h4 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-2">Phone</h4>
                  <p className="text-sm text-[#1A1A1A]">+1 (555) 000-0000</p>
                </div>
                <div>
                  <h4 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-2">Location</h4>
                  <p className="text-sm text-[#1A1A1A]">123 Madison Avenue<br />New York, NY 10016</p>
                </div>
                <div>
                  <h4 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-2">Follow Us</h4>
                  <div className="flex items-center gap-6 mt-2">
                    <Link href="#" className="text-sm text-gray-500 hover:text-[#1A1A1A] transition-colors">Instagram</Link>
                    <Link href="#" className="text-sm text-gray-500 hover:text-[#1A1A1A] transition-colors">Twitter</Link>
                    <Link href="#" className="text-sm text-gray-500 hover:text-[#1A1A1A] transition-colors">LinkedIn</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-2">First Name</label>
                    <input type="text" placeholder="John" className="w-full bg-transparent border-b border-black/20 pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none focus:border-[#1A1A1A] transition-all duration-300" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-2">Last Name</label>
                    <input type="text" placeholder="Doe" className="w-full bg-transparent border-b border-black/20 pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none focus:border-[#1A1A1A] transition-all duration-300" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Email</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-transparent border-b border-black/20 pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none focus:border-[#1A1A1A] transition-all duration-300" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Message</label>
                  <textarea rows={4} placeholder="How can we help you?" className="w-full bg-transparent border-b border-black/20 pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none focus:border-[#1A1A1A] transition-all duration-300 resize-none" />
                </div>
                <button type="submit" className="px-8 py-4 text-sm font-medium text-white bg-[#1A1A1A] hover:bg-[#2563EB] transition-all duration-300">
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className="mt-16">
            <div className="w-full h-64 md:h-80 bg-black/5 flex items-center justify-center border border-black/10">
              <p className="text-sm text-gray-400">Map placeholder — New York, NY</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
