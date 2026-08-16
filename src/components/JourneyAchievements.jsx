import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Award, 
  Briefcase, 
  ShieldCheck, 
  Trophy, 
  Sparkles, 
  Activity, 
  Presentation, 
  Users, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Zap, 
  Calendar,
  Compass
} from 'lucide-react';
import { journeyTimeline } from '../data/portfolioData';

const iconMap = {
  Activity: Activity,
  GraduationCap: GraduationCap,
  Presentation: Presentation,
  ShieldCheck: ShieldCheck,
  Briefcase: Briefcase,
  Award: Award,
  Users: Users,
  Trophy: Trophy,
};

export default function JourneyAchievements() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedItems, setExpandedItems] = useState({});

  const categories = ['All', 'Current & Internships', 'Leadership', 'Certifications', 'Hackathons & Events'];

  const filteredItems = activeFilter === 'All'
    ? journeyTimeline
    : journeyTimeline.filter(item => item.category === activeFilter);

  const toggleExpand = (id) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="journey" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3 mb-12"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/25 text-xs font-semibold text-[#a855f7]">
            <Compass className="w-3.5 h-3.5" />
            <span>Personal Milestone Roadmap</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-poppins text-white tracking-tight">
            Journey & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-[#8b5cf6] to-indigo-400">Achievements</span>
          </h2>

          <p className="text-[#a855f7] text-sm sm:text-base font-semibold font-poppins tracking-wide">
            Learning • Building • Leading • Growing
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold font-poppins transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white shadow-lg shadow-purple-600/30 scale-105'
                  : 'bg-[#12121e] text-[#9ca3af] hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Vertical Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Central Spine */}
          <div className="absolute top-0 bottom-0 left-4 sm:left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-[#8b5cf6] via-[#a855f7]/40 to-transparent pointer-events-none" />

          <div className="space-y-8 sm:space-y-12">
            {filteredItems.map((item, index) => {
              const IconComponent = iconMap[item.iconType] || Zap;
              const isEven = index % 2 === 0;
              const isExpanded = expandedItems[item.id] ?? false;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  } group`}
                >
                  
                  {/* Central Node Icon Dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 z-20 flex items-center justify-center">
                    <div 
                      className={`w-10 h-10 rounded-full border-2 flex items-center justify-center shadow-xl transition-all duration-300 ${
                        item.isCurrent
                          ? 'bg-emerald-950 border-emerald-400 text-emerald-400 shadow-emerald-500/40 ring-4 ring-emerald-500/20 animate-pulse'
                          : 'bg-[#12121e] border-[#8b5cf6] text-[#8b5cf6] group-hover:bg-[#8b5cf6] group-hover:text-white group-hover:scale-110 shadow-purple-600/30'
                      }`}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Timeline Card Container */}
                  <div className={`w-full sm:w-[calc(50%-2.5rem)] pl-12 sm:pl-0 ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                    <div 
                      className={`glass-card rounded-2xl p-6 relative overflow-hidden transition-all duration-300 border ${
                        item.isCurrent
                          ? 'border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.15)] bg-gradient-to-b from-[#0a1f18]/80 to-[#12121e]/80'
                          : 'hover:border-[#8b5cf6]/50 hover:-translate-y-1 hover:shadow-[0_15px_30px_-10px_rgba(139,92,246,0.25)]'
                      }`}
                    >
                      {/* Top Highlight Indicator */}
                      {item.isCurrent && (
                        <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-500" />
                      )}

                      <div className="space-y-3">
                        {/* Year & Category Header Row */}
                        <div className={`flex flex-wrap items-center gap-2 ${isEven ? 'sm:justify-end' : 'sm:justify-start'}`}>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#8b5cf6]/15 text-[#e5e5e5] border border-[#8b5cf6]/30">
                            <Calendar className="w-3 h-3 text-[#8b5cf6]" />
                            <span>{item.year}</span>
                          </span>

                          {item.isCurrent ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 animate-pulse">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                              <span>{item.badge}</span>
                            </span>
                          ) : (
                            <span className="text-[11px] font-semibold text-[#a855f7] bg-[#8b5cf6]/10 px-2.5 py-0.5 rounded-md border border-[#8b5cf6]/20">
                              {item.badge}
                            </span>
                          )}
                        </div>

                        {/* Title & Subtitle */}
                        <div>
                          <h3 className="text-lg sm:text-xl font-bold font-poppins text-white group-hover:text-[#a855f7] transition-colors leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs font-medium text-[#9ca3af] mt-0.5">
                            {item.subtitle}
                          </p>
                        </div>

                        {/* Highlight Bullet Points */}
                        <div className="space-y-2 pt-2 border-t border-white/10 text-left">
                          {/* Display first highlight always */}
                          <div className="flex items-start gap-2.5 text-xs text-[#e5e5e5] leading-relaxed">
                            <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${item.isCurrent ? 'text-emerald-400' : 'text-[#8b5cf6]'}`} />
                            <span>{item.highlights[0]}</span>
                          </div>

                          {/* Show remaining highlights if expanded or if items <= 2 */}
                          {(isExpanded || item.highlights.length <= 2) && item.highlights.slice(1).map((hl, idx) => (
                            <div key={idx} className="flex items-start gap-2.5 text-xs text-[#e5e5e5] leading-relaxed">
                              <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${item.isCurrent ? 'text-emerald-400' : 'text-[#8b5cf6]'}`} />
                              <span>{hl}</span>
                            </div>
                          ))}
                        </div>

                        {/* Expand / Collapse Button if > 2 highlights */}
                        {item.highlights.length > 2 && (
                          <div className={`pt-1 ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                            <button
                              onClick={() => toggleExpand(item.id)}
                              className="inline-flex items-center gap-1 text-[11px] font-bold font-poppins text-[#a855f7] hover:text-white transition-colors"
                            >
                              <span>{isExpanded ? 'Show less' : `+ ${item.highlights.length - 1} more items`}</span>
                              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        )}

                        {/* Skill / Activity Tags */}
                        <div className={`flex flex-wrap gap-1.5 pt-2 ${isEven ? 'sm:justify-end' : 'sm:justify-start'}`}>
                          {item.tags.map(tag => (
                            <span 
                              key={tag}
                              className="px-2.5 py-0.5 rounded-md bg-[#0a0a0f] border border-white/10 text-[10px] font-medium text-[#9ca3af]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                      </div>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Section Closing Banner */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#12121e] border border-[#8b5cf6]/30 text-sm sm:text-base font-bold font-poppins text-white shadow-xl">
            <span>Still learning. Still building. Still growing. 🚀</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
