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

  // Smooth out the motion - increased stiffness for faster response
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 700, damping: 60, restDelta: 0.001 });

  // Transforms for the "Journey"
  const opacity = useTransform(smoothProgress, [0, 0.45, 0.5, 0.92, 1], [0, 0, 1, 1, 0]);
  const scale = useTransform(smoothProgress, [0.5, 1], [1, 1.2]);
  
  // Floating path & Journey
  const rotate = useTransform(smoothProgress, [0.5, 0.6, 0.8, 0.95, 1], [0, 0, -15, 15, 0]);
  const y = useTransform(smoothProgress, [0.5, 1], ['-20vh', '70vh']);
  const x = useTransform(smoothProgress, [0.5, 0.7, 1], ['0%', '35%', '40%']);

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
      <div className="relative h-[60vh] w-auto aspect-[1/2] group/bottle">
        <Image
          src={productData.staticAssets.staticBottle}
          alt="Prime Bottle"
          fill
          className="object-contain"
          priority
        />
        
        {/* Hotspots */}
        <Hotspot 
          top="15%" 
          left="50%" 
          title="PREMIUM CAP" 
          detail="Sealed for freshness." 
          side="top"
        />
        <Hotspot 
          top="45%" 
          left="60%" 
          title="ELECTROLYTES" 
          detail="834mg for peak recovery." 
          side="right"
        />
        <Hotspot 
          top="75%" 
          left="40%" 
          title="COCONUT WATER" 
          detail="10% for natural hydration." 
          side="left"
        />
      </div>
    </motion.div>
  );
}

function Hotspot({ top, left, title, detail, side }: { top: string, left: string, title: string, detail: string, side: 'left' | 'right' | 'top' }) {
  return (
    <div 
      className="absolute z-50 group/hotspot pointer-events-auto"
      style={{ top, left }}
    >
      {/* Pulse */}
      <motion.div 
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.2, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute -inset-2 bg-white rounded-full blur-sm"
      />
      <div className="w-3 h-3 bg-white rounded-full shadow-lg border border-primeBlue cursor-pointer relative z-10" />
      
      {/* Tooltip */}
      <div className={`absolute ${
        side === 'right' ? 'left-8 top-1/2 -translate-y-1/2' : 
        side === 'left' ? 'right-8 top-1/2 -translate-y-1/2' : 
        'bottom-8 left-1/2 -translate-x-1/2'
      } opacity-0 group-hover/hotspot:opacity-100 transition-all duration-300 pointer-events-none`}>
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-xl min-w-[180px] shadow-2xl">
          <div className="text-xs font-bebas tracking-widest text-white/60 mb-1">{title}</div>
          <div className="text-sm font-bold text-white leading-tight">{detail}</div>
        </div>
      </div>
    </div>
  );
}
