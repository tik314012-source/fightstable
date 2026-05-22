import React from 'react';
import { motion } from 'framer-motion';
import appStoreBadge from '@assets/App_Store_2_1779439327755.png';
import googlePlayBadge from '@assets/Google_Play_2_1779439327755.png';
import hexLogo from '@assets/Final_File_03_2_1779438918431.png';

export default function MobileApp() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Red glow bottom-left */}
      <div
        className="absolute bottom-0 left-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(204,19,19,0.3) 0%, transparent 70%)' }}
      />

      <div className="w-full max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <motion.div
            className="flex flex-col items-center text-center md:items-start md:text-left"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Label */}
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">
              FightStable App
            </p>

            {/* Heading */}
            <h2 className="font-bebas text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-none mb-6">
              Run Your Club From<br />Anywhere.
            </h2>

            {/* Subtext */}
            <p className="text-white/50 text-sm md:text-base leading-relaxed max-w-sm mb-8">
              Manage members, track payments, and stay connected all from your phone.
            </p>

            {/* Store badges */}
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
              <a href="#" className="block">
                <img
                  src={googlePlayBadge}
                  alt="Get it on Google Play"
                  className="h-12 object-contain"
                />
              </a>
              <a href="#" className="block">
                <img
                  src={appStoreBadge}
                  alt="Available on the App Store"
                  className="h-12 object-contain"
                />
              </a>
            </div>

            {/* Bullet */}
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm bg-primary flex-shrink-0" />
              <span className="text-white/60 text-sm font-medium">
                Built for mobile. Built for coaches.
              </span>
            </div>
          </motion.div>

          {/* Right: Phone mockup */}
          <motion.div
            className="flex justify-center md:justify-end items-center relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Back phone (slightly behind) */}
            <div
              className="absolute right-8 top-4 w-48 md:w-56 h-[380px] md:h-[440px] rounded-[2.5rem] border border-white/10 shadow-2xl"
              style={{ background: '#0f0f0f', transform: 'rotate(6deg) translateX(40px)' }}
            />

            {/* Front phone */}
            <div
              className="relative w-52 md:w-60 h-[400px] md:h-[460px] rounded-[2.5rem] border border-white/15 shadow-2xl flex flex-col items-center justify-center"
              style={{ background: '#0a0a0a' }}
            >
              {/* Notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-5 bg-black rounded-full" />

              {/* Logo on phone screen */}
              <img
                src={hexLogo}
                alt="FightStable"
                className="w-28 h-28 object-contain opacity-90"
              />
              <span className="font-bebas text-2xl tracking-widest text-white mt-3">
                FIGHT<span className="text-primary">STABLE</span>
              </span>

              {/* Home bar */}
              <div className="absolute bottom-4 w-24 h-1 bg-white/30 rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
