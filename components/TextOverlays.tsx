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

  const y1 = useTransform(scrollYProgress, [0.05, 0.1, 0.15], [30, 0, -30]);
  const y2 = useTransform(scrollYProgress, [0.15, 0.2, 0.25], [30, 0, -30]);
  const y3 = useTransform(scrollYProgress, [0.25, 0.3, 0.35], [30, 0, -30]);
  const y4 = useTransform(scrollYProgress, [0.35, 0.4, 0.45], [30, 0, -30]);

  const textStyle = "fixed inset-0 flex items-center justify-center text-center text-7xl md:text-9xl font-bebas font-black uppercase text-white drop-shadow-2xl";

  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      <motion.div style={{ opacity: opacity1, y: y1 }} className={textStyle}>
        <h2>{productData.storySections[0]}</h2>
      </motion.div>
      <motion.div style={{ opacity: opacity2, y: y2 }} className={textStyle}>
        <h2>{productData.storySections[1]}</h2>
      </motion.div>
      <motion.div style={{ opacity: opacity3, y: y3 }} className={textStyle}>
        <h2>{productData.storySections[2]}</h2>
      </motion.div>
      <motion.div style={{ opacity: opacity4, y: y4 }} className={textStyle}>
        <h2>{productData.storySections[3]}</h2>
      </motion.div>
    </div>
  );
}
