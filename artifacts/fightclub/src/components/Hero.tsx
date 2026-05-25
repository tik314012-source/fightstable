import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import fighterImg from '@assets/6dVO4B1p_1_(2)_1779437188878.png';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-black min-h-[90vh] flex items-center">

      {/* Full-bleed fighter image */}
      <div className="absolute inset-0 z-0">
        <img
          src={fighterImg}
          alt="Combat sports fighter"
          className="w-full h-full object-cover object-center"
          style={{
            maskImage: 'linear-gradient(to right, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.5) 40%, black 100%)',
            WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.5) 40%, black 100%)',
          }}
        />
        {/* Dark overlay on left for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Red glow bottom-left */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[400px] pointer-events-none z-0"
        style={{ background: 'radial-gradient(ellipse at bottom left, rgba(204,19,19,0.35) 0%, transparent 65%)' }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24">
        <div className="max-w-2xl">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span
              className="inline-block mb-6 py-1.5 px-4 rounded-sm bg-primary text-white text-xs font-bold tracking-widest"
              data-testid="badge-brand"
            >
              FightStable
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="font-bebas uppercase leading-[0.95] mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            data-testid="heading-hero"
          >
            <span className="block text-4xl md:text-5xl lg:text-[4rem] xl:text-[4.5rem] text-white whitespace-nowrap">
              BUILT FOR <span className="text-primary">BOXING, MMA</span> AND
            </span>
            <span className="block text-4xl md:text-5xl lg:text-[4rem] xl:text-[4.5rem] text-primary whitespace-nowrap">
              OTHER COMBAT SPORTS GYMS
            </span>
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            className="text-lg md:text-xl text-white font-semibold mb-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            data-testid="text-subheadline"
          >
            Track your members. Collect dues. Stay connected.
          </motion.p>

          {/* Description */}
          <motion.p
            className="text-sm md:text-base text-gray-400 mb-10 max-w-sm leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            data-testid="text-description"
          >
            Keep track of your members, your payments, and your team, all in one place.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28 }}
          >
            <Button
              size="lg"
              className="h-12 px-8 text-sm font-bold bg-primary hover:bg-primary/90 text-white border-0 rounded-sm btn-glow"
              data-testid="button-how-it-works"
            >
              See How It Works
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 px-8 text-sm font-bold border-white/40 text-white hover:bg-white/5 rounded-sm"
              data-testid="button-get-started"
            >
              Keep Get Started Free
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
