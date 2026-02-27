import type { Metadata } from 'next';

import HeroSection from '@/app/_components/home/HeroSection';
import CategoriesSection from '@/app/_components/home/CategoriesSection';
import FeaturedProducts from '@/app/_components/home/FeaturedProducts';
import WhyChooseUs from '@/app/_components/home/WhyChooseUs';
import CTASection from '@/app/_components/home/CTASection';

export const metadata: Metadata = {
  title: 'TechShop - Magazin Online de Electronice',
  description:
    'Descopera cele mai noi produse electronice la preturi competitive. Laptopuri, telefoane, accesorii si multe altele cu livrare rapida in toata Romania.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedProducts />
      <WhyChooseUs />
      <CTASection />
    </>
  );
}
