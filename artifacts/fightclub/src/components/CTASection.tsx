import React from 'react';
import { motion } from 'framer-motion';
import chatIcon from '@assets/Mask_group_(12)_1779442133578.png';

export default function CTASection() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Red glow center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(204,19,19,0.18) 0%, transparent 70%)',
        }}
      />

      <div className="w-full max-w-2xl mx-auto px-4 md:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Label */}
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-5">
            Ready To Get Started
          </p>

          {/* Heading */}
          <h2 className="font-bebas text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-tight mb-5">
            Simple Pricing For Clubs.
          </h2>

          {/* Subtext */}
          <p className="text-white/50 text-sm md:text-base max-w-sm mx-auto mb-10 leading-relaxed">
            Start with member, dues tracking, and reminders. Add team communication when you're ready.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              className="font-bebas tracking-widest text-base text-white px-8 py-3.5 rounded-lg transition-opacity hover:opacity-90"
              style={{ background: '#CC1313' }}
            >
              Get Started Free
            </button>
            <button
              className="font-bebas tracking-widest text-base text-white px-8 py-3.5 rounded-lg transition-colors hover:bg-white/5"
              style={{ border: '1px solid rgba(255,255,255,0.4)' }}
            >
              See How it Work
            </button>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center gap-2">
            <img src={chatIcon} alt="" className="w-9 h-9 object-contain" />
            <p className="text-white/50 text-sm">Have questions? Email us at</p>
            <a
              href="mailto:info@fightstable.app"
              className="font-semibold text-white text-sm hover:text-primary transition-colors"
            >
              info@fightstable.app
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
