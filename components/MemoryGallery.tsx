'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, X, ZoomIn, Calendar, Tag } from 'lucide-react';
import { galleryItems, GalleryItem } from '@/data/farewellData';

export default function MemoryGallery() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Events', 'Mentorship', 'Farewell', 'Department'];

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-6 relative z-10 w-full select-none">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
            <span>Memory Canvas</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Moments <span className="aurora-gradient-text">Etched in Time</span>
          </h2>

          {/* Filter Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md font-bold scale-105'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedImage(item)}
                className="group relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-md hover:shadow-xl cursor-pointer"
              >
                {/* Image Aspect Box */}
                <div className="aspect-video relative overflow-hidden bg-slate-100">
                  <img 
                    src={item.imageUrl} 
                    alt={item.title}
                    className="w-full h-full object-cover object-[center_65%] group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Zoom Overlay Icon */}
                  <div className="absolute top-3 right-3 p-2 rounded-xl bg-white/90 text-slate-800 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                    <ZoomIn className="w-4 h-4 text-emerald-600" />
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-white/90 text-emerald-800 text-[11px] font-bold shadow-sm flex items-center gap-1">
                    <Tag className="w-3 h-3 text-emerald-600" />
                    {item.category}
                  </div>
                </div>

                {/* Card Caption Footer */}
                <div className="p-4 bg-white">
                  <div className="flex items-center justify-between text-xs text-amber-700 font-semibold mb-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-slate-600 text-xs line-clamp-2 font-normal">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-50 p-4 sm:p-8 bg-slate-900/60 backdrop-blur-md flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl w-full bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-2xl"
              >
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-slate-700 hover:bg-slate-100 transition-colors shadow-md"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="aspect-video relative bg-slate-100">
                  <img
                    src={selectedImage.imageUrl}
                    alt={selectedImage.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="p-6 bg-white border-t border-slate-100">
                  <div className="flex items-center justify-between text-xs text-amber-700 font-bold mb-1">
                    <span>{selectedImage.category}</span>
                    <span>{selectedImage.date}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {selectedImage.title}
                  </h3>
                  <p className="mt-2 text-slate-600 text-sm leading-relaxed font-normal">
                    {selectedImage.caption}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
