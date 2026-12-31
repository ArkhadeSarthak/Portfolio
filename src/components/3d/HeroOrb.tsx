import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedShape: React.FC<{ detail: number; animate: boolean }> = ({ detail, animate }) => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const wireRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (!animate) return;
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.3;
    }
    if (wireRef.current) {
      wireRef.current.rotation.x -= delta * 0.15;
      wireRef.current.rotation.y -= delta * 0.25;
    }
  });

  return (
    <group scale={1.8}>
      {/* Outer Distorted Glowing Core */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.2, detail]} />
        <MeshDistortMaterial
          color="#2563eb"
          roughness={0.2}
          metalness={0.8}
          distort={animate ? 0.4 : 0.2}
          speed={animate ? 2 : 0}
          emissive="#1d4ed8"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Outer Wireframe Cage */}
      <mesh ref={wireRef}>
        <icosahedronGeometry args={[1.55, 1]} />
        <meshBasicMaterial color="#60a5fa" wireframe transparent opacity={0.35} />
      </mesh>

      {/* Orbiting Ring */}
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.2, 0.02, 16, 80]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.6} />
      </mesh>
    </group>
  );
};

const StarField: React.FC<{ count: number; animate: boolean }> = ({ count, animate }) => {
  const pointsRef = useRef<THREE.Points>(null!);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, [count]);

  useFrame((_, delta) => {
    if (animate && pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#93c5fd" size={0.05} sizeAttenuation depthWrite={false} />
    </Points>
  );
};

export const HeroOrb: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabActive, setIsTabActive] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);

    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);

    const onVisibility = () => setIsTabActive(!document.hidden);
    document.addEventListener('visibilitychange', onVisibility);

    let observer: IntersectionObserver | null = null;
    if (containerRef.current) {
      observer = new IntersectionObserver(
        ([entry]) => setIsVisible(entry.isIntersecting),
        { rootMargin: '100px' }
      );
      observer.observe(containerRef.current);
    }

    return () => {
      mq.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibility);
      observer?.disconnect();
    };
  }, []);

  const shouldAnimate = isVisible && isTabActive && !reducedMotion;

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] cursor-grab active:cursor-grabbing">
      <Canvas
        dpr={[1, isMobile ? 1.25 : 1.5]}
        frameloop={shouldAnimate ? 'always' : 'demand'}
        gl={{ antialias: !isMobile, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 6], fov: 45 }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#60a5fa" />
        <pointLight position={[-10, -10, -5]} intensity={1} color="#2563eb" />

        <Float
          speed={shouldAnimate ? 2 : 0}
          rotationIntensity={shouldAnimate ? 0.5 : 0}
          floatIntensity={shouldAnimate ? 1 : 0}
        >
          <AnimatedShape detail={isMobile ? 2 : 3} animate={shouldAnimate} />
        </Float>

        <StarField count={isMobile ? 200 : 380} animate={shouldAnimate} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={shouldAnimate}
          autoRotateSpeed={1.2}
        />
      </Canvas>
    </div>
  );
};

export default HeroOrb;
