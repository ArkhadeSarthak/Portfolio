import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Brain, Layout, Server, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../constants/portfolioData';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { MagneticButton } from '../components/ui/MagneticButton';

interface ServicesProps {
  onNavigate: (sectionId: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onNavigate }) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone':
        return <Smartphone className="w-7 h-7 text-blue-400" />;
      case 'Brain':
        return <Brain className="w-7 h-7 text-cyan-400" />;
      case 'Layout':
        return <Layout className="w-7 h-7 text-indigo-400" />;
      case 'Server':
        return <Server className="w-7 h-7 text-blue-500" />;
      default:
        return <Layout className="w-7 h-7 text-blue-400" />;
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Solutions & Services"
          title="Custom Software Engineering Offerings"
          subtitle="Specialized development services tailored for hyper-growth startups, scale-ups, and enterprise digital transformations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <GlassCard className="p-8 h-full flex flex-col justify-between space-y-6 border-blue-500/20">
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.2)]">
                    {getServiceIcon(service.icon)}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                    <div className="text-xs font-mono font-semibold text-blue-400 mt-1">{service.tagline}</div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">{service.description}</p>

                  <div className="pt-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                      Key Deliverables
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800">
                  <MagneticButton variant="primary" size="md" className="w-full" onClick={() => onNavigate('contact')}>
                    Request a Proposal <ArrowRight className="w-4 h-4" />
                  </MagneticButton>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
