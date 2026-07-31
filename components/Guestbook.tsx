'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareHeart, Heart, Sparkles, Plus, ThumbsUp, Star, PartyPopper, Filter, User, Send, X } from 'lucide-react';
import { initialWishes, MessageWish } from '@/data/farewellData';

interface GuestbookProps {
  isModalOpen: boolean;
  onCloseModal: () => void;
  onOpenModal: () => void;
}

export default function Guestbook({ isModalOpen, onCloseModal, onOpenModal }: GuestbookProps) {
  const [wishes, setWishes] = useState<MessageWish[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  
  // New Message Form State
  const [authorName, setAuthorName] = useState('');
  const [userRole, setUserRole] = useState('');
  const [messageCategory, setMessageCategory] = useState<'Gratitude' | 'Mentorship' | 'Funny Memory' | 'Best Wishes'>('Gratitude');
  const [messageContent, setMessageContent] = useState('');

  const categories = ['All', 'Gratitude', 'Mentorship', 'Funny Memory', 'Best Wishes'];

  useEffect(() => {
    // Load persisted wishes or initialize with pre-seeded wishes
    const stored = localStorage.getItem('gv_sir_farewell_wishes');
    if (stored) {
      try {
        setWishes(JSON.parse(stored));
      } catch (e) {
        setWishes(initialWishes);
      }
    } else {
      setWishes(initialWishes);
    }
  }, []);

  const saveWishes = (updated: MessageWish[]) => {
    setWishes(updated);
    localStorage.setItem('gv_sir_farewell_wishes', JSON.stringify(updated));
  };

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !messageContent.trim()) return;

    const colors = [
      'from-amber-500 to-red-500',
      'from-blue-500 to-indigo-600',
      'from-emerald-400 to-teal-600',
      'from-purple-500 to-pink-600',
      'from-rose-500 to-amber-600'
    ];

    const newWish: MessageWish = {
      id: 'w_' + Date.now(),
      author: authorName,
      role: userRole || 'Well Wisher',
      category: messageCategory,
      content: messageContent,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      avatarColor: colors[Math.floor(Math.random() * colors.length)],
      reactions: { hearts: 1, claps: 0, stars: 1, toasts: 1 }
    };

    saveWishes([newWish, ...wishes]);
    
    // Reset Form
    setAuthorName('');
    setUserRole('');
    setMessageContent('');
    onCloseModal();
  };

  const handleReaction = (wishId: string, type: 'hearts' | 'claps' | 'stars' | 'toasts') => {
    const updated = wishes.map(w => {
      if (w.id === wishId) {
        return {
          ...w,
          reactions: {
            ...w.reactions,
            [type]: w.reactions[type] + 1
          }
        };
      }
      return w;
    });
    saveWishes(updated);
  };

  const filteredWishes = activeCategory === 'All'
    ? wishes
    : wishes.filter(w => w.category === activeCategory);

  return (
    <section id="guestbook" className="py-24 relative z-10 overflow-hidden">
      
      {/* Background Radial Glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <MessageSquareHeart className="w-3.5 h-3.5 text-rose-400" />
            <span>Digital Wall of Gratitude</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Farewell Wishes & <span className="aurora-gradient-text">Heartfelt Notes</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg font-light">
            Read appreciation messages from colleagues, alumni, and students—or post your own personal tribute for GV Sir.
          </p>

          {/* Action CTA & Filter Bar */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 glass-card p-4 rounded-2xl border border-slate-800">
            
            {/* Categories */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-400 hidden lg:inline flex items-center gap-1 mr-1">
                <Filter className="w-3 h-3" /> Category:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-rose-500 text-white font-bold shadow-md shadow-rose-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Add Message Button */}
            <button
              onClick={onOpenModal}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-amber-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-rose-500/20 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Write a Message</span>
            </button>

          </div>
        </div>

        {/* Wishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {filteredWishes.map((wish) => (
              <motion.div
                key={wish.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="p-6 rounded-2xl glass-card glass-card-hover border border-slate-800/80 flex flex-col justify-between relative group"
              >
                <div>
                  {/* Card Header: Author Info */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-full bg-gradient-to-tr ${wish.avatarColor} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                        {wish.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                          {wish.author}
                        </h4>
                        <p className="text-xs text-slate-400 font-medium">
                          {wish.role}
                        </p>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-semibold text-rose-300">
                      {wish.category}
                    </span>
                  </div>

                  {/* Message Content */}
                  <p className="text-slate-200 text-sm leading-relaxed font-light italic mb-6">
                    "{wish.content}"
                  </p>
                </div>

                {/* Card Footer: Date & Reactions */}
                <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
                  <span>{wish.date}</span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleReaction(wish.id, 'hearts')}
                      className="px-2 py-1 rounded-lg bg-slate-900/80 hover:bg-rose-500/20 text-rose-400 border border-slate-800 transition-all flex items-center gap-1"
                      title="Heart"
                    >
                      <Heart className="w-3.5 h-3.5 fill-rose-400/20" />
                      <span className="text-[11px] font-bold">{wish.reactions.hearts}</span>
                    </button>

                    <button
                      onClick={() => handleReaction(wish.id, 'claps')}
                      className="px-2 py-1 rounded-lg bg-slate-900/80 hover:bg-amber-500/20 text-amber-400 border border-slate-800 transition-all flex items-center gap-1"
                      title="Applaud"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span className="text-[11px] font-bold">{wish.reactions.claps}</span>
                    </button>

                    <button
                      onClick={() => handleReaction(wish.id, 'toasts')}
                      className="px-2 py-1 rounded-lg bg-slate-900/80 hover:bg-purple-500/20 text-purple-400 border border-slate-800 transition-all flex items-center gap-1"
                      title="Toast"
                    >
                      <PartyPopper className="w-3.5 h-3.5" />
                      <span className="text-[11px] font-bold">{wish.reactions.toasts}</span>
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal Form for Adding a Message */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseModal}
              className="fixed inset-0 z-50 p-4 sm:p-6 bg-slate-950/85 backdrop-blur-xl flex items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-lg w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl"
              >
                <button
                  onClick={onCloseModal}
                  className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-amber-400/10 text-amber-400 border border-amber-400/20">
                    <MessageSquareHeart className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Write a Farewell Note</h3>
                    <p className="text-xs text-slate-400">Your message will be posted live on GV Sir's wall.</p>
                  </div>
                </div>

                <form onSubmit={handleAddWish} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. Rajesh Sharma or Priya (Batch of '22)"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Role / Batch</label>
                    <input
                      type="text"
                      placeholder="e.g. Assistant Professor or CSE Student"
                      value={userRole}
                      onChange={(e) => setUserRole(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                    <select
                      value={messageCategory}
                      onChange={(e) => setMessageCategory(e.target.value as any)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    >
                      <option value="Gratitude">Gratitude</option>
                      <option value="Mentorship">Mentorship</option>
                      <option value="Funny Memory">Funny Memory</option>
                      <option value="Best Wishes">Best Wishes</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Your Message *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Share a heartfelt memory, thank you note, or warm wishes..."
                      value={messageContent}
                      onChange={(e) => setMessageContent(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-400 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Publish Farewell Wish</span>
                  </button>
                </form>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
