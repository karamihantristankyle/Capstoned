'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Heart, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

const products = [
  {
    id: 1,
    name: 'Stealth Snapback',
    price: '$45.00',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Gold Edition Trucker',
    price: '$55.00',
    category: 'Limited',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Midnight Beanie',
    price: '$35.00',
    category: 'Winter',
    image: 'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Urban Explorer',
    price: '$48.00',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5,
    name: 'Crimson Peak',
    price: '$42.00',
    category: 'Classic',
    image: 'https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    name: 'Desert Storm',
    price: '$46.00',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop',
  },
];

const ProductGrid = () => {
  const { addToCart } = useCart();
  
  // Duplicate the products array to create a seamless loop
  const doubleProducts = [...products, ...products, ...products];

  return (
    <section 
      id="collections" 
      className="py-24 px-6 bg-accent/20 overflow-hidden group/section"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-5xl font-black mb-4"
            >
              LATEST <span className="text-primary italic">DROP</span>
            </motion.h2>
            <p className="text-muted-foreground">Exclusively crafted designs for the modern individual.</p>
          </div>
          <div className="flex gap-4">
            {['All', 'Snapbacks', 'Truckers', 'Beanies'].map((tab) => (
              <button key={tab} className="px-6 py-2 rounded-full glass text-sm hover:bg-primary hover:text-background transition-all">
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-10">
          {/* Main infinite track */}
          <div 
            className="flex gap-8 animate-marquee"
            style={{ width: "fit-content" }}
          >
            {doubleProducts.map((product, i) => (
              <div
                key={`${product.id}-${i}`}
                className="w-[280px] sm:w-[320px] shrink-0 group"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl glass mb-6 border border-white/5 group-hover:border-primary/30 transition-colors duration-500">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-10">
                    <button 
                      onClick={() => addToCart(product)}
                      className="p-4 rounded-full bg-white text-black hover:bg-primary transition-colors shadow-xl"
                    >
                      <Plus size={20} />
                    </button>
                    <button className="p-4 rounded-full glass text-white hover:bg-red-500 transition-colors">
                      <Heart size={20} />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-primary/90 text-background text-[10px] font-bold uppercase tracking-wider">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-start px-2">
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-muted-foreground text-sm uppercase tracking-widest text-[10px]">{product.category}</p>
                  </div>
                  <p className="text-xl font-black text-primary italic">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 50s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default ProductGrid;
