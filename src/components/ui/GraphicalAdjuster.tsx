import React, { useRef } from 'react';
import { Minus, Plus } from 'lucide-react';

interface GraphicalAdjusterProps {
  value: number;
  onChange: (val: number) => void;
  min: number;
  max: number;
  step: number;
  disabled?: boolean;
  label: string;
  icon?: React.ReactNode;
  formatValue?: (val: number) => string;
}

export function GraphicalAdjuster({
  value,
  onChange,
  min,
  max,
  step,
  disabled = false,
  label,
  icon,
  formatValue = (v) => v.toString()
}: GraphicalAdjusterProps) {
  const barsCount = 40; // Number of visual bars
  const isDragging = useRef(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const handleDecrease = () => {
    if (disabled) return;
    onChange(Math.max(min, value - step));
  };

  const handleIncrease = () => {
    if (disabled) return;
    onChange(Math.min(max, value + step));
  };

  const calculateValueFromMouse = (clientX: number) => {
    if (!trackRef.current) return value;
    const rect = trackRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = x / rect.width;
    const rawValue = min + percentage * (max - min);
    // Snap to step
    const snappedValue = Math.round(rawValue / step) * step;
    return Math.max(min, Math.min(max, snappedValue));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (disabled) return;
    isDragging.current = true;
    onChange(calculateValueFromMouse(e.clientX));
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current || disabled) return;
    onChange(calculateValueFromMouse(e.clientX));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDragging.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const percentage = (value - min) / (max - min);
  const activeBars = Math.round(percentage * barsCount);

  return (
    <div className={`space-y-3 ${disabled ? 'opacity-50 pointer-events-none' : ''}`}>
      <div className="flex justify-between items-end">
        <label className="text-sm font-medium text-zinc-700 flex items-center">
          {icon && <span className="mr-2 text-zinc-400">{icon}</span>}
          {label}
        </label>
        <div className="flex items-center space-x-2">
          <button 
            onClick={handleDecrease}
            disabled={disabled || value <= min}
            className="w-7 h-7 flex items-center justify-center rounded border border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 transition-colors shadow-sm"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <div className="bg-zinc-900 px-3 py-1 rounded-md text-white font-mono font-bold text-sm min-w-[80px] text-center shadow-inner">
            {formatValue(value)}
          </div>
          <button 
            onClick={handleIncrease}
            disabled={disabled || value >= max}
            className="w-7 h-7 flex items-center justify-center rounded border border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 disabled:opacity-50 transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      
      {/* Graphical Track */}
      <div 
        ref={trackRef}
        className="h-8 flex items-end gap-[2px] cursor-pointer group py-1"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {Array.from({ length: barsCount }).map((_, i) => {
          const isActive = i < activeBars;
          
          let bgColor = 'bg-zinc-200 group-hover:bg-zinc-300';
          if (isActive) {
             bgColor = 'bg-blue-500 shadow-[0_0_4px_rgba(59,130,246,0.4)]';
          }

          const isMark = (i + 1) % 5 === 0;
          const heightClass = isMark ? 'h-full' : 'h-4/5';

          return (
            <div 
              key={i} 
              className={`flex-1 rounded-sm transition-all duration-75 ${heightClass} ${bgColor}`}
            />
          );
        })}
      </div>
      <div className="flex justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>
    </div>
  );
}
