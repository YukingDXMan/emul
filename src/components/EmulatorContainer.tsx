
"use client";

import { useEffect, useRef, useState } from 'react';
import { Game } from '@/app/lib/types';
import { Loader2, AlertCircle, Download } from 'lucide-react';
import { formatOneDriveUrl } from '@/lib/emulator-core';

interface EmulatorContainerProps {
  game: Game;
  directoryHandle?: FileSystemDirectoryHandle | null;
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
    EJS_onSave: (data: { name: string; data: Uint8Array }) => void;
    EJS_onLoad: () => void;
  }
}

/**
 * EmulatorJSをラップし、iPadのブラウザ上で動作させるためのコンテナ
 * ローカル資産がない場合はCDNからエンジンをロードするように設定しています
 */
export function EmulatorContainer({ game, directoryHandle, onReady, onError }: EmulatorContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // 既存のスクリプトをクリア
    const existingScript = document.getElementById('ejs-loader');
    if (existingScript) existingScript.remove();

    const getCore = (platform: string) => {
      switch (platform.toLowerCase()) {
        case 'gba': return 'gba';
        case 'psp': return 'ppsspp';
        case 'snes': return 'snes';
        case 'nes': return 'nes';
        case 'psx': return 'beetle-psx';
        default: return 'gba';
      }
    };

    // EmulatorJSの設定
    // ローカルにファイルがない場合、公式CDNを利用するようにフォールバック
    const CDN_BASE = 'https://cdn.jsdelivr.net/gh/EmulatorJS/EmulatorJS@latest/data/';
    
    window.EJS_player = '#game-container';
    window.EJS_core = getCore(game.platform);
    window.EJS_gameUrl = formatOneDriveUrl(game.romUrl);
    window.EJS_pathtodata = CDN_BASE; 
    window.EJS_startOnLoaded = true;

    window.EJS_onGameStart = () => {
      setIsLoading(false);
      onReady?.();
    };

    window.EJS_onSave = async (saveData) => {
      if (!directoryHandle) return;
      try {
        const saveFileName = `${game.id}.sav`;
        const fileHandle = await directoryHandle.getFileHandle(saveFileName, { create: true });
        const writable = await fileHandle.createWritable();
        await writable.write(saveData.data);
        await writable.close();
        console.log(`Saved to local folder: ${saveFileName}`);
      } catch (err) {
        console.error('Failed to sync save to local folder:', err);
      }
    };

    const script = document.createElement('script');
    script.id = 'ejs-loader';
    // ローダーもCDNから取得
    script.src = `${CDN_BASE}loader.js`;
    script.async = true;

    script.onerror = () => {
      const msg = 'Emulator engine failed to load. Please check your internet connection.';
      setError(msg);
      onError?.(msg);
    };

    document.body.appendChild(script);

    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      // キャンバス等のクリーンアップ
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [game, directoryHandle]);

  return (
    <div className="relative w-full h-full flex items-center justify-center bg-black overflow-hidden">
      {isLoading && !error && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/90 gap-4">
          <div className="relative">
            <Loader2 className="w-12 h-12 text-primary animate-spin" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
            </div>
          </div>
          <div className="text-center">
            <p className="text-white font-headline font-bold uppercase tracking-[0.3em] text-[10px] mb-1">
              Initializing {game.platform} Core
            </p>
            <p className="text-white/30 text-[9px] animate-pulse">Fetching assets from global node...</p>
          </div>
        </div>
      )}

      {error && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mb-6 border border-destructive/20">
            <AlertCircle className="w-10 h-10 text-destructive" />
          </div>
          <h3 className="text-xl font-headline font-bold text-white mb-2">Engine Link Failed</h3>
          <p className="text-white/40 text-sm max-w-xs leading-relaxed mb-8">
            {error}
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full text-xs font-bold text-white hover:bg-white/10 transition-all"
          >
            <Download className="w-4 h-4" />
            Retry Connection
          </button>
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
