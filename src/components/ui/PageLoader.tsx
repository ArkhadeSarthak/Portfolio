import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  gridX: number;
  gridY: number;
  targetX: number;
  targetY: number;
  currentX: number;
  currentY: number;
  delay: number;
  size: number;
}

export const PageLoader: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    let animationFrameId: number;
    let startTime: number | null = null;
    let particles: Particle[] = [];

    const img = new Image();
    img.src = '/portrait-dots-blue.jpg';

    img.onload = () => {
      // 1. Offscreen sampling of portrait-dots-blue.jpg
      const sampleCanvas = document.createElement('canvas');
      const sampleCtx = sampleCanvas.getContext('2d');

      const sampleWidth = 480;
      const sampleHeight = Math.round((img.height / img.width) * sampleWidth);
      sampleCanvas.width = sampleWidth;
      sampleCanvas.height = sampleHeight;

      if (!sampleCtx) return;
      sampleCtx.drawImage(img, 0, 0, sampleWidth, sampleHeight);

      const imageData = sampleCtx.getImageData(0, 0, sampleWidth, sampleHeight);
      const data = imageData.data;

      // Extract blue dots from light background
      const sampledPoints: { x: number; y: number }[] = [];
      const step = 2; // High-density sampling step for sharp detailed portrait

      for (let y = 0; y < sampleHeight; y += step) {
        for (let x = 0; x < sampleWidth; x += step) {
          const index = (y * sampleWidth + x) * 4;
          const r = data[index];
          const g = data[index + 1];
          const b = data[index + 2];
          const brightness = (r + g + b) / 3;

          // Blue dots on white background:
          // Background pixels are white (brightness > 225).
          // Dot pixels are blue/dark (brightness < 210 or strong blue component)
          if (brightness < 210 || (b > r + 15 && brightness < 235)) {
            // Normalized target position (0 to 1)
            sampledPoints.push({
              x: (x - sampleWidth / 2) / sampleWidth,
              y: (y - sampleHeight / 2) / sampleHeight,
            });
          }
        }
      }

      if (sampledPoints.length === 0) return;

      // 2. Build square grid of initial dots matching sample count
      const numParticles = sampledPoints.length;
      const gridSide = Math.ceil(Math.sqrt(numParticles));

      particles = [];
      for (let i = 0; i < numParticles; i++) {
        const row = Math.floor(i / gridSide);
        const col = i % gridSide;

        // Normalized initial square grid position (-0.375 to 0.375)
        const gridX = (col / (gridSide - 1) - 0.5) * 0.75;
        const gridY = (row / (gridSide - 1) - 0.5) * 0.75;

        const target = sampledPoints[i];

        // Smooth radial wave delay (particles propagate gracefully from center outwards)
        const distFromCenter = Math.sqrt(gridX * gridX + gridY * gridY);
        const delay = Math.min(0.25, distFromCenter * 0.4);

        particles.push({
          gridX,
          gridY,
          targetX: target.x,
          targetY: target.y,
          currentX: gridX,
          currentY: gridY,
          delay,
          size: 0.9 + Math.random() * 0.4,
        });
      }

      setImageLoaded(true);
    };

    // Smooth Quintic Easing for ultra-fluid acceleration & soft deceleration
    const easeInOutQuint = (t: number): number => {
      return t < 0.5 ? 16 * Math.pow(t, 5) : 1 - Math.pow(-2 * t + 2, 5) / 2;
    };

    let hasEnded = false;

    // Render loop
    const render = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000; // in seconds

      const totalDuration = 2.8; // Total loader sequence length in seconds
      const gridHoldDuration = 0.4; // Time spent displaying pure square grid
      const morphDuration = 1.8; // Duration of smooth particle morphing

      // Update loading percentage indicator
      const currentProg = Math.min(100, Math.round((elapsed / totalDuration) * 100));
      setProgress(currentProg);

      const canvas = canvasRef.current;
      if (canvas && particles.length > 0) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const dpr = window.devicePixelRatio || 1;
          const rect = canvas.getBoundingClientRect();

          if (canvas.width !== rect.width * dpr || canvas.height !== rect.height * dpr) {
            canvas.width = rect.width * dpr;
            canvas.height = rect.height * dpr;
          }

          ctx.save();
          ctx.scale(dpr, dpr);
          ctx.clearRect(0, 0, rect.width, rect.height);

          // Background styling
          ctx.fillStyle = '#070a12';
          ctx.fillRect(0, 0, rect.width, rect.height);

          const minDim = Math.min(rect.width, rect.height);
          const scale = minDim * 0.85;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2 - 15;

          // Morph calculation factor (0 to 1)
          let morphProgress = 0;
          if (elapsed > gridHoldDuration) {
            morphProgress = Math.min(1, (elapsed - gridHoldDuration) / morphDuration);
          }

          ctx.fillStyle = '#ffffff';

          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];

            // Calculate staggered particle progress with safe bounds
            const rawProgress = (morphProgress - p.delay) / (1 - p.delay || 1);
            const clampedProgress = Math.max(0, Math.min(1, rawProgress));
            const eased = easeInOutQuint(clampedProgress);

            // Smooth direct interpolation from grid to target portrait positions
            p.currentX = p.gridX + (p.targetX - p.gridX) * eased;
            p.currentY = p.gridY + (p.targetY - p.gridY) * eased;

            const screenX = centerX + p.currentX * scale;
            const screenY = centerY + p.currentY * scale;

            ctx.beginPath();
            ctx.arc(screenX, screenY, p.size, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        }
      }

      if (elapsed < totalDuration) {
        animationFrameId = requestAnimationFrame(render);
      } else if (!hasEnded) {
        hasEnded = true;
        setTimeout(() => setLoading(false), 200);
      }
    };

    if (imageLoaded) {
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [imageLoaded]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070a12] text-white selection:bg-none"
        >
          {/* Canvas display area */}
          <div className="relative w-full h-full max-w-4xl max-h-[80vh] flex items-center justify-center">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Loader Bottom Control Bar */}
          <div className="absolute bottom-10 z-10 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-blue-500 animate-ping" />
              <span className="font-mono text-xs tracking-widest uppercase text-slate-400">
                {progress < 25
                  ? 'Initializing Dot Matrix...'
                  : progress < 85
                  ? 'Morphing Particle Structure...'
                  : 'Portrait Formed'}
              </span>
            </div>

            <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-white transition-all duration-150 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center gap-8 mt-1">
              <span className="font-mono text-sm text-slate-300 font-bold">{progress}%</span>
              <button
                onClick={() => setLoading(false)}
                className="text-xs uppercase tracking-widest text-slate-500 hover:text-white transition-colors cursor-pointer"
              >
                Skip Intro
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

