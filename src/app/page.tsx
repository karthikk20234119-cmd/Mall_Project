'use client';

import Navigation from '@/components/ui/Navigation';
import Footer from '@/components/ui/Footer';
import HeroSection from '@/components/sections/HeroSection';
import WhySection from '@/components/sections/WhySection';
import RetailSection from '@/components/sections/RetailSection';
import LuxurySection from '@/components/sections/LuxurySection';
import DiningSection from '@/components/sections/DiningSection';
import AttractionsSection from '@/components/sections/AttractionsSection';
import EventsSection from '@/components/sections/EventsSection';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <WhySection />
        <RetailSection />
        <LuxurySection />
        <DiningSection />
        <AttractionsSection />
        <EventsSection />
      </main>
      <Footer />
    </>
  );
}
