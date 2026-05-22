import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "How do I get started?",
      answer: "Getting started takes less than 5 minutes. Sign up for a free account, add your club details, and you can immediately start adding members or sending invites."
    },
    {
      question: "How do my members pay?",
      answer: "Members can pay via credit card, Apple Pay, Google Pay, or bank transfer through their self-service portal. We integrate securely with Stripe to handle all transactions."
    },
    {
      question: "Do my members need to download an app?",
      answer: "No. Your members can access everything through a mobile-optimized web portal. However, they can download the member app if they prefer push notifications."
    },
    {
      question: "Are there transaction fees?",
      answer: "FightHub charges 0% transaction fees. You only pay standard Stripe processing fees (typically 2.9% + 30¢ per successful card charge)."
    },
    {
      question: "Can I communicate with my members?",
      answer: "Yes, you can send announcements, schedule updates, or direct messages to all members, specific classes, or individuals via SMS and Email directly from the dashboard."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-secondary/20 border-t border-border/40">
      <div className="container px-4 md:px-6 max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bebas tracking-wide uppercase">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="w-full text-left">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                <AccordionTrigger className="text-lg font-medium hover:text-primary transition-colors text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
