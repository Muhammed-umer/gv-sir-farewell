'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Sparkles, Heart } from 'lucide-react';
import { staffProfile } from '@/data/farewellData';

export default function QuoteSlide() {
  return (
    <section className="py-2 relative z-10 flex flex-col justify-center items-center select-none w-full max-h-full">
      
      {/* Soft Light Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-amber-200/40 via-pink-200/40 to-indigo-200/40 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
        
        {/* Header Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Words of Wisdom • GV Sir</span>
          </span>
        </motion.div>

        {/* Dedicated Standalone Quote Glass Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 sm:p-14 rounded-3xl border-2 border-amber-300/80 shadow-2xl bg-white/95 relative text-center"
        >
          {/* Quote Marks */}
          <Quote className="w-12 h-12 text-amber-400/40 absolute top-6 left-6" />
          <Quote className="w-12 h-12 text-amber-400/40 absolute bottom-6 right-6 rotate-180" />

          <div className="py-6 px-2 sm:px-8">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 font-serif tracking-wide leading-relaxed gold-gradient-text">
              "{staffProfile.slide5TamilQuote}"
            </h2>
          </div>

          <div className="mt-6 pt-6 border-t border-amber-200/60 flex items-center justify-center gap-2 text-sm sm:text-base font-bold text-amber-800">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>— {staffProfile.name} (GV Sir)</span>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
