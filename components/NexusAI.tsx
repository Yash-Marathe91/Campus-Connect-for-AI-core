"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Zap, Target, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from './Button';

export default function NexusAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [suggestion] = useState({
    title: "Viral TikTok Takeover",
    xp: 800,
    reason: "Your engagement rate is peaking! This mission will push you into the Platinum Tier."
  });

  return (
    <div className="fixed bottom-10 right-10 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-6 w-80 glass p-8 rounded-[40px] border border-primary/30 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 right-0 p-4">
              <button onClick={() => setIsOpen(false)} className="text-foreground/30 hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Nexus AI Assistant</span>
            </div>

            <h4 className="text-xl font-black text-white italic uppercase tracking-tighter mb-2">Recommended for You</h4>
            <p className="text-xs text-foreground/60 leading-relaxed mb-6">
              {suggestion.reason}
            </p>

            <div className="bg-white/5 p-4 rounded-3xl border border-white/5 mb-6 group cursor-pointer hover:border-primary/30 transition-all">
              <div className="flex justify-between items-start mb-2">
                <h5 className="text-sm font-black text-white uppercase italic">{suggestion.title}</h5>
                <span className="text-[10px] font-black text-primary">+{suggestion.xp} XP</span>
              </div>
              <div className="flex items-center gap-1 text-[8px] font-bold text-foreground/40 uppercase tracking-widest">
                <Target className="w-3 h-3" /> HIGH IMPACT
              </div>
            </div>

            <Button variant="primary" className="w-full group">
              VIEW MISSION <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>

            {/* Scanning line animation */}
            <motion.div 
              animate={{ y: [0, 300] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute inset-x-0 h-[1px] bg-primary/20 top-0 pointer-events-none"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-2xl relative",
          isOpen ? "bg-white text-background" : "bg-primary text-white electric-glow-primary"
        )}
      >
        <Sparkles className={cn("w-7 h-7", !isOpen && "animate-pulse")} />
        {!isOpen && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 rounded-full border-2 border-primary"
          />
        )}
      </motion.button>
    </div>
  );
}
