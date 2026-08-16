import React from 'react';
import { X, ExternalLink, Sparkles, CheckCircle2, Code } from 'lucide-react';
import { Github } from './BrandIcons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-[#12121e] border border-[#8b5cf6]/40 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Glow Decor */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#8b5cf6]/20 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#8b5cf6]/15 text-[11px] font-semibold text-[#a855f7] mb-2">
              <Sparkles className="w-3 h-3" />
              <span>{project.category}</span>
            </div>
            <h3 className="text-2xl font-extrabold font-syne text-white">{project.title}</h3>
            <p className="text-sm font-medium text-[#9ca3af]">{project.subtitle}</p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#9ca3af] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-4 text-sm text-[#e5e5e5]">
          <div>
            <h4 className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider mb-1">Overview</h4>
            <p className="leading-relaxed">{project.description}</p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider mb-2">Architecture & Technical Implementation</h4>
            <div className="p-4 rounded-xl bg-[#0a0a0f] border border-white/10 space-y-2">
              <p className="text-xs text-[#9ca3af] leading-relaxed">{project.details}</p>
            </div>
          </div>

          {/* Tech Stack Badges */}
          <div>
            <h4 className="text-xs font-semibold text-[#9ca3af] uppercase tracking-wider mb-2">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#8b5cf6]/15 border border-[#8b5cf6]/30 text-white">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Actions Footer */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-[#9ca3af] hover:text-white hover:bg-white/5 transition-colors"
          >
            Close
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 transition-all"
            >
              <Github className="w-4 h-4" />
              <span>View Source</span>
            </a>
          )}

          {project.hasLiveDemo && (
            <a
              href={project.liveUrl}
              onClick={(e) => {
                if (project.liveUrl === '#') {
                  e.preventDefault();
                  alert(`Live preview for ${project.title} is coming soon! Check out the source code on GitHub.`);
                }
              }}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] hover:from-[#9353d3] hover:to-[#6d28d9] shadow-md shadow-purple-600/30 transition-all"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
