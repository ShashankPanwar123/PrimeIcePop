'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 834, suffix: 'mg', label: 'Electrolytes', color: '#0072BC' },
  { value: 10,  suffix: '%',  label: 'Coconut Water', color: '#0072BC' },
  { value: 250, suffix: 'mg', label: 'BCAAs',          color: '#E31C23' },
  { value: 0,   suffix: 'g',  label: 'Added Sugar',    color: '#E31C23' },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function StatsSection() {
  return (
    <section className="py-32 px-6 bg-black text-white overflow-hidden">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center text-5xl md:text-7xl font-bebas font-black tracking-widest mb-20 text-white/20 uppercase"
      >
        By The Numbers
      </motion.h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-1 max-w-7xl mx-auto">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group relative flex flex-col items-center justify-center py-16 border border-white/5 hover:border-white/20 transition-colors"
          >
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity"
              style={{ backgroundColor: stat.color }}
            />
            <div
              className="text-6xl md:text-8xl xl:text-9xl font-bebas font-black tabular-nums"
              style={{ color: stat.color }}
            >
              <Counter target={stat.value} suffix={stat.suffix} />
            </div>
            <p className="mt-3 text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-white/40">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
