import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#131313] w-full py-16 border-t border-[#514536]/30 relative z-20">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <a
            href="#"
            className="text-2xl font-bold text-[#e5e2e1] hover:text-[#ffc16c] transition-colors tracking-tight"
          >
            PY
          </a>
          <span className="text-xs font-mono text-[#d6c4b0]/40 px-2 py-0.5 rounded border border-[#514536]/30">
            v2.4
          </span>
        </div>

        {/* Center Tagline */}
        <p className="text-sm text-[#d6c4b0]/70 text-center font-sans">
          © 2024–2026 Parteek Yadav. Built for the technical world.
        </p>

        {/* Links & Back to top */}
        <div className="flex items-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-[#d6c4b0]/70 hover:text-[#ffc16c] transition-colors uppercase tracking-widest"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs text-[#d6c4b0]/70 hover:text-[#ffc16c] transition-colors uppercase tracking-widest"
          >
            LinkedIn
          </a>
          <button
            onClick={scrollToTop}
            className="p-2 rounded bg-[#201f1f] border border-[#514536]/40 text-[#d6c4b0] hover:text-[#ffc16c] hover:border-[#ffc16c]/40 transition-colors"
            title="Scroll to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
