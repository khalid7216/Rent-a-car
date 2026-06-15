'use client';

import { motion } from 'framer-motion';
import { LuShield, LuZap, LuHeadphones, LuMapPin } from 'react-icons/lu';

const reasons = [
  {
    icon: <LuZap size={24} />,
    number: '01',
    title: 'Curated Fleet',
    desc: 'Every vehicle is hand-selected and meticulously maintained to deliver an exceptional driving experience.',
    stat: '50+ Cars'
  },
  {
    icon: <LuShield size={24} />,
    number: '02',
    title: 'Flexible Terms',
    desc: 'Daily, weekly, and monthly rentals with no hidden fees. Cancel with 24-hour notice at no charge.',
    stat: 'No hidden fees'
  },
  {
    icon: <LuMapPin size={24} />,
    number: '03',
    title: 'Concierge Delivery',
    desc: 'We bring the car to you — airport, hotel, or doorstep, anywhere in the metropolitan area.',
    stat: '5 Cities'
  },
  {
    icon: <LuHeadphones size={24} />,
    number: '04',
    title: 'Premium Support',
    desc: '24/7 roadside assistance and a dedicated concierge line. Always a call away, wherever the road takes you.',
    stat: '24/7 Support'
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 px-6 bg-[#F5F0E8]">
      <div className="max-w-6xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16 items-end">
          <div>
            <p className="text-xs tracking-widest text-gray-400 mb-4">WHY CHOOSE US</p>
            <h2 className="text-5xl font-black text-[#1A1A1A] leading-tight">
              Built Around<br />
              <span className="text-[#2563EB]">You</span>
            </h2>
          </div>
          <p className="text-gray-500 text-lg leading-relaxed">
            We believe renting a car should be effortless. From streamlined booking
            to white-glove delivery, every detail is designed around your experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-black/8">
          {reasons.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-[#F5F0E8] p-8 group hover:bg-[#1A1A1A] transition-colors duration-300"
            >
              <div className="w-12 h-12 border border-black/10 group-hover:border-white/20
                flex items-center justify-center mb-6 text-[#2563EB]
                group-hover:text-[#2563EB] transition-colors">
                {item.icon}
              </div>

              <p className="text-xs tracking-widest text-gray-300 group-hover:text-gray-600 mb-3 transition-colors">
                {item.number}
              </p>

              <h3 className="text-lg font-bold text-[#1A1A1A] group-hover:text-white mb-3 transition-colors">
                {item.title}
              </h3>

              <p className="text-sm text-gray-500 group-hover:text-gray-300 leading-relaxed mb-6 transition-colors">
                {item.desc}
              </p>

              <div className="inline-flex items-center gap-2 border border-black/10
                group-hover:border-white/20 px-3 py-1.5 text-xs font-medium
                text-[#1A1A1A] group-hover:text-white transition-colors">
                <LuZap size={11} className="text-[#2563EB]" />
                {item.stat}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-px bg-black/8 mt-px">
          {[
            { value: '2,000+', label: 'Happy Rentals' },
            { value: '4.9★', label: 'Average Rating' },
            { value: '50+', label: 'Premium Cars' },
          ].map((stat, i) => (
            <div key={i} className="bg-[#1A1A1A] py-6 px-8 text-center">
              <p className="text-3xl font-black text-white">{stat.value}</p>
              <p className="text-xs tracking-widest text-gray-400 mt-1">{stat.label.toUpperCase()}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
