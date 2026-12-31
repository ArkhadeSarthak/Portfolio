import React from 'react';
import type { TechItem } from '../../types';

interface MarqueeProps {
  items: TechItem[];
  direction?: 'left' | 'right';
  speed?: number;
}

export const Marquee: React.FC<MarqueeProps> = React.memo(({ items, direction = 'left', speed = 25 }) => {
  const repeated = React.useMemo(() => [...items, ...items], [items]);

  return (
    <div className="marquee-container relative w-full overflow-hidden py-4 select-none">
      {/* Gradient Mask Fade Edges */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#0b0f19] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#0b0f19] to-transparent z-10 pointer-events-none" />

      <div
        className={`flex w-max whitespace-nowrap gap-6 will-change-transform ${
          direction === 'left' ? 'marquee-track-left' : 'marquee-track-right'
        }`}
        style={{ '--marquee-duration': `${speed}s` } as React.CSSProperties}
      >
        {repeated.map((item, i) => (
          <div
            key={`${item.name}-${i}`}
            className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl glass-panel hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] transition-all duration-300"
          >
            <div
              className="w-3 h-3 rounded-full shadow-[0_0_8px_currentColor]"
              style={{ backgroundColor: item.color, color: item.color }}
            />
            <span className="text-sm font-semibold text-slate-200">{item.name}</span>
            <span className="text-xs font-mono text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded-full border border-slate-700">
              {item.category}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});

Marquee.displayName = 'Marquee';
