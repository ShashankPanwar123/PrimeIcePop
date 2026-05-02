'use client';

import React from 'react';
import { motion } from 'framer-motion';

const rows = [
  { feature: 'Electrolytes',    prime: '834mg', competitor: '~200mg' },
  { feature: 'Coconut Water',   prime: '10%',   competitor: '0%' },
  { feature: 'BCAAs',           prime: '250mg', competitor: '0mg' },
  { feature: 'Added Sugar',     prime: '0g',    competitor: '28g' },
  { feature: 'Artificial Color',prime: 'None',  competitor: 'Yes' },
  { feature: 'Calories',        prime: '25',    competitor: '160' },
];

export default function ComparisonTable() {
  return (
    <section className="py-32 px-6 bg-white text-black">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto"
      >
        <h2 className="text-7xl md:text-9xl font-bebas font-black tracking-tighter mb-4 text-center">
          WHY PRIME WINS
        </h2>
        <p className="text-center text-gray-400 uppercase tracking-[0.3em] font-bold text-sm mb-16">
          Prime Ice Pop vs. The Competition
        </p>

        <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl">
          {/* Header */}
          <div className="grid grid-cols-3 bg-black text-white">
            <div className="py-6 px-8 font-bebas text-xl tracking-widest text-white/40">FEATURE</div>
            <div className="py-6 px-8 font-bebas text-xl tracking-widest text-primeBlue text-center border-x border-white/10">PRIME ICE POP</div>
            <div className="py-6 px-8 font-bebas text-xl tracking-widest text-white/30 text-center">THE REST</div>
          </div>

          {rows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className={`grid grid-cols-3 border-t border-gray-100 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'} group hover:bg-primeBlue/5 transition-colors`}
            >
              <div className="py-6 px-8 font-bold uppercase text-gray-500 text-sm tracking-widest">{row.feature}</div>
              <div className="py-6 px-8 text-center border-x border-gray-100 group-hover:border-primeBlue/20 transition-colors">
                <span className="font-bebas text-3xl text-primeBlue">{row.prime}</span>
              </div>
              <div className="py-6 px-8 text-center">
                <span className="font-bebas text-3xl text-gray-300 line-through decoration-primeRed">{row.competitor}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
