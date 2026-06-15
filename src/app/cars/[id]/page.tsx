'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useParams, notFound } from 'next/navigation';
import { cars } from '@/lib/data/cars';
import { formatPrice } from '@/lib/utils';

export default function CarDetailPage() {
  const params = useParams();
  const car = cars.find((c) => c.id === params.id);

  if (!car) {
    notFound();
  }

  return (
    <main className="bg-[#F5F0E8] min-h-screen">
      <div className="relative h-[40vh] md:h-[60vh] overflow-hidden">
        <img
          src={car.image}
          alt={`${car.brand} ${car.name}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F5F0E8] via-transparent to-transparent" />
        <Link
          href="/cars"
          className="absolute top-28 left-6 md:left-12 px-5 py-3 text-sm text-white bg-black/80 backdrop-blur-md hover:bg-black transition-all duration-300"
        >
          &larr; Back to Fleet
        </Link>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 md:px-12 -mt-20 md:-mt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-[10px] tracking-widest uppercase text-gray-400 border border-black/10 px-3 py-1">
                  {car.category}
                </span>
                <span className="text-[10px] tracking-widest uppercase text-gray-400 border border-black/10 px-3 py-1">
                  {car.year}
                </span>
                {!car.available && (
                  <span className="text-[10px] tracking-widest uppercase text-amber-600 border border-amber-200 px-3 py-1">
                    Currently Rented
                  </span>
                )}
              </div>

              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-[#1A1A1A]">
                {car.brand} {car.name}
              </h1>
              <p className="text-base md:text-lg text-gray-500 mt-4 max-w-lg leading-relaxed">
                Experience the pinnacle of automotive engineering with this exceptional {car.brand} {car.name}.
              </p>

              <div className="flex items-center gap-2 mt-4">
                <span className="text-sm text-[#1A1A1A]">&#9733; {car.rating}</span>
                <span className="text-sm text-gray-400">({car.reviews} reviews)</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {[
                { label: 'Seats', value: `${car.seats} seats` },
                { label: 'Transmission', value: car.transmission },
                { label: 'Fuel Type', value: car.fuelType },
                { label: 'Year', value: car.year.toString() },
              ].map((spec) => (
                <div key={spec.label} className="border border-black/10 p-5">
                  <p className="text-[10px] tracking-[0.15em] uppercase text-gray-400 mb-1">{spec.label}</p>
                  <p className="text-sm font-semibold text-[#1A1A1A]">{spec.value}</p>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-12"
            >
              <h3 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-6">Features &amp; Equipment</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {car.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 text-sm text-gray-500">
                    <span className="w-1.5 h-1.5 bg-[#2563EB] flex-shrink-0" />
                    {feature}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="sticky top-32 border border-black/10 p-8 bg-[#F5F0E8]"
            >
              <div className="pb-6 border-b border-black/10">
                <p className="text-3xl md:text-4xl font-black text-[#1A1A1A]">{formatPrice(car.pricePerDay)}</p>
                <p className="text-xs text-gray-400 mt-1">per day &middot; unlimited mileage</p>
              </div>

              <div className="py-6 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Security Deposit</span>
                  <span className="text-[#1A1A1A]">{formatPrice(Math.round(car.pricePerDay * 3))}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Insurance</span>
                  <span className="text-[#1A1A1A]">From {formatPrice(Math.round(car.pricePerDay * 0.15))}/day</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Rating</span>
                  <span className="text-[#1A1A1A]">&#9733; {car.rating} ({car.reviews})</span>
                </div>
              </div>

              {car.available ? (
                <Link
                  href={`/booking?car=${car.id}`}
                  className="block w-full py-4 text-sm font-medium text-center text-white bg-[#1A1A1A] hover:bg-[#2563EB] transition-all duration-300"
                >
                  Book Now
                </Link>
              ) : (
                <button disabled className="block w-full py-4 text-sm font-medium text-center text-white/50 bg-black/50 cursor-not-allowed">
                  Currently Unavailable
                </button>
              )}

              <p className="text-xs text-gray-300 text-center mt-4">Free cancellation within 48 hours</p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="mt-20 pb-20">
        <div className="mx-auto max-w-[1400px] px-6 md:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-4xl font-black tracking-tight text-[#1A1A1A] mb-10"
          >
            Similar <span className="text-[#2563EB]">Vehicles</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cars
              .filter((c) => c.id !== car.id && c.category === car.category)
              .slice(0, 3)
              .map((similar, i) => (
                <motion.div
                  key={similar.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Link href={`/cars/${similar.id}`} className="group block">
                    <div className="aspect-[4/3] overflow-hidden bg-[#1A1A1A]">
                      <img
                        src={similar.image}
                        alt={`${similar.brand} ${similar.name}`}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-4 flex items-start justify-between">
                      <div>
                        <h3 className="text-sm font-semibold text-[#1A1A1A]">{similar.brand} {similar.name}</h3>
                        <p className="text-xs text-gray-500 mt-0.5">{similar.category} &middot; {similar.seats} seats</p>
                      </div>
                      <p className="text-sm font-bold text-[#1A1A1A]">{formatPrice(similar.pricePerDay)}<span className="text-[10px] text-gray-400 font-normal">/day</span></p>
                    </div>
                  </Link>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </main>
  );
}
