import React from 'react';
import { productData } from '@/data/product';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="text-3xl font-bebas font-bold tracking-wider">PRIME</div>
      <div className="flex items-center gap-6">
        <ul className="hidden md:flex gap-6 font-semibold text-sm">
          <li className="cursor-pointer hover:text-white/70 transition-colors">SHOP</li>
          <li className="cursor-pointer hover:text-white/70 transition-colors">ABOUT</li>
          <li className="cursor-pointer hover:text-white/70 transition-colors">ATHLETES</li>
        </ul>
        <button className="bg-gradient-to-r from-primeBlue to-primeRed px-6 py-2 rounded-full font-bold shadow-lg hover:shadow-xl transition-all active:scale-95">
          {productData.price} BUY NOW
        </button>
      </div>
    </nav>
  );
}
