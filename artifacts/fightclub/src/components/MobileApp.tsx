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
            className="flex justify-center md:justify-end items-center relative py-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Back phone (tilted behind) */}
            <div
              className="absolute w-48 md:w-52 h-[370px] md:h-[420px] rounded-[2.5rem] shadow-2xl"
              style={{
                background: 'linear-gradient(145deg, #2a2a2a 0%, #1a1a1a 100%)',
                border: '1.5px solid rgba(255,255,255,0.12)',
                transform: 'rotate(8deg) translateX(60px) translateY(10px)',
                zIndex: 1,
              }}
            />

            {/* Front phone */}
            <div
              className="relative w-52 md:w-60 h-[400px] md:h-[460px] rounded-[2.5rem] shadow-2xl flex flex-col items-center justify-center"
              style={{
                background: 'linear-gradient(160deg, #1c1c1c 0%, #111111 60%, #0d0d0d 100%)',
                border: '1.5px solid rgba(255,255,255,0.18)',
                zIndex: 2,
              }}
            >
              {/* Dynamic island / notch */}
              <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full" />

              {/* Screen content */}
              <div className="flex flex-col items-center">
                <img
                  src={hexLogo}
                  alt="FightStable"
                  className="w-24 h-24 object-contain mb-4"
                />
                <span className="font-bebas text-2xl tracking-widest text-white">
                  FIGHT<span className="text-primary">STABLE</span>
                </span>
              </div>

              {/* Home bar */}
              <div
                className="absolute bottom-5 w-28 h-[4px] rounded-full"
                style={{ background: 'rgba(255,255,255,0.25)' }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
