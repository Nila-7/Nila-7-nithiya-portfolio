import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Mail, 
  Code2, 
  Sparkles, 
  CheckCircle2, 
  Atom, 
  Terminal, 
  Database, 
  Zap, 
  GitBranch, 
  Flame, 
  Globe, 
  Layout, 
  Bot, 
  Coffee, 
  Layers, 
  Server,
  Workflow
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

// Technology constellation items around the center core
const techConstellation = [
  { name: 'AI', icon: Bot, color: 'text-[#a855f7]', bg: 'bg-purple-500/10 border-purple-500/30', x: 0, y: -110, delay: 0 },
  { name: 'React', icon: Atom, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/30', x: -95, y: -70, delay: 0.2 },
  { name: 'JavaScript', icon: Code2, color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/30', x: 95, y: -70, delay: 0.4 },
  { name: 'HTML5', icon: Globe, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30', x: -125, y: 0, delay: 0.6 },
  { name: 'TypeScript', icon: Layers, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30', x: 125, y: 0, delay: 0.8 },
  { name: 'CSS3', icon: Layout, color: 'text-[#8b5cf6]', bg: 'bg-violet-500/10 border-violet-500/30', x: -95, y: 70, delay: 1.0 },
  { name: 'Python', icon: Terminal, color: 'text-yellow-300', bg: 'bg-yellow-500/10 border-yellow-500/30', x: 95, y: 70, delay: 1.2 },
  { name: 'Node.js', icon: Server, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30', x: -50, y: 120, delay: 1.4 },
  { name: 'Java', icon: Coffee, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/30', x: 50, y: 120, delay: 1.6 },
];

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-poppins tracking-tight leading-[1.15] text-white">
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-[#8b5cf6]">{personalInfo.name}</span>
              </h1>
              <p className="text-lg sm:text-xl lg:text-2xl font-semibold font-poppins text-[#a855f7] leading-snug">
                {personalInfo.tagline}
              </p>
            </div>

            {/* Short Line Subtext */}
            <p className="text-base sm:text-lg text-[#9ca3af] max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              {personalInfo.shortBio}
            </p>

            {/* Highlights bullet points */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-[#e5e5e5] pt-1">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8b5cf6]" />
                <span>B.E. Computer Science (2027)</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8b5cf6]" />
                <span>React.js & Modern UI</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8b5cf6]" />
                <span>Frontend & QA Testing</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-poppins font-bold text-sm text-white bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] hover:from-[#9353d3] hover:to-[#6d28d9] shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-poppins font-bold text-sm text-[#e5e5e5] bg-[#12121e] border border-[#8b5cf6]/30 hover:border-[#8b5cf6]/70 hover:bg-[#18182b] hover:text-white transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-[#8b5cf6]" />
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Tech Pill Badges */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-center lg:justify-start gap-3 flex-wrap text-xs text-[#9ca3af]">
              <span>Core Stacks:</span>
              {['React.js', 'Tailwind CSS', 'JavaScript', 'Java', 'SQL', 'Git'].map((tech) => (
                <span key={tech} className="px-2.5 py-1 rounded-md bg-[#12121e] border border-white/10 text-white font-medium">
                  {tech}
                </span>
              ))}
            </div>

          </motion.div>

          {/* Right Visual Showcase Column (Animated Technology Constellation) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-72 sm:w-88 lg:w-[26rem] aspect-square">
              {/* Outer Glowing Pulsing Ring */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-r from-[#8b5cf6] via-[#a855f7] to-[#6366f1] opacity-70 blur-lg animate-pulse" />
              
              {/* Main Visual Frame Container */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-[#8b5cf6]/40 bg-[#0c0c16] shadow-2xl flex items-center justify-center p-4">
                
                {/* Background Rotating Ring Grids */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-dashed border-[#8b5cf6]/25 pointer-events-none"
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                  className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full border border-[#a855f7]/20 pointer-events-none"
                />

                {/* Central Abstract Glowing Core Node */}
                <motion.div 
                  animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-tr from-[#8b5cf6]/30 via-[#12121e] to-[#a855f7]/30 border-2 border-[#8b5cf6]/60 shadow-[0_0_40px_rgba(139,92,246,0.5)] backdrop-blur-md"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#8b5cf6]/20 border border-[#8b5cf6]/40 flex items-center justify-center text-[#a855f7] shadow-inner mb-1">
                    <Code2 className="w-6 h-6 animate-pulse" />
                  </div>
                  <span className="text-[11px] font-extrabold font-poppins text-white tracking-widest uppercase">
                    AI • CODE
                  </span>
                  <span className="text-[9px] font-medium text-[#a855f7]">STACK CORE</span>
                </motion.div>

                {/* Floating Orbiting Tech Badges */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {techConstellation.map((t) => {
                    const IconComp = t.icon;
                    return (
                      <motion.div
                        key={t.name}
                        animate={{ 
                          y: [t.y - 4, t.y + 4, t.y - 4],
                          x: [t.x - 3, t.x + 3, t.x - 3],
                          scale: [0.96, 1.04, 0.96]
                        }}
                        transition={{ 
                          duration: 4 + Math.random() * 2, 
                          repeat: Infinity, 
                          ease: 'easeInOut',
                          delay: t.delay 
                        }}
                        style={{ position: 'absolute', transform: `translate(${t.x}px, ${t.y}px)` }}
                        className={`px-2.5 py-1 rounded-xl backdrop-blur-md border text-[11px] font-bold font-poppins text-white shadow-lg flex items-center gap-1.5 ${t.bg}`}
                      >
                        <IconComp className={`w-3.5 h-3.5 ${t.color}`} />
                        <span>{t.name}</span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Bottom Tech Bar inside frame */}
                <div className="absolute bottom-16 left-4 right-4 flex items-center justify-center gap-2 text-[10px] font-semibold text-[#9ca3af] bg-[#0a0a0f]/60 backdrop-blur-md py-1 px-3 rounded-full border border-white/5">
                  <Sparkles className="w-3 h-3 text-[#a855f7]" />
                  <span>AI • SQL • Firebase • Git • Automation</span>
                </div>

                {/* Bottom Overlay Card */}
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-[#0a0a0f]/90 backdrop-blur-md border border-[#8b5cf6]/40 shadow-xl flex items-center gap-3 z-20">
                  <div className="w-10 h-10 rounded-lg bg-[#8b5cf6]/20 border border-[#8b5cf6]/50 flex items-center justify-center text-[#a855f7] shrink-0">
                    <Workflow className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold font-poppins text-white">Developer & AI Explorer</h4>
                    <p className="text-[11px] text-[#9ca3af]">Building • Learning • Automating</p>
                  </div>
                </div>

              </div>

              {/* Top Floating Badge */}
              <div className="absolute -top-4 -right-2 sm:-right-4 px-3 py-1.5 rounded-lg bg-[#12121e]/95 border border-[#8b5cf6]/50 text-xs font-bold text-white shadow-xl backdrop-blur-md flex items-center gap-1.5 z-20">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Developer • AI • Automation</span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
