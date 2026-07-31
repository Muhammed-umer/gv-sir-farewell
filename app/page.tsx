'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Hero from '@/components/Hero';
import ProfileSlide from '@/components/ProfileSlide';
import QuoteSlide from '@/components/QuoteSlide';
import Slide3Component from '@/components/Slide3Component';
import Slide4Component from '@/components/Slide4Component';
import Slide5Component from '@/components/Slide5Component';
import Slide6Component from '@/components/Slide6Component';
import Slide7Component from '@/components/Slide7Component';
import Slide8Component from '@/components/Slide8Component';
import Slide9Component from '@/components/Slide9Component';
import Slide10Component from '@/components/Slide10Component';
import FarewellFinalSlide from '@/components/FarewellFinalSlide';
import Gv2Slide from '@/components/Gv2Slide';
import Gv1Slide from '@/components/Gv1Slide';
import Gv4Slide from '@/components/Gv4Slide';
import Gv3Slide from '@/components/Gv3Slide';
import Gv5Slide from '@/components/Gv5Slide';
import Gv7Slide from '@/components/Gv7Slide';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isWishModalOpen, setIsWishModalOpen] = useState(false);

  const TOTAL_SLIDES = 18;

  const goToSlide = useCallback((newIndex: number) => {
    if (newIndex < 0 || newIndex >= TOTAL_SLIDES) return;
    setDirection(newIndex > currentSlide ? 1 : -1);
    setCurrentSlide(newIndex);
  }, [currentSlide]);

  const nextSlide = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  // Keyboard Navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isWishModalOpen || ['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide, isWishModalOpen]);

  // Cinematic Slide Transition Variants with Spring Physics & Soft Blur
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.94,
      filter: 'blur(6px)'
    }),
    center: {
      x: '0%',
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        x: { type: 'spring' as const, stiffness: 280, damping: 30 },
        opacity: { duration: 0.3 },
        scale: { duration: 0.3 },
        filter: { duration: 0.3 }
      }
    },
    exit: (direction: number) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.94,
      filter: 'blur(6px)',
      transition: {
        x: { type: 'spring' as const, stiffness: 280, damping: 30 },
        opacity: { duration: 0.25 },
        scale: { duration: 0.25 },
        filter: { duration: 0.25 }
      }
    })
  };

  const renderSlideContent = (index: number) => {
    switch (index) {
      case 0:
        return <Hero onOpenWishModal={() => setIsWishModalOpen(true)} onNextSlide={nextSlide} />;
      case 1:
        return <ProfileSlide />;
      case 2:
        return <Gv5Slide />; // Slide 3: gv5.jpeg (The Legend of CSE)
      case 3:
        return <Slide7Component />; // Slide 4: Tamil Verses & Philosophy (slide7.png, NO QUOTE)
      case 4:
        return <Slide3Component />; // Slide 5: Art of Explaining & Inspiring (slide3.png)
      case 5:
        return <Slide4Component />; // Slide 6: Tea & Biscuits in Sunday classes (slide4.png)
      case 6:
        return <Slide6Component />; // Slide 7: Engineering Mindset & Logic (slide6.png, NO QUOTE)
      case 7:
        return <Slide10Component />; // Slide 8: Resonance of Minds & Harmony (slide10.png, English Quote)
      case 8:
        return <Slide8Component />; // Slide 9: Temple Peacock Feeding (slide8.png, NO QUOTE)
      case 9:
        return <Slide9Component />; // Slide 10: Cabin Sparrow Feeding Boondi (slide9.png, NO QUOTE)
      case 10:
        return <Slide5Component />; // Slide 11: Words of Wisdom (slide5.png, Horse Question)
      case 11:
        return <Gv7Slide />; // Slide 12: gv7.jpeg (Lab Mentorship & Practical Guidance 💻 — RIGHT AFTER HORSE QUESTION SLIDE!)
      case 12:
        return <Gv2Slide />; // Slide 13: gv2.jpeg (A New Chapter Begins)
      case 13:
        return <Gv1Slide />; // Slide 14: gv1.jpeg (Happy Retirement GV Sir)
      case 14:
        return <Gv4Slide />; // Slide 15: gv4.jpeg (Legends Never Retire)
      case 15:
        return <QuoteSlide />; // Slide 16: Standalone Wisdom Quote Slide ("இறைவன் கொடுக்க மறுப்பதை...") — RIGHT BEFORE THANK YOU SLIDE!
      case 16:
        return <FarewellFinalSlide />; // Slide 17: THANK YOU SLIDE ("Thank You So Much Sir. Miss You So Much Sir.")
      case 17:
        return <Gv3Slide />; // Slide 18 (FINAL VERY LAST SLIDE): gv3.jpeg (Grand Finale & Signing Off)
      default:
        return null;
    }
  };

  return (
    <main className="h-screen w-screen bg-slate-50 text-slate-900 selection:bg-amber-400 selection:text-slate-950 overflow-hidden relative flex flex-col justify-between">

      {/* Main Full-Screen Slide Viewport */}
      <div className="relative flex-1 w-full h-full pt-4 pb-16 overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="w-full h-full flex flex-col justify-center items-center absolute inset-0 pt-4 pb-16 px-4"
          >
            {renderSlideContent(currentSlide)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Left Arrow Button */}
      {currentSlide > 0 && (
        <button
          onClick={prevSlide}
          className="fixed left-5 top-1/2 -translate-y-1/2 z-40 p-4 rounded-2xl bg-white border border-slate-300 text-amber-600 hover:bg-amber-500 hover:text-white hover:scale-110 active:scale-95 transition-all shadow-xl focus:outline-none group"
          title="Previous Slide"
        >
          <ChevronLeft className="w-7 h-7 group-hover:-translate-x-0.5 transition-transform" />
        </button>
      )}

      {/* Right Arrow Button */}
      {currentSlide < TOTAL_SLIDES - 1 && (
        <button
          onClick={nextSlide}
          className="fixed right-5 top-1/2 -translate-y-1/2 z-40 p-4 rounded-2xl bg-white border border-slate-300 text-amber-600 hover:bg-amber-500 hover:text-white hover:scale-110 active:scale-95 transition-all shadow-xl focus:outline-none group"
          title="Next Slide"
        >
          <ChevronRight className="w-7 h-7 group-hover:translate-x-0.5 transition-transform" />
        </button>
      )}

      {/* Bottom Floating Slide Indicator Dots */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-2xl bg-white/90 border border-slate-300 flex items-center gap-1.5 shadow-xl backdrop-blur-md max-w-full overflow-x-auto">
        {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => {
          const isActive = currentSlide === idx;
          return (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-6 bg-amber-500 shadow-md shadow-amber-500/30'
                  : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
              title={`Go to slide ${idx + 1}`}
            />
          );
        })}
      </div>

    </main>
  );
}
