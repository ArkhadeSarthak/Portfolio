import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { FileText, Send, Sparkles, Mail, ArrowDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../components/ui/SocialIcons';
import { PERSONAL_INFO } from '../constants/portfolioData';
import { MagneticButton } from '../components/ui/MagneticButton';

// Code-split Three.js / R3F / Drei out of the critical initial bundle
const HeroOrb = lazy(() => import('../components/3d/HeroOrb'));

const HeroOrbFallback: React.FC = () => (
  <div
    aria-hidden="true"
    className="w-full h-full min-h-[400px] flex items-center justify-center relative"
  >
    <div
      className="w-52 h-52 sm:w-64 sm:h-64 rounded-full relative"
      style={{
        background:
          'radial-gradient(circle at 35% 35%, #60a5fa 0%, #2563eb 45%, #1e3a8a 80%, rgba(15,23,42,0) 100%)',
        boxShadow: '0 0 80px rgba(37, 99, 235, 0.45)',
      }}
    >
      <div className="absolute -inset-6 rounded-full border border-blue-400/30 animate-pulse" />
      <div
        className="absolute -inset-12 rounded-full border border-blue-500/25"
        style={{ transform: 'rotateX(65deg)' }}
      />
    </div>
  </div>
);

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(PERSONAL_INFO.typewriterTitles[0].slice(0, 2));
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect with full timer cleanup on unmount
  useEffect(() => {
    const fullText = PERSONAL_INFO.typewriterTitles[currentTitleIndex];
    const typingSpeed = isDeleting ? 40 : 80;
    let holdTimeout: number | undefined;

    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        const nextText = fullText.substring(0, displayedText.length + 1);
        setDisplayedText(nextText);
        if (nextText === fullText) {
          holdTimeout = window.setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        const nextText = fullText.substring(0, displayedText.length - 1);
        setDisplayedText(nextText);
        if (nextText === '') {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % PERSONAL_INFO.typewriterTitles.length);
        }
      }
    }, typingSpeed);

    return () => {
      window.clearTimeout(timeout);
      if (holdTimeout !== undefined) window.clearTimeout(holdTimeout);
    };
  }, [displayedText, isDeleting, currentTitleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Animated Aurora Glows (radial gradients avoid heavy blur filter cost) */}
      <div
        aria-hidden="true"
        className="absolute top-12 -left-24 w-[560px] h-[560px] rounded-full animate-aurora-1 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(37, 99, 235, 0.06) 40%, rgba(37, 99, 235, 0) 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-16 w-[680px] h-[680px] rounded-full animate-aurora-2 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(96, 165, 250, 0.16) 0%, rgba(96, 165, 250, 0.04) 40%, rgba(96, 165, 250, 0) 70%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full animate-aurora-3 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(79, 70, 229, 0.12) 0%, rgba(79, 70, 229, 0.03) 40%, rgba(79, 70, 229, 0) 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-blue-500/30 text-xs font-semibold text-blue-300"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-ping" />
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            {PERSONAL_INFO.availability}
          </motion.div>

          {/* Main Heading — starts visible (opacity: 1) so LCP paints immediately */}
          <motion.div
            initial={{ opacity: 1, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="space-y-2"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-none">
              I'm <br />
              <span className="text-gradient">Sarthak</span> Arkhade
            </h1>

            {/* Typewriter Rotating Title */}
            <div className="h-12 flex items-center text-xl sm:text-2xl font-mono text-blue-400 font-semibold pt-2">
              <span>{displayedText}</span>
              <span className="w-0.5 h-6 bg-blue-400 ml-1 animate-pulse" />
            </div>
          </motion.div>

          {/* Subtitle / Bio — starts visible (opacity: 1) so LCP text is never delayed */}
          <motion.p
            initial={{ opacity: 1, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed"
          >
            {PERSONAL_INFO.bio}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 1, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <MagneticButton variant="primary" size="lg" onClick={() => onNavigate('projects')}>
              <Sparkles className="w-4 h-4" /> View Projects
            </MagneticButton>

            <a href={PERSONAL_INFO.resumeUrl} download>
              <MagneticButton variant="glass" size="lg">
                <FileText className="w-4 h-4" /> Resume
              </MagneticButton>
            </a>

            <MagneticButton variant="outline" size="lg" onClick={() => onNavigate('contact')}>
              <Send className="w-4 h-4" /> Contact Me
            </MagneticButton>
          </motion.div>

          {/* Social Icons Bar */}
          <motion.div
            initial={{ opacity: 1, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="flex items-center gap-4 pt-4 text-slate-400 border-t border-slate-800/80 max-w-md"
          >
            <span className="text-xs uppercase tracking-widest font-semibold text-slate-500">Connect</span>
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glass-panel hover:text-white hover:border-blue-500/50 transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glass-panel hover:text-white hover:border-blue-500/50 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl glass-panel hover:text-white hover:border-blue-500/50 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2.5 rounded-xl glass-panel hover:text-white hover:border-blue-500/50 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Lazy-loaded 3D Interactive Hero Orb Canvas */}
        <div className="lg:col-span-5 h-[420px] lg:h-[540px] relative rounded-3xl overflow-hidden glass-panel border-blue-500/20 p-2 shadow-[0_0_50px_rgba(37,99,235,0.2)]">
          <Suspense fallback={<HeroOrbFallback />}>
            <HeroOrb />
          </Suspense>
          {/* Subtle floating overlay badge */}
          <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel backdrop-blur-xl border-white/10 flex items-center justify-between text-xs text-slate-300 pointer-events-none">
            <span className="font-mono">Creative Developer</span>
            <span className="text-blue-400 font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Learning • Building • Growing
            </span>
          </div>
        </div>
      </div>

      {/* Mouse Scroll Down Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 text-xs font-semibold cursor-pointer"
        onClick={() => onNavigate('about')}
      >
        <span>Scroll Down</span>
        <ArrowDown className="w-4 h-4 text-blue-400" />
      </motion.div>
    </section>
  );
};
