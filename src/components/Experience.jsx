import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2, Award } from 'lucide-react';
import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative z-10 bg-[#0c0c14] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3 mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 text-xs font-semibold text-[#a855f7]">
            <Award className="w-3.5 h-3.5" />
            <span>Practical Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-poppins text-white">
            Internship <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#8b5cf6]">Experience</span>
          </h2>
          <p className="text-[#9ca3af] text-sm sm:text-base max-w-xl mx-auto">
            Hands-on software development, frontend engineering, data science, and analytics internships.
          </p>
        </motion.div>

        {/* Timeline Stack */}
        <div className="max-w-3xl mx-auto space-y-8">
          {experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className={`glass-card rounded-2xl p-6 sm:p-8 relative space-y-6 transition-all duration-300 group ${
                exp.isCurrent
                  ? 'border-emerald-500/40 shadow-[0_0_25px_rgba(16,185,129,0.12)]'
                  : 'hover:border-[#8b5cf6]/40'
              }`}
            >
              {/* Timeline Connector Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-[#a855f7] tracking-wide uppercase">{exp.type}</span>
                    {exp.isCurrent && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 animate-pulse">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        <span>CURRENT</span>
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold font-poppins text-white group-hover:text-[#a855f7] transition-colors">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-[#e5e5e5] font-medium">
                    <Briefcase className="w-4 h-4 text-[#8b5cf6]" />
                    <span>{exp.company}</span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-start sm:items-end gap-3 text-xs text-[#9ca3af]">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                    exp.isCurrent ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30' : 'bg-[#8b5cf6]/15 text-[#e5e5e5]'
                  }`}>
                    <Calendar className="w-3.5 h-3.5 text-[#8b5cf6]" />
                    <span>{exp.period}</span>
                  </span>
                  <span className="flex items-center gap-1 text-[11px] text-[#9ca3af]">
                    <MapPin className="w-3 h-3 text-[#8b5cf6]" />
                    <span>{exp.location}</span>
                  </span>
                </div>
              </div>

              {/* Achievements Bullet List */}
              <div className="space-y-2.5">
                {exp.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#e5e5e5]">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${exp.isCurrent ? 'text-emerald-400' : 'text-[#8b5cf6]'}`} />
                    <span className="leading-relaxed">{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Technologies Used */}
              <div className="pt-2 flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span 
                    key={t}
                    className="px-2.5 py-1 rounded-lg bg-[#0a0a0f] border border-white/10 text-[11px] font-semibold text-[#a855f7]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
