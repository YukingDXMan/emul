"use client";

import { cn } from '@/lib/utils';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Menu, Square, Circle, Triangle, X } from 'lucide-react';

interface VirtualControllerProps {
  platform: string;
  className?: string;
}

export function VirtualController({ platform, className }: VirtualControllerProps) {
  // iPadの大きな画面で親指が届きやすい位置に配置
  return (
    <div className={cn("absolute inset-0 pointer-events-none z-20 flex justify-between p-8 select-none", className)}>
      {/* Left Side: D-Pad & Joystick Area */}
      <div className="flex flex-col justify-end gap-12 pb-12">
        <div className="relative w-40 h-40 bg-white/5 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center pointer-events-auto active:bg-white/10 transition-colors">
           <div className="grid grid-cols-3 grid-rows-3 gap-1">
             <div />
             <button className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-t-lg active:scale-90"><ChevronUp className="w-6 h-6" /></button>
             <div />
             <button className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-l-lg active:scale-90"><ChevronLeft className="w-6 h-6" /></button>
             <div className="w-10 h-10 bg-white/5 rounded-sm" />
             <button className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-r-lg active:scale-90"><ChevronRight className="w-6 h-6" /></button>
             <div />
             <button className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-b-lg active:scale-90"><ChevronDown className="w-6 h-6" /></button>
             <div />
           </div>
        </div>
        
        {/* Analog Stick Placeholder */}
        <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center pointer-events-auto">
          <div className="w-12 h-12 rounded-full bg-white/20 shadow-inner" />
        </div>
      </div>

      {/* Middle: Select/Start */}
      <div className="flex flex-col justify-end pb-8 gap-4 items-center">
        <div className="flex gap-4">
          <button className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/40 tracking-widest uppercase pointer-events-auto active:bg-white/10">Select</button>
          <button className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/40 tracking-widest uppercase pointer-events-auto active:bg-white/10">Start</button>
        </div>
      </div>

      {/* Right Side: Action Buttons */}
      <div className="flex flex-col justify-end pb-12">
        <div className="relative w-44 h-44 pointer-events-auto">
          {/* Action Pad Layout */}
          <button className="absolute top-0 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center active:bg-primary/20 active:scale-95 transition-all">
            {platform === 'PSP' ? <Triangle className="w-6 h-6 text-green-400" /> : <span className="text-xl font-bold">X</span>}
          </button>
          <button className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center active:bg-primary/20 active:scale-95 transition-all">
            {platform === 'PSP' ? <X className="w-6 h-6 text-blue-400" /> : <span className="text-xl font-bold">B</span>}
          </button>
          <button className="absolute left-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center active:bg-primary/20 active:scale-95 transition-all">
            {platform === 'PSP' ? <Square className="w-6 h-6 text-pink-400" /> : <span className="text-xl font-bold">Y</span>}
          </button>
          <button className="absolute right-0 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center active:bg-primary/20 active:scale-95 transition-all">
            {platform === 'PSP' ? <Circle className="w-6 h-6 text-red-400" /> : <span className="text-xl font-bold">A</span>}
          </button>
        </div>
      </div>

      {/* Shoulder Buttons (Top Corner) */}
      <div className="absolute top-24 inset-x-8 flex justify-between pointer-events-none">
        <button className="w-32 h-12 rounded-xl bg-white/5 border border-white/10 pointer-events-auto active:bg-white/20 text-xs font-bold text-white/20">L1</button>
        <button className="w-32 h-12 rounded-xl bg-white/5 border border-white/10 pointer-events-auto active:bg-white/20 text-xs font-bold text-white/20">R1</button>
      </div>
    </div>
  );
}
