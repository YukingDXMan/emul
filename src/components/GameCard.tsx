"use client";

import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Game } from '@/app/lib/types';
import { Play, Info } from 'lucide-react';
import { useState } from 'react';

interface GameCardProps {
  game: Game;
  onLaunch: (game: Game) => void;
  onInfo: (game: Game) => void;
}

export function GameCard({ game, onLaunch, onInfo }: GameCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Card 
      className="group relative overflow-hidden bg-card border-white/5 transition-all duration-300 hover:scale-[1.03] active:scale-95"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="aspect-[2/3] relative w-full overflow-hidden">
        <Image 
          src={game.coverUrl} 
          alt={game.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 180px, 240px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-60" />
        
        {/* Quick Actions Overlay */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 transition-opacity duration-300 ${isHovered ? 'opacity-100 bg-black/40' : 'opacity-0'}`}>
          <button 
            onClick={() => onLaunch(game)}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-xl hover:scale-110 active:scale-90 transition-transform"
          >
            <Play fill="currentColor" className="ml-1 w-6 h-6" />
          </button>
          <button 
            onClick={() => onInfo(game)}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:bg-white/20 transition-colors"
          >
            <Info className="w-5 h-5" />
          </button>
        </div>

        <div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1">
          <Badge variant="secondary" className="bg-secondary/20 text-secondary border-secondary/30 backdrop-blur-md text-[10px] py-0">
            {game.platform}
          </Badge>
          <Badge variant="outline" className="text-white/70 border-white/10 backdrop-blur-md text-[10px] py-0">
            {game.format.toUpperCase()}
          </Badge>
        </div>
      </div>
      
      <div className="p-3">
        <h3 className="font-headline text-sm font-medium line-clamp-1 text-foreground/90 group-hover:text-primary transition-colors">
          {game.title}
        </h3>
        <p className="text-[11px] text-muted-foreground mt-0.5">{game.releaseYear} • {game.genre}</p>
      </div>
    </Card>
  );
}
