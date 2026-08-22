import React from 'react';
import { SKILLS_LIST } from '../data/portfolioData';
import { Cpu, Terminal, Layers, ShieldCheck, Zap } from 'lucide-react';

interface AboutSectionProps {
  onSkillSelect?: (skill: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onSkillSelect }) => {
  const [selectedSkill, setSelectedSkill] = React.useState<string | null>(null);

  const handleSkillClick = (skill: string) => {
    setSelectedSkill(selectedSkill === skill ? null : skill);
    if (onSkillSelect) onSkillSelect(skill);
  };

  const pillars = [
    {
      icon: <Layers className="w-4 h-4 text-[#ffc16c]" />,
      title: "Multi-Agent Architectures",
      desc: "Coordinated LLM systems with asynchronous tool execution, shared memory, and deterministic arbitration."
    },
    {
      icon: <Zap className="w-4 h-4 text-[#ffc16c]" />,
      title: "Sub-Second Latency",
      desc: "Optimized token streaming, Redis caching layers, and parallel execution pathways for real-time responsiveness."
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-[#ffc16c]" />,
      title: "Resilient Fallbacks",
      desc: "Robust error recovery, schema validation barriers, and automated retry mechanisms when external APIs fail."
    }
  ];

  return (
    <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 py-16 scroll-mt-24">
      {/* Left Column (Section Header) */}
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <span className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.2em] block mb-2">
            01 // Profile
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#e5e2e1] tracking-[-0.02em]">
            About Me
          </h2>
          <p className="mt-4 text-sm font-mono text-[#d6c4b0]/60">
            Dual-Degree Engineering Student • Systems &amp; ML
          </p>
        </div>
      </div>

      {/* Right Column (Bio & Skills) */}
      <div className="lg:col-span-8 flex flex-col justify-center">
        <p className="text-lg sm:text-xl text-[#d6c4b0] leading-[1.65] mb-10 max-w-3xl font-normal">
          I bridge the gap between theoretical machine learning and resilient production software. Currently pursuing a dual-degree in engineering, I spend my time architecting multi-agent systems and building full-stack applications that solve concrete problems. My approach is pragmatic: technology is a tool, not a religion. I use what works, I document what breaks, and I ship code that matters.
        </p>

        {/* Skill Badges */}
        <div className="mb-12">
          <div className="text-xs font-mono text-[#d6c4b0]/70 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-[#ffc16c]" />
            <span>Core Tooling &amp; Stack</span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {SKILLS_LIST.map((skill) => {
              const isSelected = selectedSkill === skill;
              return (
                <button
                  key={skill}
                  onClick={() => handleSkillClick(skill)}
                  className={`px-4 py-2 rounded font-mono text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[#ffc16c] text-[#2a1800] font-bold border border-[#ffc16c] shadow-md shadow-[#ffc16c]/20'
                      : 'bg-[#201f1f] border border-[#514536]/40 text-[#e5e2e1] hover:border-[#ffc16c]/60 hover:text-[#ffc16c] hover:bg-[#2a2a2a]'
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>

          {selectedSkill && (
            <div className="mt-4 p-3 bg-[#1c1b1b] border border-[#ffc16c]/30 rounded text-xs font-mono text-[#ffc16c] flex items-center justify-between">
              <span>Filtering focus: <strong>{selectedSkill}</strong> — used across core projects below.</span>
              <button
                onClick={() => setSelectedSkill(null)}
                className="text-[11px] underline text-[#d6c4b0] hover:text-white"
              >
                Clear filter
              </button>
            </div>
          )}
        </div>

        {/* Engineering Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-[#514536]/20">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-[#1c1b1b]/70 border border-[#514536]/30 rounded p-4 hover:border-[#ffc16c]/40 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2 font-mono text-xs font-bold text-[#e5e2e1]">
                {pillar.icon}
                <span>{pillar.title}</span>
              </div>
              <p className="text-xs text-[#d6c4b0]/70 leading-relaxed font-sans">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
