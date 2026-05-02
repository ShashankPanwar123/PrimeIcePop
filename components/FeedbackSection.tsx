'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FeedbackSection() {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || !message.trim()) return;
    setSubmitted(true);
  };

  const labels = ['', 'Poor', 'Fair', 'Good', 'Great', 'Perfect'];

  return (
    <section className="py-32 px-6 bg-gradient-to-br from-black via-gray-950 to-black text-white">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primeBlue font-bold uppercase tracking-[0.4em] text-sm mb-4">Your Voice Matters</p>
          <h2 className="text-7xl md:text-9xl font-bebas font-black tracking-tighter">RATE THE FREEZE</h2>
          <p className="text-white/40 mt-4 font-medium">Share your Prime Ice Pop experience</p>
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-24"
            >
              <div className="text-8xl mb-6">🧊</div>
              <h3 className="text-5xl font-bebas font-black text-primeBlue mb-4">STAY FROZEN!</h3>
              <p className="text-white/50 font-medium">Thanks for your feedback. You're officially part of the Prime crew.</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleSubmit}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 space-y-8 backdrop-blur-md"
            >
              {/* Star Rating */}
              <div className="text-center">
                <p className="text-sm uppercase tracking-widest font-bold text-white/40 mb-6">Your Rating</p>
                <div className="flex justify-center gap-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHovered(star)}
                      onMouseLeave={() => setHovered(0)}
                      className="transition-transform hover:scale-125"
                    >
                      <svg
                        className={`w-12 h-12 transition-colors ${
                          star <= (hovered || rating) ? 'fill-primeRed' : 'fill-white/10'
                        }`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </button>
                  ))}
                </div>
                <AnimatePresence>
                  {(hovered || rating) > 0 && (
                    <motion.p
                      key={hovered || rating}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-3 font-bebas text-2xl text-primeRed tracking-widest"
                    >
                      {labels[hovered || rating]}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-white/40 mb-3">Your Name (optional)</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex R."
                  className="w-full bg-white/5 border border-white/10 focus:border-primeBlue rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none transition-colors font-medium"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-white/40 mb-3">Your Experience</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how Prime Ice Pop fueled your performance..."
                  rows={4}
                  className="w-full bg-white/5 border border-white/10 focus:border-primeBlue rounded-xl px-5 py-4 text-white placeholder-white/20 focus:outline-none transition-colors font-medium resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={rating === 0 || !message.trim()}
                className="w-full bg-primeBlue font-bebas text-3xl py-5 rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl disabled:opacity-30 disabled:pointer-events-none tracking-widest"
              >
                SUBMIT FEEDBACK
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
