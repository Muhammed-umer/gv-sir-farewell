'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, Mail, Phone, CheckCircle2 } from 'lucide-react';
import { staffProfile } from '@/data/farewellData';

export default function ProfileSlide() {
  return (
    <section className="py-2 relative z-10 flex flex-col justify-center items-center select-none w-full">
      
      {/* Soft Light Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-200/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Slide Header */}
        <div className="text-center mb-5">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            <span className="gold-gradient-text">30 Years of Academic Excellence</span> (1996 – 2027)
          </h2>
        </div>

        {/* Profile Card Layout */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-white/95"
        >
          
          {/* Left Column: Round Face Photo Frame with Shimmering Golden Ring */}
          <div className="md:col-span-5 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-slate-200 pb-6 md:pb-0 md:pr-6">
            
            <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full p-1.5 bg-gradient-to-tr from-amber-300 via-yellow-500 to-amber-600 shadow-[0_0_35px_rgba(245,158,11,0.4)] ring-4 ring-amber-400/80 mb-4">
              <div className="w-full h-full rounded-full bg-white overflow-hidden relative border-4 border-amber-300 shadow-inner">
                <img 
                  src={staffProfile.secondaryPhoto} 
                  alt={staffProfile.name}
                  className="w-full h-full object-cover object-[center_35%] hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900">
              {staffProfile.name}
            </h3>

            <p className="text-xs font-bold text-amber-700 mt-1">
              {staffProfile.qualification}
            </p>

            <p className="text-xs text-slate-600 font-medium mt-1">
              {staffProfile.role}
            </p>

            <span className="inline-block mt-3 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-700">
              Dept. of CSE, GCE, Erode
            </span>

          </div>

          {/* Right Column: Detailed Official Specifications */}
          <div className="md:col-span-7 space-y-4">
            
            {/* Key Data Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-semibold text-slate-500 block">Total Experience</span>
                <span className="text-lg font-extrabold gold-gradient-text">30 Years (1996 – 2027)</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <span className="text-[11px] font-semibold text-slate-500 block">Qualifications</span>
                <span className="text-lg font-extrabold text-slate-900">M.E., Ph.D</span>
              </div>
            </div>

            {/* Specialization List */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider block mb-2">
                Areas of Specialization
              </span>
              <div className="flex flex-wrap gap-2">
                {staffProfile.specializations.map((spec, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Academic Output Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 border border-amber-500/20">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-lg font-extrabold text-slate-900">{staffProfile.journalPublications}</span>
                  <span className="block text-[11px] text-slate-600 font-medium">Journal Publications</span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-lg font-extrabold text-slate-900">{staffProfile.conferences}</span>
                  <span className="block text-[11px] text-slate-600 font-medium">Conferences</span>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>+91 {staffProfile.contactNumber}</span>
              </div>

              <div className="flex items-center gap-2 text-slate-700 font-medium">
                <Mail className="w-4 h-4 text-indigo-600" />
                <span className="font-mono text-amber-700 font-bold">{staffProfile.email}</span>
              </div>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}
