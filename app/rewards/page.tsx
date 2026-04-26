"use client";

import React from 'react';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { 
  Gift, 
  ShoppingBag, 
  Zap, 
  ArrowUpRight,
  ShieldCheck,
  CreditCard,
  Ticket,
  Star
} from 'lucide-react';
import Button from '@/components/Button';

export default function RewardsPage() {
  const rewards = [
    {
      title: "Amazon Gift Card",
      points: 5000,
      description: "$50 Digital Code for all your campus needs.",
      category: "Voucher",
      icon: "💳"
    },
    {
      title: "Premium Tech Kit",
      points: 12000,
      description: "Custom branded noise-cancelling headphones and power bank.",
      category: "Physical",
      icon: "🎧"
    },
    {
      title: "Conference Pass",
      points: 8000,
      description: "All-access pass to the Global Marketing Summit 2024.",
      category: "Event",
      icon: "🎟️"
    }
  ];

  return (
    <Layout>
      <header className="mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Gift className="w-5 h-5 text-tertiary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 text-tertiary">Bazaar</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black italic tracking-tighter uppercase text-gradient">
            REWARDS
          </h1>
        </motion.div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-10">
          {/* Main Rewards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rewards.map((reward, i) => (
              <motion.div
                key={reward.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass p-8 rounded-[40px] border border-white/5 group hover:bg-white/[0.03] transition-all relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 text-4xl opacity-10 group-hover:opacity-20 transition-opacity">
                  {reward.icon}
                </div>
                
                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-widest text-foreground/40 inline-block mb-4">
                  {reward.category}
                </div>

                <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-2">
                  {reward.title}
                </h3>
                <p className="text-xs text-foreground/50 font-medium mb-6 line-clamp-2">
                  {reward.description}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto">
                  <div className="flex items-center gap-1.5 text-tertiary">
                    <Zap className="w-4 h-4 fill-tertiary" />
                    <span className="text-sm font-black italic">{reward.points.toLocaleString()} XP</span>
                  </div>
                  <Button variant="primary" size="sm" className="gap-2">
                    REDEEM <ArrowUpRight className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Past Redemptions */}
          <div className="glass p-10 rounded-[50px] border border-white/5">
            <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-8 flex items-center gap-3">
              <ShoppingBag className="w-6 h-6 text-primary" /> Past Redemptions
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-6 rounded-3xl bg-white/[0.02] border border-white/5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-xl">🧥</div>
                  <div>
                    <h4 className="text-sm font-black text-white uppercase italic tracking-tight">Ambassador Hoodie</h4>
                    <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">Delivered on April 12</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-500 text-[10px] font-black uppercase tracking-widest border border-emerald-500/20">
                  SHIPPED
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Rewards Sidebar */}
        <div className="space-y-8">
           <div className="glass p-8 rounded-[40px] border border-primary/20 bg-primary/[0.03] relative overflow-hidden">
             <div className="relative z-10">
               <h3 className="text-xl font-black text-white italic uppercase tracking-tight mb-2">My Balance</h3>
               <div className="flex items-baseline gap-2 mb-6">
                 <span className="text-4xl font-black text-primary italic">2,450</span>
                 <span className="text-[10px] font-black text-foreground/40 uppercase tracking-widest">Available XP</span>
               </div>
               <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-2">
                 <div className="h-full bg-primary electric-glow-primary" style={{ width: '40%' }} />
               </div>
               <p className="text-[9px] font-bold text-foreground/30 uppercase tracking-[0.2em]">Next Reward: Amazon Gift Card (49%)</p>
             </div>
           </div>

           <div className="glass p-8 rounded-[40px] border border-white/5">
             <h3 className="text-xl font-black text-white italic uppercase tracking-tight mb-6 flex items-center gap-2">
               <Star className="w-5 h-5 text-secondary" /> Perks
             </h3>
             <div className="space-y-6">
               <div className="flex gap-4">
                 <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                   <Ticket className="w-5 h-5 text-secondary" />
                 </div>
                 <div>
                   <h4 className="text-xs font-black text-white uppercase italic tracking-tight">Early Access</h4>
                   <p className="text-[10px] text-foreground/40 font-medium">Be the first to see and claim high-value missions.</p>
                 </div>
               </div>
               <div className="flex gap-4">
                 <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center shrink-0">
                   <ShieldCheck className="w-5 h-5 text-tertiary" />
                 </div>
                 <div>
                   <h4 className="text-xs font-black text-white uppercase italic tracking-tight">VIP Support</h4>
                   <p className="text-[10px] text-foreground/40 font-medium">Direct line to CampusConnect regional managers.</p>
                 </div>
               </div>
             </div>
           </div>
        </div>
      </div>
    </Layout>
  );
}
