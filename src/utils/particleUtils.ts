import type { Particle } from '../types/particle';

// Premium color palette with high luminance hex values
const COLORS = [
  '#60A5FA', // Bright Sky Blue
  '#38BDF8', // Vibrant Cyan
  '#A855F7', // Vibrant Purple
  '#FFFFFF', // Crisp Pure White
  '#818CF8', // Light Indigo
  '#F43F5E', // Vivid Pink
];

/**
 * Determines responsive particle count based on viewport width
 */
export function getResponsiveParticleCount(width: number): number {
  if (width < 640) return 50; // Mobile
  if (width < 1024) return 95; // Tablet
  return 160; // Desktop
}

/**
 * Generates an array of randomized particle objects
 */
export function createParticlePool(width: number, height: number): Particle[] {
  const count = getResponsiveParticleCount(width);
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;

    // Sizes: 85% small particles (1.2 - 2.8px), 15% medium glowing accents (2.8 - 4.2px)
    const size = Math.random() < 0.85 ? 1.2 + Math.random() * 1.6 : 2.8 + Math.random() * 1.4;

    // Opacity: 0.45 - 0.95
    const opacity = 0.45 + Math.random() * 0.5;

    // Depth layers: 50% Layer 1 (0.15x), 35% Layer 2 (0.35x), 15% Layer 3 (0.60x)
    const depthRoll = Math.random();
    const depth = depthRoll < 0.5 ? 0.15 : depthRoll < 0.85 ? 0.35 : 0.6;

    // Speed: subtle floating 0.2 - 0.6
    const speed = (0.2 + Math.random() * 0.4) * (depth / 0.35);

    // Color assignment: mostly Blue/Cyan/Purple, < 12% Pink
    const colorRoll = Math.random();
    let color: string;
    if (colorRoll < 0.38) color = COLORS[0]; // Blue (#3B82F6)
    else if (colorRoll < 0.68) color = COLORS[1]; // Cyan (#06B6D4)
    else if (colorRoll < 0.84) color = COLORS[2]; // Purple (#8B5CF6)
    else if (colorRoll < 0.92) color = COLORS[3]; // Indigo (#6366F1)
    else color = COLORS[4]; // Pink (#EC4899)

    // Direction vector
    const angle = Math.random() * Math.PI * 2;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed;

    particles.push({
      x,
      y,
      baseX: x,
      baseY: y,
      vx,
      vy,
      size,
      opacity,
      baseOpacity: opacity,
      color,
      depth,
      speed,
      pulsePhase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.015 + Math.random() * 0.025,
    });
  }

  return particles;
}
