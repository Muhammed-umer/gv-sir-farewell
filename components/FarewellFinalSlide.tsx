'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, GraduationCap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { staffProfile } from '@/data/farewellData';

export default function FarewellFinalSlide() {
  useEffect(() => {
    // Grand Finale Confetti Burst
    const duration = 2500;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f472b6', '#fbcfe8', '#fde68a', '#e9d5ff', '#fbbf24']
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#f472b6', '#fbcfe8', '#fde68a', '#e9d5ff', '#fbbf24']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <section className="py-2 relative z-10 flex flex-col justify-center items-center select-none w-full max-h-full">
      
      {/* Soft Light Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-amber-200/40 via-rose-200/40 to-indigo-200/40 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center">
        
        {/* Header Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs sm:text-sm font-extrabold uppercase tracking-wider shadow-sm">
            <Sparkles className="w-4.5 h-4.5 text-amber-600" />
            <span>30 Years of Unforgettable Legacy (1996 – 2027)</span>
          </span>
        </motion.div>

        {/* Final Thank You Glass Card (NO PHOTO CONTAINER) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 sm:p-14 rounded-3xl border-2 border-amber-300 shadow-2xl bg-white/95 relative text-center flex flex-col items-center"
        >
          
          {/* Heartfelt Thank You & Miss You Headings */}
          <h2 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-2">
            Thank You So Much, Sir! <Heart className="w-10 h-10 text-rose-500 fill-rose-500 inline ml-1 animate-bounce" />
          </h2>

          <p className="text-3xl sm:text-5xl font-extrabold text-amber-600 gold-gradient-text tracking-wide mb-6">
            Miss You So Much, Sir!
          </p>

          {/* DEDICATED BIGGER & BOLDER 2023–2027 BATCH TRIBUTE BADGE */}
          <div className="mt-2 pt-6 border-t border-amber-200/80 w-full max-w-xl flex flex-col items-center space-y-4">
            <div className="inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-black text-xl sm:text-3xl shadow-lg ring-2 ring-amber-300 transform hover:scale-105 transition-transform text-center flex-wrap sm:flex-nowrap">
              <GraduationCap className="w-7 h-7 sm:w-8 sm:h-8 text-slate-950 shrink-0" />
              <span>
                With Love & Respect — <span className="inline-block whitespace-nowrap">2023–2027 Batch</span>
              </span>
            </div>

            <p className="text-lg sm:text-xl font-extrabold text-slate-800 pt-2">
              {staffProfile.name} ({staffProfile.shortName})
            </p>
            <p className="text-sm text-slate-600 font-semibold">
              {staffProfile.role}, {staffProfile.department}
            </p>
            <p className="text-sm text-amber-800 font-bold">
              Government College of Engineering (GCE), Erode
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
