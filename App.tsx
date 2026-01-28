
import React, { useState, useEffect, useCallback } from 'react';
import { TimeMode, AppSettings, TimeData } from './types';
import { getTimeData } from './utils/timeCalculator';
import LiquidGrid from './components/LiquidGrid';
import WindowControls from './components/WindowControls';
import { MIST_COLORS, WINDOW_MODES } from './constants';
// Fixed: Added X to lucide-react imports
import { ChevronRight, ChevronLeft, Palette, Sliders, Timer, X } from 'lucide-react';

const App: React.FC = () => {
  const [settings, setSettings] = useState<AppSettings>({
    mode: TimeMode.DAY,
    liquidColor: MIST_COLORS[0].color,
    glowColor: MIST_COLORS[0].glow,
    isPinned: false,
    opacity: 0.95,
    flowSpeed: 2,
    // Initialized missing properties
    showGrid: false,
    isVertical: false,
  });

  const [showSettings, setShowSettings] = useState(false);
  const [timeData, setTimeData] = useState<TimeData>(() => getTimeData(settings.mode));

  // Simulation of window dragging (since we are in a web context)
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeData(getTimeData(settings.mode));
    }, 1000);
    return () => clearInterval(timer);
  }, [settings.mode]);

  const updateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const nextMode = () => {
    const modes = Object.values(TimeMode);
    const currentIndex = modes.indexOf(settings.mode);
    const nextIndex = (currentIndex + 1) % modes.length;
    updateSetting('mode', modes[nextIndex]);
  };

  return (
    <div 
      className="relative flex flex-col glass-panel rounded-2xl overflow-hidden transition-all duration-500 shadow-inner"
      style={{ 
        width: settings.mode === TimeMode.DAY || settings.mode === TimeMode.WEEK ? '600px' : '450px',
        height: settings.mode === TimeMode.DAY || settings.mode === TimeMode.WEEK ? '320px' : '480px',
        opacity: settings.opacity,
        transform: isDragging ? 'scale(1.02)' : 'scale(1)',
        borderColor: isDragging ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)'
      }}
    >
      <WindowControls 
        title={WINDOW_MODES.find(m => m.id === settings.mode)?.label || '时间流'} 
        isPinned={settings.isPinned}
        onPin={() => updateSetting('isPinned', !settings.isPinned)}
        onSettings={() => setShowSettings(!showSettings)}
      />

      {/* Main Display Area */}
      <div className="flex-1 relative flex flex-col">
        <LiquidGrid timeData={timeData} settings={settings} />
        
        {/* Navigation Overlays */}
        <button 
          onClick={nextMode}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/20 hover:text-white transition-all opacity-0 group-hover:opacity-100"
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* Quick Status Bar */}
      <div className="px-4 py-2 border-t border-white/5 flex justify-between items-center bg-black/20">
          <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.6)]" />
              <span className="text-[9px] text-white/30 font-light tracking-widest uppercase">Streaming Time</span>
          </div>
          <span className="text-[11px] text-white/60 font-medium font-mono">
              {new Date().toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit' })}
          </span>
      </div>

      {/* Overlay Settings Menu */}
      {showSettings && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-xl p-6 flex flex-col justify-center animate-in fade-in zoom-in duration-300">
           <div className="flex justify-between items-center mb-6">
             <h3 className="text-white text-sm font-medium tracking-widest uppercase">配置面板</h3>
             <button onClick={() => setShowSettings(false)} className="text-white/40 hover:text-white"><X size={18}/></button>
           </div>

           <div className="space-y-6">
              {/* Mode Select */}
              <div className="grid grid-cols-4 gap-2">
                {WINDOW_MODES.map(mode => (
                   <button 
                    key={mode.id}
                    onClick={() => updateSetting('mode', mode.id as TimeMode)}
                    className={`text-[10px] py-2 rounded-lg transition-all ${settings.mode === mode.id ? 'bg-white text-black font-medium' : 'bg-white/5 text-white/50 hover:bg-white/10'}`}
                   >
                     {mode.label.slice(0, 2)}
                   </button>
                ))}
              </div>

              {/* Color Presets */}
              <div className="flex items-center gap-4 py-2 overflow-x-auto no-scrollbar">
                <Palette size={14} className="text-white/40 shrink-0" />
                {MIST_COLORS.map(c => (
                  <button 
                    key={c.color}
                    onClick={() => {
                      updateSetting('liquidColor', c.color);
                      updateSetting('glowColor', c.glow);
                    }}
                    className={`w-6 h-6 rounded-full shrink-0 border-2 transition-transform ${settings.liquidColor === c.color ? 'border-white scale-125' : 'border-transparent opacity-60'}`}
                    style={{ backgroundColor: c.color }}
                  />
                ))}
              </div>

              {/* Sliders */}
              <div className="space-y-4">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-white/50 text-[10px]"><Sliders size={12}/> 透明度</div>
                    <input 
                      type="range" min="0.3" max="1" step="0.05"
                      value={settings.opacity}
                      onChange={e => updateSetting('opacity', parseFloat(e.target.value))}
                      className="w-32"
                    />
                 </div>
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-white/50 text-[10px]"><Timer size={12}/> 波纹流速</div>
                    <input 
                      type="range" min="1" max="5" step="1"
                      value={settings.flowSpeed}
                      onChange={e => updateSetting('flowSpeed', parseInt(e.target.value))}
                      className="w-32"
                    />
                 </div>
              </div>
           </div>

           <button 
             onClick={() => setShowSettings(false)}
             className="mt-8 py-2 bg-white/10 hover:bg-white text-white hover:text-black rounded-xl text-xs font-medium transition-all"
           >
             应用并返回
           </button>
        </div>
      )}
    </div>
  );
};

export default App;