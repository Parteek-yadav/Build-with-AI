import React from 'react';
import { Plus, X, ChevronDown, Terminal, ArrowRight, CheckCircle2 } from 'lucide-react';
import { HERO_BACKGROUND_IMAGE } from '../data/portfolioData';

interface ScrollyHeroProps {
  onExploreProjects: () => void;
}

export const ScrollyHero: React.FC<ScrollyHeroProps> = ({ onExploreProjects }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [activeSceneIndex, setActiveSceneIndex] = React.useState(0);
  const [scrollProgress, setScrollProgress] = React.useState(0);

  const totalScenes = 4;

  React.useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollY = -rect.top;
      const scrollHeight = rect.height - window.innerHeight;

      if (scrollY < 0) {
        setActiveSceneIndex(0);
        setScrollProgress(0);
        return;
      }
      if (scrollY > scrollHeight) {
        setActiveSceneIndex(totalScenes - 1);
        setScrollProgress(1);
        return;
      }

      const progress = Math.max(0, Math.min(1, scrollY / scrollHeight));
      setScrollProgress(progress);

      const segment = 1 / totalScenes;
      let index = Math.floor(progress / segment);
      if (index >= totalScenes) index = totalScenes - 1;

      setActiveSceneIndex(index);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jumpToScene = (sceneIdx: number) => {
    if (!containerRef.current) return;
    const containerTop = containerRef.current.offsetTop;
    const scrollHeight = containerRef.current.offsetHeight - window.innerHeight;
    const targetScroll = containerTop + (sceneIdx / (totalScenes - 1)) * scrollHeight;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <div
      ref={containerRef}
      id="hero-container"
      className="relative h-[400vh] w-full"
    >
      {/* Sticky Atmospheric Background */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-0">
        <img
          src={HERO_BACKGROUND_IMAGE}
          alt="Technical dual-screen development workstation in rain"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 scale-105 transition-transform duration-1000 ease-out"
          style={{
            transform: `scale(${1.05 + scrollProgress * 0.05})`
          }}
        />
        {/* Vignette Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#131313] via-transparent to-[#131313]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#131313]/90 via-transparent to-[#131313]/90" />
        <div className="absolute inset-0 bg-[#131313]/40 backdrop-blur-[1px]" />

        {/* Ambient Subtle Radial Glow */}
        <div className="ambient-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-70" />
      </div>

      {/* Sticky Content Viewport */}
      <div className="sticky top-0 h-screen w-full z-10 flex items-center justify-center px-6 md:px-8 max-w-[1280px] mx-auto -mt-[100vh]">
        {/* Side Scene Navigation Indicators */}
        <div className="hidden lg:flex flex-col gap-3 absolute right-8 top-1/2 -translate-y-1/2 z-30">
          {[
            { idx: 0, label: '01 // Challenge' },
            { idx: 1, label: '02 // Mission' },
            { idx: 2, label: '03 // Identity' },
            { idx: 3, label: '04 // The Proof' }
          ].map((item) => (
            <button
              key={item.idx}
              onClick={() => jumpToScene(item.idx)}
              className="group flex items-center gap-3 text-right justify-end"
              aria-label={`Jump to ${item.label}`}
            >
              <span
                className={`font-mono text-[11px] uppercase tracking-wider transition-all duration-300 ${
                  activeSceneIndex === item.idx
                    ? 'text-[#ffc16c] font-semibold translate-x-0 opacity-100'
                    : 'text-[#d6c4b0]/40 group-hover:text-[#d6c4b0] translate-x-1 opacity-0 group-hover:opacity-100'
                }`}
              >
                {item.label}
              </span>
              <div
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeSceneIndex === item.idx
                    ? 'w-6 bg-[#ffc16c]'
                    : 'w-2 bg-[#514536]/60 group-hover:bg-[#ffc16c]/60'
                }`}
              />
            </button>
          ))}
        </div>

        {/* ================= SCENE 1: Challenge ================= */}
        <div
          id="hero-scene-1"
          className={`w-full max-w-4xl mx-auto flex flex-col items-center text-center transition-all duration-700 absolute ${
            activeSceneIndex === 0
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-[#514536]/50 bg-[#201f1f]/60 backdrop-blur-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#ffc16c] animate-ping" />
            <span className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.15em] font-medium">
              Think you can build with AI?
            </span>
          </div>

          <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold text-[#e5e2e1] tracking-[-0.04em] leading-[1.05] mb-6">
            Prove it.
          </h1>

          <p className="text-base sm:text-lg text-[#d6c4b0]/80 max-w-xl font-normal leading-relaxed">
            Scroll to explore real-world multi-agent architectures, low-latency LLM orchestration, and verified software proof.
          </p>

          <div className="mt-12 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#d6c4b0]/60 animate-bounce">
            <span>Scroll down</span>
            <ChevronDown className="w-4 h-4 text-[#ffc16c]" />
          </div>
        </div>

        {/* ================= SCENE 2: Mission ================= */}
        <div
          id="hero-scene-2"
          className={`w-full max-w-3xl mx-auto flex flex-col items-center text-center transition-all duration-700 absolute ${
            activeSceneIndex === 1
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#ffc16c] mb-6">
            Engineering Philosophy
          </span>

          <p className="text-2xl sm:text-3xl md:text-4xl text-[#d6c4b0] font-normal leading-[1.3] tracking-tight">
            A dual-degree engineering student building{' '}
            <span className="text-[#e5e2e1] font-bold underline decoration-[#ffc16c]/60 underline-offset-8">
              multi-agent AI systems
            </span>{' '}
            and{' '}
            <span className="text-[#e5e2e1] font-bold underline decoration-[#ffc16c]/60 underline-offset-8">
              production-grade software
            </span>{' '}
            — not just talking about it.
          </p>
        </div>

        {/* ================= SCENE 3: Identity ================= */}
        <div
          id="hero-scene-3"
          className={`w-full max-w-4xl mx-auto flex flex-col items-center text-center transition-all duration-700 absolute ${
            activeSceneIndex === 2
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          <div className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.2em] mb-4">
            Engineer Profile
          </div>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold text-[#e5e2e1] tracking-[-0.03em] mb-3">
            Parteek Yadav
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#ffc16c] mb-10 tracking-tight">
            AI/ML Developer &amp; Full-Stack Engineer
          </h2>

          <div className="flex flex-col sm:flex-row gap-5 items-center">
            <button
              onClick={onExploreProjects}
              className="font-mono text-xs text-[#2a1800] bg-[#ffc16c] hover:bg-[#ffddb5] transition-all duration-300 px-8 py-4 rounded tracking-widest uppercase font-bold flex items-center gap-2 active:scale-95 shadow-lg shadow-[#ffc16c]/10"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#contact"
              className="font-mono text-xs text-[#ffc16c] border border-[#514536] hover:border-[#ffc16c] hover:bg-[#201f1f] transition-all duration-300 px-8 py-4 rounded tracking-widest uppercase font-semibold"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* ================= SCENE 4: The Proof vs The Resume ================= */}
        <div
          id="hero-scene-4"
          className={`w-full max-w-5xl mx-auto flex flex-col md:flex-row items-stretch justify-center gap-6 md:gap-8 transition-all duration-700 absolute ${
            activeSceneIndex === 3
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-8 pointer-events-none'
          }`}
        >
          {/* The Resume Card (Crossed out clichés) */}
          <div className="flex-1 bg-[#201f1f]/50 backdrop-blur-md border border-[#514536]/30 rounded-lg p-6 sm:p-8 box-glow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-[#514536]/30 pb-3 mb-6">
                <h3 className="font-mono text-xs text-[#d6c4b0] uppercase tracking-[0.15em] font-semibold">
                  The Resume
                </h3>
                <span className="font-mono text-[10px] text-[#d6c4b0]/40 uppercase">Outdated</span>
              </div>
              <ul className="space-y-4 font-mono text-xs sm:text-sm text-[#d6c4b0]/50 line-through">
                <li className="flex items-center gap-2">
                  <span className="text-red-400/60 no-underline">✕</span>
                  <span>Listed 15 frameworks I used once</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400/60 no-underline">✕</span>
                  <span>GPA: 3.9 (Means nothing in prod)</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400/60 no-underline">✕</span>
                  <span>"Passionate about Synergy"</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-400/60 no-underline">✕</span>
                  <span>Completed an online tutorial</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#514536]/20 text-[11px] font-mono text-[#d6c4b0]/40">
              Theoretical claims without benchmarks
            </div>
          </div>

          {/* Center Divider Icon */}
          <div className="flex items-center justify-center py-1">
            <div className="w-10 h-10 rounded-full bg-[#1c1b1b] border border-[#514536]/50 flex items-center justify-center text-[#d6c4b0]/60">
              <X className="w-5 h-5 text-[#ffc16c]" />
            </div>
          </div>

          {/* The Proof Card (Verified Execution) */}
          <div className="flex-1 bg-[#1c1b1b] border border-[#ffc16c]/30 rounded-lg p-6 sm:p-8 box-glow flex flex-col justify-between relative overflow-hidden shadow-2xl">
            <div className="absolute -right-12 -top-12 w-44 h-44 bg-[#ffc16c]/10 rounded-full blur-3xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between border-b border-[#ffc16c]/30 pb-3 mb-6 relative z-10">
                <h3 className="font-mono text-xs text-[#ffc16c] uppercase tracking-[0.15em] font-bold flex items-center gap-2">
                  <span>The Proof</span>
                  <span className="w-2 h-2 rounded-full bg-[#ffc16c] inline-block" />
                </h3>
                <span className="font-mono text-[10px] text-[#ffc16c]/80 uppercase bg-[#ffc16c]/10 px-2 py-0.5 rounded">
                  Production Verified
                </span>
              </div>
              <ul className="space-y-4 font-mono text-xs sm:text-sm text-[#e5e2e1] relative z-10">
                <li className="flex items-start gap-3">
                  <Plus className="w-4 h-4 text-[#ffc16c] shrink-0 mt-0.5" />
                  <span>A repo that actually runs</span>
                </li>
                <li className="flex items-start gap-3">
                  <Plus className="w-4 h-4 text-[#ffc16c] shrink-0 mt-0.5" />
                  <span>A live demo you can click</span>
                </li>
                <li className="flex items-start gap-3">
                  <Plus className="w-4 h-4 text-[#ffc16c] shrink-0 mt-0.5" />
                  <span>What broke, and how I fixed it</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-[#514536]/30 relative z-10 flex items-center justify-between">
              <p className="font-sans text-sm text-[#d6c4b0] italic">
                "That's what I build instead."
              </p>
              <CheckCircle2 className="w-4 h-4 text-[#ffc16c]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
