'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';

const flavors = [
  { id: 'ice-pop', name: 'Ice Pop', color: '#0072BC', img: '/images/prime-bottle-static.png' },
  { id: 'lemonade', name: 'Lemonade', color: '#FFEE00', img: '/images/prime-bottle-static.png' },
  { id: 'tropical', name: 'Tropical Punch', color: '#E31C23', img: '/images/prime-bottle-static.png' },
];

export default function BundleBuilder() {
  const [selected, setSelected] = useState<string[]>([]);
  const { addToCart } = useCart();

  const toggleFlavor = (id: string) => {
    if (selected.length < 12) {
      setSelected([...selected, id]);
    }
  };

  const clearSelection = () => setSelected([]);

  const PRICE_PER_BOTTLE = 2.49;
  const currentPrice = selected.length * PRICE_PER_BOTTLE;

  const handleAddBundle = () => {
    if (selected.length === 0) return;
    addToCart({
      id: `bundle-${Date.now()}`,
      name: `Custom Bundle (${selected.length} bottles)`,
      price: currentPrice,
      quantity: 1
    });
    clearSelection();
  };

  return (
    <section className="min-h-screen py-24 px-6 bg-white text-black flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center mb-16"
      >
        <h2 className="text-7xl md:text-9xl font-bebas font-black tracking-tighter">BUILD YOUR CASE</h2>
        <p className="text-gray-500 font-bold tracking-[0.3em] uppercase">Mix & Match 12 Flavors</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl w-full">
        {/* Flavor Selection */}
        <div className="space-y-8">
          <h3 className="text-4xl font-bebas">1. SELECT FLAVORS</h3>
          <div className="grid grid-cols-1 gap-4">
            {flavors.map((flavor) => (
              <button
                key={flavor.id}
                onClick={() => toggleFlavor(flavor.id)}
                disabled={selected.length >= 12}
                className="group flex items-center justify-between p-6 rounded-2xl border-2 border-gray-100 hover:border-primeBlue transition-all"
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 rounded-full" style={{ backgroundColor: flavor.color }} />
                  <span className="text-2xl font-bebas tracking-wide uppercase">{flavor.name}</span>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center font-bold text-gray-300 group-hover:text-primeBlue group-hover:border-primeBlue">
                  +
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Case Preview */}
        <div className="bg-gray-50 p-8 md:p-12 rounded-3xl flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <h3 className="text-4xl font-bebas">2. YOUR CASE</h3>
            <button onClick={clearSelection} className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-primeRed">Clear</button>
          </div>

          <div className="flex-1 grid grid-cols-4 md:grid-cols-6 gap-3 mb-12">
            {[...Array(12)].map((_, i) => (
              <div 
                key={i} 
                className={`aspect-[1/2.5] rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center transition-all ${selected[i] ? 'border-solid border-primeBlue bg-white' : ''}`}
              >
                {selected[i] && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-full h-full p-2"
                  >
                    <div 
                      className="w-full h-full rounded-sm shadow-sm" 
                      style={{ backgroundColor: flavors.find(f => f.id === selected[i])?.color }}
                    />
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-gray-200">
            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-xs font-bold uppercase text-gray-400">Bundle Price</p>
                <motion.p 
                  key={currentPrice}
                  initial={{ scale: 1.1, color: '#0072BC' }}
                  animate={{ scale: 1, color: '#000000' }}
                  className="text-4xl font-bebas font-black"
                >
                  ${currentPrice.toFixed(2)}
                </motion.p>
              </div>
              <p className="text-right text-gray-400 font-bold">{selected.length}/12 BOTTLES</p>
            </div>
            <button 
              onClick={handleAddBundle}
              disabled={selected.length === 0}
              className="w-full bg-primeBlue text-white font-bebas text-3xl py-6 rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl disabled:opacity-30 disabled:pointer-events-none"
            >
              ADD CASE TO CART
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
