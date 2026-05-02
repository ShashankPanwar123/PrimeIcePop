'use client';

import React from 'react';
import { productData } from '@/data/product';
import ReviewsSection from './ReviewsSection';
import BundleBuilder from './BundleBuilder';
import StatsSection from './StatsSection';
import ComparisonTable from './ComparisonTable';
import Footer from './Footer';
import FeedbackSection from './FeedbackSection';
import FAQSection from './FAQSection';
import IngredientsSection from './IngredientsSection';
import { useCart } from '@/context/CartContext';

export default function PostSequenceContent() {
  const { addToCart } = useCart();
  
  return (
    <div className="relative z-30">

      {/* Hydration Specs */}
      <section id="specs" className="h-screen flex flex-col items-center justify-center px-6 text-center bg-gradient-to-b from-primeBlue to-blue-900">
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

      {/* Animated Stats - "By The Numbers" */}
      <StatsSection />

      {/* Ingredients Breakdown - "What's Inside" */}
      <IngredientsSection />

      {/* Comparison Table - "Why Prime Wins" */}
      <ComparisonTable />

      {/* Reviews Section */}
      <ReviewsSection />

      {/* Feedback / Rating Section */}
      <FeedbackSection />

      {/* Bundle Builder Section */}
      <BundleBuilder />

      {/* FAQ Section */}
      <FAQSection />

      {/* Final CTA */}
      <section id="shop" className="min-h-screen flex flex-col items-center justify-center px-6 pt-40 pb-32 text-center bg-primeRed">
        <div className="max-w-7xl">
          <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-bebas font-black leading-[0.85] mb-16 text-white uppercase drop-shadow-2xl">
            {productData.staticAssets.finalTagline}
          </h2>
          <button 
            onClick={() => addToCart({ id: 'ice-pop-single', name: 'Prime Ice Pop (Single)', price: 1.99, quantity: 1 })}
            className="bg-white text-primeRed text-2xl md:text-5xl font-bebas font-black px-20 py-8 rounded-full shadow-[0_30px_60px_rgba(0,0,0,0.3)] hover:scale-105 active:scale-95 transition-all"
          >
            GRAB A BOTTLE - {productData.price}
          </button>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
