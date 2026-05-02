'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from '@/components/Navbar';
import HeroCanvas from '@/components/HeroCanvas';
import TextOverlays from '@/components/TextOverlays';
import PostSequenceContent from '@/components/PostSequenceContent';

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: mainRef,
    offset: ['start start', 'end end'],
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 1],
    ['#0072BC', '#E31C23']
  );

  return (
    <motion.main 
      ref={mainRef}
      style={{ backgroundColor }}
      className="relative overflow-x-hidden min-h-screen"
    >
      <Navbar />
      
      {/* Phase 1: The Sequence */}
      <div ref={heroRef} className="relative">
        <HeroCanvas />
        <TextOverlays targetRef={heroRef} />
      </div>

      {/* Phase 2: The Journey */}
      <div ref={journeyRef} className="relative">
        <PostSequenceContent />
      </div>
    </motion.main>
  );
}
