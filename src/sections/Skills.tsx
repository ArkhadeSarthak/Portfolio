import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Server, Smartphone, Brain, Cloud, Sparkles, CheckCircle2 } from 'lucide-react';
import { SKILL_CATEGORIES } from '../constants/portfolioData';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(SKILL_CATEGORIES[0].id);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-5 h-5" />;
      case 'Server':
        return <Server className="w-5 h-5" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5" />;
      case 'Brain':
        return <Brain className="w-5 h-5" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5" />;
      default:
        return <Sparkles className="w-5 h-5" />;
    }
  };

  const selectedCategory = SKILL_CATEGORIES.find((cat) => cat.id === activeCategory) || SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Technical Mastery"
          title="Skills & Core Capabilities"
          subtitle="A comprehensive breakdown of frameworks, languages, and libraries."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-3 rounded-2xl text-sm font-bold transition-all duration-300 flex items-center gap-2.5 cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-[0_0_25px_rgba(37,99,235,0.5)] border border-blue-400/40'
                    : 'glass-panel text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedCategory.skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <GlassCard className="h-full flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-bold text-white flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-blue-400" /> {skill.name}
                    </h4>
                    <span className="font-mono text-sm font-bold text-blue-400">{skill.level}%</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{skill.description}</p>
                </div>

                {/* Animated Progress Bar (GPU scaleX avoids layout animation) */}
                <div className="w-full h-2 bg-slate-800/80 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    className="h-full w-full origin-left bg-gradient-to-r from-blue-600 via-blue-400 to-cyan-300 rounded-full shadow-[0_0_12px_#3b82f6]"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: skill.level / 100 }}
                    transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
                  />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
