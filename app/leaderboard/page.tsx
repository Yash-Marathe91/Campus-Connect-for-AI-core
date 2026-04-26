"use client";

import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Crown, 
  Medal, 
  Star, 
  TrendingUp,
  Search,
  Zap,
  Target
} from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { cn } from '@/lib/utils';

export default function LeaderboardPage() {
  const [leaders, setLeaders] = useState<any[]>([]);
  const [userRank, setUserRank] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchLeaders() {
      // Fetch Top 10
      const { data: top10 } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'ambassador')
        .order('xp', { ascending: false })
        .limit(10);

      if (top10) setLeaders(top10);

      // Fetch current user rank
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: allAmbassadors } = await supabase
          .from('profiles')
          .select('id, xp')
          .eq('role', 'ambassador')
          .order('xp', { ascending: false });
        
        const rankIndex = allAmbassadors?.findIndex(a => a.id === user.id);
        const userData = allAmbassadors?.find(a => a.id === user.id);
        if (rankIndex !== undefined && userData) {
          setUserRank({
            rank: rankIndex + 1,
            xp: userData.xp
          });
        }
      }
      setLoading(false);
    }
    fetchLeaders();
  }, []);

  return (
    <Layout>
      <header className="mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative"
        >
          <div className="absolute -top-10 left-0 text-[80px] font-black opacity-[0.03] italic uppercase tracking-tighter select-none">
            Hall of Fame
          </div>
          <div className="flex items-center gap-2 mb-2">
            <Crown className="w-5 h-5 text-secondary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 text-secondary">Global Rankings</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black italic tracking-tighter uppercase text-gradient">
            LEADERBOARD
          </h1>
        </motion.div>
      </header>

      {/* Podium (Top 3) */}
      {!loading && leaders.length >= 3 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* 2nd Place */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="md:mt-12 order-2 md:order-1"
          >
            <div className="glass p-8 rounded-[40px] border border-white/5 text-center relative group">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-slate-400 rounded-2xl flex items-center justify-center text-white shadow-xl rotate-3">
                <Medal className="w-6 h-6" />
              </div>
              <div className="w-20 h-20 bg-surface-2 rounded-full mx-auto mb-4 border-2 border-slate-400/30 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-3xl italic font-black text-white/10">2</div>
              </div>
              <h3 className="text-xl font-black italic uppercase text-white truncate px-2">{leaders[1].full_name}</h3>
              <p className="text-[10px] font-black text-foreground/40 uppercase tracking-widest mb-4">Silver Ambassador</p>
              <div className="inline-flex items-center gap-2 bg-white/5 px-4 py-2 rounded-2xl border border-white/5 font-black italic text-primary">
                <Zap className="w-4 h-4 fill-primary" /> {leaders[1].xp} XP
              </div>
            </div>
          </motion.div>

          {/* 1st Place */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="order-1 md:order-2"
          >
            <div className="glass p-10 rounded-[50px] border border-secondary/20 text-center relative group electric-glow-secondary overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-secondary/5 to-transparent" />
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-secondary rounded-[24px] flex items-center justify-center text-white shadow-2xl shadow-secondary/50 -rotate-3 z-20">
                <Crown className="w-8 h-8" />
              </div>
              <div className="w-28 h-28 bg-surface-2 rounded-full mx-auto mb-6 border-4 border-secondary/30 relative z-10 overflow-hidden shadow-2xl">
                 <div className="w-full h-full flex items-center justify-center text-4xl italic font-black text-white/10">1</div>
              </div>
              <h3 className="text-3xl font-black italic uppercase text-white tracking-tighter mb-1 relative z-10">{leaders[0].full_name}</h3>
              <p className="text-xs font-black text-secondary uppercase tracking-[0.2em] mb-6 relative z-10">Grand Ambassador</p>
              <div className="inline-flex items-center gap-2 bg-secondary/10 px-6 py-3 rounded-full border border-secondary/20 font-black italic text-secondary text-lg relative z-10 shadow-lg shadow-secondary/20">
                <Trophy className="w-5 h-5" /> {leaders[0].xp} XP
              </div>
            </div>
          </motion.div>

          {/* 3rd Place */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="md:mt-20 order-3"
          >
            <div className="glass p-8 rounded-[40px] border border-white/5 text-center relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-10 h-10 bg-amber-700 rounded-2xl flex items-center justify-center text-white shadow-xl -rotate-6">
                <Star className="w-5 h-5" />
              </div>
              <div className="w-16 h-16 bg-surface-2 rounded-full mx-auto mb-4 border-2 border-amber-700/30 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-2xl italic font-black text-white/10">3</div>
              </div>
              <h3 className="text-xl font-black italic uppercase text-white truncate px-2">{leaders[2].full_name}</h3>
              <p className="text-[10px] font-black text-foreground/40 uppercase tracking-widest mb-4">Bronze Ambassador</p>
              <div className="inline-flex items-center gap-2 bg-white/5 px-4 py-2 rounded-2xl border border-white/5 font-black italic text-primary">
                <Zap className="w-4 h-4 fill-primary" /> {leaders[2].xp} XP
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* User Rank Quick Look */}
      {userRank && (
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          className="glass p-6 rounded-[32px] border border-primary/20 mb-12 flex items-center justify-between bg-primary/[0.03]"
        >
          <div className="flex items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-black italic text-2xl">
              #{userRank.rank}
            </div>
            <div>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Your Current Position</p>
              <h4 className="text-xl font-black text-white italic uppercase tracking-tight">KEEP PUSHING, AMBASSADOR!</h4>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-foreground/40 uppercase tracking-widest mb-1">Gap to Next Rank</p>
            <p className="text-white font-black italic">140 XP</p>
          </div>
        </motion.div>
      )}

      {/* Full Leaderboard Table */}
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-white italic tracking-tight uppercase flex items-center gap-3">
            <TrendingUp className="w-6 h-6 text-primary" /> Top Performers
          </h2>
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/30 group-focus-within:text-primary transition-colors" />
            <input placeholder="SEARCH AMBASSADOR..." className="bg-white/5 border border-white/10 rounded-2xl py-2 pl-10 pr-4 text-[10px] font-black uppercase tracking-widest text-white outline-none focus:border-primary/50 transition-all w-64" />
          </div>
        </div>

        <div className="glass rounded-[40px] border border-white/5 overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-white/5">
                <th className="px-10 py-6 text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">Rank</th>
                <th className="px-10 py-6 text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">Ambassador</th>
                <th className="px-10 py-6 text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em]">Status</th>
                <th className="px-10 py-6 text-[10px] font-black text-foreground/40 uppercase tracking-[0.2em] text-right">Total XP</th>
              </tr>
            </thead>
            <tbody>
              {leaders.map((leader, i) => (
                <tr key={leader.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                  <td className="px-10 py-6">
                    <span className={cn(
                      "text-xl font-black italic",
                      i === 0 ? "text-secondary" : i === 1 ? "text-slate-400" : i === 2 ? "text-amber-700" : "text-foreground/40"
                    )}>
                      #{i + 1}
                    </span>
                  </td>
                  <td className="px-10 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-surface-2 border border-white/10 flex items-center justify-center font-black text-white italic">
                        {leader.full_name.charAt(0)}
                      </div>
                      <span className="font-black text-white italic tracking-tight uppercase">{leader.full_name}</span>
                    </div>
                  </td>
                  <td className="px-10 py-6">
                    <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] font-black text-foreground/50 uppercase tracking-widest">
                      {leader.xp > 2000 ? 'ELITE' : 'ACTIVE'}
                    </span>
                  </td>
                  <td className="px-10 py-6 text-right">
                    <span className="font-black italic text-primary text-xl tracking-tighter">
                      {leader.xp.toLocaleString()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}
