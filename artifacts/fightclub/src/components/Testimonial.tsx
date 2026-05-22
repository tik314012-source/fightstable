import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Testimonial() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="container px-4 md:px-6 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl md:text-6xl font-bebas tracking-wide mb-12 uppercase text-primary">
            Built by a Coach, for Coaches
          </h2>

          <div className="relative bg-[#181818] border border-white/5 p-10 md:p-14 rounded-2xl shadow-2xl">
            {/* Stars above card */}
            <div className="flex justify-center gap-1 mb-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </div>

            <blockquote className="text-xl md:text-2xl font-medium leading-relaxed text-white mb-10 text-center">
              "Before FightHub, I was spending 15 hours a week tracking down payments and managing spreadsheets. Now everything is automated. It's the best investment I've ever made for my gym."
            </blockquote>

            <div className="flex items-center justify-center gap-4">
              <div className="h-14 w-14 rounded-full border-2 border-primary/60 bg-[#2a2a2a] flex items-center justify-center flex-shrink-0">
                <span className="font-bebas text-lg text-white tracking-widest">MR</span>
              </div>
              <div className="text-left">
                <div className="font-bebas text-lg tracking-widest text-white uppercase">Marcus Rodriguez</div>
                <div className="text-primary text-xs font-semibold uppercase tracking-widest">Head Coach, Apex MMA</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
