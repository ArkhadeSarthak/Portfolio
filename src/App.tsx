import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { CustomCursor } from './components/ui/CustomCursor';
import { PageLoader } from './components/ui/PageLoader';
import { InteractiveBackground } from './components/background/InteractiveBackground';
import { useLenis } from './hooks/useLenis';

// Import all 15 Sections
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { TechStack } from './sections/TechStack';
import { Experience } from './sections/Experience';
import { Education } from './sections/Education';
import { Projects } from './sections/Projects';
// import { Certifications } from './sections/Certifications';
import { OpenSource } from './sections/OpenSource';
// import { Services } from './sections/Services';
// import { Achievements } from './sections/Achievements';
// import { Process } from './sections/Process';
import { TerminalSection } from './components/terminal/TerminalSection';
import { Contact } from './sections/Contact';

export const App: React.FC = () => {
  // Initialize Lenis smooth scroll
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
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
      {/* Interactive Canvas & Aurora Background */}
      <InteractiveBackground />

      {/* Top Scroll Progress Line */}
      <ScrollProgress />

      {/* Custom Spring Magnet Cursor */}
      <CustomCursor />

      {/* Initial Futuristic Page Loader */}
      <PageLoader />

      {/* Sticky Glass Navbar */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Content Sections Container */}
      <main className="relative z-10">
        {/* 1 Hero */}
        <Hero onNavigate={handleNavigate} />

        {/* 2 About */}
        <About />

        {/* 3 Skills */}
        <Skills />

        {/* 4 Tech Stack */}
        <TechStack />

        {/* 5 Experience */}
        <Experience />

        {/* 6 Education */}
        <Education />

        {/* 7 Featured Projects */}
        <Projects />

        {/* 8 Certifications */}
        {/* <Certifications /> */}

        {/* 9 Open Source */}
        <OpenSource />

        {/* 10 Services */}
        {/* <Services onNavigate={handleNavigate} /> */}

        {/* 11 Achievements */}
        {/* <Achievements /> */}

        {/* 12 Development Process */}
        {/* <Process /> */}

        {/* 13 Interactive Terminal */}
        <TerminalSection />

        {/* 14 Contact */}
        <Contact />
      </main>

      {/* 15 Footer */}
      <Footer />
    </div>
  );
};

export default App;
