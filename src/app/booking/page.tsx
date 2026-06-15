'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useMemo } from 'react';
import { motion } from 'framer-motion';
import { cars } from '@/lib/data/cars';
import BookingForm from '@/components/booking/BookingForm';
import PriceSummary from '@/components/booking/PriceSummary';

function BookingContent() {
  const searchParams = useSearchParams();
  const carId = searchParams.get('car');

  const selectedCar = useMemo(() => {
    if (!carId) return null;
    return cars.find((c) => c.id === carId) || null;
  }, [carId]);

  return (
    <main className="pt-28 pb-20 bg-[#F5F0E8] min-h-screen">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="text-xs tracking-[0.3em] text-gray-400 mb-4">Secure Checkout</p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#1A1A1A]">
            Complete Your
            <br />
            <span className="text-[#2563EB]">Reservation</span>
          </h1>
        </motion.div>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16">
          <div className="lg:col-span-7">
            <BookingForm carId={carId || undefined} />
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <PriceSummary car={selectedCar} pickupDate="" dropoffDate="" />
          </div>
        </div>
      </div>
    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense>
      <BookingContent />
    </Suspense>
  );
}
