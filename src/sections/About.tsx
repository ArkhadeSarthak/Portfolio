import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Target, BookOpen, Award, Code } from 'lucide-react';
import { PERSONAL_INFO, STATISTICS } from '../constants/portfolioData';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

export const About: React.FC = () => {
  const [counts, setCounts] = useState(STATISTICS.map(() => 0));

  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;

    const timer = setInterval(() => {
      setCounts((prevCounts) =>
        prevCounts.map((count, index) => {
          const target = STATISTICS[index].value;
          const increment = Math.ceil(target / steps);
          if (count + increment >= target) {
            return target;
          }
          return count + increment;
        })
      );
    }, intervalTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="About Me"
          title="Crafting Digital Experiences That Matter"
          subtitle="Combining technical precision with creative vision to solve complex software engineering challenges."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Professional Photo Placeholder & Card */}
          <div className="lg:col-span-5 relative">
            <GlassCard className="p-4 border-blue-500/20 shadow-[0_0_50px_rgba(37,99,235,0.15)]">
              <div className="relative w-full h-[400px] sm:h-[480px] rounded-xl overflow-hidden group">
                <img
                  src="https://res.cloudinary.com/diygyxttl/image/upload/v1786078576/Media_uurdls.jpg"
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border-white/10 backdrop-blur-xl">
                  <div className="text-base font-bold text-white flex items-center justify-between">
                    <span>{PERSONAL_INFO.name}</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <div className="text-xs text-blue-400 font-semibold">{PERSONAL_INFO.role}</div>
                  <div className="text-xs text-slate-400 mt-1">{PERSONAL_INFO.location}</div>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Right: Story & Objectives */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-blue-400" /> My Story
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">{PERSONAL_INFO.story}</p>
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Target className="w-6 h-6 text-blue-400" /> Career Objective
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">{PERSONAL_INFO.careerObjective}</p>
            </div>

            {/* Core Values Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl glass-panel flex items-start gap-3">
                <Code className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-white">Clean & Modular Code</div>
                  <p className="text-xs text-slate-400 mt-0.5">Strict adherence to design patterns & unit tests.</p>
                </div>
              </div>
              <div className="p-4 rounded-xl glass-panel flex items-start gap-3">
                <Award className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-white">Awwwards-Level Design</div>
                  <p className="text-xs text-slate-400 mt-0.5">Fluid motion graphics and high frame-rate WebGL.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Statistics Counter Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {STATISTICS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="text-center p-6 border-blue-500/10">
                <div className="text-3xl sm:text-4xl font-extrabold text-gradient mb-2 font-mono">
                  {stat.prefix}
                  {counts[i]}
                  {stat.suffix}
                </div>
                <div className="text-sm font-bold text-white mb-1">{stat.label}</div>
                <div className="text-xs text-slate-400">{stat.description}</div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
