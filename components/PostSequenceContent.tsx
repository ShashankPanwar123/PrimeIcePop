import React from 'react';
import { productData } from '@/data/product';

export default function PostSequenceContent() {
  return (
    <div className="relative z-30">
      {/* Hydration Specs */}
      <section className="h-screen flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-primeBlue to-blue-900">
        <div className="max-w-4xl">
          <h2 className="text-7xl md:text-9xl font-bebas font-bold mb-8 text-white">
            {productData.hydrationSpecs.title}
          </h2>
          <p className="text-xl md:text-2xl font-semibold text-white/80 leading-relaxed">
            {productData.hydrationSpecs.details}
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            {productData.specs.slice(0, 2).map((spec, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-xl border border-white/20">
                <span className="text-3xl font-bebas font-bold">{spec}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Athlete Tested */}
      <section className="h-screen flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-blue-900 to-primeRed">
        <div className="max-w-4xl">
          <h2 className="text-7xl md:text-9xl font-bebas font-bold mb-8 text-white">
            {productData.athleteTested.title}
          </h2>
          <p className="text-xl md:text-2xl font-semibold text-white/80 leading-relaxed">
            {productData.athleteTested.details}
          </p>
          <div className="mt-12 flex flex-wrap justify-center gap-8">
            {productData.specs.slice(2).map((spec, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-xl border border-white/20">
                <span className="text-3xl font-bebas font-bold">{spec}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA / Footer Area */}
      <section className="h-screen flex flex-col items-center justify-center px-6 text-center bg-primeRed">
        <div className="max-w-6xl">
          <h2 className="text-8xl md:text-[12rem] font-bebas font-bold leading-none mb-12 text-white">
            {productData.staticAssets.finalTagline}
          </h2>
          <button className="bg-white text-primeRed text-2xl md:text-4xl font-bebas font-bold px-16 py-6 rounded-full shadow-[0_0_50px_rgba(255,255,255,0.4)] hover:scale-105 transition-transform">
            GRAB A BOTTLE - {productData.price}
          </button>
        </div>
      </section>
    </div>
  );
}
