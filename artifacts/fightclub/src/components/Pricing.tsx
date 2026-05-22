import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background relative">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bebas tracking-wide mb-4 uppercase"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Simple pricing for clubs. <span className="text-primary">No hidden fees.</span>
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Start for free, upgrade when you need more power.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Tier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="flex flex-col h-full bg-card border-border/50">
              <CardHeader>
                <CardTitle className="text-2xl font-bebas tracking-wider text-muted-foreground">STARTER</CardTitle>
                <div className="mt-4 flex items-baseline text-6xl font-bebas">
                  $0
                  <span className="ml-1 text-xl text-muted-foreground font-sans tracking-normal">/month</span>
                </div>
                <CardDescription className="mt-2 text-base">Perfect for new or small clubs just getting started.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {['Up to 50 active members', 'Basic attendance tracking', 'Digital waivers', 'Email support'].map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full font-bebas text-lg tracking-wide h-12" variant="outline">
                  Get Started Free
                </Button>
              </CardFooter>
            </Card>
          </motion.div>

          {/* Pro Tier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="flex flex-col h-full bg-card border-primary relative overflow-hidden shadow-[0_0_30px_-10px_rgba(219,39,39,0.3)]">
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                Most Popular
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-bebas tracking-wider text-primary">PRO</CardTitle>
                <div className="mt-4 flex items-baseline text-6xl font-bebas">
                  $49
                  <span className="ml-1 text-xl text-muted-foreground font-sans tracking-normal">/club/month</span>
                </div>
                <CardDescription className="mt-2 text-base">Everything you need to run and scale a professional gym.</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {['Unlimited active members', 'Automated recurring billing', 'Mass SMS & Email messaging', 'Rank & belt promotions tracking', 'Priority 24/7 support'].map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full font-bebas text-lg tracking-wide h-12 btn-glow">
                  Start Pro Trial
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
