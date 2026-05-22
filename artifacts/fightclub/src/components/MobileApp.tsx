import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function MobileApp() {
  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-20"></div>
      
      <div className="container px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-5xl md:text-7xl font-bebas tracking-wide mb-6 text-white uppercase shadow-sm">
            Run your club from anywhere
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto font-medium">
            Download the FightHub coach app to manage attendance, message members, and view daily revenue right from your phone.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" className="h-16 px-8 bg-black hover:bg-black/80 text-white rounded-xl text-lg font-bold">
              Download on the App Store
            </Button>
            <Button size="lg" className="h-16 px-8 bg-black hover:bg-black/80 text-white rounded-xl text-lg font-bold">
              Get it on Google Play
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
