import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import AppShowcase from '@/components/AppShowcase';
import Testimonial from '@/components/Testimonial';
import FounderSection from '@/components/FounderSection';
import PaymentMethods from '@/components/PaymentMethods';
import MobileApp from '@/components/MobileApp';
import Pricing from '@/components/Pricing';
import FAQ from '@/components/FAQ';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Features />
        <AppShowcase />
        <Testimonial />
        <FounderSection />
        <PaymentMethods />
        <MobileApp />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
