import React, { useEffect, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px) and (pointer: fine)');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!mediaQuery.matches || prefersReducedMotion) return;

    document.body.classList.add('custom-cursor-enabled');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let dotX = -100;
    let dotY = -100;
    let isHovered = false;
    let isVisible = false;
    let rafId = 0;
    let isAnimating = false;

    const tick = () => {
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      dotX += (targetX - dotX) * 0.45;
      dotY += (targetY - dotY) * 0.45;

      const ringScale = isHovered ? 0.65 : 1;
      const dotScale = isHovered ? 0.5 : 1;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 16}px, ${ringY - 16}px, 0) scale(${ringScale})`;
        ringRef.current.style.borderColor = isHovered
          ? 'rgba(96, 165, 250, 0.9)'
          : 'rgba(59, 130, 246, 0.5)';
        ringRef.current.style.backgroundColor = isHovered
          ? 'rgba(59, 130, 246, 0)'
          : 'rgba(59, 130, 246, 0.08)';
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX - 4}px, ${dotY - 4}px, 0) scale(${dotScale})`;
      }

      if (
        Math.abs(targetX - ringX) > 0.1 ||
        Math.abs(targetY - ringY) > 0.1 ||
        Math.abs(targetX - dotX) > 0.1 ||
        Math.abs(targetY - dotY) > 0.1
      ) {
        rafId = requestAnimationFrame(tick);
      } else {
        isAnimating = false;
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const updateMousePosition = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        ringX = targetX;
        ringY = targetY;
        dotX = targetX;
        dotY = targetY;
        if (containerRef.current) {
          containerRef.current.style.opacity = '1';
        }
      }

      startLoop();
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const hovered = Boolean(
        target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button' ||
          target.classList.contains('cursor-pointer')
      );

      if (hovered !== isHovered) {
        isHovered = hovered;
        startLoop();
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      if (containerRef.current) {
        containerRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', updateMousePosition, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="hidden lg:block pointer-events-none fixed inset-0 z-50 overflow-hidden transition-opacity duration-150"
      style={{ opacity: 0 }}
    >
      {/* Outer Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-blue-400/60 bg-blue-500/10 will-change-transform"
        style={{ transition: 'border-color 150ms ease, background-color 150ms ease' }}
      />
      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa] will-change-transform"
      />
    </div>
  );
};
