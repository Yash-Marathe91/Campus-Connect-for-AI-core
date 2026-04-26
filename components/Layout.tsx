"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Sidebar from './Sidebar';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity } from 'lucide-react';
import NexusAI from './NexusAI';
import { createClient } from '@/lib/supabase';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [role, setRole] = useState<string | null>(null);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    async function checkRole() {
      const { data: { user } } = await createClient().auth.getUser();
      if (user) {
        const { data: prof } = await createClient()
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();
        setRole(prof?.role || 'ambassador');
        setProfile(prof);
      }
    }
    checkRole();
  }, []);

  return (
    <div className="flex min-h-screen bg-background overflow-x-hidden">
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      
      <motion.div 
        animate={{ paddingLeft: isCollapsed ? 80 : 256 }}
        transition={{ duration: 0.3 }}
        className="flex-1 flex flex-col w-full"
      >
        {/* Top Header */}
        <header className="h-20 flex items-center justify-between px-6 md:px-10 border-b border-white/5 sticky top-0 bg-background/50 backdrop-blur-xl z-40">
          <div className="flex items-center gap-6">
            <div className="md:hidden w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black">C</div>
            
            {/* Live Pulse Indicator */}
            <div className="hidden lg:flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/5">
              <div className="relative">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-20" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">
                <span className="text-white">42</span> Ambassadors Active
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-foreground/40 hover:text-white transition-all relative group"
              >
                <div className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full electric-glow-primary border border-background z-10" />
                <span className="group-hover:scale-110 transition-transform">🔔</span>
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-4 w-80 glass border border-white/10 rounded-3xl p-6 shadow-2xl z-50"
                  >
                    <h5 className="text-sm font-black italic tracking-tight uppercase mb-4 text-white">Notifications</h5>
                    <div className="space-y-4">
                      {[
                        { text: "Your mission 'Reel Takeover' was approved!", time: "2m ago", icon: "✅" },
                        { text: "New mission available: Campus Pop-up", time: "1h ago", icon: "🚀" }
                      ].map((n, i) => (
                        <div key={i} className="flex gap-3 text-xs">
                          <span className="shrink-0">{n.icon}</span>
                          <div>
                            <p className="text-white/80 font-medium">{n.text}</p>
                            <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-wider">{n.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <Link href={role === 'admin' ? '/admin/profile' : '/profile'} className="hidden sm:flex items-center gap-3 hover:bg-white/5 p-1.5 rounded-xl transition-all group">
              <div className="text-right">
                {!profile ? (
                  <p className="text-[10px] font-black text-white/20 animate-pulse uppercase">Authenticating...</p>
                ) : role === 'admin' ? (
                  <>
                    <p className="text-[10px] font-black text-white italic leading-none group-hover:text-primary transition-colors">ADMIN CONTROL</p>
                    <p className="text-[8px] font-black text-primary uppercase tracking-tighter">Strategic HQ</p>
                  </>
                ) : (
                  <>
                    <p className="text-[10px] font-black text-white italic leading-none group-hover:text-primary transition-colors">{profile?.xp || 0} XP</p>
                    <p className="text-[8px] font-black text-primary uppercase tracking-tighter">Campus Ambassador</p>
                  </>
                )}
              </div>
              <div className="w-8 h-8 rounded-lg bg-surface-2 border border-white/10 group-hover:border-primary/50 transition-all flex items-center justify-center text-[10px] font-black text-white/20 italic">
                {profile?.full_name?.charAt(0) || '?'}
              </div>
            </Link>
          </div>
        </header>

        <main className="p-6 md:p-10 max-w-[1400px] mx-auto w-full">
          {children}
        </main>
      </motion.div>

      {role !== 'admin' && <NexusAI />}
      {/* Live Network Ticker */}
      <div className="fixed bottom-0 left-0 right-0 z-[100] bg-background/40 backdrop-blur-xl border-t border-white/5 h-10 overflow-hidden flex items-center">
        <div className="flex items-center gap-4 px-6 border-r border-white/10 h-full bg-primary/5 shrink-0">
          <Activity className="w-4 h-4 text-primary animate-pulse" />
          <span className="text-[10px] font-black text-white uppercase tracking-widest italic">Live Pulse</span>
        </div>
        <div className="flex-1 overflow-hidden relative h-full flex items-center">
          <motion.div 
            animate={{ x: ["100%", "-100%"] }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="whitespace-nowrap flex gap-20 items-center"
          >
            {[
              "Alex J. just completed 'Instagram Takeover' at Stanford (+450 XP)",
              "Sarah M. reached 'Gold Tier' status! 🏆",
              "New Mission live: 'TikTok Challenge' (800 XP) ⚡",
              "Campus Pulse: MIT activity increased by 24% 📈",
              "David K. earned the 'Pioneer' badge! 🚀",
              "12 ambassadors active at the Ivy Network Hub"
            ].map((text, i) => (
              <span key={i} className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-primary" /> {text}
              </span>
            ))}
          </motion.div>
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background/40 to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background/40 to-transparent z-10" />
        </div>
      </div>
    </div>
  );
};

export default Layout;
