import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedShape: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null!);
  const wireRef = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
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
        <icosahedronGeometry args={[1.2, 3]} />
        <MeshDistortMaterial
          color="#2563eb"
          roughness={0.2}
          metalness={0.8}
          distort={0.4}
          speed={2}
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
        <torusGeometry args={[2.2, 0.02, 16, 100]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.6} />
      </mesh>
    </group>
  );
};

const StarField: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null!);

  const particleCount = 400;
  const positions = React.useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#93c5fd" size={0.05} sizeAttenuation={true} depthWrite={false} />
    </Points>
  );
};

export const HeroOrb: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[400px] cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#60a5fa" />
        <pointLight position={[-10, -10, -5]} intensity={1} color="#2563eb" />

        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <AnimatedShape />
        </Float>

        <StarField />

        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
      </Canvas>
    </div>
  );
};
