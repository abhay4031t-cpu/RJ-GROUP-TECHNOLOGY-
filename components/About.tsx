'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { useSiteConfig } from '@/lib/useSiteConfig';
import { Globe, Bot, Palette, Headphones, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutProps {
  customPhotoUrl?: string | null;
}

export function About({ customPhotoUrl }: AboutProps) {
  const config = useSiteConfig();
  const photoSrc = customPhotoUrl || config.founder.imagePath;

  const statIcons = [
    <Globe key="globe" className="w-5 h-5 text-white" />,
    <Bot key="bot" className="w-5 h-5 text-white" />,
    <Palette key="palette" className="w-5 h-5 text-white" />,
    <Headphones key="headphones" className="w-5 h-5 text-white" />,
  ];

  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-neutral-950 text-white border-t border-neutral-900 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono tracking-[0.2em] text-neutral-400 uppercase mb-4">
            ABOUT THE FOUNDER
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Turning Ideas Into Digital Experiences.
          </h2>
        </div>

        {/* Grid Layout: Founder Profile & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Founder Card with Crop & Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="bg-black border border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-xl">
              
              {/* Photo Card */}
              <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-neutral-900 border border-neutral-800 mb-6 group">
                <Image
                  src={photoSrc}
                  alt={config.founder.name}
                  fill
                  className={`object-cover object-top group-hover:scale-105 transition-transform duration-500 ${
                    config.founder.monochromeEffect ? 'grayscale contrast-105' : ''
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 bg-black/80 backdrop-blur-md rounded-md border border-neutral-700 text-white font-mono text-[11px]">
                    {config.founder.name}
                  </span>
                  <span className="text-[11px] text-neutral-300 font-medium">
                    {config.company.shortName}
                  </span>
                </div>
              </div>

              {/* Title & Core Philosophy Tag */}
              <div className="space-y-3">
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  {config.founder.name}
                </h3>
                <p className="text-sm font-medium text-neutral-400">
                  {config.founder.title}
                </p>

                <div className="pt-4 border-t border-neutral-900 space-y-2.5 text-xs text-neutral-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                    <span>Direct founder communication on every project</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                    <span>Modern web engineering & AI implementation</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                    <span>Long-term reliability and ongoing technical support</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio & Core Digital Solutions Focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 space-y-8"
          >
            {/* Primary Bio Paragraph */}
            <div className="prose prose-invert max-w-none space-y-5 text-neutral-300 text-base sm:text-lg leading-relaxed">
              <p className="text-white text-lg sm:text-xl font-medium leading-relaxed">
                &ldquo;{config.founder.bioIntro}&rdquo;
              </p>

              <p className="text-neutral-400 leading-relaxed">
                {config.founder.bioPhilosophy}
              </p>

              <p className="text-neutral-400 leading-relaxed">
                Whether you need a high-converting web platform, an automated AI agent to answer customer inquiries around the clock, or a complete digital overhaul, RJ GROUP Technology builds with modern standards and zero technical fluff.
              </p>
            </div>

            {/* Structured Capability Pillars / Non-fake Stats */}
            <div className="pt-4">
              <div className="text-xs uppercase font-mono tracking-widest text-neutral-500 mb-4">
                Core Digital Focus Areas
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {config.founder.stats ? (
                  config.founder.stats.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className="p-5 rounded-xl bg-neutral-900/70 border border-neutral-800 hover:border-neutral-700 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="p-2 rounded-lg bg-black border border-neutral-800">
                          {statIcons[idx % statIcons.length]}
                        </span>
                        <span className="text-[11px] font-mono text-neutral-500">0{idx + 1}</span>
                      </div>
                      <h4 className="text-lg font-bold text-white mb-1">{stat.label}</h4>
                      <p className="text-xs text-neutral-400 font-normal">{stat.detail}</p>
                    </div>
                  ))
                ) : null}
              </div>
            </div>

            {/* Quick Contact Link */}
            <div className="pt-2">
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-neutral-300 transition-colors group"
              >
                <span>Discover how we can collaborate</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}

