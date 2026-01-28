
import React from 'react';
import { TimeData, AppSettings, TimeMode } from '../types';
import LiquidCell from './LiquidCell';

interface LiquidGridProps {
  timeData: TimeData;
  settings: AppSettings;
}

const LiquidGrid: React.FC<LiquidGridProps> = ({ timeData, settings }) => {
  // Logic to determine grid layout based on number of cells
  const getGridConfig = () => {
    if (settings.mode === TimeMode.DAY) return 'flex-row gap-2 px-2';
    if (settings.mode === TimeMode.WEEK) return 'flex-row gap-4 px-4';
    if (settings.mode === TimeMode.MONTH) return 'grid grid-cols-7 sm:grid-cols-10 gap-2 p-3';
    return 'grid grid-cols-4 gap-3 p-4';
  };

  const isGrid = settings.mode === TimeMode.MONTH || settings.mode === TimeMode.YEAR;

  return (
    <div className={`w-full h-full flex items-center justify-center ${getGridConfig()} transition-all duration-1000`}>
      {timeData.progress.map((p, idx) => (
        <div 
          key={`${settings.mode}-${idx}`} 
          className={isGrid ? "w-full aspect-[2/3]" : "h-[80%] flex-1"}
        >
          <LiquidCell
            index={idx}
            progress={p}
            color={settings.liquidColor}
            glowColor={settings.glowColor}
            label={timeData.labels[idx]}
            flowSpeed={settings.flowSpeed}
          />
        </div>
      ))}
    </div>
  );
};

export default LiquidGrid;
