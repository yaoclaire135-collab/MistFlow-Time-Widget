
import React from 'react';
import { TimeMode, AppSettings } from '../types';
// Fixed: Using MIST_COLORS instead of undefined presets
import { MIST_COLORS } from '../constants';
import { Settings, Clock, Calendar, RefreshCcw, Palette, Layers, Maximize } from 'lucide-react';

interface ControlsProps {
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
}

const Controls: React.FC<ControlsProps> = ({ settings, setSettings, onToggleFullscreen, isFullscreen }) => {
  const updateSetting = <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  if (isFullscreen) return (
    <button 
      onClick={onToggleFullscreen}
      className="fixed top-8 right-8 z-50 p-3 bg-black/20 backdrop-blur-md rounded-full text-white/50 hover:text-white transition-all"
    >
      <RefreshCcw size={20} />
    </button>
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-6 pb-10 bg-black/60 backdrop-blur-2xl rounded-t-[40px] border-t border-white/10 shadow-2xl transition-transform duration-500">
      <div className="max-w-md mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-white text-lg font-medium tracking-tight">时间周期</h2>
          <button onClick={onToggleFullscreen} className="text-white/40 hover:text-white flex items-center gap-2 text-sm">
             壁纸预览 <Maximize size={16} />
          </button>
        </div>

        {/* Time Mode Switches */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { mode: TimeMode.DAY, label: '24小时', icon: <Clock size={16} /> },
            { mode: TimeMode.WEEK, label: '周视图', icon: <Calendar size={16} /> },
            { mode: TimeMode.MONTH, label: '月视图', icon: <Layers size={16} /> },
            { mode: TimeMode.YEAR, label: '年视图', icon: <RefreshCcw size={16} /> }
          ].map(item => (
            <button
              key={item.mode}
              onClick={() => updateSetting('mode', item.mode)}
              className={`flex flex-col items-center justify-center gap-2 p-3 rounded-2xl transition-all ${
                settings.mode === item.mode 
                  ? 'bg-white text-black scale-105 shadow-lg' 
                  : 'bg-white/5 text-white/60 hover:bg-white/10'
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Color Presets */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-white/60 text-sm">
            <Palette size={16} />
            <span>液态颜色</span>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {/* Updated to use MIST_COLORS and update glowColor simultaneously */}
            {MIST_COLORS.map(preset => (
              <button
                key={preset.color}
                onClick={() => {
                  updateSetting('liquidColor', preset.color);
                  updateSetting('glowColor', preset.glow);
                }}
                className={`flex-shrink-0 w-10 h-10 rounded-full border-2 transition-all ${
                  settings.liquidColor === preset.color ? 'border-white scale-110 shadow-glow' : 'border-transparent opacity-60'
                }`}
                style={{ backgroundColor: preset.color, boxShadow: settings.liquidColor === preset.color ? `0 0 15px ${preset.color}` : 'none' }}
              />
            ))}
          </div>
        </div>

        {/* Visibility Controls */}
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
                <button 
                  onClick={() => updateSetting('showGrid', !settings.showGrid)}
                  className={`flex items-center gap-2 text-sm px-4 py-2 rounded-full transition-all ${settings.showGrid ? 'bg-white/20 text-white' : 'text-white/40'}`}
                >
                    网格线: {settings.showGrid ? '开启' : '关闭'}
                </button>
                <button 
                  onClick={() => updateSetting('isVertical', !settings.isVertical)}
                  className={`flex items-center gap-2 text-sm px-4 py-2 rounded-full transition-all ${settings.isVertical ? 'bg-white/20 text-white' : 'text-white/40'}`}
                >
                    方向: {settings.isVertical ? '垂直' : '水平'}
                </button>
            </div>
            
            <div className="flex items-center gap-2">
                <span className="text-white/40 text-[10px]">流速</span>
                <input 
                    type="range" min="1" max="5" step="1"
                    value={settings.flowSpeed}
                    onChange={(e) => updateSetting('flowSpeed', parseInt(e.target.value))}
                    className="w-20 accent-white opacity-60"
                />
            </div>
        </div>
      </div>
    </div>
  );
};

export default Controls;