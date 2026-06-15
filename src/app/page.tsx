import HeroSection from '@/components/home/HeroSection';
import FeaturedCars from '@/components/home/FeaturedCars';
import WhyUs from '@/components/home/WhyUs';
import Testimonials from '@/components/home/Testimonials';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <FeaturedCars />
      <WhyUs />
      <Testimonials />
    </main>
  );
}
