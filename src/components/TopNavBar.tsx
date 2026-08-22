import React from 'react';
import { Volume2, VolumeX, FileText } from 'lucide-react';
import { ambientSound } from '../utils/audioSynth';

interface TopNavBarProps {
  onOpenResume: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({ onOpenResume }) => {
  const [isPlayingAudio, setIsPlayingAudio] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('');

  const handleAudioToggle = () => {
    const active = ambientSound.toggle();
    setIsPlayingAudio(active);
  };

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = ['projects', 'experience', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            return;
          }
        }
      }
      if (window.scrollY < 400) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      id="top-navbar"
      className="fixed top-0 w-full z-50 bg-[#131313]/85 backdrop-blur-xl border-b border-[#514536]/30 transition-all duration-300"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 h-20 flex justify-between items-center">
        {/* Brand Logo */}
        <a
          href="#"
          id="nav-logo"
          className="text-2xl font-bold text-[#e5e2e1] hover:text-[#ffc16c] transition-colors duration-300 tracking-tight font-sans flex items-center gap-2"
        >
          <span>PY</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#ffc16c] inline-block animate-pulse"></span>
        </a>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
          <a
            href="#projects"
            id="nav-link-projects"
            className={`font-mono text-xs uppercase tracking-[0.1em] transition-colors duration-300 relative py-1 ${
              activeSection === 'projects'
                ? 'text-[#ffc16c] font-semibold'
                : 'text-[#d6c4b0] hover:text-[#ffc16c]'
            }`}
          >
            Projects
            {activeSection === 'projects' && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ffc16c] rounded-full"></span>
            )}
          </a>
          <a
            href="#experience"
            id="nav-link-experience"
            className={`font-mono text-xs uppercase tracking-[0.1em] transition-colors duration-300 relative py-1 ${
              activeSection === 'experience'
                ? 'text-[#ffc16c] font-semibold'
                : 'text-[#d6c4b0] hover:text-[#ffc16c]'
            }`}
          >
            Experience
            {activeSection === 'experience' && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ffc16c] rounded-full"></span>
            )}
          </a>
          <a
            href="#contact"
            id="nav-link-contact"
            className={`font-mono text-xs uppercase tracking-[0.1em] transition-colors duration-300 relative py-1 ${
              activeSection === 'contact'
                ? 'text-[#ffc16c] font-semibold'
                : 'text-[#d6c4b0] hover:text-[#ffc16c]'
            }`}
          >
            Contact
            {activeSection === 'contact' && (
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ffc16c] rounded-full"></span>
            )}
          </a>
        </nav>

        {/* Actions (Audio Synthesizer & Resume) */}
        <div className="flex items-center gap-4">
          <button
            id="btn-toggle-audio"
            onClick={handleAudioToggle}
            title={isPlayingAudio ? 'Mute ambient studio sound' : 'Play ambient rain & lo-fi tone'}
            className={`p-2.5 rounded border transition-all duration-300 flex items-center justify-center ${
              isPlayingAudio
                ? 'text-[#ffc16c] border-[#ffc16c]/40 bg-[#ffc16c]/10'
                : 'text-[#d6c4b0] border-[#514536]/40 hover:text-[#ffc16c] hover:border-[#ffc16c]/30 hover:bg-[#201f1f]'
            }`}
            aria-label="Toggle ambient sound"
          >
            {isPlayingAudio ? (
              <Volume2 className="w-4 h-4 animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4 opacity-70" />
            )}
          </button>

          <button
            id="btn-open-resume"
            onClick={onOpenResume}
            className="font-mono text-xs font-bold text-[#2a1800] bg-[#ffc16c] hover:bg-[#ffddb5] transition-all duration-300 px-5 py-2.5 rounded tracking-widest uppercase flex items-center gap-2 active:scale-95 shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
        </div>
      </div>
    </header>
  );
};
