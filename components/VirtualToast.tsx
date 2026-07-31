'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PartyPopper, Award, Sparkles, Heart, Gift, Share2, Download, Printer } from 'lucide-react';
import confetti from 'canvas-confetti';
import { staffProfile } from '@/data/farewellData';

export default function VirtualToast() {
  const [totalCheers, setTotalCheers] = useState(382);
  const [showCertificate, setShowCertificate] = useState(false);

  const triggerMegaConfetti = () => {
    setTotalCheers(prev => prev + 1);

    const duration = 3 * 1000;
    const end = Date.now() + duration;

    (function frame() {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  };

  return (
    <section id="toast" className="py-24 relative z-10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      
      {/* Central Amber Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Section Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <PartyPopper className="w-3.5 h-3.5 text-amber-400" />
          <span>Celebration Suite</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight max-w-3xl mx-auto">
          Raise a Glass to <span className="gold-gradient-text">GV Sir's Legacy</span>
        </h2>

        <p className="mt-4 text-slate-300 text-base sm:text-lg font-light max-w-2xl mx-auto">
          Click below to blast digital fireworks, shower confetti, and join hundreds of well-wishers sending virtual cheers!
        </p>

        {/* Big Interactive Cheers Booth Card */}
        <div className="mt-12 max-w-2xl mx-auto p-8 sm:p-12 rounded-3xl glass-card border border-amber-500/30 shadow-2xl relative">
          
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-amber-500 via-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-xl shadow-amber-500/20 mb-6 animate-float">
            <PartyPopper className="w-12 h-12" />
          </div>

          <div className="text-4xl sm:text-5xl font-black text-white tracking-tight mb-2">
            {totalCheers}
          </div>
          <p className="text-xs font-bold text-amber-400 tracking-widest uppercase mb-8">
            Virtual Toasts Raised
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={triggerMegaConfetti}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-extrabold text-base shadow-xl shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <Sparkles className="w-5 h-5 fill-slate-950" />
              <span>Raise a Toast & Fire Confetti!</span>
            </button>

            <button
              onClick={() => setShowCertificate(!showCertificate)}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl glass-card border border-slate-700 hover:border-amber-400/50 text-white font-semibold text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
            >
              <Award className="w-5 h-5 text-amber-400" />
              <span>{showCertificate ? 'Hide Certificate' : 'View Honor Certificate'}</span>
            </button>
          </div>

        </div>

        {/* Farewell Honor Certificate Preview */}
        {showCertificate && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 max-w-3xl mx-auto p-8 sm:p-12 rounded-3xl bg-slate-900 border-2 border-amber-400/60 shadow-2xl relative text-slate-100 font-serif text-left overflow-hidden"
          >
            {/* Certificate Decorative Border */}
            <div className="absolute inset-3 border border-amber-400/30 rounded-2xl pointer-events-none" />

            <div className="text-center relative z-10">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-400/10 border border-amber-400/40 flex items-center justify-center text-amber-400 mb-4">
                <Award className="w-8 h-8" />
              </div>

              <span className="text-xs uppercase font-sans font-bold tracking-widest text-amber-400">
                OFFICIAL FAREWELL CITATION & HONOR
              </span>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 gold-gradient-text">
                Certificate of Academic Excellence
              </h3>

              <p className="mt-4 font-sans text-xs sm:text-sm text-slate-300">
                PROUDLY PRESENTED TO
              </p>

              <h4 className="text-2xl sm:text-3xl font-bold text-amber-300 my-2">
                {staffProfile.name}
              </h4>

              <p className="max-w-xl mx-auto font-sans text-slate-300 text-xs sm:text-sm leading-relaxed my-6 font-light">
                In recognition of <strong>{staffProfile.tenureYears} years</strong> of unparalleled dedication, visionary leadership, and selfless mentorship as {staffProfile.role} in the {staffProfile.department}. Your wisdom has shaped thousands of bright minds.
              </p>

              <div className="pt-6 border-t border-slate-800 flex items-center justify-between font-sans text-xs text-slate-400">
                <div>
                  <span className="block font-bold text-white">August 2026</span>
                  <span>Date of Honor</span>
                </div>

                <div className="text-center">
                  <div className="w-12 h-12 mx-auto rounded-full bg-amber-400 flex items-center justify-center text-slate-950 font-bold font-sans text-xs mb-1">
                    SEAL
                  </div>
                  <span className="text-[10px] text-amber-300">Official Gold Seal</span>
                </div>

                <div className="text-right">
                  <span className="block font-bold text-white">CSE Faculty & Alumni</span>
                  <span>Presented by Students</span>
                </div>
              </div>

              <div className="mt-8 flex justify-center gap-4 font-sans">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-2 hover:bg-amber-300 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" /> Print Certificate
                </button>
              </div>

            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
