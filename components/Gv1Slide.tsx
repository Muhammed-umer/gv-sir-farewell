'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Sparkles } from 'lucide-react';

export default function Gv1Slide() {
  return (
    <section className="py-1 relative z-10 flex flex-col justify-center items-center select-none w-full max-h-full">
      
      {/* Soft Light Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-amber-200/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-2 sm:px-4 lg:px-6 w-full relative z-10 text-center">
        
        {/* Main Card Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-4 sm:p-6 rounded-3xl border border-slate-200 shadow-2xl bg-white/95 relative w-full"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
              Retirement Tribute Art
            </span>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Happy Retirement GV Sir 🎨</span>
            </span>
          </div>

          {/* Centered Un-cropped gv1.jpeg Image */}
          <div className="w-full flex justify-center items-center bg-slate-50 border border-slate-200 p-2 rounded-2xl">
            <img 
              src="/gv1.jpeg" 
              alt="Dr. G. Venkatachalam Happy Retirement Tribute Art"
              className="w-full h-auto max-h-[480px] object-contain rounded-xl"
            />
          </div>

          {/* Dedicated Caption Box Below Image */}
          <div className="mt-3 p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 via-rose-50 to-amber-50 border border-amber-200 text-center relative">
            <Quote className="w-5 h-5 text-amber-400/50 absolute top-2.5 left-3" />
            <Quote className="w-5 h-5 text-amber-400/50 absolute bottom-2.5 right-3 rotate-180" />

            <p className="text-base sm:text-lg font-extrabold text-slate-900 tracking-wide px-4 font-serif">
              "Happy Retirement GV Sir! Wishing you endless health, peace, and glorious moments in your next journey!"
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
