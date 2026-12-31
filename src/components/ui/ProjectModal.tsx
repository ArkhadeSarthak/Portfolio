import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Layers, Cpu, CheckCircle2, ShieldAlert, Sparkles, Video } from 'lucide-react';
import { GithubIcon } from './SocialIcons';
import type { Project } from '../../types';
import { MagneticButton } from './MagneticButton';
import { optimizeImageUrl, buildCloudinarySrcSet } from '../../utils/imageUtils';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'challenges'>('overview');

  // Lock body scroll & handle Escape key when modal is active
  useEffect(() => {
    if (!project) return;

    // Save previous overflow style
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        data-lenis-prevent
        className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-6 overflow-hidden"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl"
          onClick={onClose}
        />

        {/* Modal Window */}
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[85vh] bg-slate-900/95 border border-slate-700/60 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col z-10 glass-panel"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/80 shrink-0">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold text-blue-400 bg-blue-500/10 border border-blue-500/20">
                {project.category}
              </span>
              <h3 className="text-lg font-bold text-white truncate max-w-md">{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content with Native Smooth Scroll & Lenis Bypass */}
          <div
            data-lenis-prevent
            className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 overscroll-contain"
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {/* Banner Image */}
            <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden group border border-slate-700/50">
              <img
                src={optimizeImageUrl(project.image, 1024)}
                srcSet={buildCloudinarySrcSet(project.image, [640, 960, 1280])}
                sizes="(max-width: 1024px) 100vw, 896px"
                width={896}
                height={320}
                decoding="async"
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white">{project.title}</h2>
                  <p className="text-sm text-slate-300 font-medium">{project.subtitle}</p>
                </div>
                <div className="flex gap-3">
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    <MagneticButton variant="primary" size="sm">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </MagneticButton>
                  </a>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <MagneticButton variant="glass" size="sm">
                      <GithubIcon className="w-4 h-4" /> Code
                    </MagneticButton>
                  </a>
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex gap-2 border-b border-slate-800 pb-2">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 ${
                  activeTab === 'overview'
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-4 h-4" /> Overview & Features
              </button>
              {project.architecture && (
                <button
                  onClick={() => setActiveTab('architecture')}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 ${
                    activeTab === 'architecture'
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Layers className="w-4 h-4" /> Architecture
                </button>
              )}
              {project.challenges && (
                <button
                  onClick={() => setActiveTab('challenges')}
                  className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 ${
                    activeTab === 'challenges'
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <ShieldAlert className="w-4 h-4" /> Challenges & Learnings
                </button>
              )}
            </div>

            {/* Tab Panes */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <p className="text-slate-300 leading-relaxed text-base">{project.longDescription}</p>

                {/* Tech Stack Pills */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full text-xs font-mono text-blue-300 bg-slate-800/80 border border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Features */}
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Key Highlights & Features
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {project.features.map((feat, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-800/40 border border-slate-800"
                      >
                        <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-200">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Video Demo Container */}
                <div className="p-6 rounded-2xl bg-slate-950/80 border border-slate-800 text-center space-y-2">
                  <Video className="w-8 h-8 text-blue-400 mx-auto opacity-80" />
                  <div className="text-sm font-semibold text-slate-200">Interactive Walkthrough Demo</div>
                  <p className="text-xs text-slate-400">
                    High-resolution video demo stream container connected to production sandbox.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'architecture' && project.architecture && (
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">System Architecture</h4>
                <div className="space-y-3">
                  {project.architecture.map((item, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 flex items-center gap-3"
                    >
                      <Cpu className="w-5 h-5 text-cyan-400 shrink-0" />
                      <span className="text-sm text-slate-200 font-mono">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'challenges' && project.challenges && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                    Technical Challenges
                  </h4>
                  <div className="space-y-2">
                    {project.challenges.map((c, i) => (
                      <div key={i} className="p-3 rounded-xl bg-red-950/20 border border-red-900/30 text-sm text-slate-300">
                        ⚡ {c}
                      </div>
                    ))}
                  </div>
                </div>

                {project.learnings && (
                  <div>
                    <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3">
                      Key Takeaways & Engineering Insights
                    </h4>
                    <div className="space-y-2">
                      {project.learnings.map((l, i) => (
                        <div key={i} className="p-3 rounded-xl bg-blue-950/20 border border-blue-900/30 text-sm text-slate-300">
                          💡 {l}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
