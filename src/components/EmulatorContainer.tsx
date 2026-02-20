"use client";

import { useEffect, useRef, useState } from 'react';
import { Game } from '@/app/lib/types';
import { Loader2, AlertCircle } from 'lucide-react';

interface EmulatorContainerProps {
  game: Game;
  onReady?: () => void;
  onError?: (err: string) => void;
}

declare global {
  interface Window {
    EJS_player: any;
    EJS_core: string;
    EJS_gameUrl: string;
    EJS_pathtodata: string;
    EJS_startOnLoaded: boolean;
    EJS_onGameStart: () => void;
  }
}

/**
 * EmulatorJSをラップし、iPadのブラウザ上で動作させるためのコンテナ
 */
export function EmulatorContainer({ game, onReady, onError }: EmulatorContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // すでにスクリプトが読み込まれている場合は一旦クリア
    const existingScript = document.getElementById('ejs-loader');
    if (existingScript) existingScript.remove();

    // エミュレータの設定
    // プラットフォームに応じたコアの選択
    const getCore = (platform: string) => {
      switch (platform.toLowerCase()) {
        case 'gba': return 'gba';
        case 'psp': return 'ppsspp';
        case 'snes': return 'snes';
        case 'nes': return 'nes';
        default: return 'gba';
      }
    };

    window.EJS_player = '#game-container';
    window.EJS_core = getCore(game.platform);
    window.EJS_gameUrl = game.romUrl;
    window.EJS_pathtodata = '/lib/emulatorjs/data/'; // public/lib/emulatorjs/data/ を想定
    window.EJS_startOnLoaded = true;
    window.EJS_onGameStart = () => {
      setIsLoading(false);
      onReady?.();
    };

    const script = document.createElement('script');
    script.id = 'ejs-loader';
    script.src = '/lib/emulatorjs/loader.js';
    script.async = true;

    script.onerror = () => {
      const msg = 'Emulator engine failed to load. Please check if assets are in public/lib/emulatorjs/';
      setError(msg);
      onError?.(msg);
    };

    document.body.appendChild(script);

    return () => {
      // クリーンアップ
      const canvas = containerRef.current?.querySelector('canvas');
      if (canvas) canvas.remove();
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, [game]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-black overflow-hidden">
      {isLoading && !error && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/80 gap-4">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
          <p className="text-white/40 font-headline font-bold uppercase tracking-widest text-xs">
            Booting {game.platform} Core...
          </p>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
            <AlertCircle className="w-8 h-8 text-destructive" />
          </div>
          <h3 className="text-white font-bold mb-2">Engine Load Error</h3>
          <p className="text-white/40 text-xs max-w-xs leading-relaxed">
            {error}
          </p>
        </div>
      )}

      <div 
        id="game-container" 
        ref={containerRef}
        className="w-full h-full"
        style={{
          imageRendering: 'pixelated',
          WebkitFontSmoothing: 'none'
        }}
      />
    </div>
  );
}
