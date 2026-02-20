"use client";

import { useState, useMemo } from 'react';
import { Game, OneDriveAccount } from '@/app/lib/types';
import { LibraryHeader } from '@/components/LibraryHeader';
import { GameCard } from '@/components/GameCard';
import { GameDetailModal } from '@/components/GameDetailModal';
import { SettingsDrawer } from '@/components/SettingsDrawer';
import { EmulatorOverlay } from '@/components/EmulatorOverlay';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutGrid, Clock, Star, Trophy } from 'lucide-react';

const MOCK_GAMES: Game[] = [
  {
    id: '1',
    title: 'Super Mario World 2',
    platform: 'SNES',
    genre: 'Platformer',
    releaseYear: 1995,
    coverUrl: PlaceHolderImages.find(i => i.id === 'mario-box')?.imageUrl || '',
    romUrl: 'https://example.com/smw2.chd',
    romSize: '2.3 MB',
    format: 'chd'
  },
  {
    id: '2',
    title: 'The Legend of Zelda: Ocarina of Time',
    platform: 'N64',
    genre: 'Adventure',
    releaseYear: 1998,
    coverUrl: PlaceHolderImages.find(i => i.id === 'zelda-box')?.imageUrl || '',
    romUrl: 'https://example.com/oot.z64',
    romSize: '32.0 MB',
    format: 'zip'
  },
  {
    id: '3',
    title: 'Metroid Dread (Mock)',
    platform: 'Switch',
    genre: 'Metroidvania',
    releaseYear: 2021,
    coverUrl: PlaceHolderImages.find(i => i.id === 'metroid-box')?.imageUrl || '',
    romUrl: 'https://example.com/metroid.iso',
    romSize: '4.1 GB',
    format: 'iso'
  },
  {
    id: '4',
    title: 'Pokémon Crystal',
    platform: 'GBC',
    genre: 'RPG',
    releaseYear: 2000,
    coverUrl: PlaceHolderImages.find(i => i.id === 'pokemon-box')?.imageUrl || '',
    romUrl: 'https://example.com/crystal.gbc',
    romSize: '1.0 MB',
    format: 'zip'
  },
  {
    id: '5',
    title: 'Final Fantasy VII',
    platform: 'PS1',
    genre: 'RPG',
    releaseYear: 1997,
    coverUrl: PlaceHolderImages.find(i => i.id === 'ff-box')?.imageUrl || '',
    romUrl: 'https://example.com/ff7.chd',
    romSize: '1.4 GB',
    format: 'chd'
  },
  {
    id: '6',
    title: 'Sonic Adventure 2',
    platform: 'Dreamcast',
    genre: 'Platformer',
    releaseYear: 2001,
    coverUrl: PlaceHolderImages.find(i => i.id === 'sonic-box')?.imageUrl || '',
    romUrl: 'https://example.com/sonic.gdi',
    romSize: '1.1 GB',
    format: 'chd'
  }
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [playingGame, setPlayingGame] = useState<Game | null>(null);
  const [accounts, setAccounts] = useState<OneDriveAccount[]>([
    { id: '1', email: 'gamer.main@live.com', displayName: 'Primary Vault', status: 'connected' }
  ]);

  const filteredGames = useMemo(() => {
    return MOCK_GAMES.filter(g => 
      g.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.platform.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleAddAccount = () => {
    const newAcc: OneDriveAccount = {
      id: Math.random().toString(),
      email: `user${accounts.length}@outlook.com`,
      displayName: `Backup Vault ${accounts.length + 1}`,
      status: 'connected'
    };
    setAccounts([...accounts, newAcc]);
  };

  const handleRemoveAccount = (id: string) => {
    setAccounts(accounts.filter(a => a.id !== id));
  };

  return (
    <main className="min-h-screen bg-background pb-20">
      <LibraryHeader 
        onSearch={setSearchQuery} 
        onOpenSettings={() => setIsSettingsOpen(true)}
        connectedAccounts={accounts.length}
      />

      <div className="px-6 mb-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-white/5 border border-white/5 p-1 rounded-2xl h-12">
            <TabsTrigger value="all" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex gap-2 h-full">
              <LayoutGrid className="w-4 h-4" />
              All Games
            </TabsTrigger>
            <TabsTrigger value="recent" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex gap-2 h-full">
              <Clock className="w-4 h-4" />
              Recent
            </TabsTrigger>
            <TabsTrigger value="favorites" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex gap-2 h-full">
              <Star className="w-4 h-4" />
              Favorites
            </TabsTrigger>
            <TabsTrigger value="achievements" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground flex gap-2 h-full">
              <Trophy className="w-4 h-4" />
              Trophy Room
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="game-grid-container">
        {filteredGames.length === 0 ? (
          <div className="col-span-full py-20 text-center flex flex-col items-center">
            <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center mb-4 text-white/10">
              <LayoutGrid className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-headline font-bold text-white">No ROMs Found</h3>
            <p className="text-white/40 mt-1 max-w-xs">Try adjusting your search or connecting another OneDrive account.</p>
          </div>
        ) : (
          filteredGames.map((game) => (
            <GameCard 
              key={game.id} 
              game={game} 
              onLaunch={(g) => setPlayingGame(g)}
              onInfo={(g) => setSelectedGame(g)}
            />
          ))
        )}
      </div>

      <GameDetailModal 
        game={selectedGame}
        isOpen={!!selectedGame}
        onClose={() => setSelectedGame(null)}
        onLaunch={(g) => {
          setSelectedGame(null);
          setPlayingGame(g);
        }}
      />

      <SettingsDrawer 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        accounts={accounts}
        onAddAccount={handleAddAccount}
        onRemoveAccount={handleRemoveAccount}
      />

      <EmulatorOverlay 
        game={playingGame}
        onClose={() => setPlayingGame(null)}
      />

      {/* iPad-style Navigation Bar Hint */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6 px-8 py-4 glass-panel border border-white/10 rounded-full shadow-2xl">
        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        <span className="text-xs font-medium text-white/60 tracking-widest uppercase">PWA Mode Active</span>
        <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      </div>
    </main>
  );
}
