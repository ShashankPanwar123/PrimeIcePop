'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

export default function ParallaxBackground() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 300 };
  const moveX = useSpring(useMotionValue(0), springConfig);
  const moveY = useSpring(useMotionValue(0), springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / 50;
      const y = (e.clientY - window.innerHeight / 2) / 50;
      moveX.set(x);
      moveY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [moveX, moveY]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating Elements */}
      <motion.div 
        style={{ x: moveX, y: moveY }}
        className="absolute top-[10%] left-[15%] text-[20vw] font-bebas font-black text-white/[0.03] select-none"
      >
        PRIME
      </motion.div>
      <motion.div 
        style={{ x: useSpring(moveX, { stiffness: 100 }), y: useSpring(moveY, { stiffness: 100 }) }}
        className="absolute bottom-[20%] right-[10%] text-[15vw] font-bebas font-black text-white/[0.03] select-none"
      >
        FREEZE
      </motion.div>
      
      {/* Blurred Blobs */}
      <motion.div 
        style={{ x: useSpring(moveX, { stiffness: 50 }), y: useSpring(moveY, { stiffness: 50 }) }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-primeBlue/20 rounded-full blur-[120px]"
      />
      <motion.div 
        style={{ x: useSpring(moveX, { stiffness: 70 }), y: useSpring(moveY, { stiffness: 70 }) }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primeRed/20 rounded-full blur-[120px]"
      />
    </div>
  );
}
