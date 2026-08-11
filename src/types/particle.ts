export interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  baseOpacity: number;
  color: string;
  depth: number; // 0.15 for background, 0.35 for middle, 0.60 for foreground
  speed: number;
  pulsePhase: number;
  pulseSpeed: number;
}

export interface MouseState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  isActive: boolean;
}

export interface ScrollState {
  scrollY: number;
  velocity: number;
  direction: number; // 1 for down, -1 for up, 0 for static
}
