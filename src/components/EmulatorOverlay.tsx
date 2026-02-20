"use client";

import { Game } from '@/app/lib/types';
import { ChevronLeft, FolderCheck, CloudDownload, Save, Menu, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { useOneDrive } from '@/hooks/useOneDrive';
import { useFileSystem } from '@/hooks/useFileSystem';
import { VirtualController } from './VirtualController';

interface EmulatorOverlayProps {
  game: Game | null;
  onClose: () => void;
}

export function EmulatorOverlay({ game, onClose }: EmulatorOverlayProps) {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showControls, setShowControls] = useState(true);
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
    <div className="fixed inset-0 z-50 bg-black flex flex-col animate-in fade-in zoom-in duration-300 overflow-hidden">
      {/* HUD Header */}
      <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-black/90 to-transparent flex items-center justify-between px-6 z-50 pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/10 hover:bg-destructive hover:text-white transition-all shadow-xl"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div className="hidden sm:block text-left">
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-0.5">{game.platform}</p>
            <h2 className="text-sm font-headline font-bold text-white/90">{game.title}</h2>
          </div>
        </div>

        <div className="flex items-center gap-3 pointer-events-auto">
          {isLocalSyncConnected && (
            <div className="flex items-center gap-2 bg-primary/20 border border-primary/30 px-3 py-1.5 rounded-full mr-2 shadow-lg shadow-primary/10">
              <FolderCheck className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] font-bold text-primary uppercase tracking-tighter">Sync Active</span>
            </div>
          )}
          <Button variant="ghost" size="icon" className="w-11 h-11 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors">
            <RotateCcw className="w-5 h-5 text-white/60" />
          </Button>
          <Button variant="ghost" size="icon" className="w-11 h-11 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors">
            <Save className="w-5 h-5 text-white/60" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setShowControls(!showControls)}
            className={`w-11 h-11 rounded-full bg-white/5 backdrop-blur-md border border-white/10 transition-all ${showControls ? 'bg-primary/20 border-primary/30' : ''}`}
          >
            <Menu className={`w-5 h-5 ${showControls ? 'text-primary' : 'text-white/60'}`} />
          </Button>
        </div>
      </div>

      {/* Main Screen Container */}
      <div className="flex-1 flex items-center justify-center relative bg-[#050505] overflow-hidden">
        {!isLoaded && (
          <div className="flex flex-col items-center gap-8 animate-pulse">
            <div className="w-28 h-28 rounded-3xl bg-primary flex items-center justify-center shadow-3xl shadow-primary/40 rotate-12 transition-transform hover:rotate-0">
              <CloudDownload className="w-12 h-12 text-primary-foreground" />
            </div>
            <div className="w-72 space-y-3 text-center">
              <div className="flex justify-between text-xs font-bold text-white/30 uppercase tracking-[0.2em]">
                <span>Streaming Segments</span>
                <span>{Math.round(loadingProgress)}%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden shadow-inner">
                <div className="h-full bg-primary transition-all duration-300" style={{ width: `${loadingProgress}%` }} />
              </div>
              <p className="text-[10px] text-white/20 font-medium">Optimizing for A13 Bionic Buffer...</p>
            </div>
          </div>
        )}

        {isLoaded && (
          <div className="w-full h-full flex flex-col items-center justify-center p-0 sm:p-4">
             {/* Virtual Screen (Aspect Ratio Controlled) */}
            <div 
              className={`relative bg-black shadow-[0_0_100px_rgba(0,0,0,0.5)] border-y sm:border border-white/5 flex items-center justify-center group transition-all duration-500 ${game.platform === 'PSP' ? 'aspect-[16/9] w-full max-w-6xl' : 'aspect-[4/3] h-full max-h-[90vh]'}`}
              onClick={() => setShowControls(!showControls)}
            >
               {/* Scanlines / Retro Effect Overlay */}
               <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
               
               <div className="text-white/10 font-headline text-5xl font-bold tracking-widest select-none drop-shadow-2xl">
                 {game.platform}
               </div>
               
               {/* Touch Overlay hint */}
               <div className="absolute bottom-12 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-[11px] font-bold text-white/30 opacity-0 group-hover:opacity-100 transition-all uppercase tracking-widest shadow-2xl">
                 Tap screen for controls
               </div>

               {/* Virtual Controls Integration */}
               {showControls && (
                 <VirtualController platform={game.platform} className="animate-in fade-in duration-300" />
               )}
            </div>
          </div>
        )}
      </div>

      {/* iPad Home Indicator Spacing */}
      <div className="h-8 bg-black pointer-events-none" />
    </div>
  );
}
