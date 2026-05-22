import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import fighterImg from '@assets/6dVO4B1p_1_(2)_1779437188878.png';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-black min-h-[90vh] flex items-center">

      {/* Subtle background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Red glow behind fighter */}
      <div className="absolute right-0 top-0 w-1/2 h-full">
        <div className="absolute inset-0 bg-gradient-to-l from-primary/30 via-primary/10 to-transparent" />
        <div className="absolute bottom-0 right-0 w-3/4 h-3/4 bg-primary/20 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20 lg:py-0 min-h-[90vh]">

        {/* Left: Content */}
        <div className="flex flex-col justify-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <span
              className="inline-block mb-6 py-1.5 px-4 rounded-sm bg-primary text-white text-xs font-bold tracking-widest uppercase"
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
            <span className="block text-5xl md:text-6xl lg:text-7xl text-white">
              BUILT FOR <span className="text-primary">BOXING, MMA</span> AND
            </span>
            <span className="block text-5xl md:text-6xl lg:text-7xl text-primary">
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
            className="text-sm md:text-base text-gray-400 mb-10 max-w-md leading-relaxed"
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

        {/* Right: Fighter Photo */}
        <motion.div
          className="relative flex items-end justify-center lg:justify-end h-full"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {/* Red glow circle under photo */}
          <div className="absolute bottom-0 right-0 w-4/5 h-4/5 bg-primary/15 blur-[80px] rounded-full pointer-events-none" />

          <img
            src={fighterImg}
            alt="Combat sports fighter"
            className="relative z-10 w-full max-w-lg lg:max-w-full h-auto object-cover object-top max-h-[85vh]"
            style={{ maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)' }}
            data-testid="img-fighter"
          />
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
