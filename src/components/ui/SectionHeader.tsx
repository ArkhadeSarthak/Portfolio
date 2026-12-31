import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  badge: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = React.memo(
  ({ badge, title, subtitle, centered = true }) => {
    const words = title.split(' ');
    const lastIndex = words.length - 1;

    return (
      <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-4 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
        >
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          {badge}
        </motion.div>

        {/* Main Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4"
        >
          {words.map((word, i) => {
            const isHighlighted = i === 0 || i === lastIndex;
            return (
              <span key={i} className={isHighlighted ? 'text-gradient' : ''}>
                {word}{' '}
              </span>
            );
          })}
        </motion.h2>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-400 max-w-2xl text-base md:text-lg leading-relaxed mx-auto"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    );
  }
);

SectionHeader.displayName = 'SectionHeader';
