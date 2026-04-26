import React from 'react';
import { cn } from '@/lib/utils';
import { Clock, Zap, ArrowUpRight } from 'lucide-react';
import Button from './Button';

interface MissionCardProps {
  title: string;
  description: string;
  xp: number;
  deadline: string;
  category: string;
  image?: string;
  onSubmit?: () => void;
}

const MissionCard: React.FC<MissionCardProps> = ({ title, description, xp, deadline, category, image, onSubmit }) => {
  return (
    <div className="glass rounded-3xl overflow-hidden card-border group flex flex-col h-full hover:electric-glow-secondary transition-all duration-500">
      <div className="relative h-48 overflow-hidden bg-surface-2">
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
        <div className="absolute top-4 left-4 z-20 bg-primary/90 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full italic">
          {category}
        </div>
        <img 
          src={image || `https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=800&auto=format&fit=crop&q=60`} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-black text-white italic tracking-tight uppercase group-hover:text-secondary transition-colors truncate pr-2">
            {title}
          </h3>
          <div className="flex items-center gap-1 text-secondary font-black text-sm shrink-0">
            <Zap className="w-4 h-4 fill-secondary" />
            {xp} XP
          </div>
        </div>
        
        <p className="text-foreground/50 text-sm font-medium mb-6 line-clamp-2">
          {description}
        </p>
        
        <div className="mt-auto space-y-4">
          <div className="flex items-center gap-3 text-[11px] font-bold text-foreground/40 uppercase tracking-wider">
            <div className="flex items-center gap-1.5 bg-white/5 px-2 py-1 rounded-md">
              <Clock className="w-3.5 h-3.5" />
              {deadline}
            </div>
          </div>
          
          <Button variant="primary" className="w-full justify-between group/btn" onClick={onSubmit}>
            Accept Mission
            <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MissionCard;
