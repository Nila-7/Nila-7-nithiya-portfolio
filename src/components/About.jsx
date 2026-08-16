import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Sparkles, Code2, CheckCircle2, FileCode } from 'lucide-react';
import { personalInfo, quickFacts } from '../data/portfolioData';

const iconMap = {
  GraduationCap: GraduationCap,
  MapPin: MapPin,
  Sparkles: Sparkles,
  Code2: Code2,
};

export default function About() {
  return (
    <section id="about" className="py-24 relative z-10 border-t border-white/5">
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
            <FileCode className="w-3.5 h-3.5" />
            <span>Background & Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-syne text-white">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-[#8b5cf6]">Me</span>
          </h2>
          <p className="text-[#9ca3af] text-sm sm:text-base max-w-xl mx-auto">
            Combining Computer Science fundamentals with practical frontend development and software testing experience.
          </p>
        </motion.div>

        {/* Bio Card and Quick Facts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Main Bio Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#8b5cf6]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold font-syne text-white flex items-center gap-2">
                <span>Passionate Frontend Developer & CSE Student</span>
              </h3>
              
              <p className="text-[#e5e5e5] text-sm sm:text-base leading-relaxed">
                {personalInfo.fullBio}
              </p>

              <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <span className="text-xs text-[#9ca3af] block">Graduation</span>
                  <span className="text-sm font-bold font-syne text-white">2027</span>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-[#9ca3af] block">Focus</span>
                  <span className="text-sm font-bold font-syne text-[#a855f7]">React & UI/UX</span>
                </div>
                <div className="space-y-1">
                  <span className="text-xs text-[#9ca3af] block">QA Testing</span>
                  <span className="text-sm font-bold font-syne text-white">Manual & Bug Reporting</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {['Java', 'SQL', 'Data Structures', 'OOP', 'DBMS', 'React.js', 'Tailwind CSS', 'Manual Testing'].map((item) => (
                <span key={item} className="px-3 py-1 rounded-full text-xs font-medium bg-[#8b5cf6]/15 border border-[#8b5cf6]/30 text-[#e5e5e5]">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Quick Facts Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {quickFacts.map((fact) => {
              const IconComponent = iconMap[fact.icon] || Code2;
              return (
                <div 
                  key={fact.label}
                  className="glass-card rounded-xl p-5 flex items-start gap-4 hover:border-[#8b5cf6]/50 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-xl bg-[#8b5cf6]/15 border border-[#8b5cf6]/30 text-[#8b5cf6] group-hover:scale-110 group-hover:bg-[#8b5cf6] group-hover:text-white transition-all duration-300 shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#9ca3af]">{fact.label}</span>
                    <h4 className="text-sm font-bold font-syne text-white">{fact.value}</h4>
                    <p className="text-xs text-[#9ca3af]">{fact.subtext}</p>
                  </div>
                </div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
