'use client';

import React from 'react';
import { motion } from 'framer-motion';

const reviews = [
  {
    name: 'Alex R.',
    text: 'The best hydration I’ve had during my marathon prep. The flavor is incredible.',
    rating: 5
  },
  {
    name: 'Sarah M.',
    text: 'Finally a sports drink that doesn’t taste like sugar water. Arctic Blast is the winner.',
    rating: 5
  },
  {
    name: 'Jordan K.',
    text: 'Zero sugar but full of fuel. This is the future of performance drinks.',
    rating: 5
  }
];

export default function ReviewsSection() {
  return (
    <section className="min-h-screen py-24 px-6 flex flex-col items-center justify-center bg-gradient-to-b from-primeRed to-primeBlue/20">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-7xl md:text-9xl font-bebas font-bold text-white mb-4">WHAT ATHLETES SAY</h2>
        <p className="text-white/60 font-medium tracking-widest uppercase">Verified Performance Feedback</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl w-full">
        {reviews.map((review, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative bg-white/5 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors"
          >
            <div className="flex gap-1 mb-6 text-primeRed">
              {[...Array(review.rating)].map((_, i) => (
                <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-xl italic text-white/80 mb-8 leading-relaxed">"{review.text}"</p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-primeRed/20 flex items-center justify-center font-bold text-primeRed">
                {review.name[0]}
              </div>
              <div className="font-bebas text-2xl tracking-wide">{review.name}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
