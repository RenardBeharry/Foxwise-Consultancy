import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import ServicesSection from '@/components/home/ServicesSection';
import ImpactSection from '@/components/home/ImpactSection';
import ContactSection from '@/components/home/ContactSection';
import Footer from '@/components/home/Footer';

export default function Home() {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <HeroSection />
      <ServicesSection />
      <ImpactSection />
      <ContactSection />
      <Footer />
    </div>
  );
}