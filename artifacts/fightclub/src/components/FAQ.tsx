import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'How do I get started?',
    answer:
      'Download the FightStable app, create your account, connect payments, and add your members. From there, you can send payment links, track dues, manage your club, and send automated reminders from your phone. You can also enable team chat if you want to communicate with your members inside the app.',
  },
  {
    question: 'How do payments work?',
    answer:
      'Members receive a payment link via SMS or email. They pay online using credit/debit cards, Apple Pay, Google Pay, or Cash App. All payments are tracked automatically inside FightStable so you always know who has paid and who hasn\'t.',
  },
  {
    question: 'Do my members need to download the app?',
    answer:
      'No. Members can pay and manage their profile through a mobile-optimized web link — no app required. The FightStable app is for coaches and club owners to manage everything on the go.',
  },
  {
    question: 'Do I have to chase payments manually?',
    answer:
      'No. FightStable sends automated text and email reminders to members when dues are due or overdue. You get notified when payments come in, so you can stay focused on coaching instead of chasing money.',
  },
  {
    question: 'What does it cost?',
    answer:
      'There is no monthly fee to get started. You only pay when your members pay — a small platform and payment processing fee applies. Add Team Chat for $25/month to unlock in-app messaging for your club.',
  },
  {
    question: 'How do I communicate with my members?',
    answer:
      'With the Team Chat add-on, you can message all your members in one place, create group chats, and replace scattered group texts. Send announcements, schedule updates, and direct messages right from the app.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const [showAll, setShowAll] = useState(false);

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 6);

  return (
    <section id="faq" className="py-24 bg-black relative overflow-hidden">
      {/* Red glow right side — Figma style */}
      <div
        className="absolute top-1/2 -translate-y-1/2 right-0 w-96 h-96 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(204,19,19,0.35) 0%, transparent 70%)' }}
      />

      <div className="w-full max-w-3xl mx-auto px-4 md:px-6 relative z-10">
        {/* Heading */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="font-bebas text-5xl md:text-6xl text-white uppercase tracking-wide"
            style={{ textDecoration: 'underline', textDecorationColor: 'rgba(255,255,255,0.6)', textUnderlineOffset: '8px' }}
          >
            Frequently Asked Questions
          </h2>
        </motion.div>

        {/* Accordion items */}
        <div className="flex flex-col gap-3">
          {visibleFaqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                {/* Question row */}
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : i)}
                  className="w-full flex items-center gap-4 px-5 py-4 rounded-xl text-left transition-colors"
                  style={{
                    background: '#111111',
                    border: `1px solid ${isOpen ? 'rgba(204,19,19,0.7)' : 'rgba(204,19,19,0.35)'}`,
                    boxShadow: isOpen ? '0 0 20px -6px rgba(204,19,19,0.3)' : 'none',
                  }}
                >
                  {/* Number circle */}
                  <span
                    className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bebas text-base text-white"
                    style={{ background: '#CC1313' }}
                  >
                    {i + 1}.
                  </span>

                  {/* Question text */}
                  <span className="flex-1 text-white font-medium text-base md:text-lg tracking-wide">
                    {faq.question}
                  </span>

                  {/* Chevron */}
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-white/60 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-white/60 flex-shrink-0" />
                  )}
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="px-5 py-5 rounded-b-xl"
                        style={{
                          background: '#0d0d0d',
                          border: '1px solid rgba(204,19,19,0.35)',
                          borderTop: 'none',
                          marginTop: '-4px',
                        }}
                      >
                        <p className="text-white/60 text-sm md:text-base leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* See More button */}
        {!showAll && (
          <motion.div
            className="flex justify-center mt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <button
              onClick={() => setShowAll(true)}
              className="font-bebas tracking-widest text-sm text-white px-8 py-2.5 rounded-md transition-colors hover:bg-primary/10"
              style={{ border: '1px solid #CC1313', color: 'white' }}
            >
              See More
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
