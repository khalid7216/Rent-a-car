'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Car } from '@/types/car';
import { formatPrice } from '@/lib/utils';
import { LuStar } from 'react-icons/lu';

interface CarCardProps {
  car: Car;
  index: number;
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function CarCard({ car, index }: CarCardProps) {
  return (
    <motion.div
      variants={item}
      className="group"
    >
      <Link href={`/cars/${car.id}`} className="block">
        <div className="relative overflow-hidden bg-[#1A1A1A] aspect-[4/3]">
          <img
            src={car.image}
            alt={`${car.brand} ${car.name}`}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {!car.available && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-xs tracking-[0.2em] uppercase text-white/60">Currently Rented</span>
            </div>
          )}
          <span className="absolute top-4 left-4 text-[10px] tracking-widest uppercase text-white/60 border border-white/20 px-3 py-1">
            {car.category}
          </span>
          <div className="absolute top-4 right-4 flex items-center gap-1 text-xs text-white/80">
            <LuStar size={12} className="fill-yellow-400 text-yellow-400" />
            <span>{car.rating}</span>
            <span className="text-white/40">({car.reviews})</span>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-base font-semibold text-[#1A1A1A]">
                {car.brand} {car.name}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {car.year} &middot; {car.seats} seats &middot; {car.transmission}
              </p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-[#1A1A1A]">{formatPrice(car.pricePerDay)}</p>
              <p className="text-[10px] tracking-wider uppercase text-gray-400">per day</p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-black/5 flex items-center justify-between">
            <span className="text-[11px] text-gray-400">{car.fuelType}</span>
            <span className="text-xs font-medium text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              View Details &rarr;
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
