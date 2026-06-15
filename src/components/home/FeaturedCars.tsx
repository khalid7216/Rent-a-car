'use client';

import { motion } from 'framer-motion';
import { cars } from '@/lib/data/cars';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';
import { LuArrowRight } from 'react-icons/lu';

const featured = cars.filter((c) => ['6', '7', '1', '2'].includes(c.id));

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function FeaturedCars() {
  return (
    <section className="py-24 md:py-40 bg-[#F5F0E8]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="mb-10">
          <h2 className="text-5xl font-black text-[#1A1A1A] leading-tight">
            Featured<br />
            <span className="text-[#2563EB]">Vehicles</span>
          </h2>
          <div className="flex items-center justify-between mt-4">
            <p className="text-gray-500 text-sm max-w-xs">
              Hand-selected cars from our premium collection
            </p>
            <Link href="/cars" className="text-sm font-medium flex items-center gap-1 hover:text-[#2563EB] transition-colors">
              View All <LuArrowRight size={14} />
            </Link>
          </div>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {featured.map((car, i) => (
            <motion.div
              key={car.id}
              variants={item}
              className={`group relative overflow-hidden bg-[#1A1A1A] ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <Link href={`/cars/${car.id}`} className="block w-full h-full">
                <div className={`relative overflow-hidden ${i === 0 ? 'aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[4/3]'}`}>
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.name}`}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/80 via-transparent to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="inline-block text-[10px] tracking-widest uppercase text-gray-400 border border-white/20 px-3 py-1 mb-3">
                        {car.category}
                      </span>
                      <h3 className="text-lg md:text-xl font-bold text-white">{car.brand} {car.name}</h3>
                      <p className="text-sm text-gray-400 mt-1">
                        {car.seats} seats &middot; {car.transmission}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl md:text-2xl font-bold text-white">{formatPrice(car.pricePerDay)}</p>
                      <p className="text-[10px] tracking-wider uppercase text-gray-500">per day</p>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/cars"
            className="inline-block px-8 py-4 text-sm font-medium text-white bg-[#1A1A1A] hover:bg-[#2563EB] transition-colors"
          >
            View All Vehicles
          </Link>
        </div>
      </div>
    </section>
  );
}
