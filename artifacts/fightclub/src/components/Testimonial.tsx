import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function Testimonial() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="text-watermark top-1/2 -translate-y-1/2 right-0">COACHES</div>
      
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bebas tracking-wide mb-12 uppercase text-primary">
            Built by a Coach, for Coaches
          </h2>
          
          <div className="bg-card border border-border/50 p-8 md:p-12 rounded-2xl relative shadow-2xl">
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-primary">
              <div className="flex gap-1 bg-background px-4 py-2 rounded-full border border-border/50 shadow-lg">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-primary" />
                ))}
              </div>
            </div>
            
            <blockquote className="text-xl md:text-3xl font-medium leading-relaxed text-white mb-8 mt-4">
              "Before FightHub, I was spending 15 hours a week tracking down payments and managing spreadsheets. Now everything is automated. It's the best investment I've ever made for my gym."
            </blockquote>
            
            <div className="flex items-center justify-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-primary/50">
                <AvatarImage src="" />
                <AvatarFallback className="bg-muted text-lg font-bebas">MR</AvatarFallback>
              </Avatar>
              <div className="text-left">
                <div className="font-bebas text-xl tracking-wide">Marcus Rodriguez</div>
                <div className="text-primary text-sm font-semibold uppercase tracking-wider">Head Coach, Apex MMA</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
