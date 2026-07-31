'use client';

import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Award } from 'lucide-react';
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
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>30 Years of Unforgettable Legacy (1996 – 2027)</span>
          </span>
        </motion.div>

        {/* Final Thank You Glass Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 sm:p-12 rounded-3xl border-2 border-amber-300 shadow-2xl bg-white/95 relative text-center flex flex-col items-center"
        >
          {/* Profile Photo with Shimmering Golden Metallic Ring */}
          <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-full p-2 bg-gradient-to-tr from-amber-300 via-yellow-500 to-amber-600 shadow-[0_0_35px_rgba(245,158,11,0.45)] mb-6 ring-4 ring-amber-400">
            <div className="w-full h-full rounded-full bg-white overflow-hidden relative border-3 border-amber-300">
              <img 
                src={staffProfile.profilePhoto} 
                alt={staffProfile.name}
                className="w-full h-full object-cover object-[center_35%]"
              />
            </div>
          </div>

          {/* Heartfelt Thank You & Miss You Headings */}
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-2">
            Thank You So Much, Sir! <Heart className="w-8 h-8 text-rose-500 fill-rose-500 inline ml-1 animate-bounce" />
          </h2>

          <p className="text-2xl sm:text-4xl font-extrabold text-amber-600 gold-gradient-text tracking-wide mb-4">
            Miss You So Much, Sir!
          </p>

          <div className="mt-4 pt-4 border-t border-amber-200/80 w-full max-w-lg">
            <p className="text-sm sm:text-base font-bold text-slate-700">
              {staffProfile.name} ({staffProfile.shortName})
            </p>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              {staffProfile.role}, {staffProfile.department}
            </p>
            <p className="text-xs text-amber-800 font-semibold mt-1 flex items-center justify-center gap-1">
              <Award className="w-3.5 h-3.5" />
              <span>Government College of Engineering (GCE), Erode</span>
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
