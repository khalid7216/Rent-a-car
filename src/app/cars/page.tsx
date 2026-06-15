'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { cars } from '@/lib/data/cars';
import { FilterState } from '@/types/car';
import CarFilters from '@/components/cars/CarFilters';
import CarGrid from '@/components/cars/CarGrid';

export default function CarsPage() {
  const [filters, setFilters] = useState<FilterState>({
    category: [],
    priceRange: [0, 1500],
    transmission: [],
    seats: [],
    fuelType: [],
  });

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      if (filters.category.length > 0 && !filters.category.includes(car.category)) return false;
      if (car.pricePerDay < filters.priceRange[0] || car.pricePerDay > filters.priceRange[1]) return false;
      if (filters.transmission.length > 0 && !filters.transmission.includes(car.transmission)) return false;
      if (filters.seats.length > 0 && !filters.seats.includes(car.seats)) return false;
      if (filters.fuelType.length > 0 && !filters.fuelType.includes(car.fuelType)) return false;
      return true;
    });
  }, [filters]);

  return (
    <main className="pt-28 pb-20 bg-[#F5F0E8] min-h-screen">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs tracking-[0.3em] text-gray-400 mb-4">Our Fleet</p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#1A1A1A]">
            Choose Your
            <br />
            <span className="text-[#2563EB]">Drive</span>
          </h1>
        </motion.div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <aside className="md:col-span-3">
            <CarFilters filters={filters} onFiltersChange={setFilters} />
          </aside>
          <div className="md:col-span-9">
            <CarGrid cars={filteredCars} />
          </div>
        </div>
      </div>
    </main>
  );
}
