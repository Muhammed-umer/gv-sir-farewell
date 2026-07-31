'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy, Rocket, Crown, Medal, Heart, Calendar, Filter } from 'lucide-react';
import { timelineEvents } from '@/data/farewellData';

export default function JourneyTimeline() {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const categories = ['All', 'Milestone', 'Achievement', 'Mentorship', 'Memorable'];

  const filteredEvents = selectedFilter === 'All' 
    ? timelineEvents 
    : timelineEvents.filter(e => e.category === selectedFilter);

  const getEventIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-amber-600" />;
      case 'Trophy': return <Trophy className="w-5 h-5 text-amber-600" />;
      case 'Rocket': return <Rocket className="w-5 h-5 text-indigo-600" />;
      case 'Crown': return <Crown className="w-5 h-5 text-purple-600" />;
      case 'Medal': return <Medal className="w-5 h-5 text-emerald-600" />;
      case 'Heart': return <Heart className="w-5 h-5 text-rose-600" />;
      default: return <Sparkles className="w-5 h-5 text-amber-600" />;
    }
  };

  return (
    <section id="journey" className="py-6 relative z-10 overflow-hidden w-full select-none">
      
      {/* Light Radial Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-indigo-200/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold uppercase tracking-wider mb-2">
            <Calendar className="w-3.5 h-3.5 text-indigo-600" />
            <span>Legacy Timeline (1996 – 2027)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            30 Years of <span className="gold-gradient-text">Impact & Milestones</span>
          </h2>

          {/* Category Filter Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  selectedFilter === cat
                    ? 'bg-amber-500 text-white shadow-md scale-105 font-bold'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-3xl mx-auto">
          
          {/* Central Vertical Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 timeline-line -translate-x-1/2 opacity-60 hidden sm:block" />

          {/* Timeline Nodes */}
          <div className="space-y-6">
            {filteredEvents.map((event, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Timeline Badge Node */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-2xl bg-white border-2 border-amber-400 shadow-md flex items-center justify-center z-10">
                    {getEventIcon(event.iconName)}
                  </div>

                  {/* Card Content Box */}
                  <div className={`w-full sm:w-1/2 pl-14 sm:pl-0 ${
                    isEven ? 'sm:pr-10 text-left' : 'sm:pl-10 text-left'
                  }`}>
                    <div className="p-5 rounded-2xl bg-white/95 border border-slate-200 shadow-md hover:shadow-xl transition-all">
                      
                      <div className="flex items-center justify-between gap-3 mb-1">
                        <span className="text-xl font-extrabold gold-gradient-text">
                          {event.year}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold">
                          {event.tag}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900">
                        {event.title}
                      </h3>

                      <p className="mt-1.5 text-slate-600 text-xs leading-relaxed font-normal">
                        {event.description}
                      </p>
                      
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
