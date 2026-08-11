import React, { useEffect, useRef } from 'react';
import type { Particle } from '../../types/particle';
import { createParticlePool } from '../../utils/particleUtils';
import { distance, lerp } from '../../utils/animationUtils';
import { useScrollVelocity } from '../../hooks/useScrollVelocity';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animFrameRef = useRef<number | null>(null);

  const scrollState = useScrollVelocity();
  const prefersReducedMotion = useReducedMotion();

  // Ref to hold current scroll velocity for 60FPS loop
  const scrollVelocityRef = useRef(0);
  useEffect(() => {
    scrollVelocityRef.current = scrollState.velocity;
  }, [scrollState.velocity]);

  // Mouse tracking
  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    targetX: -1000,
    targetY: -1000,
    isActive: false,
  });

  const cursorGlowRef = useRef({
    x: -1000,
    y: -1000,
  });

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
      mouseRef.current.isActive = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isActive = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Main Canvas Setup & 60FPS Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    console.log('PARTICLE CANVAS MOUNTED');
    console.log('Canvas:', canvas);

    const ctx = canvas.getContext('2d');
    console.log('Canvas Context:', ctx);
    if (!ctx) return;

    // Resize Handler using exact DPR transform scaling
    const resizeCanvas = () => {
      if (!canvas) return;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const context = canvas.getContext('2d');
      if (!context) return;

      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Re-initialize particles pool
      particlesRef.current = createParticlePool(width, height);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    // Animation Loop
    const animate = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Ensure transform is maintained
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Clear viewport
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse lerp
      mouseRef.current.x = lerp(mouseRef.current.x, mouseRef.current.targetX, 0.15);
      mouseRef.current.y = lerp(mouseRef.current.y, mouseRef.current.targetY, 0.15);

      cursorGlowRef.current.x = lerp(cursorGlowRef.current.x, mouseRef.current.x, 0.1);
      cursorGlowRef.current.y = lerp(cursorGlowRef.current.y, mouseRef.current.y, 0.1);

      // 1. Cursor Glow
      if (mouseRef.current.isActive && !prefersReducedMotion) {
        const glowRadius = 180;
        const glowGrad = ctx.createRadialGradient(
          cursorGlowRef.current.x,
          cursorGlowRef.current.y,
          0,
          cursorGlowRef.current.x,
          cursorGlowRef.current.y,
          glowRadius
        );
        glowGrad.addColorStop(0, 'rgba(59, 130, 246, 0.18)');
        glowGrad.addColorStop(0.5, 'rgba(6, 186, 212, 0.05)');
        glowGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');

        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(cursorGlowRef.current.x, cursorGlowRef.current.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      const particles = particlesRef.current;
      const influenceRadius = 160;
      const currentScrollVelocity = scrollVelocityRef.current;

      // 2. Render Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;

          p.pulsePhase += p.pulseSpeed;
          p.vx += Math.sin(p.pulsePhase) * 0.008;
          p.vy += Math.cos(p.pulsePhase) * 0.008;

          const speedSq = p.vx * p.vx + p.vy * p.vy;
          if (speedSq > (p.speed * 2) ** 2) {
            p.vx *= 0.94;
            p.vy *= 0.94;
          }

          if (mouseRef.current.isActive) {
            const distToMouse = distance(p.x, p.y, mouseRef.current.x, mouseRef.current.y);
            if (distToMouse < influenceRadius) {
              const force = (1 - distToMouse / influenceRadius) * 1.2;
              const angle = Math.atan2(p.y - mouseRef.current.y, p.x - mouseRef.current.x);
              p.x += Math.cos(angle) * force * 2.0;
              p.y += Math.sin(angle) * force * 2.0;
            }
          }

          if (Math.abs(currentScrollVelocity) > 0.05) {
            p.y -= currentScrollVelocity * p.depth * 1.2;
          }

          p.opacity = p.baseOpacity + Math.sin(p.pulsePhase) * 0.15;
        }

        // Draw Dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.globalAlpha = Math.max(0.4, Math.min(1.0, p.opacity));
        ctx.fill();
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;
      }

      // 3. Render Subtle Connecting Lines
      if (!prefersReducedMotion) {
        const maxConnDist = 95;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];
            const d = distance(p1.x, p1.y, p2.x, p2.y);

            if (d < maxConnDist) {
              const alpha = (1 - d / maxConnDist) * 0.15;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = '#3B82F6';
              ctx.globalAlpha = alpha;
              ctx.lineWidth = 0.75;
              ctx.stroke();
              ctx.globalAlpha = 1.0;
            }
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1] block bg-transparent"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 1,
        pointerEvents: 'none',
        background: 'transparent',
      }}
    />
  );
};
