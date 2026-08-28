'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SITE_DATA, PortfolioItem } from '@/data/content';
import { useSiteConfig } from '@/lib/useSiteConfig';
import { ArrowUpRight, CheckCircle2, Sparkles, X, Layers, ExternalLink } from 'lucide-react';
import { ProjectImage } from '@/components/ProjectImage';

export function Portfolio() {
  const config = useSiteConfig();
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const portfolioList = config?.portfolio && config.portfolio.length > 0 ? config.portfolio : SITE_DATA.portfolio;
  const categories = ['All', 'Web', 'Landing', 'AI & Automation'];

  const filteredProjects = portfolioList.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Web') return item.category.toLowerCase().includes('web') || item.category.toLowerCase().includes('brand');
    if (activeFilter === 'Landing') return item.category.toLowerCase().includes('landing');
    if (activeFilter === 'AI & Automation') return item.category.toLowerCase().includes('ai');
    return true;
  });

  return (
    <section
      id="portfolio"
      className="py-24 md:py-32 bg-white text-[#101828] border-b border-[#E4E7EC] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-mono font-bold tracking-[0.2em] text-[#155EEF] uppercase mb-4 shadow-sm">
              PORTFOLIO & CASE STUDIES
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101828] leading-tight">
              A Selection of Digital Experiences & Projects.
            </h2>
            <p className="mt-3 text-[#475467] text-base max-w-xl leading-relaxed">
              Demonstrating clean UI architecture, responsive design execution, and AI agent integrations.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  activeFilter === cat
                    ? 'bg-[#155EEF] text-white shadow-sm'
                    : 'bg-[#F5F8FC] text-[#475467] border border-[#E4E7EC] hover:text-[#101828] hover:border-[#CBD5E1]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="group rounded-2xl sm:rounded-3xl bg-white border border-[#E4E7EC] overflow-hidden flex flex-col justify-between hover:border-[#155EEF]/70 hover:shadow-[0_12px_36px_rgba(21,94,239,0.08)] transition-all duration-300"
            >
              {/* Top: Browser Mockup Frame & Image Preview */}
              <div
                className="relative aspect-[16/10] w-full bg-[#F5F8FC] overflow-hidden cursor-pointer border-b border-[#E4E7EC]"
                onClick={() => setSelectedProject(project)}
              >
                <ProjectImage
                  src={project.image}
                  alt={`${project.title} - ${project.category}`}
                  className="group-hover:scale-105 transition-transform duration-500"
                />

                {/* Concept Tag */}
                {project.isConcept && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full border border-[#E4E7EC] text-[10px] font-mono tracking-widest text-[#155EEF] uppercase font-bold shadow-sm">
                      Concept Showcase
                    </span>
                  </div>
                )}

                {/* Overlay Hover Prompt */}
                <div className="absolute inset-0 bg-[#101828]/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                  <span className="px-4 py-2 bg-white text-[#101828] text-xs font-bold rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span>Inspect Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#155EEF]" />
                  </span>
                </div>
              </div>

              {/* Bottom Info Section */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono tracking-wider text-[#155EEF] uppercase font-bold">
                      {project.category}
                    </span>
                    <span className="text-xs text-[#98A2B3] font-mono font-semibold">0{index + 1}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#101828] tracking-tight mb-2 group-hover:text-[#155EEF] transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-[#475467] text-sm leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>
                </div>

                {/* Tech Pills & Action Button */}
                <div className="pt-4 border-t border-[#F2F4F7] flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-[#F5F8FC] border border-[#E4E7EC] text-[#344054] text-[11px] font-medium rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#155EEF] hover:text-[#1E40AF] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Inspection Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25 }}
                className="relative w-full max-w-3xl bg-white border border-[#E4E7EC] rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col text-[#101828]"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 text-[#475467] hover:text-[#101828] hover:bg-[#F5F8FC] border border-[#E4E7EC] transition-colors cursor-pointer shadow-sm"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header Preview Frame */}
                <div className="relative aspect-[16/9] w-full bg-[#F5F8FC] border-b border-[#E4E7EC] shrink-0 overflow-hidden">
                  <ProjectImage
                    src={selectedProject.image}
                    alt={`${selectedProject.title} - ${selectedProject.category}`}
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/40 to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-6 right-6 pointer-events-none">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#155EEF] font-bold block mb-1">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Modal Body */}
                <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-widest text-[#667085] mb-2 font-bold">
                      Project Overview
                    </h4>
                    <p className="text-[#475467] text-sm sm:text-base leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="p-5 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE]">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-[#155EEF] mb-3 flex items-center gap-2 font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Architecture & Execution Highlights</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedProject.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-2 text-xs sm:text-sm text-[#1E3A8A]">
                          <CheckCircle2 className="w-4 h-4 text-[#155EEF] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack & Role */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-2xl bg-[#F5F8FC] border border-[#E4E7EC]">
                      <span className="text-[#667085] font-mono uppercase tracking-wider block mb-1 font-bold">
                        Role & Scope
                      </span>
                      <span className="text-[#101828] font-semibold">{selectedProject.role}</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#F5F8FC] border border-[#E4E7EC]">
                      <span className="text-[#667085] font-mono uppercase tracking-wider block mb-1 font-bold">
                        Technology Focus
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {selectedProject.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 bg-white border border-[#E4E7EC] text-[#344054] text-[10px] rounded font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-4 sm:p-6 border-t border-[#E4E7EC] bg-[#F8FAFC] flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                  <span className="text-xs text-[#667085] text-center sm:text-left">
                    Custom modular project architecture
                  </span>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="w-full sm:w-auto px-6 py-2.5 bg-[#155EEF] hover:bg-[#2563EB] text-white font-semibold text-sm rounded-full shadow-sm transition-colors text-center"
                  >
                    Build Something Similar
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
