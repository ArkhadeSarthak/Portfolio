import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, Star } from 'lucide-react';
import { ACHIEVEMENTS } from '../constants/portfolioData';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

export const Achievements: React.FC = () => {
  const getBadgeIcon = (badge: string) => {
    switch (badge) {
      case 'Trophy':
        return <Trophy className="w-8 h-8 text-amber-400" />;
      case 'Award':
        return <Award className="w-8 h-8 text-blue-400" />;
      case 'Star':
        return <Star className="w-8 h-8 text-cyan-400" />;
      default:
        return <Trophy className="w-8 h-8 text-amber-400" />;
    }
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Honors & Recognition"
          title="Engineering Achievements"
          subtitle="Notable hackathon victories, design awards, and industry honors received."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <GlassCard className="p-8 h-full text-center space-y-4 flex flex-col items-center justify-between border-amber-500/20">
                <div className="space-y-4 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shadow-[0_0_25px_rgba(245,158,11,0.2)]">
                    {getBadgeIcon(item.badge)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.title}</h3>
                    <div className="text-xs font-semibold text-blue-400 mt-1">{item.organization}</div>
                    <div className="text-xs font-mono text-slate-400 mt-0.5">{item.date}</div>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.description}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
