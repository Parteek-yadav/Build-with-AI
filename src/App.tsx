/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TopNavBar } from './components/TopNavBar';
import { ScrollyHero } from './components/ScrollyHero';
import { AboutSection } from './components/AboutSection';
import { ProjectsBento } from './components/ProjectsBento';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectItem } from './types';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = React.useState(false);
  const [selectedProjectForDetail, setSelectedProjectForDetail] = React.useState<ProjectItem | null>(null);

  const handleExploreProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] font-sans antialiased overflow-x-hidden selection:bg-[#ffc16c]/30 selection:text-[#ffddb5]">
      {/* Fixed Navigation Header */}
      <TopNavBar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Scrollytelling Hero Section (400vh with Sticky Viewport & 4 Scenes) */}
      <ScrollyHero onExploreProjects={handleExploreProjects} />

      {/* Main Portfolio Content Canvas */}
      <main className="relative z-20 bg-[#131313] px-6 md:px-8 max-w-[1280px] mx-auto space-y-16 sm:space-y-24 pb-16">
        {/* 01: About Me */}
        <AboutSection />

        {/* 02: Pick a Project Bento */}
        <ProjectsBento onSelectProjectDetail={(project) => setSelectedProjectForDetail(project)} />

        {/* 03: Experience & Education */}
        <ExperienceSection />

        {/* 04: Contact / Let's build something real */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <ProjectDetailModal
        project={selectedProjectForDetail}
        onClose={() => setSelectedProjectForDetail(null)}
      />
    </div>
  );
}
