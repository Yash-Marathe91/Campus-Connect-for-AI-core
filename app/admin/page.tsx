"use client";

import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Users, 
  Zap, 
  AlertTriangle, 
  ArrowUpRight, 
  ArrowDownRight,
  Globe,
  MapPin,
  Activity,
  Shield,
  Target
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { createClient } from '@/lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchStats() {
      // Mock data for hackathon wow factor
      setStats({
        totalAmbassadors: 42,
        activeHotspots: 8,
        networkReach: '2.4M',
        avgEngagement: '94%'
      });
      setLoading(false);
    }
    fetchStats();
  }, []);

  return (
    <Layout>
      <div className="space-y-12 pb-20">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Strategic Intelligence</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black mb-2 italic tracking-tighter uppercase text-gradient">
              COMMAND CENTER
            </h1>
            <p className="text-foreground/40 font-medium text-lg uppercase tracking-widest">
              Global Network Oversight <span className="text-white/20">|</span> v2.4.0
            </p>
          </motion.div>

          <div className="flex gap-4">
            <div className="glass px-6 py-4 rounded-3xl border border-white/10 flex flex-col items-center">
              <p className="text-[8px] font-black text-foreground/40 uppercase tracking-widest mb-1">System Health</p>
              <p className="text-xl font-black text-emerald-500 italic uppercase">Optimal</p>
            </div>
            <div className="glass px-6 py-4 rounded-3xl border border-white/10 flex flex-col items-center">
              <p className="text-[8px] font-black text-foreground/40 uppercase tracking-widest mb-1">Security</p>
              <p className="text-xl font-black text-primary italic uppercase">L-5 Auth</p>
            </div>
          </div>
        </header>

        {/* Global Command Map */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-10 rounded-[60px] border border-white/5 relative overflow-hidden group shadow-2xl"
        >
          <div className="absolute top-0 right-0 p-8 flex gap-3 z-10">
             <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md">
               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
               <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Live Network Pulse</span>
             </div>
             <div className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-white/40 uppercase tracking-widest backdrop-blur-md">
               8 Active Hotspots
             </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 relative z-10">
            <div className="flex-1 space-y-8">
              <div>
                <h3 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-4">Spatial Resonance</h3>
                <p className="text-foreground/40 text-sm font-medium leading-relaxed max-w-md">
                  Monitoring real-time deployment patterns and campaign vibrations across the global network. High-intensity zones identified at Stanford and Ivy clusters.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { city: 'Stanford Nexus', strength: '98%', status: 'Stable', color: 'primary' },
                  { city: 'MIT Cluster', strength: '84%', status: 'Growing', color: 'secondary' },
                  { city: 'Ivy Network', strength: '92%', status: 'Stable', color: 'tertiary' },
                  { city: 'West Coast Hub', strength: '76%', status: 'Critical', color: 'rose-500' },
                ].map((zone) => (
                  <div key={zone.city} className="p-5 rounded-[32px] bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] transition-all cursor-pointer group/zone">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="text-xs font-black text-white uppercase italic tracking-wide">{zone.city}</h4>
                      <span className={cn(
                        "text-[8px] font-black uppercase px-2 py-1 rounded-full",
                        zone.status === 'Critical' ? "bg-rose-500/20 text-rose-500" : "bg-primary/20 text-primary"
                      )}>{zone.status}</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: zone.strength }}
                        className={cn(
                          "h-full rounded-full",
                          zone.status === 'Critical' ? "bg-rose-500" : `bg-${zone.color}`
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-[0.2em] hover:gap-4 transition-all group/btn">
                  Launch Deep Scan <Activity className="w-4 h-4 group-hover/btn:animate-pulse" />
                </button>
              </div>
            </div>

            <div className="flex-[1.8] h-[450px] bg-black/40 rounded-[50px] border border-white/5 relative overflow-hidden group/map shadow-inner">
               <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
               <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
               
               <svg viewBox="0 0 800 400" className="w-full h-full p-12 opacity-30 group-hover:opacity-50 transition-opacity duration-1000">
                  <path d="M100,200 Q200,100 400,200 T700,200" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white/20" />
                  <path d="M150,150 Q300,300 450,150 T750,250" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white/10" />
                  
                  {[
                    { x: 220, y: 140, color: 'primary' },
                    { x: 480, y: 230, color: 'secondary' },
                    { x: 620, y: 110, color: 'primary' },
                    { x: 310, y: 290, color: 'rose-500' },
                    { x: 580, y: 310, color: 'emerald-500' }
                  ].map((p, i) => (
                    <g key={i}>
                      <circle cx={p.x} cy={p.y} r="3" fill="currentColor" className={`text-${p.color}`} />
                      <circle cx={p.x} cy={p.y} r="10" fill="none" stroke="currentColor" strokeWidth="1" className={`text-${p.color} opacity-20`}>
                        <animate attributeName="r" from="3" to="30" dur="3s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from="0.4" to="0" dur="3s" repeatCount="indefinite" />
                      </circle>
                    </g>
                  ))}
               </svg>

               <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                  <div className="space-y-1 font-mono">
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">SEC: 0x42_ALPHA</p>
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">DEPLOY: 2024.04.26</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-black text-white italic leading-none mb-1">GLOBAL NEXUS</p>
                    <p className="text-[10px] font-black text-primary uppercase tracking-widest">Strategic Coverage: 84.2%</p>
                  </div>
               </div>
               
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
        </motion.div>

        {/* Lower Grid: Intel & Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass p-10 rounded-[60px] border border-white/5 relative overflow-hidden"
          >
            <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-8 flex items-center gap-3">
              <TrendingUp className="w-6 h-6 text-primary" /> Market Resonance
            </h3>
            <div className="space-y-6">
              {[
                { title: 'Viral Velocity', value: 'High', stat: '94%', growth: '+12%' },
                { title: 'Social Traction', value: 'Med', stat: '82%', growth: '+4%' },
                { title: 'Offline Impact', value: 'High', stat: '98%', growth: '+18%' }
              ].map((item) => (
                <div key={item.title} className="flex items-center justify-between p-7 rounded-[32px] bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all group">
                  <div>
                    <h4 className="text-lg font-black text-white italic uppercase tracking-tight">{item.title}</h4>
                    <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Volume: {item.value}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-primary italic leading-none group-hover:scale-110 transition-transform">{item.stat}</p>
                    <p className="text-[8px] text-foreground/40 font-black uppercase tracking-widest">Efficiency</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="glass p-10 rounded-[60px] border border-white/5"
          >
            <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-8 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-rose-500" /> Critical Hotspots
            </h3>
            <div className="space-y-5">
              <div className="p-7 rounded-[32px] bg-rose-500/5 border border-rose-500/10 hover:bg-rose-500/10 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-rose-500 font-black italic uppercase text-base">Resource Latency</h4>
                  <span className="text-[8px] font-black bg-rose-500 text-white px-2 py-0.5 rounded-full uppercase">High Priority</span>
                </div>
                <p className="text-xs text-foreground/60 font-medium leading-relaxed">
                  Ambassador activity drops by 42% during exam weeks in the Northeast cluster. Recommend automated "Exam Fuel" care-package missions.
                </p>
              </div>
              <div className="p-7 rounded-[32px] bg-amber-500/5 border border-amber-500/10 hover:bg-amber-500/10 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-amber-500 font-black italic uppercase text-base">Brand Deviation</h4>
                  <span className="text-[8px] font-black bg-amber-500 text-white px-2 py-0.5 rounded-full uppercase">Warning</span>
                </div>
                <p className="text-xs text-foreground/60 font-medium leading-relaxed">
                  28% of recent TikTok submissions deviate from official brand audio guidelines. Deploy updated creative brief to all active nodes.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
