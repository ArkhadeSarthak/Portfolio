import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/SectionHeader';
import { Terminal } from './Terminal';

export const TerminalSection: React.FC = () => {
  return (
    <section id="terminal" className="relative py-24 md:py-32 px-6 overflow-hidden">
      {/* Background Ambient Glow Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-r from-blue-600/10 via-cyan-500/10 to-indigo-600/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        <SectionHeader
          title="Interactive Terminal"
          subtitle="Explore my portfolio, skills, projects, and history through a developer CLI experience."
          badge="CLI Mode"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mt-12"
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
};
