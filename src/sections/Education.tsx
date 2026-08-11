import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, Award, BookOpen } from 'lucide-react';
import { EDUCATION } from '../constants/portfolioData';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Academic Background"
          title="Education & Honors"
          subtitle="Strong academic foundation in computer applications theory, algorithms, and artificial intelligence."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="p-8 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="p-3 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-blue-300 bg-slate-800 border border-slate-700">
                      {edu.grade}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">{edu.degree}</h3>
                    <div className="text-sm font-semibold text-blue-400 mt-1">{edu.institution}</div>
                    <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
                      <span className="flex items-center gap-1 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" /> {edu.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-blue-400" /> {edu.location}
                      </span>
                    </div>
                  </div>

                  {/* Coursework */}
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-blue-400" /> Key Coursework
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.courses.map((course, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg text-xs font-mono text-slate-300 bg-slate-900 border border-slate-800">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Highlights */}
                <div className="pt-4 border-t border-slate-800">
                  <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-blue-400" /> Honors & Distinction
                  </div>
                  <ul className="space-y-1.5">
                    {edu.highlights.map((h, idx) => (
                      <li key={idx} className="text-xs text-slate-300 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
