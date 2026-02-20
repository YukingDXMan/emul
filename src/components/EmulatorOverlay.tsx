"use client";

import { Game } from '@/app/lib/types';
import { X, Maximize2, RotateCcw, Save, Menu, ChevronLeft, FolderCheck, CloudDownload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { useOneDrive } from '@/hooks/useOneDrive';
import { useFileSystem } from '@/hooks/useFileSystem';

interface EmulatorOverlayProps {
  game: Game | null;
  onClose: () => void;
}

export function EmulatorOverlay({ game, onClose }: EmulatorOverlayProps) {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const { fetchRange } = useOneDrive();
  const { isConnected: isLocalSyncConnected } = useFileSystem();

  useEffect(() => {
    if (game) {
      document.body.classList.add('playing-mode');
      
      const simulateLoading = async () => {
        setLoadingProgress(10);
        await new Promise(r => setTimeout(r, 500));
        setLoadingProgress(45);
        await new Promise(r => setTimeout(r, 800));
        setLoadingProgress(85);
        await new Promise(r => setTimeout(r, 400));
        setLoadingProgress(100);
        setIsLoaded(true);
      };

      simulateLoading();

      return () => {
        document.body.classList.remove('playing-mode');
        setIsLoaded(false);
        setLoadingProgress(0);
      };
    }
  }, [game]);

  if (!game) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col animate-in fade-in zoom-in duration-300">
      {/* HUD Header */}
      <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between px-6 z-50 pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 hover:bg-destructive hover:text-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-semibold text-primary uppercase tracking-widest">{game.platform}</p>
            <h2 className="text-sm font-headline text-white/80">{game.title}</h2>
          </div>
        </div>

        <div className="flex items-center gap-3 pointer-events-auto">
          {isLocalSyncConnected && (
            <div className="flex items-center gap-2 bg-primary/20 border border-primary/30 px-3 py-1.5 rounded-full mr-2">
              <FolderCheck className="w-4 h-4 text-primary" />
              <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">Local Sync Active</span>
            </div>
          )}
          <Button variant="ghost" size="icon" className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
            <Save className="w-5 h-5 text-white/70" />
          </Button>
          <Button variant="ghost" size="icon" className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md border border-white/10">
            <Menu className="w-5 h-5 text-white/70" />
          </Button>
        </div>
      </div>

      {/* Main Screen Container */}
      <div className="flex-1 flex items-center justify-center relative bg-zinc-950 overflow-hidden">
        {!isLoaded && (
          <div className="flex flex-col items-center gap-6 animate-pulse">
            <div className="w-24 h-24 rounded-3xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/30 rotate-12">
              <CloudDownload className="w-10 h-10 text-primary-foreground" />
            </div>
            <div className="w-64 space-y-2">
              <div className="flex justify-between text-sm text-white/40">
                <span>Streaming ROM Segments...</span>
                <span>{Math.round(loadingProgress)}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all duration-300" style={{ width: `${loadingProgress}%` }} />
              </div>
            </div>
          </div>
        )}

        {isLoaded && (
          <div className="w-full h-full flex items-center justify-center p-4">
             {/* Virtual Screen (Aspect Ratio Controlled) */}
            <div className={`relative bg-black shadow-2xl ${game.platform === 'PSP' ? 'aspect-[16/9] w-full max-w-5xl' : 'aspect-[4/3] h-full max-h-[85vh]'} border border-white/5 flex items-center justify-center group`}>
               <div className="text-white/10 font-headline text-4xl select-none">EMULATOR_ACTIVE</div>
               
               {/* Touch Overlay hint */}
               <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-[10px] text-white/40 opacity-0 group-hover:opacity-100 transition-opacity">
                 Touch to toggle virtual controls
               </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Bar Spacing (for iPad bar) */}
      <div className="h-10 bg-black pointer-events-none" />
    </div>
  );
}
