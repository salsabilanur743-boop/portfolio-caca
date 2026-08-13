import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { InteractiveWidget } from './components/InteractiveWidget';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="bg-[#faf9f4] text-[#1b1c19] min-h-screen font-sans selection:bg-[#b5f47c] selection:text-[#0d2000]">
      {/* Navigation Bar */}
      <Header onOpenContact={() => setIsContactOpen(true)} />

      {/* Main Content Sections */}
      <main className="pt-24 sm:pt-28 pb-12 px-5 md:px-16 max-w-[1280px] mx-auto flex flex-col gap-16 md:gap-24">
        <Hero onOpenContact={() => setIsContactOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
        <InteractiveWidget />
      </main>

      {/* Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
