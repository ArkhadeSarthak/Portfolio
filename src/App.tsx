import React, { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { CustomCursor } from './components/ui/CustomCursor';
import { InteractiveBackground } from './components/background/InteractiveBackground';
import { useLenis } from './hooks/useLenis';
import { Hero } from './sections/Hero';

// Code-split below-the-fold sections to shrink initial JS bundle and improve LCP/TBT
const About = lazy(() => import('./sections/About').then((m) => ({ default: m.About })));
const Skills = lazy(() => import('./sections/Skills').then((m) => ({ default: m.Skills })));
const TechStack = lazy(() => import('./sections/TechStack').then((m) => ({ default: m.TechStack })));
const Experience = lazy(() => import('./sections/Experience').then((m) => ({ default: m.Experience })));
const Education = lazy(() => import('./sections/Education').then((m) => ({ default: m.Education })));
const Projects = lazy(() => import('./sections/Projects').then((m) => ({ default: m.Projects })));
const OpenSource = lazy(() => import('./sections/OpenSource').then((m) => ({ default: m.OpenSource })));
const TerminalSection = lazy(() =>
  import('./components/terminal/TerminalSection').then((m) => ({ default: m.TerminalSection }))
);
const Contact = lazy(() => import('./sections/Contact').then((m) => ({ default: m.Contact })));
const Footer = lazy(() => import('./components/layout/Footer').then((m) => ({ default: m.Footer })));

const SectionPlaceholder: React.FC<{ id: string; className?: string }> = ({ id, className = 'min-h-[420px]' }) => (
  <section id={id} aria-hidden="true" className={className} />
);

export const App: React.FC = () => {
  // Initialize Lenis smooth scroll (desktop only, respects reduced motion)
  useLenis();

  const [activeSection, setActiveSection] = useState('hero');

  // Reset scroll position to top (Home) on page load
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  // Track active section on scroll using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    const observeAll = () => {
      document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
    };

    observeAll();

    // Observe lazy-mounted sections as they resolve into the DOM
    const mainEl = document.querySelector('main');
    const mutationObserver = mainEl
      ? new MutationObserver(() => observeAll())
      : null;

    if (mainEl && mutationObserver) {
      mutationObserver.observe(mainEl, { childList: true });
    }

    return () => {
      observer.disconnect();
      mutationObserver?.disconnect();
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
        {/* Interactive Canvas & Aurora Background */}
        <InteractiveBackground />

        {/* Top Scroll Progress Line */}
        <ScrollProgress />

        {/* Custom Spring Magnet Cursor (desktop fine-pointer only) */}
        <CustomCursor />

        {/* Sticky Glass Navbar */}
        <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

        {/* Main Content Sections Container */}
        <main className="relative z-10">
          {/* 1 Hero (eagerly loaded for instant LCP) */}
          <Hero onNavigate={handleNavigate} />

          {/* 2 About */}
          <Suspense fallback={<SectionPlaceholder id="about" className="min-h-[640px]" />}>
            <About />
          </Suspense>

          {/* 3 Skills */}
          <Suspense fallback={<SectionPlaceholder id="skills" className="min-h-[540px]" />}>
            <Skills />
          </Suspense>

          {/* 4 Tech Stack */}
          <Suspense fallback={<SectionPlaceholder id="techstack" className="min-h-[540px]" />}>
            <TechStack />
          </Suspense>

          {/* 5 Experience */}
          <Suspense fallback={<SectionPlaceholder id="experience" className="min-h-[460px]" />}>
            <Experience />
          </Suspense>

          {/* 6 Education */}
          <Suspense fallback={<SectionPlaceholder id="education" className="min-h-[460px]" />}>
            <Education />
          </Suspense>

          {/* 7 Featured Projects */}
          <Suspense fallback={<SectionPlaceholder id="projects" className="min-h-[720px]" />}>
            <Projects />
          </Suspense>

          {/* 8 Open Source */}
          <Suspense fallback={<SectionPlaceholder id="opensource" className="min-h-[580px]" />}>
            <OpenSource />
          </Suspense>

          {/* 9 Interactive Terminal */}
          <Suspense fallback={<SectionPlaceholder id="terminal" className="min-h-[580px]" />}>
            <TerminalSection />
          </Suspense>

          {/* 10 Contact */}
          <Suspense fallback={<SectionPlaceholder id="contact" className="min-h-[620px]" />}>
            <Contact />
          </Suspense>
        </main>

        {/* 11 Footer */}
        <Suspense fallback={<footer className="min-h-[240px]" />}>
          <Footer />
        </Suspense>
      </div>
    </MotionConfig>
  );
};

export default App;
