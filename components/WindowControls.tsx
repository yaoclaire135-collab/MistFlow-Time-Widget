
import React from 'react';
import { X, Minus, Pin, Settings, Maximize2, Move } from 'lucide-react';

interface WindowControlsProps {
  title: string;
  isPinned: boolean;
  onPin: () => void;
  onSettings: () => void;
}

const WindowControls: React.FC<WindowControlsProps> = ({ title, isPinned, onPin, onSettings }) => {
  return (
    <div className="flex items-center justify-between px-4 h-10 border-b border-white/5 bg-white/5 cursor-move">
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/50 hover:bg-red-400 transition-colors cursor-pointer" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/50 hover:bg-yellow-400 transition-colors cursor-pointer" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400/50 hover:bg-green-400 transition-colors cursor-pointer" />
        </div>
        <span className="text-[11px] font-light text-white/30 uppercase tracking-[0.2em] ml-2">{title}</span>
      </div>
      
      <div className="flex items-center gap-3">
        <button onClick={onPin} className={`transition-colors ${isPinned ? 'text-blue-400' : 'text-white/20 hover:text-white'}`}>
          <Pin size={12} className={isPinned ? 'fill-current' : ''} />
        </button>
        <button onClick={onSettings} className="text-white/20 hover:text-white transition-colors">
          <Settings size={12} />
        </button>
      </div>
    </div>
  );
};

export default WindowControls;
