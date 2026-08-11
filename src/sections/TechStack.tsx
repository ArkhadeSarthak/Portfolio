import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TECH_STACK } from '../constants/portfolioData';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Marquee } from '../components/ui/Marquee';
import { GlassCard } from '../components/ui/GlassCard';

export const TechStack: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const categories = ['All', 'Frontend', 'Mobile', 'Backend', 'AI', 'Database', 'Tools'];

  const filteredTech = selectedFilter === 'All'
    ? TECH_STACK
    : TECH_STACK.filter((t) => t.category.toLowerCase().includes(selectedFilter.toLowerCase()));

  const marqueeGroup1 = TECH_STACK.slice(0, 12);
  const marqueeGroup2 = TECH_STACK.slice(12);

  return (
    <section id="techstack" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Ecosystem & Tools"
          title="Battle-Tested Technology Stack"
          subtitle="Modern frameworks, AI models, cloud infrastructures, and databases powering high-scale applications."
        />

        {/* Dual Direction Marquees */}
        <div className="space-y-4 mb-16">
          <Marquee items={marqueeGroup1} direction="left" speed={30} />
          <Marquee items={marqueeGroup2} direction="right" speed={35} />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
                  : 'glass-panel text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech Icon Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filteredTech.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.03 }}
            >
              <GlassCard className="p-4 flex flex-col items-center justify-center text-center space-y-2 group hover:border-blue-500/50">
                <div
                  className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center font-bold text-lg shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-300"
                  style={{ color: tech.color }}
                >
                  {tech.name.charAt(0)}
                </div>
                <div className="text-sm font-bold text-white truncate max-w-full">{tech.name}</div>
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">{tech.category}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
