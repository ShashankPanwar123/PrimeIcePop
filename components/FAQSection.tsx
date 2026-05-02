'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'What makes Prime Ice Pop different from other sports drinks?',
    a: 'Prime Ice Pop combines 834mg of electrolytes, 250mg of BCAAs, and 10% real coconut water — all with zero added sugar. Most competitors deliver less than 200mg of electrolytes and are loaded with sugar.'
  },
  {
    q: 'Is it suitable for everyday hydration, not just sports?',
    a: 'Absolutely. With only 25 calories and zero sugar, Prime Ice Pop is perfect for daily hydration whether you\'re crushing a workout or just staying sharp at your desk.'
  },
  {
    q: 'Where can I buy Prime Ice Pop?',
    a: 'Prime Ice Pop is available on primehyd.com and at major retailers including Walmart, Target, Aldi, and Amazon. Use the "Build Your Case" section to order a custom bundle directly.'
  },
  {
    q: 'Does it contain caffeine or stimulants?',
    a: 'No. Prime Ice Pop is stimulant-free and caffeine-free. It\'s designed for clean, sustained performance hydration without any crashes.'
  },
  {
    q: 'Can kids drink Prime Ice Pop?',
    a: 'Yes — with zero sugar, no caffeine, and a natural ingredient list, Prime Ice Pop is appropriate for all ages. Always check with your doctor if you have specific dietary concerns.'
  },
  {
    q: 'How many bottles should I drink per day?',
    a: 'One to two bottles per day is ideal, especially around exercise. Each bottle delivers a complete electrolyte profile to keep you at peak performance.'
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-32 px-6 bg-white text-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-7xl md:text-9xl font-bebas font-black tracking-tighter">GOT QUESTIONS?</h2>
          <p className="text-gray-400 uppercase tracking-[0.3em] font-bold text-sm mt-4">Everything you need to know</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="border border-gray-100 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-8 py-6 text-left hover:bg-gray-50 transition-colors group"
              >
                <span className="font-bold text-lg pr-8 group-hover:text-primeBlue transition-colors">{faq.q}</span>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${open === i ? 'bg-primeBlue text-white' : 'bg-gray-100 text-gray-400'}`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    className="overflow-hidden"
                  >
                    <p className="px-8 pb-6 text-gray-500 leading-relaxed font-medium border-t border-gray-100 pt-5">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
