import React from 'react';
import { X, Download, Printer, ExternalLink, Mail, Github, Linkedin, Briefcase, GraduationCap, Code } from 'lucide-react';
import { EXPERIENCES, EDUCATION, PROJECTS, SKILLS_LIST } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#1c1b1b] border border-[#ffc16c]/40 rounded-lg shadow-2xl flex flex-col overflow-hidden">
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-6 border-b border-[#514536]/40 bg-[#131313] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffc16c]" />
            <h3 className="font-mono text-sm uppercase tracking-wider text-[#e5e2e1] font-bold">
              Parteek_Yadav_Resume_2025.pdf
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="p-2 rounded bg-[#201f1f] border border-[#514536]/50 text-[#d6c4b0] hover:text-[#ffc16c] hover:border-[#ffc16c]/40 transition-colors flex items-center gap-1.5 font-mono text-xs"
              title="Print / Save as PDF"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded bg-[#201f1f] border border-[#514536]/50 text-[#d6c4b0] hover:text-white hover:border-red-400 transition-colors"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Resume Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-[#d6c4b0] font-sans">
          {/* Header */}
          <div className="border-b border-[#514536]/40 pb-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#e5e2e1] tracking-tight mb-2">
              Parteek Yadav
            </h1>
            <p className="text-base text-[#ffc16c] font-medium mb-4">
              AI/ML Developer &amp; Full-Stack Systems Engineer
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-mono text-[#d6c4b0]/80">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#ffc16c]" />
                parteekyadav.702@gmail.com
              </span>
              <span className="flex items-center gap-1.5">
                <Github className="w-3.5 h-3.5 text-[#ffc16c]" />
                github.com/parteekyadav
              </span>
              <span className="flex items-center gap-1.5">
                <Linkedin className="w-3.5 h-3.5 text-[#ffc16c]" />
                linkedin.com/in/parteekyadav
              </span>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.2em] mb-2 font-bold flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#ffc16c] rounded-full"></span>
              Engineering Focus
            </h2>
            <p className="text-sm text-[#e5e2e1] leading-relaxed">
              Pragmatic systems engineer specializing in multi-agent orchestration, sub-second latency LLM pipelines, and resilient full-stack web applications. Extensive experience translating complex ML prototypes into production-grade infrastructure with automated verification.
            </p>
          </div>

          {/* Experience */}
          <div>
            <h2 className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.2em] mb-4 font-bold flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Work Experience
            </h2>
            {EXPERIENCES.map((exp) => (
              <div key={exp.id} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <span className="text-base font-bold text-[#e5e2e1]">{exp.role} — <span className="text-[#ffc16c]">{exp.company}</span></span>
                  <span className="font-mono text-xs text-[#d6c4b0]/70">{exp.period}</span>
                </div>
                <p className="text-xs text-[#d6c4b0]/90 leading-relaxed">{exp.description}</p>
                <ul className="list-disc list-inside text-xs space-y-1 text-[#d6c4b0]/80">
                  {exp.achievements.map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div>
            <h2 className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.2em] mb-4 font-bold flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Education
            </h2>
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <span className="text-base font-bold text-[#e5e2e1]">{edu.degree}</span>
                  <span className="font-mono text-xs text-[#d6c4b0]/70">{edu.period}</span>
                </div>
                <div className="text-xs text-[#ffc16c]">{edu.institution}</div>
                <p className="text-xs text-[#d6c4b0]/90">{edu.description}</p>
              </div>
            ))}
          </div>

          {/* Featured Projects */}
          <div>
            <h2 className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.2em] mb-4 font-bold flex items-center gap-2">
              <Code className="w-4 h-4" />
              Key Production Projects
            </h2>
            <div className="space-y-4">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="p-3 bg-[#131313] border border-[#514536]/30 rounded">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold text-[#e5e2e1]">{proj.title}</span>
                    <span className="font-mono text-[11px] text-[#ffc16c]">{proj.architecture}</span>
                  </div>
                  <p className="text-xs text-[#d6c4b0]/80 mb-2">{proj.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((st) => (
                      <span key={st} className="px-2 py-0.5 rounded bg-[#201f1f] text-[10px] font-mono text-[#d6c4b0]">
                        {st}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Breakdown */}
          <div>
            <h2 className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.2em] mb-3 font-bold">
              Technical Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {SKILLS_LIST.map((skill) => (
                <span key={skill} className="px-3 py-1 bg-[#201f1f] border border-[#514536]/40 rounded font-mono text-xs text-[#e5e2e1]">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#131313] border-t border-[#514536]/40 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded bg-[#201f1f] hover:bg-[#2a2a2a] text-xs font-mono uppercase tracking-wider text-[#d6c4b0]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
