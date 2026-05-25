import React from 'react';
import { motion } from 'framer-motion';
import appStoreBadge from '@assets/App_Store_2_1779439327755.png';
import googlePlayBadge from '@assets/Google_Play_2_1779439327755.png';
import phoneMockup from '@assets/app_screen_07_1_(1)_1779689078536.png';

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

          {/* Right: Real phone mockup image */}
          <motion.div
            className="flex justify-center md:justify-end items-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src={phoneMockup}
              alt="FightStable Mobile App"
              className="w-full max-w-[420px] md:max-w-[500px] object-contain drop-shadow-2xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
