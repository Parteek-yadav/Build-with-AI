import React from 'react';
import { ProjectItem } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { ExternalLink, Cpu, Wrench, Code2, Layers, Play, Github } from 'lucide-react';

interface ProjectsBentoProps {
  onSelectProjectDetail: (project: ProjectItem) => void;
}

export const ProjectsBento: React.FC<ProjectsBentoProps> = ({ onSelectProjectDetail }) => {
  const [selectedProjectId, setSelectedProjectId] = React.useState<string>('proj-1');

  const currentProject = PROJECTS.find((p) => p.id === selectedProjectId) || PROJECTS[0];

  return (
    <section id="projects" className="py-16 scroll-mt-24">
      {/* Section Title */}
      <div className="mb-12">
        <span className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.2em] block mb-2 font-medium">
          02 // The Work
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold text-[#e5e2e1] tracking-[-0.02em]">
          Pick a project.
        </h2>
        <p className="mt-3 text-sm text-[#d6c4b0]/70 font-sans max-w-xl">
          Click through production codebases and real-world architectures built with sub-second latency and zero fluff.
        </p>
      </div>

      {/* Main Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-[580px]">
        {/* Left Column: Project Selector List */}
        <div className="lg:col-span-4 flex flex-col gap-3">
          {PROJECTS.map((project) => {
            const isActive = project.id === selectedProjectId;
            return (
              <button
                key={project.id}
                id={`project-btn-${project.id}`}
                onClick={() => setSelectedProjectId(project.id)}
                className={`group text-left p-6 rounded-r-lg border-l-2 transition-all duration-300 relative cursor-pointer ${
                  isActive
                    ? 'border-[#ffc16c] bg-[#201f1f]/80 shadow-lg'
                    : 'border-transparent bg-[#1c1b1b]/40 hover:border-[#514536] hover:bg-[#201f1f]/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`font-mono text-xs uppercase tracking-wider font-semibold ${
                      isActive
                        ? 'text-[#ffc16c]'
                        : 'text-[#d6c4b0]/50 group-hover:text-[#d6c4b0]'
                    }`}
                  >
                    {project.number}
                  </span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ffc16c] inline-block animate-pulse"></span>
                  )}
                </div>

                <h3
                  className={`text-2xl font-bold transition-colors ${
                    isActive
                      ? 'text-[#e5e2e1]'
                      : 'text-[#d6c4b0]/90 group-hover:text-[#e5e2e1]'
                  }`}
                >
                  {project.title}
                </h3>

                <p className="text-sm text-[#d6c4b0]/70 mt-2 line-clamp-1 font-sans">
                  {project.subtitle}
                </p>
              </button>
            );
          })}

          {/* Quick Stats Footnote */}
          <div className="mt-auto p-4 bg-[#1c1b1b]/30 border border-[#514536]/30 rounded-lg text-xs font-mono text-[#d6c4b0]/60 flex items-center justify-between">
            <span>Verified repositories</span>
            <span className="text-[#ffc16c] font-bold">100% Run-tested</span>
          </div>
        </div>

        {/* Right Column: Project Showcase Panel */}
        <div className="lg:col-span-8 bg-[#1c1b1b] border border-[#514536]/30 rounded-lg box-glow relative overflow-hidden flex flex-col justify-between p-6 sm:p-10 transition-all duration-500">
          {/* Subtle Ambient Background Accent */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#ffc16c]/5 rounded-full blur-3xl pointer-events-none" />

          <div>
            {/* Header with Title & Action Modal Trigger */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="font-mono text-xs text-[#ffc16c] uppercase tracking-widest block mb-1">
                  Case Study // {currentProject.number}
                </span>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-[#e5e2e1] tracking-tight">
                  {currentProject.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => onSelectProjectDetail(currentProject)}
                  className="p-2.5 rounded bg-[#201f1f] border border-[#514536]/50 text-[#ffc16c] hover:bg-[#ffc16c] hover:text-[#2a1800] transition-colors"
                  title="Open detailed project inspector & live simulation"
                  aria-label="Open detailed project inspector"
                >
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#d6c4b0] leading-relaxed mb-6 font-normal">
              {currentProject.description}
            </p>

            {/* Metrics pills if available */}
            {currentProject.metrics && (
              <div className="grid grid-cols-3 gap-3 mb-6 p-3 bg-[#201f1f]/50 border border-[#514536]/30 rounded">
                {currentProject.metrics.map((metric, i) => (
                  <div key={i} className="text-center">
                    <div className="text-sm sm:text-base font-bold font-mono text-[#ffc16c]">
                      {metric.value}
                    </div>
                    <div className="text-[11px] font-mono text-[#d6c4b0]/60 uppercase tracking-wider">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Architecture & Challenge Specs */}
            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3.5 border-t border-[#514536]/20 pt-4">
                <div className="p-1.5 rounded bg-[#201f1f] text-[#ffc16c] mt-0.5 shrink-0">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-xs text-[#d6c4b0]/70 uppercase tracking-wider mb-0.5">
                    Architecture &amp; Orchestration
                  </span>
                  <span className="text-sm sm:text-base font-medium text-[#e5e2e1]">
                    {currentProject.architecture}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-[#514536]/20 pt-4">
                <div className="p-1.5 rounded bg-[#201f1f] text-[#ffc16c] mt-0.5 shrink-0">
                  <Wrench className="w-4 h-4" />
                </div>
                <div>
                  <span className="block font-mono text-xs text-[#d6c4b0]/70 uppercase tracking-wider mb-0.5">
                    Challenge Solved
                  </span>
                  <span className="text-sm sm:text-base text-[#d6c4b0] leading-relaxed">
                    {currentProject.challenge}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Media / Visual Box */}
          <div className="mt-4 pt-4 border-t border-[#514536]/30">
            {currentProject.image ? (
              <div className="relative group overflow-hidden rounded border border-[#514536]/40 max-h-52 bg-[#0e0e0e]">
                <img
                  src={currentProject.image}
                  alt={currentProject.imageAlt}
                  className="w-full h-44 sm:h-48 object-cover object-center opacity-70 grayscale group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-102 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#ffc16c] animate-ping" />
                    <span className="font-mono text-[11px] text-[#ffc16c] font-semibold uppercase tracking-wider bg-[#131313]/80 px-2 py-0.5 rounded backdrop-blur-sm">
                      {currentProject.title} Technical Visual
                    </span>
                  </div>

                  <button
                    onClick={() => onSelectProjectDetail(currentProject)}
                    className="font-mono text-[11px] text-[#2a1800] bg-[#ffc16c] hover:bg-white transition-colors px-3 py-1 rounded uppercase tracking-wider font-bold flex items-center gap-1"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Demo &amp; Specs</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="w-full h-44 bg-[#201f1f] border border-[#514536]/30 rounded flex items-center justify-center">
                <span className="font-mono text-xs text-[#d6c4b0]/60">
                  Live Demo Initializing
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
