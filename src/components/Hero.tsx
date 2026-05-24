'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-2 rounded-full glass text-xs font-semibold tracking-widest text-primary uppercase">
              Premium Headwear Collective
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9]"
          >
            CROWNED IN <br />
            <span className="bg-gradient-to-r from-primary to-white bg-clip-text text-transparent italic">
              PERFECTION.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-muted-foreground text-lg md:text-xl max-w-md"
          >
            Elevate your street style with <span className="text-white font-bold italic border-b border-primary/50">CAPstoned</span>. Handcrafted caps designed for those who demand excellence in every detail.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <button className="px-8 py-4 bg-primary text-background font-bold rounded-full flex items-center gap-2 hover:scale-105 transition-transform group">
              Shop Collection
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 glass text-white font-bold rounded-full hover:bg-white/5 transition-colors">
              Custom Orders
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-12 mt-8"
          >
            {[
              { label: 'Products', value: '50+' },
              { label: 'Happy Customers', value: '10k+' },
              { label: 'Design Awards', value: '12' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative aspect-square flex items-center justify-center lg:justify-end"
        >
          {/* Decorative rings */}
          <div className="absolute inset-4 border border-primary/20 rounded-full animate-[spin_20s_linear_infinite] lg:inset-8" />
          <div className="absolute inset-12 border border-white/10 rounded-full animate-[spin_15s_linear_infinite_reverse] lg:inset-16" />
          
          {/* Main Hero Image Placeholder */}
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="relative w-[85%] h-[85%] glass rounded-3xl overflow-hidden group lg:w-[80%] lg:h-[80%] cursor-pointer shadow-[0_0_50px_rgba(212,175,55,0)] hover:shadow-[0_0_50px_rgba(212,175,55,0.2)] transition-shadow duration-500"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60 z-10 group-hover:opacity-40 transition-opacity duration-500" />
            <Image 
              src="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000&auto=format&fit=crop" 
              alt="Premium Cap" 
              fill
              className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-out"
            />
            <div className="absolute bottom-8 left-8 z-20 group-hover:translate-x-2 transition-transform duration-500">
              <p className="text-xs font-bold text-primary tracking-[0.2em] uppercase mb-2">Featured Item</p>
              <h3 className="text-3xl font-black text-white italic drop-shadow-lg">ONYX ELITE SERIES</h3>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
