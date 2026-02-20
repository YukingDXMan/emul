"use client";

import { Game } from '@/app/lib/types';
import { ChevronLeft, FolderCheck, CloudDownload, Save, Menu, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { useFileSystem } from '@/hooks/useFileSystem';
import { VirtualController } from './VirtualController';
import { EmulatorContainer } from './EmulatorContainer';
import { useToast } from '@/hooks/use-toast';

interface EmulatorOverlayProps {
  game: Game | null;
  onClose: () => void;
}

export function EmulatorOverlay({ game, onClose }: EmulatorOverlayProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const { isConnected: isLocalSyncConnected } = useFileSystem();
  const { toast } = useToast();

  useEffect(() => {
    if (game) {
      document.body.classList.add('playing-mode');
      return () => {
        document.body.classList.remove('playing-mode');
        setIsLoaded(false);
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
        <div className="w-full h-full flex flex-col items-center justify-center p-0 sm:p-4">
           {/* Virtual Screen (Aspect Ratio Controlled) */}
          <div 
            className={`relative bg-black shadow-[0_0_100px_rgba(0,0,0,0.5)] border-y sm:border border-white/5 flex items-center justify-center group transition-all duration-500 ${game.platform === 'PSP' ? 'aspect-[16/9] w-full max-w-6xl' : 'aspect-[4/3] h-full max-h-[90vh]'}`}
            onClick={() => setShowControls(!showControls)}
          >
             {/* Emulator Component */}
             <EmulatorContainer 
               game={game} 
               onReady={() => setIsLoaded(true)}
               onError={(err) => {
                 toast({
                   title: "Emulator Error",
                   description: err,
                   variant: "destructive"
                 });
               }}
             />
             
             {/* Scanlines / Retro Effect Overlay */}
             <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
             
             {/* Touch Overlay hint */}
             {!isLoaded && (
               <div className="absolute bottom-12 left-1/2 -translate-x-1/2 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-[11px] font-bold text-white/30 opacity-0 group-hover:opacity-100 transition-all uppercase tracking-widest shadow-2xl">
                 Mounting Core...
               </div>
             )}

             {/* Virtual Controls Integration */}
             {showControls && isLoaded && (
               <VirtualController platform={game.platform} className="animate-in fade-in duration-300" />
             )}
          </div>
        </div>
      </div>

      {/* iPad Home Indicator Spacing */}
      <div className="h-8 bg-black pointer-events-none" />
    </div>
  );
}
