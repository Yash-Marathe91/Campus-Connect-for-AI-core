"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  ShieldCheck, 
  Zap, 
  Trophy, 
  Users, 
  ArrowRight,
  ChevronRight,
  Star,
  Globe,
  Award
} from 'lucide-react';
import Button from '@/components/Button';
import VantaBackground from '@/components/VantaBackground';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase';

export default function LandingPage() {
  const router = useRouter();
  const supabase = createClient();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    async function checkUser() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();
        
        if (profile?.role === 'admin') router.push('/admin');
        else router.push('/dashboard');
      } else {
        setIsCheckingAuth(false);
      }
    }
    checkUser();
  }, [router, supabase]);

  if (isCheckingAuth) {
    return <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>;
  }

  return (
    <div className="min-h-screen text-foreground overflow-x-hidden font-inter relative">
      <VantaBackground />
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/5 py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-black text-lg italic shrink-0 electric-glow-primary">
              C
            </div>
            <span className="text-xl font-black tracking-tighter text-white italic uppercase">
              CAMPUS<span className="text-primary">CONNECT</span>
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-foreground/60">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-white transition-colors">Process</Link>
            <Link href="/login" className="hover:text-white transition-colors">Login</Link>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="hidden sm:flex">SIGN IN</Button>
            </Link>
            <Link href="/signup/ambassador">
              <Button variant="primary">JOIN NOW</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
              <Star className="w-4 h-4 text-secondary fill-secondary" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/70">The #1 Platform for Student Leaders</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black mb-8 italic tracking-tighter uppercase leading-[0.9]">
              TURN CAMPUS <br />
              <span className="text-gradient">INTO A CAREER</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-foreground/50 font-medium mb-12">
              The elite ambassador network where students complete missions for global brands and build real-world influence.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup/ambassador">
                <Button size="lg" className="w-full sm:w-auto h-16 px-10 text-base">
                  START AS AMBASSADOR
                  <Zap className="ml-2 w-5 h-5 fill-white" />
                </Button>
              </Link>
              <Link href="/signup/admin">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-16 px-10 text-base">
                  I AM AN ORGANIZATION
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Earn XP & Rewards", 
                desc: "Complete missions for top brands and earn points you can swap for exclusive rewards.",
                icon: Trophy,
                color: "text-primary"
              },
              { 
                title: "Build Real Influence", 
                desc: "Get certified experiences and boost your resume with actual marketing campaign data.",
                icon: Award,
                color: "text-secondary"
              },
              { 
                title: "Global Community", 
                desc: "Connect with thousands of student leaders from universities across the globe.",
                icon: Globe,
                color: "text-tertiary"
              }
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass p-10 rounded-[40px] card-border group hover:-translate-y-2 transition-all duration-500"
              >
                <div className={cn("w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 border border-white/10 group-hover:scale-110 transition-transform duration-500", feature.color)}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-white italic tracking-tight uppercase mb-4">{feature.title}</h3>
                <p className="text-foreground/50 font-medium leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary blur-[100px] opacity-20 -z-10" />
          <div className="glass p-12 md:p-20 rounded-[60px] border border-white/10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-3xl rounded-full -mr-32 -mt-32" />
            
            <h2 className="text-4xl md:text-6xl font-black text-white italic tracking-tighter uppercase mb-8">
              READY TO <span className="text-gradient">LEVEL UP?</span>
            </h2>
            <p className="text-xl text-foreground/50 font-medium mb-12 max-w-xl mx-auto">
              Don't just go to college. Lead it. Join 500+ student clubs and 10,000+ ambassadors already on the platform.
            </p>
            <Link href="/signup/ambassador">
              <Button size="lg" className="h-16 px-12 text-base">
                GET STARTED NOW
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <div className="flex items-center justify-center gap-3 mb-6 opacity-50">
          <div className="w-6 h-6 rounded bg-foreground flex items-center justify-center text-background font-black text-[10px]">C</div>
          <span className="text-sm font-black tracking-tighter uppercase">CAMPUSCONNECT</span>
        </div>
        <p className="text-foreground/30 text-xs font-bold uppercase tracking-widest">© 2026 Campus Connect Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
