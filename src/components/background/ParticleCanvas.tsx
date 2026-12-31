import React, { useEffect, useRef } from 'react';
import type { Particle } from '../../types/particle';
import { createParticlePool } from '../../utils/particleUtils';
import { lerp } from '../../utils/animationUtils';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animFrameId = 0;
    let isRunning = true;

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    // Ref-based mouse & scroll state (zero React re-renders)
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      isActive: false,
    };

    const cursorGlow = { x: -1000, y: -1000 };

    let lastScrollY = window.scrollY;
    let lastScrollTime = performance.now();
    let scrollVelocity = 0;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 640 ? 1.5 : 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particlesRef.current = createParticlePool(width, height);

      if (prefersReducedMotion) {
        drawStaticFrame();
      }
    };

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.globalAlpha = Math.max(0.4, Math.min(1, p.baseOpacity));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.isActive = true;
    };

    const handleMouseLeave = () => {
      mouse.isActive = false;
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentTime = performance.now();
      const deltaTime = Math.max(1, currentTime - lastScrollTime);
      const rawVelocity = ((currentScrollY - lastScrollY) / deltaTime) * 16.6;

      lastScrollY = currentScrollY;
      lastScrollTime = currentTime;
      scrollVelocity = scrollVelocity * 0.4 + rawVelocity * 0.6;
    };

    let resizeTimeout = 0;
    const debouncedResize = () => {
      if (resizeTimeout) window.clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(resizeCanvas, 150);
    };

    const influenceRadius = 160;
    const influenceRadiusSq = influenceRadius * influenceRadius;
    const maxConnDist = 95;
    const maxConnDistSq = maxConnDist * maxConnDist;
    const glowRadius = 180;

    const animate = () => {
      if (!isRunning) return;

      ctx.clearRect(0, 0, width, height);

      // Decay scroll velocity smoothly
      if (Math.abs(scrollVelocity) > 0.01) {
        scrollVelocity *= 0.88;
      } else {
        scrollVelocity = 0;
      }

      // Smooth mouse lerp + cursor glow (desktop fine pointer only)
      if (isFinePointer && mouse.isActive) {
        mouse.x = lerp(mouse.x, mouse.targetX, 0.15);
        mouse.y = lerp(mouse.y, mouse.targetY, 0.15);
        cursorGlow.x = lerp(cursorGlow.x, mouse.x, 0.1);
        cursorGlow.y = lerp(cursorGlow.y, mouse.y, 0.1);

        const glowGrad = ctx.createRadialGradient(
          cursorGlow.x,
          cursorGlow.y,
          0,
          cursorGlow.x,
          cursorGlow.y,
          glowRadius
        );
        glowGrad.addColorStop(0, 'rgba(59, 130, 246, 0.18)');
        glowGrad.addColorStop(0.5, 'rgba(6, 186, 212, 0.05)');
        glowGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');

        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(cursorGlow.x, cursorGlow.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      const particles = particlesRef.current;
      const len = particles.length;

      // Render particles without expensive shadowBlur (use soft halo ring for glow look)
      for (let i = 0; i < len; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = width + 20;
        else if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        else if (p.y > height + 20) p.y = -20;

        p.pulsePhase += p.pulseSpeed;
        p.vx += Math.sin(p.pulsePhase) * 0.008;
        p.vy += Math.cos(p.pulsePhase) * 0.008;

        const maxSpeed = p.speed * 2;
        if (p.vx * p.vx + p.vy * p.vy > maxSpeed * maxSpeed) {
          p.vx *= 0.94;
          p.vy *= 0.94;
        }

        if (isFinePointer && mouse.isActive) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < influenceRadiusSq && distSq > 0.0001) {
            const distToMouse = Math.sqrt(distSq);
            const force = (1 - distToMouse / influenceRadius) * 2.4;
            const invDist = 1 / distToMouse;
            p.x += dx * invDist * force;
            p.y += dy * invDist * force;
          }
        }

        if (scrollVelocity !== 0) {
          p.y -= scrollVelocity * p.depth * 1.2;
        }

        const alpha = Math.max(0.4, Math.min(1, p.baseOpacity + Math.sin(p.pulsePhase) * 0.15));

        // Soft outer halo (far cheaper than Canvas shadowBlur)
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha * 0.2;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.1, 0, Math.PI * 2);
        ctx.fill();

        // Crisp inner core
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Connecting lines using squared distance (avoids thousands of Math.sqrt calls per frame)
      if (width >= 640) {
        ctx.strokeStyle = '#3B82F6';
        ctx.lineWidth = 0.75;
        for (let i = 0; i < len; i++) {
          const p1 = particles[i];
          for (let j = i + 1; j < len; j++) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < maxConnDistSq) {
              const d = Math.sqrt(distSq);
              ctx.globalAlpha = (1 - d / maxConnDist) * 0.15;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      ctx.globalAlpha = 1;
      animFrameId = requestAnimationFrame(animate);
    };

    const handleVisibilityChange = () => {
      if (prefersReducedMotion) return;
      if (document.hidden) {
        isRunning = false;
        if (animFrameId) {
          cancelAnimationFrame(animFrameId);
          animFrameId = 0;
        }
      } else if (!isRunning) {
        isRunning = true;
        animFrameId = requestAnimationFrame(animate);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', debouncedResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (!prefersReducedMotion) {
      if (isFinePointer) {
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.addEventListener('mouseleave', handleMouseLeave);
      }
      window.addEventListener('scroll', handleScroll, { passive: true });
      animFrameId = requestAnimationFrame(animate);
    }

    return () => {
      isRunning = false;
      if (animFrameId) cancelAnimationFrame(animFrameId);
      if (resizeTimeout) window.clearTimeout(resizeTimeout);
      window.removeEventListener('resize', debouncedResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] block bg-transparent"
      style={{
        width: '100vw',
        height: '100vh',
      }}
    />
  );
};
