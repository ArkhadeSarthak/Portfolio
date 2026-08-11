import { useState, useEffect, useRef } from 'react';
import type { ScrollState } from '../types/particle';

export function useScrollVelocity(): ScrollState {
  const [scrollState, setScrollState] = useState<ScrollState>({
    scrollY: 0,
    velocity: 0,
    direction: 0,
  });

  const lastScrollY = useRef(0);
  const lastTime = useRef(performance.now());
  const velocityRef = useRef(0);
  const animFrameId = useRef<number | null>(null);

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentTime = performance.now();
      const deltaTime = Math.max(1, currentTime - lastTime.current);

      const deltaY = currentScrollY - lastScrollY.current;
      const rawVelocity = (deltaY / deltaTime) * 16.6; // normalized to 60fps frame rate

      lastScrollY.current = currentScrollY;
      lastTime.current = currentTime;

      // Smoothed velocity accumulation
      velocityRef.current = velocityRef.current * 0.4 + rawVelocity * 0.6;

      const direction = deltaY > 0 ? 1 : deltaY < 0 ? -1 : 0;

      setScrollState({
        scrollY: currentScrollY,
        velocity: velocityRef.current,
        direction,
      });
    };

    // Smoothly decay velocity when scrolling stops
    const updateDecay = () => {
      if (Math.abs(velocityRef.current) > 0.01) {
        velocityRef.current *= 0.88; // Damping factor
        setScrollState((prev) => ({
          ...prev,
          velocity: velocityRef.current,
        }));
      } else if (velocityRef.current !== 0) {
        velocityRef.current = 0;
        setScrollState((prev) => ({
          ...prev,
          velocity: 0,
          direction: 0,
        }));
      }
      animFrameId.current = requestAnimationFrame(updateDecay);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    animFrameId.current = requestAnimationFrame(updateDecay);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, []);

  return scrollState;
}
