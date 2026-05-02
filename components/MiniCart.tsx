'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';

export default function MiniCart() {
  const { cart, total, isOpen, setIsOpen, removeFromCart } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[1000]"
          />
          
          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-full max-w-md h-full bg-primeBlue z-[1001] shadow-2xl flex flex-col"
          >
            <div className="p-8 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-4xl font-bebas font-bold tracking-tight">YOUR CART</h2>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-white/40">
                  <p className="font-bebas text-2xl">EMPTY CART</p>
                  <p className="text-sm">FUEL UP TO CONTINUE</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/10">
                    <div>
                      <h3 className="text-xl font-bebas tracking-wide">{item.name}</h3>
                      <p className="text-sm text-white/50">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bebas text-xl">${(item.price * item.quantity).toFixed(2)}</p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-[10px] uppercase font-bold tracking-widest text-primeRed hover:text-white transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-8 bg-black/20 border-t border-white/10">
              <div className="flex justify-between items-center mb-8">
                <span className="text-white/60 font-bold uppercase tracking-widest">Subtotal</span>
                <span className="text-4xl font-bebas font-bold">${total.toFixed(2)}</span>
              </div>
              <button 
                className="w-full bg-white text-primeBlue font-bebas text-3xl py-6 rounded-2xl hover:scale-[1.02] transition-transform shadow-xl"
                onClick={() => alert('Proceeding to Checkout Simulation...')}
              >
                CHECKOUT NOW
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
