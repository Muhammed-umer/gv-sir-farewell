'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Award, Star, Heart } from 'lucide-react';
import { staffProfile } from '@/data/farewellData';

interface HeroProps {
  onOpenWishModal?: () => void;
  onNextSlide?: () => void;
}

export default function Hero({}: HeroProps) {
  const [isHoveringPhoto, setIsHoveringPhoto] = useState(false);
  const hoverIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // High-intensity 4-corner flower particle shower
  const triggerFourCornerShower = () => {
    const colors = ['#f472b6', '#fbcfe8', '#fde68a', '#e9d5ff', '#fed7aa', '#fb7185', '#f43f5e', '#d97706', '#fbbf24'];

    // 1. Top-Left Corner
    confetti({
      particleCount: 25,
      angle: 45,
      spread: 75,
      startVelocity: 70,
      origin: { x: 0, y: 0 },
      colors: colors,
      ticks: 350,
      gravity: 0.8,
      scalar: 1.35,
      shapes: ['circle', 'square']
    });

    // 2. Top-Right Corner
    confetti({
      particleCount: 25,
      angle: 135,
      spread: 75,
      startVelocity: 70,
      origin: { x: 1, y: 0 },
      colors: colors,
      ticks: 350,
      gravity: 0.8,
      scalar: 1.35,
      shapes: ['circle', 'square']
    });

    // 3. Bottom-Left Corner
    confetti({
      particleCount: 25,
      angle: 315,
      spread: 75,
      startVelocity: 70,
      origin: { x: 0, y: 1 },
      colors: colors,
      ticks: 350,
      gravity: -0.25,
      scalar: 1.35,
      shapes: ['circle', 'square']
    });

    // 4. Bottom-Right Corner
    confetti({
      particleCount: 25,
      angle: 225,
      spread: 75,
      startVelocity: 70,
      origin: { x: 1, y: 1 },
      colors: colors,
      ticks: 350,
      gravity: -0.25,
      scalar: 1.35,
      shapes: ['circle', 'square']
    });
  };

  useEffect(() => {
    if (isHoveringPhoto) {
      triggerFourCornerShower();
      hoverIntervalRef.current = setInterval(() => {
        triggerFourCornerShower();
      }, 180);
    } else {
      if (hoverIntervalRef.current) {
        clearInterval(hoverIntervalRef.current);
        hoverIntervalRef.current = null;
      }
    }

    return () => {
      if (hoverIntervalRef.current) {
        clearInterval(hoverIntervalRef.current);
      }
    };
  }, [isHoveringPhoto]);

  return (
    <section className="py-2 relative z-10 flex flex-col justify-center items-center text-center select-none w-full">
      
      {/* Soft Light Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-amber-200/40 via-rose-200/40 to-indigo-200/40 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* 1. TOP TITLE */}
        <motion.h1 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-5"
        >
          Honoring the Legacy of <br />
          <span className="gold-gradient-text">{staffProfile.name}</span>
        </motion.h1>

        {/* 2. DUAL PORTRAIT INFINITY LEGACY BRIDGE */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onMouseEnter={() => setIsHoveringPhoto(true)}
          onMouseLeave={() => setIsHoveringPhoto(false)}
          className="relative flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 my-2 cursor-pointer group w-full"
        >
          
          {/* SVG GLOWING CURVED TIMELINE RIBBON BEAM (VISIBLE ON MD+ SCREENS) */}
          <div className="hidden md:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-24 pointer-events-none z-0">
            <svg className="w-full h-full overflow-visible" viewBox="0 0 400 100" fill="none">
              <defs>
                <linearGradient id="goldBeam" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8" />
                  <stop offset="50%" stopColor="#fbbf24" stopOpacity="1" />
                  <stop offset="100%" stopColor="#d97706" stopOpacity="0.8" />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>
              <path 
                d="M 20,50 Q 200,-15 380,50" 
                stroke="url(#goldBeam)" 
                strokeWidth="4" 
                strokeDasharray="8 6" 
                filter="url(#glow)"
                className="animate-pulse"
              />
            </svg>
          </div>

          {/* LEFT PORTRAIT: gv_sir_old.jpeg (1996 - Inception Era) */}
          <motion.div 
            whileHover={{ scale: 1.05, rotate: -2 }}
            className="flex flex-col items-center z-10"
          >
            <div className={`w-44 h-44 sm:w-56 sm:h-56 rounded-full p-2 bg-gradient-to-tr from-amber-400 via-amber-200 to-amber-500 shadow-[0_10px_35px_rgba(245,158,11,0.35)] transition-all duration-500 ring-4 ring-amber-300/80 ${
              isHoveringPhoto ? 'shadow-[0_0_55px_rgba(245,158,11,0.7)] ring-8 ring-amber-400' : ''
            }`}>
              <div className="w-full h-full rounded-full bg-white overflow-hidden relative border-4 border-amber-300 shadow-inner">
                <img 
                  src={staffProfile.oldPhoto} 
                  alt={`${staffProfile.name} Earlier Years`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="mt-3 px-4 py-1.5 rounded-2xl bg-white border border-amber-300 shadow-md text-center">
              <span className="text-xs font-black text-amber-900 uppercase tracking-wider block">
                1996 • The Beginning
              </span>
              <span className="text-[10px] font-semibold text-slate-500 block">
                Joined GCE Erode
              </span>
            </div>
          </motion.div>

          {/* CENTER RESPECTFUL LEGACY MEDALLION */}
          <motion.div 
            whileHover={{ scale: 1.08 }}
            className="z-20 flex flex-col items-center my-2 md:my-0"
          >
            {/* Glowing Golden Medallion Crest */}
            <div className="glass-card p-4 rounded-3xl border-2 border-amber-400 shadow-2xl bg-gradient-to-b from-amber-50 via-white to-amber-50 text-center flex flex-col items-center max-w-[220px] relative overflow-hidden group-hover:border-amber-500 transition-colors">
              
              {/* Top Sparkle Accent */}
              <div className="flex items-center gap-1 text-amber-600 mb-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                <Award className="w-5 h-5 text-amber-600 animate-bounce" />
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              </div>

              <span className="text-2xl font-black text-amber-700 gold-gradient-text tracking-tight leading-none">
                30 Years
              </span>

              <span className="text-[11px] font-extrabold text-slate-900 uppercase tracking-wider mt-1">
                Unbroken Excellence
              </span>

              <span className="text-[10px] text-amber-800 font-bold mt-1 bg-amber-100/80 px-2.5 py-0.5 rounded-full border border-amber-300">
                1996 ✦ 2027
              </span>

            </div>
          </motion.div>

          {/* RIGHT PORTRAIT: gv sir profile.jpeg (2027 - Eternal Legacy Era) */}
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="flex flex-col items-center z-10"
          >
            <div className={`w-44 h-44 sm:w-56 sm:h-56 rounded-full p-2 bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 shadow-[0_10px_35px_rgba(245,158,11,0.35)] transition-all duration-500 ring-4 ring-amber-400/80 ${
              isHoveringPhoto ? 'shadow-[0_0_55px_rgba(245,158,11,0.7)] ring-8 ring-amber-400' : ''
            }`}>
              <div className="w-full h-full rounded-full bg-white overflow-hidden relative border-4 border-amber-300 shadow-inner">
                <img 
                  src={staffProfile.profilePhoto} 
                  alt={`${staffProfile.name} Present Day`}
                  className="w-full h-full object-cover object-[center_35%]"
                />
              </div>
            </div>

            <div className="mt-3 px-4 py-1.5 rounded-2xl bg-white border border-amber-300 shadow-md text-center">
              <span className="text-xs font-black text-amber-900 uppercase tracking-wider block">
                2027 • Grand Farewell
              </span>
              <span className="text-[10px] font-semibold text-slate-500 block">
                30 Years Legacy
              </span>
            </div>
          </motion.div>

        </motion.div>

        {/* 3. SUBTITLE BELOW PHOTOS */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-2 space-y-1"
        >
          <p className="text-base sm:text-lg text-slate-900 font-extrabold flex items-center justify-center gap-1.5">
            <span>{staffProfile.role}, {staffProfile.department}</span>
          </p>
          <p className="text-xs sm:text-sm text-slate-600 font-semibold flex items-center justify-center gap-1">
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>{staffProfile.institution}</span>
          </p>
        </motion.div>

      </div>
    </section>
  );
}
