"use client";

import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { 
  Shield, 
  MapPin, 
  Calendar, 
  Mail, 
  Building2, 
  Globe, 
  Target, 
  ChevronRight,
  Zap,
  BarChart3,
  Users,
  Settings
} from 'lucide-react';
import { createClient } from '@/lib/supabase';
import Button from '@/components/Button';

export default function AdminProfile() {
  const [profile, setProfile] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    async function fetchProfile() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        setProfile(prof);
      }
    }
    fetchProfile();
  }, []);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Admin Profile Hero */}
        <div className="relative group">
          <div className="h-64 w-full rounded-[50px] overflow-hidden border border-white/10 shadow-2xl relative">
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 15, repeat: Infinity, repeatType: 'reverse' }}
              src="/assets/admin_banner.png" 
              className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
          </div>
          
          <div className="px-12 -mt-20 flex flex-col md:flex-row items-end gap-10 relative z-10">
            <div className="relative group/avatar">
              <div className="w-40 h-40 rounded-[40px] bg-surface-2 border-[6px] border-background flex items-center justify-center text-6xl italic font-black text-primary shadow-[0_0_50px_rgba(0,0,0,0.6)] relative z-10 group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                <span className="relative z-20">{profile?.full_name?.charAt(0)}</span>
              </div>
              <div className="absolute inset-0 bg-primary blur-[100px] opacity-10 group-hover:opacity-30 transition-opacity" />
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-surface-2 rounded-2xl flex items-center justify-center border-4 border-background shadow-xl z-20">
                <Shield className="w-6 h-6 text-primary" />
              </div>
            </div>
            
            <div className="flex-1 pb-6">
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-5xl font-black italic text-white uppercase tracking-tighter drop-shadow-2xl">{profile?.full_name}</h1>
                <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-foreground/40 uppercase tracking-[0.3em]">
                  STRATEGIC NETWORK ADMIN
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-8 text-foreground/40 text-[10px] font-black uppercase tracking-[0.2em]">
                <div className="flex items-center gap-2.5"><MapPin className="w-4 h-4 text-primary" /> Regional Headquarters</div>
                <div className="flex items-center gap-2.5"><Calendar className="w-4 h-4 text-primary" /> Access Level: L-5 ALPHA</div>
                <div className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-primary" /> {profile?.id?.slice(0,8)}@campusconnect.admin</div>
              </div>
            </div>

            <Button variant="ghost" className="mb-8 border-white/10 text-foreground/40 hover:text-white backdrop-blur-xl">SYSTEM SETTINGS</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Admin Oversight Stats */}
          <div className="space-y-10">
            <div className="glass p-8 rounded-[40px] border border-white/5 space-y-8">
               <h3 className="text-xl font-black text-white italic uppercase tracking-tight flex items-center gap-2">
                 <Shield className="w-5 h-5 text-primary" /> System Oversight
               </h3>
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 p-5 rounded-3xl border border-white/5">
                    <p className="text-[10px] font-black text-foreground/40 uppercase mb-1">Ambassadors</p>
                    <p className="text-2xl font-black text-white italic">42</p>
                  </div>
                  <div className="bg-white/5 p-5 rounded-3xl border border-white/5">
                    <p className="text-[10px] font-black text-foreground/40 uppercase mb-1">Campuses</p>
                    <p className="text-2xl font-black text-white italic">8</p>
                  </div>
                  <div className="bg-white/5 p-5 rounded-3xl border border-white/5 col-span-2 text-center">
                    <p className="text-[10px] font-black text-foreground/40 uppercase mb-1">Network ROI</p>
                    <p className="text-3xl font-black text-emerald-500 italic">+124.5%</p>
                  </div>
               </div>
            </div>

            <div className="glass p-8 rounded-[40px] border border-white/5 relative overflow-hidden group">
               <h3 className="text-xl font-black text-white italic uppercase tracking-tight mb-6 flex items-center gap-2">
                 <Building2 className="w-5 h-5 text-secondary" /> Organization Control
               </h3>
               <div className="flex items-center gap-4 mb-6">
                 <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary text-2xl font-black italic">C</div>
                 <div>
                   <h4 className="text-lg font-black text-white uppercase italic leading-tight">CampusConnect HQ</h4>
                   <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Regional Division</p>
                 </div>
               </div>
               <div className="space-y-3">
                 <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-foreground/40 hover:text-white transition-colors cursor-pointer group/link">
                   <span className="flex items-center gap-2"><Globe className="w-3.5 h-3.5" /> Network Status</span>
                   <ChevronRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                 </div>
               </div>
            </div>
          </div>

          {/* Admin Management Section */}
          <div className="lg:col-span-2 space-y-10">
            <div className="glass p-10 rounded-[50px] border border-white/5">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter flex items-center gap-3">
                  <BarChart3 className="w-6 h-6 text-primary" /> Managed Campaigns
                </h3>
                <span className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.2em]">12 Total</span>
              </div>
              <div className="space-y-4">
                {[
                  { name: 'Ivy League Expansion', reach: '2.4M', engagement: '12%' },
                  { name: 'Campus Elite Rewards', reach: '800k', engagement: '24%' },
                  { name: 'Tech Talent Hunt', reach: '1.2M', engagement: '18%' }
                ].map((camp) => (
                  <div key={camp.name} className="flex items-center justify-between p-6 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.05] transition-all">
                    <div>
                      <h4 className="text-lg font-black text-white italic uppercase tracking-tight">{camp.name}</h4>
                      <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Global Reach: {camp.reach}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-black text-primary italic">{camp.engagement}</p>
                      <p className="text-[8px] text-foreground/40 font-black uppercase tracking-widest">Engagement</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass p-10 rounded-[50px] border border-white/5">
              <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-8 flex items-center gap-3">
                <Target className="w-6 h-6 text-secondary" /> Administrative Milestones
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {[
                  { label: 'Network Builder', icon: '🏗️', date: 'June 2024' },
                  { label: 'Growth Catalyst', icon: '📈', date: 'July 2024' },
                  { label: 'Efficiency Pro', icon: '⚡', date: 'Aug 2024' },
                  { label: 'Strategic Lead', icon: '👑', date: 'Sep 2024' }
                ].map((badge) => (
                  <div key={badge.label} className="flex flex-col items-center text-center group">
                    <div className="w-20 h-20 rounded-[24px] bg-white/5 border border-white/5 flex items-center justify-center text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                      {badge.icon}
                    </div>
                    <p className="text-[10px] font-black text-white uppercase tracking-tight leading-tight mb-1">{badge.label}</p>
                    <p className="text-[8px] text-foreground/40 font-bold uppercase">{badge.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
