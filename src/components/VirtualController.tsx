
"use client";

import { cn } from '@/lib/utils';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Square, Circle, Triangle, X } from 'lucide-react';
import { useCallback } from 'react';

interface VirtualControllerProps {
  platform: string;
  className?: string;
}

/**
 * iPadOSのタッチ操作をエミュレータのキー入力に変換するコンポーネント
 */
export function VirtualController({ platform, className }: VirtualControllerProps) {
  // キーイベントをエミュレートする関数
  const sendKey = useCallback((keyCode: string, type: 'keydown' | 'keyup') => {
    const event = new KeyboardEvent(type, {
      key: keyCode,
      code: keyCode,
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(event);
  }, []);

  const handlePress = (key: string) => sendKey(key, 'keydown');
  const handleRelease = (key: string) => sendKey(key, 'keyup');

  // EmulatorJSのデフォルトマッピング（一部抜粋）:
  // 方向キー: ArrowUp, ArrowDown, ArrowLeft, ArrowRight
  // A: x, B: z, X: s, Y: a
  // Start: Enter, Select: Shift
  // L: q, R: w

  const Button = ({ children, keyCode, className: btnClass }: any) => (
    <button 
      onPointerDown={() => handlePress(keyCode)}
      onPointerUp={() => handleRelease(keyCode)}
      onPointerLeave={() => handleRelease(keyCode)}
      className={cn("flex items-center justify-center bg-white/5 border border-white/10 active:bg-primary/20 active:scale-95 transition-all touch-none", btnClass)}
    >
      {children}
    </button>
  );

  return (
    <div className={cn("absolute inset-0 pointer-events-none z-20 flex justify-between p-8 select-none", className)}>
      {/* Left Side: D-Pad */}
      <div className="flex flex-col justify-end gap-12 pb-12">
        <div className="relative w-40 h-40 bg-white/5 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center pointer-events-auto">
           <div className="grid grid-cols-3 grid-rows-3 gap-1">
             <div />
             <Button keyCode="ArrowUp" className="w-10 h-10 rounded-t-lg"><ChevronUp className="w-6 h-6" /></Button>
             <div />
             <Button keyCode="ArrowLeft" className="w-10 h-10 rounded-l-lg"><ChevronLeft className="w-6 h-6" /></Button>
             <div className="w-10 h-10 bg-white/5 rounded-sm" />
             <Button keyCode="ArrowRight" className="w-10 h-10 rounded-r-lg"><ChevronRight className="w-6 h-6" /></Button>
             <div />
             <Button keyCode="ArrowDown" className="w-10 h-10 rounded-b-lg"><ChevronDown className="w-6 h-6" /></Button>
             <div />
           </div>
        </div>
      </div>

      {/* Middle: Select/Start */}
      <div className="flex flex-col justify-end pb-8 gap-4 items-center">
        <div className="flex gap-4">
          <Button keyCode="Shift" className="px-6 py-2 rounded-full text-[10px] font-bold text-white/40 tracking-widest uppercase pointer-events-auto">Select</Button>
          <Button keyCode="Enter" className="px-6 py-2 rounded-full text-[10px] font-bold text-white/40 tracking-widest uppercase pointer-events-auto">Start</Button>
        </div>
      </div>

      {/* Right Side: Action Buttons */}
      <div className="flex flex-col justify-end pb-12">
        <div className="relative w-44 h-44 pointer-events-auto">
          <Button keyCode="s" className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full">
            {platform === 'PSP' ? <Triangle className="w-6 h-6 text-green-400" /> : <span className="text-xl font-bold">X</span>}
          </Button>
          <Button keyCode="z" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full">
            {platform === 'PSP' ? <X className="w-6 h-6 text-blue-400" /> : <span className="text-xl font-bold">B</span>}
          </Button>
          <Button keyCode="a" className="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full">
            {platform === 'PSP' ? <Square className="w-6 h-6 text-pink-400" /> : <span className="text-xl font-bold">Y</span>}
          </Button>
          <Button keyCode="x" className="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full">
            {platform === 'PSP' ? <Circle className="w-6 h-6 text-red-400" /> : <span className="text-xl font-bold">A</span>}
          </Button>
        </div>
      </div>

      {/* Shoulder Buttons */}
      <div className="absolute top-24 inset-x-8 flex justify-between pointer-events-none">
        <Button keyCode="q" className="w-32 h-12 rounded-xl pointer-events-auto text-xs font-bold text-white/20">L</Button>
        <Button keyCode="w" className="w-32 h-12 rounded-xl pointer-events-auto text-xs font-bold text-white/20">R</Button>
      </div>
    </div>
  );
}
