'use client';

import React, { useRef, useState } from 'react';

export default function HeroVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  return (
    <div ref={containerRef} className="relative h-[1400vh] w-full">
      <div className="sticky top-0 left-0 w-full h-screen flex items-center justify-center overflow-hidden bg-primeBlue">
        {!isVideoLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-primeBlue z-10">
            <div className="text-sm font-sans animate-pulse text-white/50 tracking-[0.5em]">LOADING EXPERIENCE...</div>
          </div>
        )}
        
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover mix-blend-screen"
          onCanPlay={() => setIsVideoLoaded(true)}
        >
          <source src="/videos/prime_animation.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
