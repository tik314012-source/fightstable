import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import heroBg from '@assets/Home_(3)_1779436732381.png';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-40 bg-noise flex items-center min-h-[90vh]">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-luminosity" 
          style={{ backgroundImage: `url(${heroBg})`, backgroundPosition: '50% 20%' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6 tracking-wider uppercase">
              The #1 Management Platform for Combat Sports
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bebas tracking-wide leading-[0.9] text-white mb-6 uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            BUILT FOR BOXING, MMA AND OTHER <span className="text-primary">COMBAT SPORTS</span> GYMS
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Manage members, take payments, and communicate with your athletes—all from one place. Built by coaches, for coaches.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button size="lg" className="h-14 px-8 text-xl font-bebas tracking-wide btn-glow">
              Get Started Free <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-xl font-bebas tracking-wide border-border hover:bg-white/5">
              Book a Demo
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Partner Logos */}
      <div className="absolute bottom-0 left-0 w-full border-y border-border/50 bg-black/40 backdrop-blur-sm py-6">
        <div className="container mx-auto px-4">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">Trusted by the world's best gyms</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
            <span className="font-bebas text-2xl tracking-wider">DESTINY MMA</span>
            <span className="font-bebas text-2xl tracking-wider">KNOCKOUT BOXING</span>
            <span className="font-bebas text-2xl tracking-wider">APEX GRAPPLING</span>
            <span className="font-bebas text-2xl tracking-wider">IRON FORGE BJJ</span>
            <span className="font-bebas text-2xl tracking-wider">STRIKE SYNDICATE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
