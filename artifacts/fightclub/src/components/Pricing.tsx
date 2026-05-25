import React from 'react';
import { motion } from 'framer-motion';
import iconMembers from '@assets/Mask_group_(5)_1779439659357.png';
import iconCard from '@assets/Mask_group_(6)_1779439659356.png';
import iconBell from '@assets/Mask_group_(7)_1779439659356.png';
import iconChat from '@assets/Mask_group_(8)_1779439659356.png';
import iconGroup from '@assets/Mask_group_(9)_1779439659355.png';
import iconPhone from '@assets/Mask_group_(10)_1779439659355.png';
import iconShield from '@assets/Mask_group_(11)_1779439659355.png';

const starterFeatures = [
  { icon: iconMembers, text: 'Manage your Members' },
  { icon: iconCard, text: 'Track Dues' },
  { icon: iconBell, text: 'Automated Text\nand Email Reminders' },
];

const proFeatures = [
  { icon: iconChat, text: 'Team Chat for your Club' },
  { icon: iconGroup, text: 'Message Athletes\nin One Place' },
  { icon: iconPhone, text: 'Replace Scattered\nGroup Texts' },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-black relative overflow-hidden">
      {/* Red glow bottom-left — Figma style */}
      <div
        className="absolute left-0 bottom-0 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(204,19,19,0.5) 0%, transparent 65%)' }}
      />
      {/* Red glow bottom-right — Figma style */}
      <div
        className="absolute right-0 bottom-0 w-[600px] h-[600px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(204,19,19,0.5) 0%, transparent 65%)' }}
      />

      <div className="w-full max-w-5xl mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">
            Pricing
          </p>
          <h2 className="font-bebas text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-tight mb-4">
            Simple Pricing For Clubs.
          </h2>
          <p className="text-white/50 text-sm md:text-base max-w-md mx-auto">
            Start with roster, dues tracking, and reminders. Add team communication when you're ready.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Left card: NO MONTHLY FEE */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col rounded-2xl p-8"
            style={{
              background: '#1a1a1a',
              border: '1px solid rgba(204,19,19,0.5)',
              boxShadow: '0 0 40px -10px rgba(204,19,19,0.25)',
            }}
          >
            {/* Badge */}
            <div className="flex justify-center mb-6">
              <span
                className="font-bebas text-sm tracking-[0.2em] text-white px-5 py-1.5 rounded-md"
                style={{ border: '1px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.05)' }}
              >
                START HERE
              </span>
            </div>

            {/* Price */}
            <h3 className="font-bebas text-5xl md:text-6xl text-white mb-8 leading-tight">
              No Monthly Fee
            </h3>

            {/* Features */}
            <ul className="space-y-5 flex-1 mb-8">
              {starterFeatures.map((f, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(204,19,19,0.15)', border: '1px solid rgba(204,19,19,0.3)' }}
                  >
                    <img src={f.icon} alt="" className="w-7 h-7 object-contain" />
                  </div>
                  <span className="text-white/80 text-sm md:text-base font-medium whitespace-pre-line leading-tight">
                    {f.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* Info text */}
            <p className="text-white/30 text-xs flex items-center gap-1.5 mb-6">
              <span className="w-4 h-4 rounded-full border border-white/30 flex items-center justify-center text-[10px] flex-shrink-0">i</span>
              Platform and Payment processing applies
            </p>

            {/* CTA */}
            <button
              className="w-full font-bebas text-lg tracking-widest text-white py-3.5 rounded-lg transition-opacity hover:opacity-90"
              style={{ background: '#CC1313' }}
            >
              Get Started Free
            </button>
          </motion.div>

          {/* Right card: $25/MONTH */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col rounded-2xl p-8"
            style={{
              background: '#1a1a1a',
              border: '1px solid rgba(204,19,19,0.5)',
              boxShadow: '0 0 40px -10px rgba(204,19,19,0.25)',
            }}
          >
            {/* Badge */}
            <div className="flex justify-center mb-6">
              <span
                className="font-bebas text-sm tracking-[0.2em] text-white px-5 py-1.5 rounded-md"
                style={{ border: '1px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.05)' }}
              >
                ADD TEAM COMMUNICATION
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-1 mb-8">
              <span className="font-bebas text-6xl md:text-7xl text-primary leading-none">
                $25
              </span>
              <span className="font-bebas text-xl text-primary tracking-widest">
                / MONTH
              </span>
            </div>

            {/* Features */}
            <ul className="space-y-5 flex-1 mb-8">
              {proFeatures.map((f, i) => (
                <li key={i} className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(204,19,19,0.15)', border: '1px solid rgba(204,19,19,0.3)' }}
                  >
                    <img src={f.icon} alt="" className="w-7 h-7 object-contain" />
                  </div>
                  <span className="text-white/80 text-sm md:text-base font-medium whitespace-pre-line leading-tight">
                    {f.text}
                  </span>
                </li>
              ))}
            </ul>

            {/* Spacer to align button with left card */}
            <div className="mb-6" />

            {/* CTA */}
            <button
              className="w-full font-bebas text-lg tracking-widest text-white py-3.5 rounded-lg transition-opacity hover:opacity-90"
              style={{ background: '#CC1313' }}
            >
              Unlock Team Chat
            </button>
          </motion.div>
        </div>

        {/* Bottom guarantee */}
        <motion.div
          className="flex items-center justify-center gap-2 mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <img src={iconShield} alt="" className="w-5 h-5 object-contain" />
          <span className="text-white/50 text-sm">No contracts. Cancel anytime.</span>
        </motion.div>
      </div>
    </section>
  );
}
