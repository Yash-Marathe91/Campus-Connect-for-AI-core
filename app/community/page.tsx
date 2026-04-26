"use client";

import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  MessageSquare, 
  Heart, 
  Share2, 
  TrendingUp, 
  Send,
  Hexagon,
  Award,
  Globe,
  MapPin
} from 'lucide-react';
import { createClient } from '@/lib/supabase';
import Button from '@/components/Button';
import { cn } from '@/lib/utils';

export default function CommunityPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [newPost, setNewPost] = useState('');
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const { data: { user: authUser } } = await supabase.auth.getUser();
    setUser(authUser);
    
    if (authUser) {
      const { data: profile } = await supabase.from('profiles').select('role').eq('id', authUser.id).single();
      setRole(profile?.role || 'ambassador');
    }

    const { data: postsData } = await supabase
      .from('posts')
      .select(`
        *,
        profiles (full_name)
      `)
      .order('created_at', { ascending: false });

    const mockPosts = [
      { id: 'm1', content: 'Just finished the Stanford Takeover! The energy was insane. 🚀', profiles: { full_name: 'Alex Rivera' }, created_at: new Date().toISOString(), likes: 24 },
      { id: 'm2', content: 'Anyone else heading to the UCLA Tech Summit next week? Lets link up!', profiles: { full_name: 'Jordan Smith' }, created_at: new Date().toISOString(), likes: 12 }
    ];

    setPosts(postsData ? [...postsData, ...mockPosts] : mockPosts);
    setLoading(false);
  }

  const handlePost = async () => {
    if (!newPost.trim() || !user) return;
    const { error } = await supabase.from('posts').insert({
      author_id: user.id,
      content: newPost
    });
    if (error) return alert('Failed to post');
    setNewPost('');
    fetchData();
  };

  return (
    <Layout>
      <header className="mb-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5 text-secondary" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40 text-secondary">
              {role === 'admin' ? 'Network Pulse' : 'The Social Hub'}
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black italic tracking-tighter uppercase text-gradient">
            {role === 'admin' ? 'SYSTEM FEED' : 'COMMUNITY'}
          </h1>
        </motion.div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {/* Post Input (Hide for admin or change purpose) */}
          {role !== 'admin' && (
            <div className="glass p-8 rounded-[40px] border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5 text-primary"><MessageSquare className="w-16 h-16" /></div>
              <textarea 
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share a campus update..."
                className="w-full bg-transparent border-none text-xl font-medium text-white placeholder:text-foreground/20 focus:ring-0 resize-none h-24 mb-4"
              />
              <div className="flex justify-end">
                <Button onClick={handlePost} variant="primary" className="px-10 rounded-2xl font-black italic uppercase tracking-widest shadow-xl shadow-primary/20">POST UPDATE</Button>
              </div>
            </div>
          )}

          {/* Posts Feed */}
          <div className="space-y-6">
            {posts.map((post) => (
              <motion.div 
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-8 rounded-[40px] border border-white/5 hover:border-white/10 transition-all relative group"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary font-black italic text-lg border border-secondary/20">
                    {post.profiles?.full_name?.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-white italic uppercase tracking-tight">{post.profiles?.full_name}</h4>
                    <p className="text-[10px] text-foreground/40 font-bold uppercase tracking-widest">{new Date(post.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
                
                <p className="text-xl font-medium text-white/90 leading-relaxed mb-8">{post.content}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 text-foreground/40 hover:text-rose-500 transition-colors group/btn">
                      <Heart className="w-5 h-5 group-hover/btn:fill-rose-500" />
                      <span className="text-xs font-black">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-foreground/40 hover:text-primary transition-colors">
                      <MessageSquare className="w-5 h-5" />
                      <span className="text-xs font-black">8</span>
                    </button>
                    <button className="text-foreground/40 hover:text-white transition-colors">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>

                  {role === 'admin' && (
                    <div className="px-4 py-2 rounded-2xl bg-primary/5 border border-primary/10 flex items-center gap-4">
                       <div className="flex flex-col">
                         <span className="text-[8px] font-black text-primary uppercase">Reach</span>
                         <span className="text-xs font-black text-white italic">1.2k</span>
                       </div>
                       <div className="w-px h-6 bg-white/5" />
                       <div className="flex flex-col">
                         <span className="text-[8px] font-black text-secondary uppercase">Shares</span>
                         <span className="text-xs font-black text-white italic">42</span>
                       </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar Insights (Admin Only) */}
        <div className="space-y-8">
           {role === 'admin' ? (
             <div className="glass p-8 rounded-[40px] border border-white/5">
                <h3 className="text-xl font-black text-white italic uppercase tracking-tight mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" /> Network Insights
                </h3>
                <div className="space-y-6">
                   <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-[10px] font-black text-foreground/40 uppercase mb-2">Global Sentiment</p>
                      <p className="text-lg font-bold text-white">Highly Positive (92%)</p>
                   </div>
                   <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <p className="text-[10px] font-black text-foreground/40 uppercase mb-2">Trending Topic</p>
                      <p className="text-lg font-bold text-primary">#CampusVibeCheck</p>
                   </div>
                </div>
             </div>
           ) : (
             <div className="glass p-8 rounded-[40px] border border-white/5">
                <h3 className="text-xl font-black text-white italic uppercase tracking-tight mb-6 flex items-center gap-2">
                  <Award className="w-5 h-5 text-secondary" /> Top Contributors
                </h3>
                {/* List some top ambassadors here */}
                <div className="space-y-4">
                  {['Sarah M.', 'Alex R.', 'Jordan S.'].map((name) => (
                    <div key={name} className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white/80">{name}</span>
                      <span className="text-[10px] font-black text-secondary">GOLD</span>
                    </div>
                  ))}
                </div>
             </div>
           )}
        </div>
      </div>
    </Layout>
  );
}
