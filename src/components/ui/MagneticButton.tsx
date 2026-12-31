import React, { useRef, useEffect } from 'react';
import { cn } from '../../utils/cn';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const VARIANT_STYLES = {
  primary:
    'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(59,130,246,0.7)] border border-blue-400/30',
  secondary:
    'bg-slate-800/80 text-blue-300 hover:text-white border border-slate-700 hover:border-blue-500/50 hover:bg-slate-800',
  outline:
    'bg-transparent text-slate-200 border border-blue-500/40 hover:border-blue-400 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]',
  glass:
    'glass-panel text-white border border-white/10 hover:border-blue-400/50 hover:bg-slate-900/80 shadow-[0_4px_20px_rgba(0,0,0,0.3)]',
} as const;

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-xs gap-1.5',
  md: 'px-6 py-3 text-sm gap-2',
  lg: 'px-8 py-4 text-base gap-2.5 font-semibold',
} as const;

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!ref.current) return;
    if (e.pointerType !== 'mouse') return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const btn = ref.current;
      if (!btn) return;
      const { left, top, width, height } = btn.getBoundingClientRect();
      const offsetX = (clientX - (left + width / 2)) * 0.3;
      const offsetY = (clientY - (top + height / 2)) * 0.3;
      btn.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <button
      ref={ref}
      className={cn(
        'relative inline-flex items-center justify-center font-medium transition-[transform,box-shadow,border-color,background-color,color] duration-200 ease-out rounded-full cursor-pointer select-none overflow-hidden group will-change-transform',
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        className
      )}
      onPointerMove={handlePointerMove}
      onPointerLeave={handleMouseLeave}
      onClick={onClick}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {/* Dynamic Hover Ambient Shine */}
      <span className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
    </button>
  );
};
