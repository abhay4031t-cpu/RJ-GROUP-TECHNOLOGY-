'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { SITE_DATA, PortfolioItem } from '@/data/content';
import { ArrowUpRight, CheckCircle2, Sparkles, X, Layers, ExternalLink } from 'lucide-react';

export function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const categories = ['All', 'Web', 'Landing', 'AI & Automation'];

  const filteredProjects = SITE_DATA.portfolio.filter((item) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Web') return item.category.toLowerCase().includes('web') || item.category.toLowerCase().includes('brand');
    if (activeFilter === 'Landing') return item.category.toLowerCase().includes('landing');
    if (activeFilter === 'AI & Automation') return item.category.toLowerCase().includes('ai');
    return true;
  });

  return (
    <section
      id="portfolio"
      className="py-24 md:py-32 bg-neutral-950 text-white border-t border-neutral-900 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono tracking-[0.2em] text-neutral-400 uppercase mb-4">
              SELECTED WORK
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              A Selection of Digital Experiences & Projects.
            </h2>
            <p className="mt-3 text-neutral-400 text-sm sm:text-base max-w-xl">
              Demonstrating clean UI architecture, responsive design execution, and AI agent integrations.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  activeFilter === cat
                    ? 'bg-white text-black shadow-md'
                    : 'bg-neutral-900 text-neutral-400 border border-neutral-800 hover:text-white hover:border-neutral-700'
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
              className="group rounded-2xl bg-black border border-neutral-800 overflow-hidden flex flex-col justify-between hover:border-neutral-600 transition-all duration-300 shadow-xl"
            >
              {/* Top: Browser Mockup Frame & Image Preview */}
              <div
                className="relative aspect-[16/10] w-full bg-neutral-900 overflow-hidden cursor-pointer border-b border-neutral-800"
                onClick={() => setSelectedProject(project)}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover object-top grayscale group-hover:scale-105 transition-transform duration-500"
                />

                {/* Concept Tag */}
                {project.isConcept && (
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 bg-black/80 backdrop-blur-md rounded-full border border-neutral-700 text-[10px] font-mono tracking-widest text-neutral-300 uppercase">
                      Concept Showcase
                    </span>
                  </div>
                )}

                {/* Overlay Hover Prompt */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-4 py-2 bg-white text-black text-xs font-bold rounded-full shadow-lg flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span>Inspect Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* Bottom Info Section */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono tracking-wider text-neutral-400 uppercase font-semibold">
                      {project.category}
                    </span>
                    <span className="text-[11px] text-neutral-500 font-mono">0{index + 1}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight mb-2 group-hover:text-neutral-200 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-neutral-400 text-sm leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>
                </div>

                {/* Tech Pills & Action Button */}
                <div className="pt-4 border-t border-neutral-900 flex items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 2).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 text-neutral-400 text-[11px] rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-neutral-300 transition-colors shrink-0"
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
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25 }}
                className="relative w-full max-w-3xl bg-neutral-950 border border-neutral-700 rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/80 text-white hover:bg-neutral-800 border border-neutral-700 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header Preview Frame */}
                <div className="relative aspect-[16/9] w-full bg-neutral-900 border-b border-neutral-800 shrink-0">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    className="object-cover object-top grayscale"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-black/30" />
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-bold block mb-1">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Modal Body */}
                <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2">
                      Project Overview
                    </h4>
                    <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <div className="p-5 rounded-xl bg-black border border-neutral-800">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Architecture & Execution Highlights</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedProject.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300">
                          <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack & Role */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
                      <span className="text-neutral-500 font-mono uppercase tracking-wider block mb-1">
                        Role & Scope
                      </span>
                      <span className="text-white font-medium">{selectedProject.role}</span>
                    </div>

                    <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800">
                      <span className="text-neutral-500 font-mono uppercase tracking-wider block mb-1">
                        Technology Focus
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {selectedProject.technologies.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 bg-black border border-neutral-800 text-neutral-300 text-[10px] rounded"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="p-4 sm:p-6 border-t border-neutral-900 bg-neutral-950 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                  <span className="text-xs text-neutral-500 text-center sm:text-left">
                    Custom modular project architecture
                  </span>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="w-full sm:w-auto px-6 py-2.5 bg-white text-black font-semibold text-sm rounded-full hover:bg-neutral-200 transition-colors text-center"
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
