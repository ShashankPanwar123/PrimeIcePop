'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { productData } from '@/data/product';

export default function TextOverlays({ targetRef }: { targetRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start start', 'end end'],
  });

  // Stagger 4 sections over the first 50% of the scroll (0.0 to 0.5)
  const opacity1 = useTransform(scrollYProgress, [0.05, 0.1, 0.15], [0, 1, 0]);
  const opacity2 = useTransform(scrollYProgress, [0.15, 0.2, 0.25], [0, 1, 0]);
  const opacity3 = useTransform(scrollYProgress, [0.25, 0.3, 0.35], [0, 1, 0]);
  const opacity4 = useTransform(scrollYProgress, [0.35, 0.4, 0.45], [0, 1, 0]);

  // Vertical movement
  const y1 = useTransform(scrollYProgress, [0.05, 0.1, 0.15], [20, 0, -20]);
  const y2 = useTransform(scrollYProgress, [0.15, 0.2, 0.25], [20, 0, -20]);
  const y3 = useTransform(scrollYProgress, [0.25, 0.3, 0.35], [20, 0, -20]);
  const y4 = useTransform(scrollYProgress, [0.35, 0.4, 0.45], [20, 0, -20]);

  // Horizontal slide-in effect (alternating sides)
  const x1 = useTransform(scrollYProgress, [0.05, 0.1, 0.15], [-100, 0, 50]); // From Left
  const x2 = useTransform(scrollYProgress, [0.15, 0.2, 0.25], [100, 0, -50]);  // From Right
  const x3 = useTransform(scrollYProgress, [0.25, 0.3, 0.35], [-100, 0, 50]); // From Left
  const x4 = useTransform(scrollYProgress, [0.35, 0.4, 0.45], [100, 0, -50]);  // From Right

  const baseStyle = "fixed inset-0 flex items-center p-8 md:p-24 text-7xl md:text-9xl font-bebas font-black uppercase text-white drop-shadow-2xl";

  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      <motion.div style={{ opacity: opacity1, y: y1, x: x1 }} className={`${baseStyle} justify-start text-left`}>
        <h2 className="max-w-4xl">{productData.storySections[0]}</h2>
      </motion.div>
      <motion.div style={{ opacity: opacity2, y: y2, x: x2 }} className={`${baseStyle} justify-end text-right`}>
        <h2 className="max-w-4xl">{productData.storySections[1]}</h2>
      </motion.div>
      <motion.div style={{ opacity: opacity3, y: y3, x: x3 }} className={`${baseStyle} justify-start text-left`}>
        <h2 className="max-w-4xl">{productData.storySections[2]}</h2>
      </motion.div>
      <motion.div style={{ opacity: opacity4, y: y4, x: x4 }} className={`${baseStyle} justify-end text-right`}>
        <h2 className="max-w-4xl">{productData.storySections[3]}</h2>
      </motion.div>
    </div>
  );
}
