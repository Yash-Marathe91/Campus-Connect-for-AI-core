"use client";

import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  MapPin, 
  Calendar, 
  Shield, 
  Award, 
  Target, 
  Zap,
  Building2,
  Globe,
  ExternalLink,
  ChevronRight,
  Hexagon
} from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { cn } from '@/lib/utils';
import Button from '@/components/Button';
import { useRouter } from 'next/navigation';

export default function ProfilePage() {
  const [profile, setProfile] = useState<any>(null);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        if (prof?.role === 'admin') {
          router.push('/admin/profile');
          return;
        }
        setProfile(prof);

        const { data: subs } = await supabase
          .from('submissions')
          .select('*, tasks(*)')
          .eq('ambassador_id', user.id)
          .order('submitted_at', { ascending: false });
        setSubmissions(subs || []);
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    </Layout>
  );

  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Profile Hero */}
        <div className="relative group">
          <div className="h-64 w-full rounded-[50px] overflow-hidden border border-white/10 shadow-2xl relative">
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
              src="/assets/ambassador_banner.png" 
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          </div>
          
          <div className="px-12 -mt-20 flex flex-col md:flex-row items-end gap-10 relative z-10">
            <div className="relative group/avatar">
              <div className="w-40 h-40 rounded-[40px] bg-surface-2 border-[6px] border-background flex items-center justify-center text-6xl italic font-black text-white shadow-[0_0_50px_rgba(0,0,0,0.5)] relative z-10 group-hover:scale-105 transition-transform duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20" />
                <span className="relative z-20">{profile?.full_name?.charAt(0)}</span>
              </div>
              <div className="absolute inset-0 bg-primary blur-3xl opacity-20 group-hover:opacity-50 transition-opacity" />
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-2xl flex items-center justify-center border-4 border-background shadow-xl z-20">
                <Zap className="w-6 h-6 text-background fill-background" />
              </div>
            </div>
            
            <div className="flex-1 pb-6">
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-5xl font-black italic text-white uppercase tracking-tighter drop-shadow-2xl">{profile?.full_name}</h1>
                <div className="px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-[10px] font-black text-primary uppercase tracking-[0.2em] shadow-[0_0_20px_rgba(24,244,255,0.2)]">
                  ELITE AMBASSADOR
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-8 text-foreground/40 text-[10px] font-black uppercase tracking-[0.2em]">
                <div className="flex items-center gap-2.5 group/info cursor-default"><MapPin className="w-4 h-4 text-secondary group-hover:scale-125 transition-transform" /> Stanford University</div>
                <div className="flex items-center gap-2.5 group/info cursor-default"><Calendar className="w-4 h-4 text-primary group-hover:scale-125 transition-transform" /> Member Since 2024</div>
                <div className="flex items-center gap-2.5 group/info cursor-default"><Mail className="w-4 h-4 text-tertiary group-hover:scale-125 transition-transform" /> {profile?.id?.slice(0, 8)}@campusconnect.io</div>
              </div>
            </div>

            <Button variant="ghost" className="mb-8 border-white/10 text-foreground/40 hover:text-white backdrop-blur-md">SYSTEM SETTINGS</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column */}
          <div className="space-y-12">
            <div className="glass p-10 rounded-[50px] border border-white/5 space-y-10 relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 blur-[80px] rounded-full -mr-20 -mt-20 group-hover:bg-primary/20 transition-colors" />
               <h3 className="text-2xl font-black text-white italic uppercase tracking-tight flex items-center gap-3">
                 <Shield className="w-6 h-6 text-primary" /> Core Metrics
               </h3>

               <div className="grid grid-cols-2 gap-5">
                  <div className="bg-white/5 p-6 rounded-[32px] border border-white/5 group/stat hover:border-primary/30 transition-all">
                    <p className="text-[10px] font-black text-foreground/40 uppercase mb-2 tracking-widest group-hover:text-primary transition-colors">Total XP</p>
                    <p className="text-3xl font-black text-white italic">{profile?.xp?.toLocaleString() || 0}</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-[32px] border border-white/5 group/stat hover:border-secondary/30 transition-all">
                    <p className="text-[10px] font-black text-foreground/40 uppercase mb-2 tracking-widest group-hover:text-secondary transition-colors">Missions</p>
                    <p className="text-3xl font-black text-white italic">{submissions.length}</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-[32px] border border-white/5 group/stat hover:border-tertiary/30 transition-all">
                    <p className="text-[10px] font-black text-foreground/40 uppercase mb-2 tracking-widest group-hover:text-tertiary transition-colors">Global Rank</p>
                    <p className="text-3xl font-black text-secondary italic">#14</p>
                  </div>
                  <div className="bg-white/5 p-6 rounded-[32px] border border-white/5 group/stat hover:border-emerald-500/30 transition-all">
                    <p className="text-[10px] font-black text-foreground/40 uppercase mb-2 tracking-widest group-hover:text-emerald-500 transition-colors">Level</p>
                    <p className="text-3xl font-black text-emerald-500 italic">24</p>
                  </div>
               </div>
            </div>

            <div className="glass p-10 rounded-[50px] border border-white/5 relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
               <h3 className="text-2xl font-black text-white italic uppercase tracking-tight mb-8 flex items-center gap-3">
                 <Building2 className="w-6 h-6 text-secondary" /> Network Hub
               </h3>
               
               <div className="flex items-center gap-5 mb-8">
                 <div className="w-16 h-16 rounded-3xl bg-secondary/10 flex items-center justify-center text-secondary text-3xl font-black italic border border-secondary/20 shadow-[0_0_30px_rgba(168,85,247,0.1)]">C</div>
                 <div>
                   <h4 className="text-xl font-black text-white uppercase italic leading-tight">CampusConnect</h4>
                   <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-[0.3em]">Partner Agency</p>
                 </div>
               </div>

               <p className="text-sm text-foreground/60 font-medium leading-relaxed mb-8">
                 Official ambassador portal for CampusConnect. You are authorized for digital and physical campaign deployment.
               </p>

               <div className="space-y-4">
                 <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.3em] text-foreground/40 hover:text-white transition-all cursor-pointer group/link p-2 -ml-2 rounded-xl hover:bg-white/5">
                   <span className="flex items-center gap-3"><Globe className="w-4 h-4 text-secondary" /> Brand Portal</span>
                   <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                 </div>
                 <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.3em] text-foreground/40 hover:text-white transition-all cursor-pointer group/link p-2 -ml-2 rounded-xl hover:bg-white/5">
                   <span className="flex items-center gap-3"><Target className="w-4 h-4 text-primary" /> Campaign Briefs</span>
                   <ChevronRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                 </div>
               </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2 space-y-12">
            <div className="glass p-12 rounded-[60px] border border-white/5 shadow-inner">
               <div className="flex items-center justify-between mb-10">
                 <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter flex items-center gap-4">
                   <Award className="w-8 h-8 text-tertiary" /> Mission Registry
                 </h3>
                 <span className="px-4 py-2 rounded-2xl bg-white/5 text-[10px] font-black text-foreground/40 uppercase tracking-widest">{submissions.length} Records</span>
               </div>

               <div className="space-y-5">
                 {submissions.length === 0 ? (
                   <div className="py-20 text-center bg-white/[0.02] rounded-[40px] border border-dashed border-white/10">
                     <p className="text-foreground/20 font-black italic uppercase text-xl tracking-[0.3em]">Registry Empty</p>
                     <p className="text-[10px] text-foreground/10 font-black uppercase mt-2">Deploy your first mission to begin</p>
                   </div>
                 ) : (
                   submissions.map((sub, i) => (
                     <motion.div 
                       key={sub.id}
                       initial={{ opacity: 0, x: 20 }}
                       animate={{ opacity: 1, x: 0 }}
                       transition={{ delay: i * 0.1 }}
                       className="flex items-center justify-between p-8 rounded-[32px] bg-white/[0.02] border border-white/5 hover:bg-white/[0.08] hover:border-white/10 transition-all group cursor-pointer"
                     >
                       <div className="flex items-center gap-8">
                         <div className="w-16 h-16 rounded-[24px] bg-tertiary/10 flex items-center justify-center text-tertiary shadow-inner group-hover:scale-110 transition-transform">
                           <Hexagon className="w-8 h-8" />
                         </div>
                         <div>
                           <h4 className="text-xl font-black text-white italic uppercase tracking-tight mb-1">{sub.tasks?.title}</h4>
                           <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest flex items-center gap-2">
                             <Calendar className="w-3 h-3" /> VERIFIED: {new Date(sub.submitted_at).toLocaleDateString()}
                           </p>
                         </div>
                       </div>
                       <div className="flex items-center gap-3 text-primary font-black italic text-xl">
                         <Zap className="w-5 h-5 fill-primary animate-pulse" /> +{sub.tasks?.points}
                       </div>
                     </motion.div>
                   ))
                 )}
               </div>
            </div>

            {/* Extraordinary Feature: Interactive Trophy Vault */}
            <div className="glass p-12 rounded-[60px] border border-white/5 relative overflow-hidden group/vault">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(24,244,255,0.05)_0%,transparent_70%)] opacity-0 group-hover/vault:opacity-100 transition-opacity duration-1000" />
              
              <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter mb-10 flex items-center gap-4 relative z-10">
                <Target className="w-8 h-8 text-primary" /> Achievement Vault
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 relative z-10">
                {[
                  { name: 'Pioneer', icon: '🚀', date: 'APR 02', color: 'primary' },
                  { name: 'Social Star', icon: '📱', date: 'APR 10', color: 'secondary' },
                  { name: 'Viral King', icon: '🔥', date: 'APR 15', color: 'tertiary' },
                  { name: 'Top 10', icon: '🏆', date: 'APR 20', color: 'rose-500' },
                ].map((badge) => (
                  <motion.div 
                    key={badge.name} 
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="text-center group/badge cursor-pointer"
                  >
                    <div className="relative mb-6">
                      <div className="w-full aspect-square rounded-[40px] bg-black/40 border border-white/10 flex items-center justify-center text-5xl relative z-10 group-hover/badge:border-primary/50 transition-all duration-500 shadow-2xl group-hover/badge:shadow-primary/20">
                        {badge.icon}
                      </div>
                      <div className="absolute inset-0 bg-primary/10 blur-[30px] rounded-full opacity-0 group-hover/badge:opacity-100 transition-opacity duration-500" />
                      <div className="absolute -inset-1 rounded-[40px] border border-white/5 opacity-50" />
                    </div>
                    <h4 className="text-xs font-black text-white uppercase italic tracking-widest mb-1">{badge.name}</h4>
                    <p className="text-[8px] text-foreground/40 font-bold uppercase tracking-[0.3em]">{badge.date}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-12 p-6 rounded-3xl bg-white/[0.02] border border-white/5 text-center group-hover/vault:bg-white/5 transition-all">
                 <p className="text-[10px] font-black text-foreground/30 uppercase tracking-[0.4em]">Vault Access Level: Advanced</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
