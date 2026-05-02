'use client';

import React, { useEffect, useState } from 'react';
import { productData } from '@/data/product';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'SHOP',     targetId: 'shop' },
  { label: 'ABOUT',   targetId: 'ingredients' },
  { label: 'ATHLETES',targetId: 'reviews' },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    // fallback: proportional scroll
    const targets: Record<string, number> = {
      shop:        0.88,
      ingredients: 0.45,
      reviews:     0.65,
    };
    const pct = targets[id] ?? 0;
    window.scrollTo({ top: document.documentElement.scrollHeight * pct, behavior: 'smooth' });
  }
}

export default function Navbar() {
  const { cart, setIsOpen, addToCart } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBuyNow = () => {
    addToCart({ id: 'ice-pop-single', name: 'Prime Ice Pop (Single)', price: 1.99, quantity: 1 });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center transition-all duration-500 ${
        scrolled
          ? 'bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-2xl'
          : 'bg-white/10 backdrop-blur-md border-b border-white/20'
      }`}
    >
      {/* Logo — click to scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="text-3xl font-bebas font-bold tracking-wider text-white hover:text-white/70 transition-colors"
      >
        PRIME
      </button>

      <div className="flex items-center gap-6">
        <ul className="hidden md:flex gap-6 font-semibold text-sm text-white">
          {navLinks.map(({ label, targetId }) => (
            <li
              key={label}
              onClick={() => scrollToSection(targetId)}
              className="cursor-pointer hover:text-primeBlue transition-colors relative group"
            >
              {label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primeBlue group-hover:w-full transition-all duration-300" />
            </li>
          ))}
        </ul>

        {/* Cart Icon */}
        <button
          onClick={() => setIsOpen(true)}
          className="relative w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          aria-label="Open Cart"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <AnimatePresence>
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-primeRed rounded-full text-[10px] font-black flex items-center justify-center text-white"
              >
                {totalItems}
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        {/* BUY NOW — adds to cart & opens drawer */}
        <button
          onClick={handleBuyNow}
          className="bg-gradient-to-r from-primeBlue to-primeRed px-6 py-2 rounded-full font-bold text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all active:scale-95 text-sm"
        >
          {productData.price} BUY NOW
        </button>
      </div>
    </nav>
  );
}
