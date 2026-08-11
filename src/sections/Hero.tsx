import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Send, Sparkles, Mail, ArrowDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from '../components/ui/SocialIcons';
import { PERSONAL_INFO } from '../constants/portfolioData';
import { HeroOrb } from '../components/3d/HeroOrb';
import { MagneticButton } from '../components/ui/MagneticButton';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter effect for rotating titles
  useEffect(() => {
    const fullText = PERSONAL_INFO.typewriterTitles[currentTitleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
        if (displayedText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
        if (displayedText === '') {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % PERSONAL_INFO.typewriterTitles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentTitleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Animated Aurora Blobs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-blue-600/20 blur-[130px] animate-aurora-1 pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] rounded-full bg-blue-400/15 blur-[150px] animate-aurora-2 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-indigo-600/10 blur-[120px] animate-aurora-3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 space-y-6 text-left">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-blue-500/30 text-xs font-semibold text-blue-300"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-ping" />
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            {PERSONAL_INFO.availability}
          </motion.div>

          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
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

          {/* Subtitle / Bio */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed"
          >
            {PERSONAL_INFO.bio}
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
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
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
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

        {/* Right Column: 3D Interactive Hero Orb Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 h-[420px] lg:h-[540px] relative rounded-3xl overflow-hidden glass-panel border-blue-500/20 p-2 shadow-[0_0_50px_rgba(37,99,235,0.2)]"
        >
          <HeroOrb />
          {/* Subtle floating overlay badge */}
          <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel backdrop-blur-2xl border-white/10 flex items-center justify-between text-xs text-slate-300">
            <span className="font-mono">Creative Developer</span>
            <span className="text-blue-400 font-semibold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Learning • Building • Growing
            </span>
          </div>
        </motion.div>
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
