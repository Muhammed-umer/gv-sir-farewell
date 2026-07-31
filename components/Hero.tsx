'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { staffProfile } from '@/data/farewellData';

interface HeroProps {
  onOpenWishModal?: () => void;
  onNextSlide?: () => void;
}

export default function Hero({}: HeroProps) {
  const [isHoveringPhoto, setIsHoveringPhoto] = useState(false);
  const hoverIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Full-speed high-intensity particle blossom shower from ALL 4 CORNERS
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
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-gradient-to-tr from-amber-200/40 via-pink-200/40 to-indigo-200/40 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        
        {/* 1. TOP TITLE */}
        <motion.h1 
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6"
        >
          Honoring the Legacy of <br />
          <span className="gold-gradient-text">{staffProfile.name}</span>
        </motion.h1>

        {/* 2. PHOTO BELOW THE TITLE */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onMouseEnter={() => setIsHoveringPhoto(true)}
          onMouseLeave={() => setIsHoveringPhoto(false)}
          className="relative inline-block mb-6 cursor-pointer group"
        >
          {/* Shimmering Golden Metallic Outer Ring */}
          <div className={`w-64 h-64 sm:w-80 sm:h-80 rounded-full p-2 bg-gradient-to-tr from-amber-300 via-yellow-500 to-amber-600 shadow-[0_0_40px_rgba(245,158,11,0.45)] transition-all duration-500 ring-4 ring-amber-400/80 ${
            isHoveringPhoto ? 'scale-105 shadow-[0_0_60px_rgba(245,158,11,0.7)] ring-8 ring-amber-400' : ''
          }`}>
            <div className="w-full h-full rounded-full bg-white overflow-hidden relative border-4 border-amber-300 shadow-inner">
              <img 
                src={staffProfile.profilePhoto} 
                alt={staffProfile.name}
                className="w-full h-full object-cover object-[center_35%] group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </motion.div>

        {/* 3. SUBTITLE BELOW PHOTO */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-1 space-y-1"
        >
          <p className="text-2xl sm:text-4xl font-extrabold text-amber-700">
            30 Years of Excellence
          </p>
          <p className="text-sm sm:text-base text-slate-700 font-semibold mt-1">
            {staffProfile.role}, {staffProfile.department}
          </p>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            {staffProfile.institution}
          </p>
        </motion.div>

      </div>
    </section>
  );
}
