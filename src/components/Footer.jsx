import React from 'react';
import { ArrowUp, Mail, Heart, Sparkles } from 'lucide-react';
import { Github, Linkedin } from './BrandIcons';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07070b] border-t border-white/10 pt-16 pb-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          {/* Logo & Tagline */}
          <div className="space-y-2 text-center md:text-left">
            <a
              href="#hero"
              className="inline-flex items-center gap-2 text-2xl font-extrabold font-poppins text-white tracking-tight"
            >
              <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#8b5cf6] to-[#a855f7] flex items-center justify-center text-white text-sm font-extrabold shadow-md shadow-purple-600/30">
                P
              </span>
              <span>
                Portfolio<span className="text-[#8b5cf6] font-normal">.</span>
              </span>
            </a>
            <p className="text-xs text-[#9ca3af] max-w-sm">
              Crafting clean, responsive frontend web applications and open for freelance work worldwide.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="p-3 rounded-xl bg-[#12121e] border border-white/10 text-[#9ca3af] hover:text-white hover:border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/20 transition-all"
              title="Email Me"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-[#12121e] border border-white/10 text-[#9ca3af] hover:text-white hover:border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/20 transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-[#12121e] border border-white/10 text-[#9ca3af] hover:text-white hover:border-[#8b5cf6]/50 hover:bg-[#8b5cf6]/20 transition-all"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Navigation Grid */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#9ca3af]">
          <a href="#hero" className="hover:text-white transition-colors">Home</a>
          <span>•</span>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <span>•</span>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <span>•</span>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <span>•</span>
          <a href="#experience" className="hover:text-white transition-colors">Experience</a>
          <span>•</span>
          <a href="#journey" className="hover:text-white transition-colors">Journey & Achievements</a>
          <span>•</span>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        {/* Bottom Copyright & Back-to-Top Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-xs text-[#9ca3af]">
          <p>© {new Date().getFullYear()} Nithiyanila Sivakumar. All rights reserved.</p>

          <p className="flex items-center gap-1">
            <span>Built with React & Tailwind CSS</span>
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#12121e] border border-white/10 text-xs font-medium text-[#e5e5e5] hover:text-white hover:border-[#8b5cf6]/50 transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#8b5cf6]" />
          </button>
        </div>

      </div>
    </footer>
  );
}
