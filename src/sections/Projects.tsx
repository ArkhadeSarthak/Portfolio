import React, { useState, useMemo, lazy, Suspense, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { PROJECTS } from '../constants/portfolioData';
import type { Project } from '../types';
import { GithubIcon } from '../components/ui/SocialIcons';
import { SectionHeader } from '../components/ui/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { MagneticButton } from '../components/ui/MagneticButton';
import { optimizeImageUrl, buildCloudinarySrcSet } from '../utils/imageUtils';

// Lazy-load modal code only when a user opens a case study
const ProjectModal = lazy(() =>
  import('../components/ui/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

const CATEGORIES = ['All', 'Full Stack', 'Mobile / Flutter', 'AI & ML', 'FastAPI / Cloud'] as const;

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  const handleCloseModal = useCallback(() => setActiveProject(null), []);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeader
          badge="Portfolio Showcase"
          title="Featured Case Studies & Projects"
          subtitle="High-performance software with simple design and reliable cloud services."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.5)] border border-blue-400/40'
                  : 'glass-panel text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <GlassCard className="p-0 overflow-hidden group flex flex-col justify-between h-full border-blue-500/20">
                {/* Image Showcase Container */}
                <div className="relative w-full h-64 overflow-hidden">
                  <img
                    src={optimizeImageUrl(project.image, 800)}
                    srcSet={buildCloudinarySrcSet(project.image, [480, 720, 1024])}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    width={640}
                    height={256}
                    loading="lazy"
                    decoding="async"
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold text-blue-300 bg-slate-950/80 backdrop-blur-md border border-slate-700">
                    {project.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 md:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <div className="text-xs font-mono text-blue-400 font-semibold">{project.subtitle}</div>
                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">{project.description}</p>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono text-slate-300 bg-slate-900 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 cursor-pointer group/btn"
                    >
                      Case Study Details <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </button>

                    <div className="flex items-center gap-2">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <MagneticButton variant="glass" size="sm">
                          <GithubIcon className="w-3.5 h-3.5" /> Code
                        </MagneticButton>
                      </a>
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <MagneticButton variant="primary" size="sm">
                          <ExternalLink className="w-3.5 h-3.5" /> Demo
                        </MagneticButton>
                      </a>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Modal Launcher */}
      {activeProject && (
        <Suspense fallback={null}>
          <ProjectModal project={activeProject} onClose={handleCloseModal} />
        </Suspense>
      )}
    </section>
  );
};
