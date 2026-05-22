import React from 'react';
import { motion } from 'framer-motion';
import creditCardIcon from '@assets/credit-card_1_1779439327756.png';
import appleLogoIcon from '@assets/apple-logo-silver-1mjsdirro3dgpg29_1_1779439327755.png';

const methods = [
  {
    label: 'Credit/Debit\nCards',
    img: creditCardIcon,
    bg: '#2a1a0e',
  },
  {
    label: 'Apple Pay',
    img: appleLogoIcon,
    bg: '#1a1a1a',
  },
  {
    label: 'Google Pay',
    img: null,
    bg: '#0e1a2a',
    custom: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <text x="4" y="36" fontSize="36" fontWeight="bold" fontFamily="Arial">
          <tspan fill="#4285F4">G</tspan>
        </text>
        <circle cx="28" cy="24" r="10" fill="#4285F4" opacity="0.15" />
        <text x="6" y="36" fontSize="32" fontWeight="bold" fontFamily="Product Sans, Arial">
          <tspan fill="#4285F4">G</tspan>
          <tspan fill="#EA4335">o</tspan>
          <tspan fill="#FBBC05">o</tspan>
          <tspan fill="#34A853">g</tspan>
        </text>
      </svg>
    ),
  },
  {
    label: 'Cash App\nPay',
    img: null,
    bg: '#0e2a14',
    custom: (
      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: '#00D632' }}>
        <span className="text-black font-black text-2xl leading-none">$</span>
      </div>
    ),
  },
  {
    label: 'Offline\nPayment',
    img: null,
    bg: '#0e1a2a',
    custom: (
      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: '#1a8cff22' }}>
        <svg viewBox="0 0 24 24" className="w-8 h-8" fill="none">
          <rect x="2" y="5" width="20" height="14" rx="3" fill="#1a8cff" />
          <rect x="2" y="9" width="20" height="3" fill="#0a5bbf" />
          <rect x="5" y="14" width="4" height="2" rx="1" fill="white" opacity="0.7" />
        </svg>
      </div>
    ),
  },
];

export default function PaymentMethods() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Red side glows */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(204,19,19,0.25) 0%, transparent 70%)' }} />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(204,19,19,0.25) 0%, transparent 70%)' }} />

      <div className="w-full max-w-5xl mx-auto px-4 md:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Label */}
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary mb-4">
            Payments
          </p>

          {/* Heading */}
          <h2 className="font-bebas text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-tight mb-4">
            Accept All The Ways Your<br />Members Pay.
          </h2>

          {/* Subtext */}
          <p className="text-white/50 text-sm md:text-base max-w-lg mx-auto mb-14">
            Collect dues however your athletes prefer, and keep everything tracked in one place.
          </p>

          {/* Payment icons */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            {methods.map((method, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center gap-3"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center"
                  style={{ background: method.bg, border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  {method.img ? (
                    <img src={method.img} alt={method.label} className="w-12 h-12 object-contain" />
                  ) : (
                    method.custom
                  )}
                </div>
                <span className="text-white/70 text-xs font-medium whitespace-pre-line leading-tight text-center">
                  {method.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
