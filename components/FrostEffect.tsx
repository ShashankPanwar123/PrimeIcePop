'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function FrostEffect() {
  const { scrollYProgress } = useScroll();
  
  // Only show frost during the first 40% of the page
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.5], [0.3, 0.5, 0.2, 0]);
  const blur = useTransform(scrollYProgress, [0, 0.4], [2, 0]);

  return (
    <motion.div 
      className="fixed inset-0 pointer-events-none z-[10] overflow-hidden"
      style={{ opacity }}
    >
      {/* Corner Frost */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,rgba(255,255,255,0.4)_0%,transparent_50%)]" />
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_0%,rgba(255,255,255,0.4)_0%,transparent_50%)]" />
      <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_100%,rgba(255,255,255,0.4)_0%,transparent_50%)]" />
      <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_100%_100%,rgba(255,255,255,0.4)_0%,transparent_50%)]" />
      
      {/* Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* Overlay Blur */}
      <motion.div 
        className="absolute inset-0 backdrop-blur-sm"
        style={{ backdropFilter: `blur(${blur}px)` }}
      />
    </motion.div>
  );
}
