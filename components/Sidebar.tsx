"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Rocket, 
  Trophy, 
  Gift, 
  Users, 
  Settings, 
  UserCircle,
  ChevronLeft,
  Menu,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { createClient } from '@/lib/supabase';

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, setIsCollapsed }) => {
  const pathname = usePathname();
  const [role, setRole] = useState<string | null>(null);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    async function checkRole() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data: prof } = await supabase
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

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: role === 'admin' ? '/admin' : '/dashboard' },
    { name: 'Missions', icon: Rocket, path: '/dashboard#missions', ambassadorOnly: true },
    { name: 'Leaderboard', icon: Trophy, path: '/leaderboard' },
    { name: 'Rewards', icon: Gift, path: '/rewards', ambassadorOnly: true },
    { name: 'Community', icon: Users, path: '/community' },
  ];

  const visibleItems = menuItems.filter(item => {
    if (item.ambassadorOnly && role === 'admin') return false;
    return true;
  });

  return (
    <>
      <motion.aside 
        initial={false}
        animate={{ width: isCollapsed ? 80 : 256 }}
        className="fixed left-0 top-0 h-full glass border-r border-white/5 z-50 hidden md:flex flex-col p-4 overflow-hidden transition-all duration-300"
      >
        {/* Toggle Button */}
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-10 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white border border-white/10 shadow-lg z-[60] hover:scale-110 transition-transform"
        >
          <motion.div
            animate={{ rotate: isCollapsed ? 180 : 0 }}
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.div>
        </button>

        <div className={cn(
          "mb-10 flex items-center gap-3 px-2 transition-all",
          isCollapsed && "justify-center"
        )}>
          <motion.div 
            className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-black text-lg italic shrink-0 electric-glow-primary"
          >
            C
          </motion.div>
          {!isCollapsed && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-lg font-black tracking-tighter text-white italic truncate uppercase"
            >
              CAMPUS<span className="text-primary">CONNECT</span>
            </motion.span>
          )}
        </div>

        <nav className="flex-1 space-y-1.5">
          {visibleItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link 
                key={item.name} 
                href={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                  isActive 
                    ? "bg-primary/10 text-primary border border-primary/20" 
                    : "text-foreground/50 hover:text-white hover:bg-white/5",
                  isCollapsed && "justify-center px-0"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 transition-transform duration-200 shrink-0",
                  isActive ? "text-primary" : "group-hover:scale-110"
                )} />
                
                {!isCollapsed && (
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="font-bold text-sm"
                  >
                    {item.name}
                  </motion.span>
                )}

                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className={cn(
                      "absolute rounded-full bg-primary electric-glow-primary",
                      isCollapsed ? "inset-0 bg-primary/5 border border-primary/20 rounded-xl" : "ml-auto w-1.5 h-1.5 right-3"
                    )}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto pt-6 space-y-4">
          <button 
            onClick={async () => {
              const supabase = createClient();
              await supabase.auth.signOut();
              window.location.href = '/';
            }}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-foreground/40 hover:text-rose-500 hover:bg-rose-500/10 transition-all group font-bold text-sm uppercase tracking-widest",
              isCollapsed && "justify-center px-0"
            )}
          >
            <div className="shrink-0 group-hover:rotate-12 transition-transform">🚪</div>
            {!isCollapsed && <span>Sign Out</span>}
          </button>

          <Link href={role === 'admin' ? '/admin/profile' : '/profile'} className={cn(
            "flex items-center gap-3 p-2 rounded-2xl bg-surface-1/50 border border-white/5 hover:bg-surface-1 transition-all cursor-pointer group",
            isCollapsed && "justify-center"
          )}>
            <div className="w-10 h-10 rounded-full bg-surface-2 flex items-center justify-center text-foreground/40 border border-white/10 group-hover:border-primary/50 transition-colors shrink-0">
              {profile?.full_name?.charAt(0) || <UserCircle className="w-6 h-6" />}
            </div>
            {!isCollapsed && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex-1 overflow-hidden"
              >
                <p className="font-bold text-xs truncate text-white">{profile?.full_name || 'Loading...'}</p>
                <p className="text-[10px] text-foreground/40 truncate font-medium uppercase tracking-wider">
                  {!profile ? 'Syncing Role...' : (role === 'admin' ? 'Strategic Admin' : 'Campus Ambassador')}
                </p>
              </motion.div>
            )}
          </Link>
        </div>
      </motion.aside>
      
      {/* Mobile Menu Button */}
      <button className="fixed top-4 right-4 z-[100] md:hidden w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-white">
        <Menu className="w-6 h-6" />
      </button>
    </>
  );
};

export default Sidebar;



