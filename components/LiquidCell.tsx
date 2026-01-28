
import React, { useEffect, useState } from 'react';

interface LiquidCellProps {
  progress: number;
  color: string;
  glowColor: string;
  label: string;
  flowSpeed: number;
  index: number;
}

const LiquidCell: React.FC<LiquidCellProps> = ({ progress, color, glowColor, label, flowSpeed, index }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let animationId: number;
    const animate = () => {
      setPhase(prev => (prev + 0.02 * (flowSpeed / 3)) % (Math.PI * 2));
      animationId = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(animationId);
  }, [flowSpeed]);

  const height = 100;
  const width = 100;
  const targetLevel = (1 - progress) * height; // Draining: progress 1 = full (level 0), progress 0 = empty (level 100)
  const [currentLevel, setCurrentLevel] = useState(targetLevel);

  // Smooth level transitions
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentLevel(prev => prev + (targetLevel - prev) * 0.1);
    }, 50);
    return () => clearTimeout(timer);
  }, [targetLevel]);

  const generatePath = (offset: number, amp: number, freq: number) => {
    if (progress <= 0) return '';
    if (progress >= 1) return `M0,0 H100 V100 H0 Z`;

    const yStart = currentLevel + Math.sin(phase + offset) * amp;
    let path = `M0,${yStart}`;
    for (let x = 0; x <= width; x += 5) {
      const y = currentLevel + Math.sin(x * freq + phase + offset) * amp;
      path += ` L${x},${y}`;
    }
    path += ` V${height} H0 Z`;
    return path;
  };

  return (
    <div className="relative flex-1 group transition-all duration-1000">
      {/* Soft blurred background for the container */}
      <div className="absolute inset-[2px] rounded-full opacity-10 blur-[12px] bg-white pointer-events-none" />
      
      {/* The actual liquid container */}
      <div className="relative w-full h-full overflow-hidden rounded-full border border-white/5 transition-all duration-700">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          className="w-full h-full filter blur-[1px]"
        >
          {/* Main Liquid */}
          <path
            d={generatePath(0, 3, 0.1)}
            fill={color}
            className="opacity-70"
          />
          {/* Refraction/Overlay Layer */}
          <path
            d={generatePath(Math.PI, 2, 0.08)}
            fill="white"
            className="opacity-10"
          />
        </svg>

        {/* Inner shadow/refraction light */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
      </div>

      {/* Subtle label that only appears prominently on hover or is very faint */}
      <div className="absolute -bottom-6 left-0 right-0 text-center transition-opacity duration-500 opacity-20 group-hover:opacity-100">
         <span className="text-[10px] font-light text-white uppercase tracking-tighter">{label}</span>
      </div>
    </div>
  );
};

export default LiquidCell;
