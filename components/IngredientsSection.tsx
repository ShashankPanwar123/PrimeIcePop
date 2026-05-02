'use client';

import React from 'react';
import { motion } from 'framer-motion';

const ingredients = [
  {
    name: 'Electrolyte Blend',
    amount: '834mg',
    description: 'Sodium, potassium & magnesium to replace exactly what you sweat out during peak effort.',
    icon: '⚡',
    color: '#0072BC',
  },
  {
    name: 'Coconut Water',
    amount: '10%',
    description: 'Real, natural coconut water for a smooth, tropical base that carries nutrients fast.',
    icon: '🥥',
    color: '#00A651',
  },
  {
    name: 'BCAAs',
    amount: '250mg',
    description: 'Branched-Chain Amino Acids to accelerate muscle recovery and reduce soreness post-workout.',
    icon: '💪',
    color: '#E31C23',
  },
  {
    name: 'Added Sugar',
    amount: '0g',
    description: 'Absolutely zero added sugar. Sweetened with naturally-derived, calorie-free alternatives.',
    icon: '🚫',
    color: '#6B7280',
  },
  {
    name: 'Calories',
    amount: '25',
    description: 'A minimal caloric footprint means you can sip all day without disrupting your nutrition plan.',
    icon: '🔥',
    color: '#F59E0B',
  },
  {
    name: 'Artificial Colors',
    amount: 'None',
    description: 'Vibrantly colored naturally. No synthetic dyes — just clean, honest ingredients.',
    icon: '🎨',
    color: '#8B5CF6',
  },
];

export default function IngredientsSection() {
  return (
    <section className="py-32 px-6 bg-gradient-to-br from-gray-950 to-black text-white overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <p className="text-primeBlue font-bold uppercase tracking-[0.4em] text-sm mb-4">Clean Label Promise</p>
        <h2 className="text-7xl md:text-9xl font-bebas font-black tracking-tighter">WHAT'S INSIDE</h2>
        <p className="text-white/30 font-medium mt-4 max-w-xl mx-auto">
          No fillers. No shortcuts. Every ingredient earns its place.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {ingredients.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-white/20 transition-all cursor-default overflow-hidden"
          >
            {/* Glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity rounded-3xl blur-xl"
              style={{ backgroundColor: item.color }}
            />

            <div className="relative z-10">
              <div className="text-5xl mb-6">{item.icon}</div>

              <div className="flex items-end gap-3 mb-3">
                <span className="font-bebas font-black text-5xl" style={{ color: item.color }}>
                  {item.amount}
                </span>
              </div>

              <h3 className="font-bebas text-2xl tracking-wide mb-3 text-white">{item.name}</h3>
              <p className="text-white/40 text-sm leading-relaxed font-medium">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
