"use client";

import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import StatCard from '@/components/StatCard';
import MissionCard from '@/components/MissionCard';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@/lib/supabase';
import { Rocket, Send, X, CheckCircle } from 'lucide-react';
import Button from '@/components/Button';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function AmbassadorDashboard() {
  const [tasks, setTasks] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submittingTask, setSubmittingTask] = useState<any>(null);
  const [proofUrl, setProofUrl] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Role Check & Profile Fetch
        const { data: prof } = await supabase.from('profiles').select('*').eq('id', user.id).single();
        if (prof?.role === 'admin') {
          router.push('/admin');
          return;
        }
        setProfile(prof);

        // Task Fetching
        const { data: tasksData } = await supabase
          .from('tasks')
          .select('*')
          .order('created_at', { ascending: false });

        const mockTasks = [
          { id: 'mock-1', title: 'Instagram Story Takeover', description: 'Share your daily campus life on the official IG handle.', points: 450, proof_type: 'link' },
          { id: 'mock-2', title: 'Campus Pop-up Booth', description: 'Assist in setting up the brand awareness booth near the library.', points: 1200, proof_type: 'screenshot' },
          { id: 'mock-3', title: 'Viral Reel Challenge', description: 'Create a trending reel featuring the new product line.', points: 800, proof_type: 'video' }
        ];

        if (tasksData && tasksData.length > 0) setTasks([...tasksData, ...mockTasks]);
        else setTasks(mockTasks);
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  const handleSubmitMission = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    const { error } = await supabase
      .from('submissions')
      .insert([
        {
          task_id: submittingTask.id,
          ambassador_id: user?.id,
          proof_url: proofUrl,
          status: 'pending'
        }
      ]);

    if (!error) {
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setSubmittingTask(null);
        setProofUrl('');
      }, 2000);
    }
  };

  return (
    <Layout>
      <header className="mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl md:text-6xl font-black mb-2 italic tracking-tighter uppercase text-gradient">
            COMMAND CENTER
          </h1>
          <p className="text-foreground/50 font-medium text-lg uppercase tracking-widest">
            Welcome back, <span className="text-white">Alex Johnson</span>
          </p>
        </motion.div>
      </header>

      {/* Ambassador Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {[
          { label: "Total XP", value: "2,450", icon: "⚡", trend: "+12%", up: true },
          { label: "Rank", value: "#14", icon: "🏆", trend: "Top 5%", up: true },
          { label: "Missions", value: tasks.length.toString(), icon: "🚀", trend: "Live", up: true },
          { label: "Rewards", value: "3", icon: "🎁" }
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Active Missions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl font-black text-white italic tracking-tight uppercase">Available Missions</h2>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase border border-primary/20 tracking-widest animate-pulse">Live Now</span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2].map((i) => (
                <div key={i} className="h-80 glass rounded-[40px] animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {tasks.map((task, i) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <MissionCard 
                    title={task.title}
                    description={task.description}
                    xp={task.points}
                    category={task.proof_type.toUpperCase()}
                    deadline="3 Days Left"
                    onSubmit={() => setSubmittingTask(task)}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Gamification Sidebar */}
        <div className="space-y-8">
          <div className="glass p-8 rounded-[40px] border border-white/5 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <h3 className="text-xl font-black text-white italic uppercase tracking-tight mb-6 flex items-center gap-2">
              🏅 Earned Badges
            </h3>
            <div className="grid grid-cols-3 gap-4">
              {[
                { name: 'Pioneer', icon: '🚀', unlocked: true },
                { name: 'Viral', icon: '🔥', unlocked: true },
                { name: 'Elite', icon: '💎', unlocked: false },
                { name: 'Legend', icon: '👑', unlocked: false },
                { name: 'Sniper', icon: '🎯', unlocked: false },
                { name: 'Social', icon: '📱', unlocked: true },
              ].map((badge) => (
                <div key={badge.name} className={cn(
                  "aspect-square rounded-2xl flex items-center justify-center text-2xl transition-all relative group/badge",
                  badge.unlocked ? "bg-white/5 border border-white/10 grayscale-0" : "bg-black/20 border border-white/5 grayscale opacity-30"
                )}>
                  {badge.icon}
                  {badge.unlocked && (
                    <div className="absolute inset-0 rounded-2xl border border-primary/50 opacity-0 group-hover/badge:opacity-100 transition-opacity" />
                  )}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-surface-2 px-2 py-1 rounded text-[8px] font-black uppercase opacity-0 group-hover/badge:opacity-100 transition-opacity whitespace-nowrap z-50">
                    {badge.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-8 rounded-[40px] border border-white/5">
            <h3 className="text-xl font-black text-white italic uppercase tracking-tight mb-6">
              🔥 3 Day Streak
            </h3>
            <div className="flex gap-2 justify-between">
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <div key={d} className={cn(
                  "w-2 h-8 rounded-full transition-all",
                  d <= 3 ? "bg-primary electric-glow-primary shadow-[0_0_10px_rgba(24,244,255,0.5)]" : "bg-white/5"
                )} />
              ))}
            </div>
            <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest mt-4">2 days until next reward!</p>
          </div>
        </div>
      </div>

      {/* Submission Modal */}
      <AnimatePresence>
        {submittingTask && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSubmittingTask(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-lg glass p-10 rounded-[40px] border border-white/10 relative z-110 overflow-hidden"
            >
              {isSuccess ? (
                <div className="py-12 text-center space-y-6">
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto text-white text-4xl shadow-[0_0_40px_rgba(16,185,129,0.4)]">
                    <CheckCircle className="w-10 h-10" />
                  </motion.div>
                  <h3 className="text-3xl font-black italic uppercase text-white tracking-tighter">Mission Submitted!</h3>
                  <p className="text-foreground/50 font-medium italic">Our admins will review your proof shortly.</p>
                </div>
              ) : (
                <>
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-2 block">Confirm Submission</span>
                      <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase">{submittingTask.title}</h3>
                    </div>
                    <button onClick={() => setSubmittingTask(null)} className="p-2 hover:bg-white/5 rounded-xl transition-colors"><X className="w-5 h-5 text-foreground/40" /></button>
                  </div>

                  <form onSubmit={handleSubmitMission} className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-foreground/40 ml-1">Submission Proof (URL)</label>
                      <input 
                        required
                        type="url"
                        value={proofUrl}
                        onChange={(e) => setProofUrl(e.target.value)}
                        placeholder="Paste link to your post/screenshot..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white outline-none focus:border-secondary/50 transition-all font-medium" 
                      />
                    </div>
                    <Button variant="secondary" className="w-full py-6 group">
                      SUBMIT MISSION PROOF
                      <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
