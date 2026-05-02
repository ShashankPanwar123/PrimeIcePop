'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useScroll, useTransform, useMotionValueEvent, useSpring } from 'framer-motion';

const TOTAL_FRAMES = 192;

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Preload images
  useEffect(() => {
    const images: HTMLImageElement[] = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const frameIndex = i.toString().padStart(3, '0');
      img.src = `/images/sequence/ezgif-frame-${frameIndex}.jpg`;
      
      // Start showing as soon as the first frame is ready
      if (i === 1) {
        img.onload = () => setImagesLoaded(true);
      }
      
      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 700, damping: 60, restDelta: 0.001 });

  const frameIndex = useTransform(smoothProgress, [0, 1], [0, TOTAL_FRAMES - 1]);

  const drawFrame = useCallback((index: number) => {
    if (!canvasRef.current || !imagesLoaded) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let img = imagesRef.current[index];
    
    // Ensure image is actually loaded before trying to draw
    // If it's not loaded, fallback to the nearest previous loaded frame
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let i = index - 1; i >= 0; i--) {
         const prevImg = imagesRef.current[i];
         if (prevImg && prevImg.complete && prevImg.naturalWidth > 0) {
            img = prevImg;
            break;
         }
      }
    }
    
    // If still no valid image (e.g. at the very start), abort
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // Use container dimensions for exact fit
    const rect = canvas.getBoundingClientRect();
    const cw = rect.width;
    const ch = rect.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    
    // True Cover logic: Fill the entire container
    const ratio = Math.max(cw / iw, ch / ih);
    const nw = iw * ratio;
    const nh = ih * ratio;
    const nx = (cw - nw) / 2;
    const ny = (ch - nh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, nx, ny, nw, nh);
  }, [imagesLoaded]);

  useMotionValueEvent(frameIndex, 'change', (latest) => {
    drawFrame(Math.floor(latest));
  });

  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      
      drawFrame(Math.floor(frameIndex.get()));
    };

    window.addEventListener('resize', handleResize);
    if (imagesLoaded) handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, [imagesLoaded, drawFrame, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[600vh] w-full">
      {/* SVG Filter for Luma-to-Alpha (Removes Black backgrounds perfectly) */}
      <svg width="0" height="0" className="absolute">
        <filter id="remove-black">
          <feColorMatrix
            type="matrix"
            values="1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                    1 1 1 0 -1"
          />
        </filter>
      </svg>

      <div className="sticky top-0 left-0 w-full h-screen flex items-center justify-center overflow-hidden">
        {!imagesLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-primeBlue z-10">
            <div className="text-sm font-sans animate-pulse text-white/50 tracking-[0.5em]">LOADING EXPERIENCE...</div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ 
            filter: 'url(#remove-black)',
            WebkitFilter: 'url(#remove-black)'
          }}
        />
      </div>
    </div>
  );
}
