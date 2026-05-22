import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import screen2 from '@assets/app_screen_2_1779437590444.png';
import screen3 from '@assets/app_screen_3_1779437590445.png';
import screen4 from '@assets/app_screen_04_1_1779437590445.png';

const points = [
  'Add And Manage Members',
  "Track Who's Paid And Who Hasn't",
  'Accept Payments',
  'Automate Reminders',
  'Chat With Your Team',
];

export default function AppShowcase() {
  return (
    <section id="about" className="relative bg-black overflow-hidden py-24">
      {/* Red glow left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      {/* FIGHT STA watermark */}
      <div className="absolute bottom-0 left-0 font-bebas text-[14vw] text-white/[0.03] leading-none select-none pointer-events-none whitespace-nowrap">
        FIGHT STA
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left: Copy */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center"
        >
          <span className="text-primary text-xs font-bold tracking-widest uppercase mb-4" data-testid="label-showcase">
            INSIDE FIGHTSTABLE
          </span>

          <h2 className="font-bebas text-5xl md:text-6xl lg:text-7xl text-white uppercase leading-[0.92] mb-5" data-testid="heading-showcase">
            EVERYTHING YOU NEED<br />
            TO RUN YOUR CLUB
          </h2>

          <p className="text-gray-400 text-sm mb-8 leading-relaxed max-w-sm" data-testid="text-showcase-desc">
            Built specifically for coaches and their teams.<br />
            Just what you actually need.
          </p>

          <ul className="space-y-3 mb-10">
            {points.map((point, i) => (
              <li key={i} className="flex items-center gap-3 text-white text-sm font-medium" data-testid={`item-feature-${i}`}>
                <CheckCircle2 className="text-primary h-4 w-4 flex-shrink-0" />
                {point}
              </li>
            ))}
          </ul>

          <a
            href="#"
            className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
            data-testid="link-download"
          >
            Download Now <span className="text-lg">→</span>
          </a>
        </motion.div>

        {/* Right: Staggered phone screenshots */}
        <div className="relative flex items-center justify-center h-[520px] md:h-[600px]">

          {/* Glow behind phones */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-2/3 h-2/3 bg-primary/15 blur-[80px] rounded-full" />
          </div>

          {/* Left phone — Reminders (back-left, tilted) */}
          <motion.div
            className="absolute left-0 bottom-0 z-10"
            style={{ transform: 'rotate(-6deg)' }}
            initial={{ opacity: 0, x: -30, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img
              src={screen4}
              alt="Reminders screen"
              className="w-[160px] md:w-[190px] drop-shadow-2xl"
              data-testid="img-screen-reminders"
            />
          </motion.div>

          {/* Center phone — Dashboard (front, no tilt) */}
          <motion.div
            className="relative z-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
          >
            <img
              src={screen2}
              alt="Dashboard screen"
              className="w-[190px] md:w-[230px] drop-shadow-[0_20px_60px_rgba(204,19,19,0.35)]"
              data-testid="img-screen-dashboard"
            />
          </motion.div>

          {/* Right phone — Team Chat (back-right, tilted) */}
          <motion.div
            className="absolute right-0 bottom-0 z-10"
            style={{ transform: 'rotate(6deg)' }}
            initial={{ opacity: 0, x: 30, y: 20 }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <img
              src={screen3}
              alt="Team chat screen"
              className="w-[160px] md:w-[190px] drop-shadow-2xl"
              data-testid="img-screen-chat"
            />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
