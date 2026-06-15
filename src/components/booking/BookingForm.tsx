'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LuCheck } from 'react-icons/lu';

interface BookingFormProps {
  carId?: string;
}

export default function BookingForm({ carId }: BookingFormProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    pickupLocation: '',
    dropoffLocation: '',
    pickupDate: '',
    dropoffDate: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    licenseNumber: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!formData.pickupLocation) errs.pickupLocation = 'Required';
    if (!formData.pickupDate) errs.pickupDate = 'Required';
    if (!formData.dropoffDate) errs.dropoffDate = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!formData.firstName) errs.firstName = 'Required';
    if (!formData.lastName) errs.lastName = 'Required';
    if (!formData.email) errs.email = 'Required';
    if (!formData.phone) errs.phone = 'Required';
    if (!formData.licenseNumber) errs.licenseNumber = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-10">
        {['Trip Details', 'Personal Info', 'Confirm'].map((label, i) => {
          const s = i + 1;
          return (
            <div key={s} className="flex items-center gap-3">
              <div
                className={`w-8 h-8 flex items-center justify-center text-xs font-medium border transition-all duration-300 ${
                  s === step
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : s < step
                    ? 'bg-[#2563EB]/10 text-[#2563EB] border-[#2563EB]/30'
                    : 'border-black/10 text-gray-400'
                }`}
              >
                {s < step ? <LuCheck size={14} /> : s}
              </div>
              <span className={`hidden md:block text-xs ${s === step ? 'text-[#1A1A1A] font-medium' : 'text-gray-400'}`}>
                {label}
              </span>
              {s < 3 && <div className={`w-8 md:w-16 h-[1px] ${s < step ? 'bg-[#2563EB]/30' : 'bg-black/10'}`} />}
            </div>
          );
        })}
      </div>

      <p className="text-xs text-gray-400 mb-8">Step {step} of 3</p>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-8">Trip Details</h2>
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-2">Pickup Location</label>
                <input
                  type="text"
                  value={formData.pickupLocation}
                  onChange={(e) => updateField('pickupLocation', e.target.value)}
                  placeholder="City, airport, or address"
                  className={`w-full bg-transparent border-b pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none transition-all duration-300 ${
                    errors.pickupLocation ? 'border-red-400' : 'border-black/20 focus:border-[#1A1A1A]'
                  }`}
                />
                {errors.pickupLocation && <p className="text-xs text-red-400 mt-1">{errors.pickupLocation}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-2">Drop-off Location</label>
                <input
                  type="text"
                  value={formData.dropoffLocation}
                  onChange={(e) => updateField('dropoffLocation', e.target.value)}
                  placeholder="Same as pickup or different"
                  className="w-full bg-transparent border-b border-black/20 pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none focus:border-[#1A1A1A] transition-all duration-300"
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Pickup Date</label>
                  <input
                    type="date"
                    value={formData.pickupDate}
                    onChange={(e) => updateField('pickupDate', e.target.value)}
                    className={`w-full bg-transparent border-b pb-3 text-sm text-[#1A1A1A] focus:outline-none transition-all duration-300 ${
                      errors.pickupDate ? 'border-red-400' : 'border-black/20 focus:border-[#1A1A1A]'
                    }`}
                  />
                  {errors.pickupDate && <p className="text-xs text-red-400 mt-1">{errors.pickupDate}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Drop-off Date</label>
                  <input
                    type="date"
                    value={formData.dropoffDate}
                    onChange={(e) => updateField('dropoffDate', e.target.value)}
                    className={`w-full bg-transparent border-b pb-3 text-sm text-[#1A1A1A] focus:outline-none transition-all duration-300 ${
                      errors.dropoffDate ? 'border-red-400' : 'border-black/20 focus:border-[#1A1A1A]'
                    }`}
                  />
                  {errors.dropoffDate && <p className="text-xs text-red-400 mt-1">{errors.dropoffDate}</p>}
                </div>
              </div>
            </div>

            <div className="mt-10 flex justify-end">
              <button
                onClick={() => { if (validateStep1()) setStep(2); }}
                className="px-8 py-4 text-sm font-medium text-white bg-[#1A1A1A] hover:bg-[#2563EB] transition-all duration-300"
              >
                Continue &rarr;
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-8">Personal Information</h2>
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">First Name</label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) => updateField('firstName', e.target.value)}
                    className={`w-full bg-transparent border-b pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none transition-all duration-300 ${
                      errors.firstName ? 'border-red-400' : 'border-black/20 focus:border-[#1A1A1A]'
                    }`}
                  />
                  {errors.firstName && <p className="text-xs text-red-400 mt-1">{errors.firstName}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Last Name</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => updateField('lastName', e.target.value)}
                    className={`w-full bg-transparent border-b pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none transition-all duration-300 ${
                      errors.lastName ? 'border-red-400' : 'border-black/20 focus:border-[#1A1A1A]'
                    }`}
                  />
                  {errors.lastName && <p className="text-xs text-red-400 mt-1">{errors.lastName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`w-full bg-transparent border-b pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none transition-all duration-300 ${
                      errors.email ? 'border-red-400' : 'border-black/20 focus:border-[#1A1A1A]'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-2">Phone</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className={`w-full bg-transparent border-b pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none transition-all duration-300 ${
                      errors.phone ? 'border-red-400' : 'border-black/20 focus:border-[#1A1A1A]'
                    }`}
                  />
                  {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-2">Driver&apos;s License Number</label>
                <input
                  type="text"
                  value={formData.licenseNumber}
                  onChange={(e) => updateField('licenseNumber', e.target.value)}
                  placeholder="e.g. D123-456-789"
                  className={`w-full bg-transparent border-b pb-3 text-sm text-[#1A1A1A] placeholder:text-gray-300 focus:outline-none transition-all duration-300 ${
                    errors.licenseNumber ? 'border-red-400' : 'border-black/20 focus:border-[#1A1A1A]'
                  }`}
                />
                {errors.licenseNumber && <p className="text-xs text-red-400 mt-1">{errors.licenseNumber}</p>}
              </div>
            </div>

            <div className="mt-10 flex items-center justify-between">
              <button onClick={() => setStep(1)} className="text-sm text-gray-400 hover:text-[#1A1A1A] transition-colors">
                &larr; Back
              </button>
              <button
                onClick={() => { if (validateStep2()) setStep(3); }}
                className="px-8 py-4 text-sm font-medium text-white bg-[#1A1A1A] hover:bg-[#2563EB] transition-all duration-300"
              >
                Review Booking &rarr;
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-4">Review &amp; Confirm</h2>
            <p className="text-sm text-gray-500 mb-8">Please verify your details before confirming.</p>

            <div className="space-y-6">
              <div className="border border-black/10 p-6">
                <h3 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-4">Trip Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Pickup</span>
                    <p className="text-[#1A1A1A] mt-1">{formData.pickupLocation || 'TBD'}</p>
                    <p className="text-gray-500 text-xs">{formData.pickupDate}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Drop-off</span>
                    <p className="text-[#1A1A1A] mt-1">{formData.dropoffLocation || 'Same as pickup'}</p>
                    <p className="text-gray-500 text-xs">{formData.dropoffDate}</p>
                  </div>
                </div>
              </div>

              <div className="border border-black/10 p-6">
                <h3 className="text-xs tracking-[0.2em] uppercase text-gray-400 mb-4">Personal Info</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-400">Name</span>
                    <p className="text-[#1A1A1A] mt-1">{formData.firstName} {formData.lastName}</p>
                  </div>
                  <div>
                    <span className="text-gray-400">Contact</span>
                    <p className="text-[#1A1A1A] mt-1">{formData.email}</p>
                    <p className="text-gray-500 text-xs">{formData.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex items-center justify-between">
              <button onClick={() => setStep(2)} className="text-sm text-gray-400 hover:text-[#1A1A1A] transition-colors">
                &larr; Edit Details
              </button>
              <button
                onClick={() => alert('Booking confirmed! A confirmation email will be sent to ' + formData.email)}
                className="px-10 py-4 text-sm font-medium text-white bg-[#2563EB] hover:bg-[#1A1A1A] transition-all duration-300"
              >
                Confirm Booking
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
