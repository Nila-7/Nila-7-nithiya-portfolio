import React from 'react';
import { motion } from 'framer-motion';
import { Code, Globe, Database, Wrench, Terminal, Cpu } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const categoryIconMap = {
  Code: Code,
  Globe: Globe,
  Database: Database,
  Wrench: Wrench,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative z-10 bg-[#0c0c14]">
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
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-syne text-white">
            Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#8b5cf6]">Technologies</span>
          </h2>
          <p className="text-[#9ca3af] text-sm sm:text-base max-w-xl mx-auto">
            Categorized technical stack across core programming, web engineering, database design, and software testing tools.
          </p>
        </motion.div>

        {/* Skill Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => {
            const IconComponent = categoryIconMap[category.icon] || Terminal;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card rounded-2xl p-6 sm:p-8 space-y-6 hover:border-[#8b5cf6]/40 transition-all duration-300 group"
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 pb-4 border-b border-white/10">
                  <div className="p-3 rounded-xl bg-[#8b5cf6]/15 border border-[#8b5cf6]/30 text-[#8b5cf6] group-hover:bg-[#8b5cf6] group-hover:text-white transition-all duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-syne text-white">{category.title}</h3>
                    <p className="text-xs text-[#9ca3af]">{category.description}</p>
                  </div>
                </div>

                {/* Badge Tag Grid */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="px-3.5 py-2 rounded-xl bg-[#12121e] border border-white/10 text-xs font-semibold text-[#e5e5e5] hover:text-white hover:bg-[#8b5cf6]/20 hover:border-[#8b5cf6]/50 hover:shadow-[0_0_12px_rgba(139,92,246,0.25)] transition-all duration-200 cursor-default flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]" />
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
