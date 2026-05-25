import React from 'react';
import { motion } from 'framer-motion';
import ownerPhoto from '@assets/image_1779443170338.png';
import textureBg from '@assets/image_1779443240811.png';
import usaBoxingLogo from '@assets/USA_boxing_logo02_1_1779438918430.png';
import fightCauseLogo from '@assets/FIGHT+CAUSE+(1)_1_1779438918430.png';
import ringIcon from '@assets/Mask_group_(1)_1779438918431.png';

const credentials = [
  {
    icon: ringIcon,
    label: 'Club Owner',
    isImg: true,
  },
  {
    icon: usaBoxingLogo,
    label: 'Coaching Education\nClinician',
    isImg: true,
  },
  {
    icon: fightCauseLogo,
    label: 'Founder Of\nFightCause',
    isImg: true,
  },
];

export default function FounderSection() {
  return (
    <section className="relative bg-black overflow-hidden py-20 md:py-28">
      {/* Watermark: repeated FIGHT STA vertically on left — Figma style */}
      <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-center pointer-events-none select-none z-0 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => {
          const colors = [
            'rgba(255,255,255,0.12)',
            '#CC1313',
            'rgba(255,255,255,0.07)',
            '#CC1313',
            'rgba(255,255,255,0.10)',
            'rgba(255,255,255,0.05)',
            '#CC1313',
            'rgba(255,255,255,0.08)',
          ];
          return (
            <span
              key={i}
              className="font-bebas text-6xl md:text-7xl lg:text-8xl leading-tight tracking-widest whitespace-nowrap"
              style={{ color: colors[i], fontWeight: 900 }}
            >
              FIGHT STA
            </span>
          );
        })}
      </div>

      <div className="w-full max-w-6xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-0 items-center">
          {/* Left: Text content */}
          <motion.div
            className=""
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Label */}
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-3">
              About The Founder &nbsp;·&nbsp; Joshua Muñoz, MBA
            </p>

            {/* Heading */}
            <h2 className="font-bebas text-5xl md:text-6xl lg:text-7xl leading-none text-white uppercase mb-6">
              Built by a Coach,<br />For Coaches.
            </h2>

            {/* Body */}
            <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-sm mb-10">
              I built FightStable for coaches and club owners because managing members, dues, and communication shouldn't be scattered or time consuming. It should be simple so you can focus on developing your fighters.
            </p>

            {/* Credentials */}
            <div className="flex items-start gap-8 md:gap-10">
              {credentials.map((cred, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center text-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * i }}
                >
                  <div className="w-14 h-14 flex items-center justify-center">
                    <img
                      src={cred.icon}
                      alt={cred.label}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className="text-white/80 text-xs font-medium leading-tight whitespace-pre-line">
                    {cred.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Photo with texture background */}
          <motion.div
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Diagonal texture background */}
            <div
              className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none"
              style={{ opacity: 0.6 }}
            >
              <img
                src={textureBg}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            {/* Owner photo — already has red oval composited in */}
            <div className="relative z-10">
              <img
                src={ownerPhoto}
                alt="Joshua Muñoz, Founder of FightStable"
                className="w-[320px] md:w-[420px] object-contain"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
