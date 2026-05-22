import React from 'react';
import { motion } from 'framer-motion';

export default function PaymentMethods() {
  const methods = [
    { name: "Apple Pay", icon: "🍏" }, // placeholders for logos
    { name: "Google Pay", icon: "G" },
    { name: "Visa", icon: "V" },
    { name: "Mastercard", icon: "M" },
    { name: "Bank Transfer", icon: "🏦" },
    { name: "Cash", icon: "💵" }
  ];

  return (
    <section className="py-20 border-y border-border/40 bg-card/30">
      <div className="container px-4 md:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bebas tracking-wide mb-10 uppercase">
            Accept all the ways your members pay
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {methods.map((method, i) => (
              <div 
                key={i} 
                className="flex items-center justify-center bg-card border border-border/50 rounded-xl px-6 py-4 min-w[120px] hover:border-primary/50 transition-colors"
              >
                {/* using text as placeholders since we can't use svg logos easily without real ones, but instruction said "grid of payment method icons/logos". I will just use stylized text to avoid emojis per instructions */}
                <span className="font-bebas text-xl text-muted-foreground">{method.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
