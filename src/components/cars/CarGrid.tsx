'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car } from '@/types/car';
import CarCard from './CarCard';

interface CarGridProps {
  cars: Car[];
}

const container = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };

export default function CarGrid({ cars }: CarGridProps) {
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'name'>('name');

  const sorted = [...cars].sort((a, b) => {
    if (sortBy === 'price-asc') return a.pricePerDay - b.pricePerDay;
    if (sortBy === 'price-desc') return b.pricePerDay - a.pricePerDay;
    return a.name.localeCompare(b.name);
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <p className="text-sm text-gray-500">
          Showing <span className="text-[#1A1A1A] font-medium">{sorted.length}</span> vehicles
        </p>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="text-sm text-gray-500 bg-transparent border border-black/10 px-4 py-2 focus:outline-none focus:border-black/30 cursor-pointer"
        >
          <option value="name">Sort by Name</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>

      <AnimatePresence mode="wait">
        {sorted.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-20 text-center"
          >
            <p className="text-lg text-gray-400">No vehicles match your filters.</p>
            <p className="text-sm text-gray-300 mt-2">Try adjusting your criteria.</p>
          </motion.div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {sorted.map((car, i) => (
              <CarCard key={car.id} car={car} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
