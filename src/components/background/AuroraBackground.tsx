import React, { useEffect, useState } from 'react';
import { useMousePosition } from '../../hooks/useMousePosition';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const AuroraBackground: React.FC = () => {
  const mouse = useMousePosition();
  const prefersReducedMotion = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Subtle 15px max parallax shift
    const targetX = mouse.normalizedX * 15;
    const targetY = mouse.normalizedY * 15;

    setOffset((prev) => ({
      x: prev.x + (targetX - prev.x) * 0.05,
      y: prev.y + (targetY - prev.y) * 0.05,
    }));
  }, [mouse, prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#0b0f19]"
    >
      {/* Top-Left Ambient Blue Glow */}
      <div
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-blue-600/15 blur-[140px] transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        }}
      />

      {/* Center-Right Ambient Purple Glow */}
      <div
        className="absolute top-1/3 -right-40 w-[650px] h-[650px] rounded-full bg-purple-600/10 blur-[160px] transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${-offset.x * 0.8}px, ${-offset.y * 0.8}px, 0)`,
        }}
      />

      {/* Bottom-Left Ambient Cyan Glow */}
      <div
        className="absolute -bottom-40 left-1/4 w-[550px] h-[550px] rounded-full bg-cyan-500/10 blur-[150px] transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${offset.x * 0.6}px, ${offset.y * 0.6}px, 0)`,
        }}
      />
    </div>
  );
};
