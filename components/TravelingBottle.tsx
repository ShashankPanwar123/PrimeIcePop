'use client';

import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';
import { productData } from '@/data/product';

export default function TravelingBottle({ triggerRef }: { triggerRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: triggerRef,
    offset: ['start end', 'end end'],
  });

  // Smooth out the motion
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // Transforms for the "Journey"
  const opacity = useTransform(smoothProgress, [0, 0.45, 0.5, 0.6], [0, 0, 1, 1]);
  const scale = useTransform(smoothProgress, [0.5, 1], [1, 1.1]);
  
  // Floating path
  const rotate = useTransform(smoothProgress, [0.5, 0.6, 0.8, 0.95, 1], [0, 0, -10, 10, 0]);
  const x = useTransform(smoothProgress, [0.5, 0.6, 0.8, 0.95, 1], ['0%', '0%', '-20%', '20%', '0%']);
  
  // The Landing: Settle at center stage at the end, slightly higher to not obscure text
  const y = useTransform(smoothProgress, [0.95, 1], ['0vh', '-10vh']);

  return (
    <motion.div
      style={{ 
        opacity,
        scale,
        rotate,
        x,
        y,
        position: 'fixed',
        top: '20%',
        left: '0',
        right: '0',
        zIndex: 40,
        pointerEvents: 'none',
      }}
      className="flex justify-center items-center"
    >
      <div className="relative h-[55vh] w-auto aspect-[1/2]">
        <Image
          src={productData.staticAssets.staticBottle}
          alt="Prime Bottle"
          fill
          className="object-contain mix-blend-screen"
          style={{ mixBlendMode: 'screen' }}
          priority
        />
      </div>
    </motion.div>
  );
}
