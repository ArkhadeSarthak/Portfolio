import React from 'react';
import { AuroraBackground } from './AuroraBackground';
import { ParticleCanvas } from './ParticleCanvas';

export const InteractiveBackground: React.FC = () => {
  return (
    <>
      <AuroraBackground />
      <ParticleCanvas />
    </>
  );
};
