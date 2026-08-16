import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, ExternalLink, Sparkles, Eye, ArrowUpRight } from 'lucide-react';
import { Github } from './BrandIcons';
import { projects } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Web Applications', 'AI & Tools', 'Automation'];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3 mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 text-xs font-semibold text-[#a855f7]">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-syne text-white">
            Projects & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#8b5cf6]">Applications</span>
          </h2>
          <p className="text-[#9ca3af] text-sm sm:text-base max-w-xl mx-auto">
            A selection of real-world frontend applications, AI tools, web systems, and interactive learning platforms.
          </p>
        </motion.div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold font-syne transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white shadow-lg shadow-purple-600/30'
                  : 'bg-[#12121e] text-[#9ca3af] hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group glass-card rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-2 hover:border-[#8b5cf6]/50 hover:shadow-[0_15px_35px_-10px_rgba(139,92,246,0.3)] transition-all duration-300 relative overflow-hidden"
            >
              {/* Top Accent Gradient Bar */}
              <div className={`h-1.5 w-full absolute top-0 left-0 bg-gradient-to-r ${project.gradient}`} />

              <div className="space-y-4 pt-2">
                {/* Header Category & Badges */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold font-syne uppercase tracking-wider text-[#a855f7] bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 px-2.5 py-1 rounded-md">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-300 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full">
                      <Sparkles className="w-3 h-3" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                {/* Title & Subtitle */}
                <div>
                  <h3 className="text-xl font-bold font-syne text-white group-hover:text-[#a855f7] transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <button 
                      onClick={() => setSelectedProject(project)}
                      className="p-1 rounded-lg text-[#9ca3af] hover:text-white hover:bg-white/10 transition-colors"
                      title="Quick View"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </h3>
                  <p className="text-xs font-medium text-[#8b5cf6] mt-0.5">{project.subtitle}</p>
                </div>

                {/* Short Description */}
                <p className="text-xs text-[#9ca3af] leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tech.map((t) => (
                    <span 
                      key={t}
                      className="px-2 py-0.5 rounded-md bg-[#0a0a0f] border border-white/10 text-[10px] font-medium text-[#e5e5e5]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="text-xs font-bold font-syne text-white hover:text-[#8b5cf6] flex items-center gap-1 transition-colors"
                >
                  <span>Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#8b5cf6]" />
                </button>

                <div className="flex items-center gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#9ca3af] hover:text-white transition-colors"
                      title="View GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}

                  {project.hasLiveDemo && (
                    <a
                      href={project.liveUrl}
                      onClick={(e) => {
                        if (project.liveUrl === '#') {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg bg-[#8b5cf6]/20 border border-[#8b5cf6]/40 text-[#8b5cf6] hover:bg-[#8b5cf6] hover:text-white transition-all shadow-sm"
                      title="View Live App"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Detail Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
}
