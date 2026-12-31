import React, { useEffect, useRef } from 'react';

export const AuroraBackground: React.FC = () => {
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const blob3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !isFinePointer) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let isAnimating = false;

    const updateTransforms = () => {
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * 0.08;
      currentY += dy * 0.08;

      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate3d(${-currentX * 0.8}px, ${-currentY * 0.8}px, 0)`;
      }
      if (blob3Ref.current) {
        blob3Ref.current.style.transform = `translate3d(${currentX * 0.6}px, ${currentY * 0.6}px, 0)`;
      }

      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        rafId = requestAnimationFrame(updateTransforms);
      } else {
        isAnimating = false;
        rafId = 0;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (document.hidden) return;
      const normalizedX = (e.clientX / window.innerWidth) * 2 - 1;
      const normalizedY = -(e.clientY / window.innerHeight) * 2 + 1;
      targetX = normalizedX * 15;
      targetY = normalizedY * 15;

      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(updateTransforms);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#0b0f19]"
    >
      {/* Top-Left Ambient Blue Glow (radial-gradient avoids expensive full-screen blur filter) */}
      <div
        ref={blob1Ref}
        className="absolute -top-60 -left-60 w-[900px] h-[900px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.16) 0%, rgba(37, 99, 235, 0.06) 35%, rgba(37, 99, 235, 0) 70%)',
        }}
      />

      {/* Center-Right Ambient Purple Glow */}
      <div
        ref={blob2Ref}
        className="absolute top-1/4 -right-60 w-[980px] h-[980px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(147, 51, 234, 0.11) 0%, rgba(147, 51, 234, 0.04) 35%, rgba(147, 51, 234, 0) 70%)',
        }}
      />

      {/* Bottom-Left Ambient Cyan Glow */}
      <div
        ref={blob3Ref}
        className="absolute -bottom-60 left-1/4 w-[860px] h-[860px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(6, 182, 212, 0.11) 0%, rgba(6, 182, 212, 0.04) 35%, rgba(6, 182, 212, 0) 70%)',
        }}
      />
    </div>
  );
};
