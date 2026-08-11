import React from 'react';
import { motion } from 'framer-motion';
import { Search, Layers, Code, Rocket, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../constants/portfolioData';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

export const Process: React.FC = () => {
  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search':
        return <Search className="w-6 h-6 text-blue-400" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-cyan-400" />;
      case 'Code':
        return <Code className="w-6 h-6 text-indigo-400" />;
      case 'Rocket':
        return <Rocket className="w-6 h-6 text-emerald-400" />;
      default:
        return <Code className="w-6 h-6 text-blue-400" />;
    }
  };

  return (
    <section id="process" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Methodology"
          title="Development Process"
          subtitle="A predictable, battle-tested software engineering workflow that ensures speed, quality, and scalablity."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.stepNumber}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="p-6 h-full flex flex-col justify-between space-y-4 border-blue-500/20">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black font-mono text-gradient opacity-60">
                      {step.stepNumber}
                    </span>
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                      {getStepIcon(step.icon)}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">{step.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed mt-2">{step.description}</p>
                  </div>

                  <div className="pt-2 border-t border-slate-800 space-y-1.5">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
