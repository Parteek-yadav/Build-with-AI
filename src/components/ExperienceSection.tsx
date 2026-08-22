import React from 'react';
import { EXPERIENCES, EDUCATION } from '../data/portfolioData';
import { Briefcase, GraduationCap, ArrowUpRight, CheckCircle } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 py-16 scroll-mt-24">
      {/* Left Column (Sticky Heading) */}
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <span className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.2em] block mb-2 font-medium">
            03 // The Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#e5e2e1] tracking-[-0.02em] leading-tight">
            Experience &amp; Education
          </h2>
          <p className="mt-4 text-sm text-[#d6c4b0]/70 font-sans max-w-sm">
            Bridging theoretical CS depth with high-scale industry deployment.
          </p>
        </div>
      </div>

      {/* Right Column (Timeline List) */}
      <div className="lg:col-span-8 flex flex-col gap-10">
        {/* Experience Item */}
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.id}
            className="border-b border-[#514536]/30 pb-10 group hover:border-[#ffc16c]/40 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-1 rounded bg-[#201f1f] text-[#ffc16c]">
                  <Briefcase className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-2xl font-bold text-[#e5e2e1] group-hover:text-[#ffc16c] transition-colors">
                  {exp.role}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#d6c4b0]/70 mt-1 sm:mt-0 font-medium">
                {exp.period}
              </span>
            </div>

            <h4 className="text-lg font-semibold text-[#ffc16c] mb-3 flex items-center gap-2">
              <span>{exp.company}</span>
              <span className="text-xs px-2 py-0.5 rounded bg-[#ffc16c]/10 text-[#ffc16c] font-mono font-normal">
                Enterprise AI
              </span>
            </h4>

            <p className="text-base text-[#d6c4b0] max-w-2xl leading-relaxed mb-5 font-normal">
              {exp.description}
            </p>

            {/* Achievements Bullet Points */}
            <ul className="space-y-2 mb-6 font-sans text-sm text-[#d6c4b0]/85 max-w-2xl">
              {exp.achievements.map((ach, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-[#ffc16c] mt-0.5">•</span>
                  <span>{ach}</span>
                </li>
              ))}
            </ul>

            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-[#201f1f] border border-[#514536]/30 text-[#d6c4b0]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Education Item */}
        {EDUCATION.map((edu) => (
          <div
            key={edu.id}
            className="border-b border-[#514536]/30 pb-10 group hover:border-[#ffc16c]/40 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="p-1 rounded bg-[#201f1f] text-[#ffc16c]">
                  <GraduationCap className="w-3.5 h-3.5" />
                </div>
                <h3 className="text-2xl font-bold text-[#e5e2e1] group-hover:text-[#ffc16c] transition-colors">
                  {edu.degree}
                </h3>
              </div>
              <span className="font-mono text-xs text-[#d6c4b0]/70 mt-1 sm:mt-0 font-medium">
                {edu.period}
              </span>
            </div>

            <h4 className="text-lg font-medium text-[#d6c4b0] mb-3">
              {edu.institution}
            </h4>

            <p className="text-base text-[#d6c4b0] max-w-2xl leading-relaxed mb-5 font-normal">
              {edu.description}
            </p>

            {/* Focus Area Tags */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-2xl">
              {edu.focusAreas.map((area, idx) => (
                <div
                  key={idx}
                  className="p-2 bg-[#1c1b1b] border border-[#514536]/30 rounded font-mono text-xs text-[#d6c4b0] flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ffc16c]"></span>
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
