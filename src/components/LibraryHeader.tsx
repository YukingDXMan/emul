"use client";

import { Input } from '@/components/ui/input';
import { Search, Settings, Cloud, Zap, Laptop } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface LibraryHeaderProps {
  onSearch: (query: string) => void;
  onOpenSettings: () => void;
  connectedAccounts: number;
}

export function LibraryHeader({ onSearch, onOpenSettings, connectedAccounts }: LibraryHeaderProps) {
  return (
    <header className="sticky top-0 z-40 glass-panel border-b-0 m-4 rounded-3xl px-6 py-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
      <div className="flex items-center gap-4 w-full sm:w-auto">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 rotate-3 transition-transform group-hover:rotate-0">
            <Zap className="w-6 h-6 text-primary-foreground fill-current" />
          </div>
          <h1 className="text-2xl font-headline font-bold text-white tracking-tight">
            RetroPad<span className="text-primary">Hub</span>
          </h1>
        </div>
        
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 ml-4">
          <Cloud className="w-4 h-4 text-secondary" />
          <span className="text-xs font-medium text-white/60">
            {connectedAccounts} Cloud Nodes Active
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <div className="relative flex-1 sm:w-64 md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <Input 
            placeholder="Search ROM library..." 
            className="pl-10 h-11 bg-white/5 border-white/5 focus:bg-white/10 rounded-full text-white placeholder:text-white/20 transition-all focus:ring-primary/30"
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onOpenSettings}
          className="w-11 h-11 rounded-full bg-white/5 border border-white/10 hover:bg-primary hover:text-primary-foreground transition-all"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </div>
    </header>
  );
}
