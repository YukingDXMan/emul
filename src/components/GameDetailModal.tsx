"use client";

import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Game } from '@/app/lib/types';
import { describeGame, AIGameDescriberOutput } from '@/ai/flows/ai-game-describer';
import { Sparkles, Play, HardDrive, Share2, Loader2 } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface GameDetailModalProps {
  game: Game | null;
  isOpen: boolean;
  onClose: () => void;
  onLaunch: (game: Game) => void;
}

export function GameDetailModal({ game, isOpen, onClose, onLaunch }: GameDetailModalProps) {
  const [aiData, setAiData] = useState<AIGameDescriberOutput | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen && game) {
      setAiData(null);
      fetchDescription();
    }
  }, [isOpen, game]);

  async function fetchDescription() {
    if (!game) return;
    setIsLoadingAi(true);
    try {
      const result = await describeGame({
        gameTitle: game.title,
        platform: game.platform,
        genre: game.genre,
        releaseYear: game.releaseYear
      });
      setAiData(result);
    } catch (error) {
      console.error(error);
      toast({
        title: "AI Description Error",
        description: "Could not load the nostalgic summary.",
        variant: "destructive"
      });
    } finally {
      setIsLoadingAi(false);
    }
  }

  if (!game) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden bg-card border-white/5 rounded-3xl sm:rounded-3xl">
        <div className="relative h-48 sm:h-64 w-full">
          <Image 
            src={game.coverUrl} 
            alt={game.title} 
            fill 
            className="object-cover blur-2xl opacity-30 scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
          <div className="absolute inset-0 flex items-end p-6">
            <div className="flex gap-6 items-end w-full">
              <div className="relative w-32 h-44 sm:w-40 sm:h-56 shrink-0 rounded-lg overflow-hidden shadow-2xl border border-white/10 hidden sm:block">
                <Image src={game.coverUrl} alt={game.title} fill className="object-cover" />
              </div>
              <div className="flex-1 pb-2">
                <div className="flex flex-wrap gap-2 mb-2">
                  <Badge className="bg-primary text-primary-foreground">{game.platform}</Badge>
                  <Badge variant="secondary">{game.genre}</Badge>
                </div>
                <h2 className="text-3xl font-headline font-bold text-white leading-tight">{game.title}</h2>
                <p className="text-white/60 font-medium">{game.releaseYear} • {game.romSize} • {game.format.toUpperCase()}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 pt-2">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">AI Nostalgia Insight</h3>
                </div>
                {isLoadingAi ? (
                  <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5 animate-pulse">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    <span className="text-sm text-white/50">Consulting the game masters...</span>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 relative group">
                    <p className="text-white/90 leading-relaxed italic">
                      "{aiData?.summary || "No summary available."}"
                    </p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {aiData?.keywords?.map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              <div className="flex flex-wrap gap-3">
                <Button 
                  onClick={() => onLaunch(game)}
                  size="lg" 
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 shadow-lg shadow-primary/20 flex-1 sm:flex-none"
                >
                  <Play className="w-5 h-5 mr-2 fill-current" />
                  Play Now
                </Button>
                <Button variant="outline" className="rounded-full border-white/10 hover:bg-white/5">
                  <HardDrive className="w-4 h-4 mr-2" />
                  Local Sync
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Share2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                <h4 className="text-xs font-semibold text-white/40 uppercase mb-3">Technical Details</h4>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">File Size</span>
                    <span className="text-white/80">{game.romSize}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">Sync Type</span>
                    <span className="text-white/80">On-Demand Stream</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40">Save State</span>
                    <span className="text-white/80">Cloud + Local</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
