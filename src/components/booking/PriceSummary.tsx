'use client';

import { Car } from '@/types/car';
import { formatPrice, calculateTotalDays } from '@/lib/utils';

interface PriceSummaryProps {
  car: Car | null;
  pickupDate: string;
  dropoffDate: string;
}

export default function PriceSummary({ car, pickupDate, dropoffDate }: PriceSummaryProps) {
  const totalDays = pickupDate && dropoffDate ? calculateTotalDays(pickupDate, dropoffDate) : 1;
  const basePrice = car ? car.pricePerDay * totalDays : 0;
  const insurance = Math.round(basePrice * 0.15);
  const grandTotal = basePrice + insurance;

  if (!car) {
    return (
      <div className="border border-black/10 p-8">
        <p className="text-sm text-gray-400">Select a vehicle to see pricing details.</p>
      </div>
    );
  }

  return (
    <div className="border border-black/10 p-8 md:sticky md:top-32">
      <div className="flex items-center gap-4 pb-6 border-b border-black/10">
        <div className="w-16 h-16 bg-cover bg-center flex-shrink-0" style={{ backgroundImage: `url(${car.image})` }} />
        <div>
          <h3 className="text-sm font-semibold text-[#1A1A1A]">{car.brand} {car.name}</h3>
          <span className="text-[10px] tracking-widest uppercase text-gray-400">{car.category}</span>
        </div>
      </div>

      <div className="py-6 space-y-4 border-b border-black/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">{formatPrice(car.pricePerDay)} x {totalDays} {totalDays === 1 ? 'day' : 'days'}</span>
          <span className="text-[#1A1A1A]">{formatPrice(basePrice)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Insurance (15%)</span>
          <span className="text-[#1A1A1A]">{formatPrice(insurance)}</span>
        </div>
      </div>

      <div className="pt-6">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-[#1A1A1A]">Total</span>
          <span className="text-2xl font-bold text-[#1A1A1A]">{formatPrice(grandTotal)}</span>
        </div>
        <p className="text-xs text-gray-300 mt-2">Includes all taxes and fees. No hidden charges.</p>
      </div>
    </div>
  );
}
