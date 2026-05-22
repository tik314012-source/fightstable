import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

export default function AppShowcase() {
  const points = [
    "Clean, intuitive mobile-first interface",
    "Self-service member portal",
    "Digital waivers and sign-ups",
    "Real-time attendance tracking"
  ];

  return (
    <section className="py-24 bg-secondary/30 relative border-y border-border/40">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          <motion.div 
            className="flex-1 w-full max-w-xl lg:max-w-none"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative mx-auto w-[280px] h-[580px] sm:w-[320px] sm:h-[650px] bg-black rounded-[3rem] border-[8px] border-zinc-800 shadow-2xl overflow-hidden">
              {/* Phone Notch */}
              <div className="absolute top-0 inset-x-0 h-6 bg-zinc-800 rounded-b-3xl w-40 mx-auto z-20"></div>
              
              {/* Mock App UI */}
              <div className="absolute inset-0 bg-background pt-12 px-4 pb-6 flex flex-col gap-4 z-10 overflow-hidden">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bebas tracking-wide text-xl">DASHBOARD</h3>
                    <p className="text-xs text-muted-foreground">Today's Overview</p>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                    <span className="font-bebas text-primary">JD</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-card rounded-xl p-3 border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Total Members</p>
                    <p className="font-bebas text-2xl text-white">248</p>
                    <p className="text-[10px] text-green-500">+12 this month</p>
                  </div>
                  <div className="bg-card rounded-xl p-3 border border-border/50">
                    <p className="text-xs text-muted-foreground mb-1">Revenue</p>
                    <p className="font-bebas text-2xl text-white">$14.2k</p>
                    <p className="text-[10px] text-green-500">+8% this month</p>
                  </div>
                </div>

                <div className="mt-2 flex-1 flex flex-col gap-2">
                  <h4 className="font-bebas tracking-wide text-lg text-muted-foreground border-b border-border/50 pb-1">TODAY'S CLASSES</h4>
                  
                  <div className="bg-card rounded-xl p-3 border border-border/50 border-l-4 border-l-primary flex justify-between items-center">
                    <div>
                      <p className="font-bold text-sm">Muay Thai Fundamentals</p>
                      <p className="text-xs text-muted-foreground">17:00 - 18:30 • Coach Mike</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bebas text-xl">18/24</p>
                    </div>
                  </div>
                  
                  <div className="bg-card rounded-xl p-3 border border-border/50 border-l-4 border-l-blue-500 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-sm">BJJ No-Gi Advanced</p>
                      <p className="text-xs text-muted-foreground">18:30 - 20:00 • Coach Sarah</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bebas text-xl">22/24</p>
                    </div>
                  </div>
                  
                  <div className="bg-card rounded-xl p-3 border border-border/50 border-l-4 border-l-zinc-500 flex justify-between items-center opacity-60">
                    <div>
                      <p className="font-bold text-sm">Open Mat</p>
                      <p className="text-xs text-muted-foreground">20:00 - 21:30</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bebas text-xl">--/--</p>
                    </div>
                  </div>
                </div>
                
                {/* Bottom Nav Bar */}
                <div className="h-16 bg-card border-t border-border/50 absolute bottom-0 left-0 right-0 flex justify-around items-center px-6">
                  <div className="h-1 w-12 bg-white rounded-full absolute bottom-2 left-1/2 -translate-x-1/2"></div>
                  <div className="w-6 h-6 rounded bg-primary"></div>
                  <div className="w-6 h-6 rounded bg-muted"></div>
                  <div className="w-6 h-6 rounded bg-muted"></div>
                  <div className="w-6 h-6 rounded bg-muted"></div>
                </div>
              </div>
              
              {/* Glow Effect Behind Phone */}
              <div className="absolute -inset-4 bg-primary/20 blur-3xl -z-10 rounded-full"></div>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bebas tracking-wide mb-6 uppercase leading-tight">
              Powerful tools.<br />
              <span className="text-primary">Zero friction.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              We built FightHub to get out of your way. Spend less time behind a screen and more time on the mats.
            </p>

            <ul className="space-y-4">
              {points.map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-lg">
                  <CheckCircle2 className="text-primary h-6 w-6 flex-shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
