'use client';

import React from 'react';
import { Heart, Sparkles, GraduationCap } from 'lucide-react';
import { staffProfile } from '@/data/farewellData';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 relative z-10 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Farewell Tagline */}
        <div className="flex items-center gap-3 text-left">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-bold text-lg">
            GV
          </div>
          <div>
            <h4 className="text-white font-bold text-base">
              A Tribute to {staffProfile.name}
            </h4>
            <p className="text-xs text-slate-400">
              {staffProfile.department} • {staffProfile.yearsRange}
            </p>
          </div>
        </div>

        {/* Heart Credit */}
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>Crafted with</span>
          <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
          <span>by Students & Faculty for GV Sir</span>
        </div>

        {/* Quick Nav */}
        <div className="flex items-center gap-6 text-xs text-slate-400">
          <a href="#hero" className="hover:text-amber-400 transition-colors">Home</a>
          <a href="#journey" className="hover:text-amber-400 transition-colors">Journey</a>
          <a href="#gallery" className="hover:text-amber-400 transition-colors">Memories</a>
          <a href="#guestbook" className="hover:text-amber-400 transition-colors">Guestbook</a>
        </div>

      </div>
    </footer>
  );
}
