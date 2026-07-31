'use client';

import React from 'react';
import { Heart, Sparkles, UserCheck, BookOpen, Coffee, Compass, Quote, Cpu, Feather, ScrollText, Activity, Award, Camera, Crown, Landmark, Laptop } from 'lucide-react';
import confetti from 'canvas-confetti';

interface NavbarProps {
  activeSlide: number;
  onSelectSlide: (index: number) => void;
  onOpenWishModal: () => void;
}

export default function Navbar({ activeSlide, onSelectSlide, onOpenWishModal }: NavbarProps) {
  const triggerHeaderConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.1 }
    });
  };

  const navItems = [
    { label: 'Tribute', icon: Sparkles, color: 'text-amber-600', slide: 0 },
    { label: 'Profile (30 Yrs)', icon: UserCheck, color: 'text-indigo-600', slide: 1 },
    { label: 'Legend of CSE 🏛️', icon: Landmark, color: 'text-emerald-600', slide: 2 },
    { label: 'Tamil Verses 📜', icon: ScrollText, color: 'text-amber-700', slide: 3 },
    { label: 'Teaching', icon: BookOpen, color: 'text-rose-600', slide: 4 },
    { label: 'Special Classes ☕', icon: Coffee, color: 'text-amber-600', slide: 5 },
    { label: 'Engineer Mindset ⚙️', icon: Cpu, color: 'text-emerald-600', slide: 6 },
    { label: 'Tuning Fork 🎼', icon: Activity, color: 'text-purple-600', slide: 7 },
    { label: 'Temple Peacocks 🦚', icon: Feather, color: 'text-blue-600', slide: 8 },
    { label: 'Sparrows & Boondi 🐦', icon: Heart, color: 'text-pink-600', slide: 9 },
    { label: 'Words of Wisdom 🌟', icon: Compass, color: 'text-amber-600', slide: 10 },
    { label: 'Lab Mentorship 💻', icon: Laptop, color: 'text-indigo-600', slide: 11 },
    { label: 'New Chapter 🎖️', icon: Award, color: 'text-amber-700', slide: 12 },
    { label: 'Retirement Art 🎨', icon: Sparkles, color: 'text-rose-600', slide: 13 },
    { label: 'Legend GV 👑', icon: Crown, color: 'text-amber-600', slide: 14 },
    { label: 'Wisdom Quote 🌟', icon: Quote, color: 'text-amber-600', slide: 15 },
    { label: 'Thank You Sir ❤️', icon: Heart, color: 'text-rose-600', slide: 16 },
    { label: 'Signing Off 🎙️', icon: Camera, color: 'text-purple-600', slide: 17 },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-3 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <button 
          onClick={() => onSelectSlide(0)}
          className="flex items-center gap-3 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-amber-300 flex items-center justify-center text-slate-950 font-bold text-lg shadow-lg group-hover:scale-105 transition-transform">
            GV
          </div>
          <div>
            <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 group-hover:text-amber-700 transition-colors">
              Dr. G. Venkatachalam
            </span>
            <span className="block text-[11px] text-amber-700 font-medium">
              30 Years Legacy (1996 – 2027)
            </span>
          </div>
        </button>

        {/* Slide Navigation Tabs */}
        <div className="hidden xl:flex items-center gap-1 p-1 rounded-2xl glass-card border border-slate-200 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSlide === item.slide;
            return (
              <button
                key={item.slide}
                onClick={() => onSelectSlide(item.slide)}
                className={`px-2 py-1 rounded-xl text-[10px] font-semibold transition-all flex items-center gap-1 font-sans whitespace-nowrap ${
                  isActive
                    ? 'bg-amber-500 text-white shadow-md scale-105 font-bold'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-3 h-3 ${isActive ? 'text-white' : item.color}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* CTA Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={triggerHeaderConfetti}
            className="p-2 rounded-xl bg-white border border-slate-200 text-amber-600 hover:bg-amber-50 transition-all hover:scale-105 shadow-sm"
            title="Celebrate with Confetti"
          >
            <Sparkles className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenWishModal}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-bold text-xs shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
          >
            <Heart className="w-3.5 h-3.5 fill-slate-950" />
            <span>Leave a Wish</span>
          </button>
        </div>

      </div>
    </nav>
  );
}
