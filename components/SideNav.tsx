'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const sections = [
  { id: 'arctic',   label: 'The Blast' },
  { id: 'specs',    label: 'Specs' },
  { id: 'stats',    label: 'By The Numbers' },
  { id: 'compare',  label: 'Why Prime' },
  { id: 'reviews',  label: 'Reviews' },
  { id: 'shop',     label: 'Shop' },
];

export default function SideNav() {
  const [activeSection, setActiveSection] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      const progress = scrollYProgress.get();
      if (progress < 0.2)       setActiveSection(0);
      else if (progress < 0.4)  setActiveSection(1);
      else if (progress < 0.55) setActiveSection(2);
      else if (progress < 0.68) setActiveSection(3);
      else if (progress < 0.82) setActiveSection(4);
      else                       setActiveSection(5);
    };

    const unsubscribe = scrollYProgress.on('change', handleScroll);
    return () => unsubscribe();
  }, [scrollYProgress]);

  const scrollTo = (index: number) => {
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const targets = [0, 0.35 * height, 0.52 * height, 0.63 * height, 0.74 * height, height];
    window.scrollTo({ top: targets[index], behavior: 'smooth' });
  };

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-[100] flex flex-col items-center gap-6">
      <div className="relative w-px h-48 bg-white/20">
        <motion.div 
          className="absolute top-0 left-0 w-full bg-white origin-top"
          style={{ height: '100%', scaleY }}
        />
      </div>
      
      <div className="flex flex-col gap-6">
        {sections.map((section, i) => (
          <button
            key={section.id}
            onClick={() => scrollTo(i)}
            className="group relative flex items-center justify-end"
          >
            <span className="absolute right-8 text-xs font-bebas tracking-widest text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {section.label}
            </span>
            <div 
              className={`w-3 h-3 rounded-full border border-white transition-all duration-300 ${
                activeSection === i ? 'bg-white scale-125' : 'bg-transparent scale-100 opacity-50 hover:opacity-100'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
