import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award } from 'lucide-react';
import { EXPERIENCES } from '../constants/portfolioData';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Career Journey"
          title="Professional Experience"
          subtitle="A track record of engineering leadership, scalable backend architectures, and high-impact mobile solutions."
        />

        {/* Timeline Container */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-8 space-y-12 pl-6 md:pl-10">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative"
            >
              {/* Timeline Dot Indicator */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-6 h-6 rounded-full bg-slate-950 border-2 border-blue-500 flex items-center justify-center shadow-[0_0_15px_#3b82f6]">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
              </div>

              <GlassCard className="p-6 md:p-8 space-y-6">
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-blue-400" /> {exp.role}
                    </h3>
                    <div className="text-base font-semibold text-blue-300 mt-1">{exp.company}</div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-panel font-mono">
                      <Calendar className="w-3.5 h-3.5 text-blue-400" /> {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full glass-panel">
                      <MapPin className="w-3.5 h-3.5 text-blue-400" /> {exp.location}
                    </span>
                  </div>
                </div>

                {/* Description bullet points */}
                <ul className="space-y-2.5">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>

                {/* Achievements */}
                {exp.achievements.length > 0 && (
                  <div className="pt-2 border-t border-slate-800/80">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-blue-400" /> Key Milestones
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.achievements.map((ach, idx) => (
                        <span key={idx} className="text-xs text-blue-300 bg-blue-950/40 border border-blue-800/50 px-3 py-1 rounded-lg">
                          🏆 {ach}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.skills.map((skill, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-full text-xs font-mono text-slate-300 bg-slate-800/80 border border-slate-700">
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
