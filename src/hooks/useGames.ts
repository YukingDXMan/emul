"use client";

import { useState, useEffect } from 'react';
import { Game } from '@/app/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function useGames() {
  const [games, setGames] = useState<Game[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadGames() {
      try {
        const response = await fetch('/data/games.json');
        const data = await response.json();
        
        // Map cover IDs to placeholder URLs
        const mappedGames = data.games.map((g: any) => ({
          ...g,
          coverUrl: PlaceHolderImages.find(i => i.id === g.coverId)?.imageUrl || ''
        }));
        
        setGames(mappedGames);
      } catch (error) {
        console.error('Failed to load games:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadGames();
  }, []);

  return { games, isLoading };
}