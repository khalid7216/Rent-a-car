'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FilterState } from '@/types/car';
import { LuChevronDown } from 'react-icons/lu';

const categories = ['Luxury', 'SUV', 'Sedan', 'Economy', 'Supercar'];
const transmissions = ['Automatic', 'Manual'];
const seatOptions = [2, 4, 5];
const fuelOptions = ['Petrol', 'Diesel', 'Electric', 'Hybrid'];

interface CarFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export default function CarFilters({ filters, onFiltersChange }: CarFiltersProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleArrayFilter = (key: 'category' | 'transmission' | 'seats' | 'fuelType', value: string | number) => {
    const current = filters[key] as (string | number)[];
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onFiltersChange({ ...filters, [key]: updated as any });
  };

  const clearAll = () => {
    onFiltersChange({
      category: [],
      priceRange: [0, 1500],
      transmission: [],
      seats: [],
      fuelType: [],
    });
  };

  const filterContent = (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-xs tracking-[0.2em] uppercase text-gray-400">Filters</h3>
        <button onClick={clearAll} className="text-xs text-[#2563EB] hover:underline">
          Clear all
        </button>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Category</h4>
        <div className="space-y-3">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.category.includes(cat)}
                onChange={() => toggleArrayFilter('category', cat)}
                className="w-4 h-4 border border-black/20 bg-transparent appearance-none checked:bg-[#1A1A1A] checked:border-[#1A1A1A] transition-all duration-200 cursor-pointer"
              />
              <span className="text-sm text-gray-500 group-hover:text-[#1A1A1A] transition-colors">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Price per Day</h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>${filters.priceRange[0]}</span>
            <span>${filters.priceRange[1]}</span>
          </div>
          <input
            type="range"
            min={0}
            max={1500}
            step={10}
            value={filters.priceRange[1]}
            onChange={(e) => onFiltersChange({ ...filters, priceRange: [filters.priceRange[0], parseInt(e.target.value)] })}
            className="w-full h-[2px] bg-black/10 appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-[#1A1A1A] [&::-webkit-slider-thumb]:rounded-full"
          />
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Transmission</h4>
        <div className="space-y-3">
          {transmissions.map((t) => (
            <label key={t} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.transmission.includes(t)}
                onChange={() => toggleArrayFilter('transmission', t)}
                className="w-4 h-4 border border-black/20 bg-transparent appearance-none checked:bg-[#1A1A1A] checked:border-[#1A1A1A] transition-all duration-200 cursor-pointer"
              />
              <span className="text-sm text-gray-500 group-hover:text-[#1A1A1A] transition-colors">{t}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Seats</h4>
        <div className="space-y-3">
          {seatOptions.map((s) => (
            <label key={s} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.seats.includes(s)}
                onChange={() => toggleArrayFilter('seats', s)}
                className="w-4 h-4 border border-black/20 bg-transparent appearance-none checked:bg-[#1A1A1A] checked:border-[#1A1A1A] transition-all duration-200 cursor-pointer"
              />
              <span className="text-sm text-gray-500 group-hover:text-[#1A1A1A] transition-colors">{s} seats</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-sm font-semibold text-[#1A1A1A] mb-4">Fuel Type</h4>
        <div className="space-y-3">
          {fuelOptions.map((f) => (
            <label key={f} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.fuelType.includes(f)}
                onChange={() => toggleArrayFilter('fuelType', f)}
                className="w-4 h-4 border border-black/20 bg-transparent appearance-none checked:bg-[#1A1A1A] checked:border-[#1A1A1A] transition-all duration-200 cursor-pointer"
              />
              <span className="text-sm text-gray-500 group-hover:text-[#1A1A1A] transition-colors">{f}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden mb-6 w-full px-6 py-3 text-sm font-medium text-white bg-[#1A1A1A] flex items-center justify-between"
      >
        <span>{mobileOpen ? 'Hide' : 'Show'} Filters</span>
        <motion.span animate={{ rotate: mobileOpen ? 180 : 0 }} className="inline-block"><LuChevronDown size={12} /></motion.span>
      </button>

      <div className="hidden md:block">{filterContent}</div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden mb-6"
          >
            <div className="pb-6">{filterContent}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
