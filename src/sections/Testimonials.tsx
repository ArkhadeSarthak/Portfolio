import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../constants/portfolioData';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Social Proof"
          title="Client & Peer Endorsements"
          subtitle="Feedback from engineering leaders, product directors, and startup founders."
        />

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <GlassCard className="p-8 md:p-12 text-center space-y-6 relative border-blue-500/30 shadow-[0_0_40px_rgba(37,99,235,0.15)]">
                <Quote className="w-12 h-12 text-blue-500/20 mx-auto" />

                {/* Rating Stars */}
                <div className="flex justify-center gap-1">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-base md:text-xl text-slate-200 leading-relaxed italic max-w-3xl mx-auto">
                  "{current.content}"
                </p>

                {/* User Info */}
                <div className="flex flex-col items-center gap-2 pt-4 border-t border-slate-800">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-blue-500 shadow-[0_0_15px_#3b82f6]"
                  />
                  <div>
                    <h4 className="text-base font-bold text-white">{current.name}</h4>
                    <div className="text-xs text-blue-400 font-semibold">
                      {current.role} at {current.company}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Arrows */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full glass-panel text-slate-300 hover:text-white hover:border-blue-500/50 cursor-pointer"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-3 h-3 rounded-full transition-all cursor-pointer ${
                    currentIndex === i ? 'bg-blue-400 w-8 shadow-[0_0_10px_#60a5fa]' : 'bg-slate-700'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="p-3 rounded-full glass-panel text-slate-300 hover:text-white hover:border-blue-500/50 cursor-pointer"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
