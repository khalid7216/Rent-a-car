export interface Car {
  id: string;
  name: string;
  brand: string;
  category: 'Luxury' | 'SUV' | 'Sedan' | 'Economy' | 'Supercar';
  pricePerDay: number;
  seats: number;
  transmission: 'Automatic' | 'Manual';
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  year: number;
  image: string;
  features: string[];
  available: boolean;
  rating: number;
  reviews: number;
}

export interface BookingFormData {
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  dropoffDate: string;
  carId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  licenseNumber: string;
}

export interface FilterState {
  category: string[];
  priceRange: [number, number];
  transmission: string[];
  seats: number[];
  fuelType: string[];
}
