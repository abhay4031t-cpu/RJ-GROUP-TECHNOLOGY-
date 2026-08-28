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
  const photoSrc = customPhotoUrl || config.founder.imagePath || '/abhay-maurya.jpg';

  const statIcons = [
    <Globe key="globe" className="w-5 h-5 text-[#155EEF]" />,
    <Bot key="bot" className="w-5 h-5 text-[#155EEF]" />,
    <Palette key="palette" className="w-5 h-5 text-[#155EEF]" />,
    <Headphones key="headphones" className="w-5 h-5 text-[#155EEF]" />,
  ];

  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[#F5F8FC] text-[#101828] border-t border-b border-[#E4E7EC] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-mono font-bold tracking-[0.2em] text-[#155EEF] uppercase mb-4 shadow-sm">
            ABOUT THE FOUNDER
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101828] leading-tight">
            Building Digital Experiences That Move Businesses Forward.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#475467] leading-relaxed">
            RJ GROUP is led by Abhay Maurya, delivering hands-on engineering, thoughtful UI/UX, and intelligent AI automation for brands worldwide.
          </p>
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
            <div className="bg-white border border-[#E4E7EC] rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(16,24,40,0.04)] hover:border-[#CBD5E1] transition-all">
              
              {/* Photo Card */}
              <div className="relative aspect-[3/4] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#F8FAFC] border border-[#E4E7EC] mb-6 group">
                <Image
                  key={photoSrc}
                  src={photoSrc}
                  alt={config.founder.name}
                  fill
                  unoptimized
                  className={`object-cover object-center group-hover:scale-105 transition-transform duration-500 ${
                    config.founder.monochromeEffect ? 'grayscale contrast-125' : ''
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg border border-white/80 text-[#101828] font-bold text-xs shadow-sm">
                    {config.founder.name}
                  </span>
                  <span className="text-[11px] text-white font-mono font-semibold uppercase tracking-wider bg-black/40 px-2.5 py-1 rounded-md backdrop-blur-sm">
                    {config.company.shortName}
                  </span>
                </div>
              </div>

              {/* Title & Core Philosophy Tag */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-[#101828] tracking-tight">
                    {config.founder.name}
                  </h3>
                  <span className="text-xs font-mono font-bold text-[#C9973E] bg-amber-50 border border-amber-200/60 px-2.5 py-0.5 rounded-full">
                    FOUNDER
                  </span>
                </div>
                <p className="text-sm font-medium text-[#475467]">
                  {config.founder.title}
                </p>

                <div className="pt-4 border-t border-[#F2F4F7] space-y-2.5 text-xs text-[#344054]">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1 rounded-md bg-[#EFF6FF] text-[#155EEF]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    </div>
                    <span>Direct founder collaboration on every project</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="p-1 rounded-md bg-[#EFF6FF] text-[#155EEF]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    </div>
                    <span>Modern web engineering & AI implementation</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="p-1 rounded-md bg-[#EFF6FF] text-[#155EEF]">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    </div>
                    <span>Long-term reliability and technical support</span>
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
            <div className="space-y-5 text-[#475467] text-base sm:text-lg leading-relaxed">
              <div className="p-6 rounded-2xl bg-white border border-[#E4E7EC] shadow-sm">
                <p className="text-[#101828] text-lg sm:text-xl font-semibold leading-relaxed">
                  &ldquo;{config.founder.bioIntro}&rdquo;
                </p>
              </div>

              <p className="leading-relaxed">
                {config.founder.bioPhilosophy}
              </p>

              <p className="leading-relaxed text-[#475467]">
                Whether you need a high-converting web platform, an automated AI agent to answer customer inquiries around the clock, or a complete digital overhaul, RJ GROUP builds with modern standards, clean architectures, and measurable business value.
              </p>
            </div>

            {/* Structured Capability Pillars */}
            <div className="pt-2">
              <div className="text-xs uppercase font-mono font-bold tracking-widest text-[#667085] mb-4">
                Core Digital Focus Areas
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {config.founder.stats ? (
                  config.founder.stats.map((stat, idx) => (
                    <div
                      key={stat.label}
                      className="p-5 rounded-2xl bg-white border border-[#E4E7EC] hover:border-[#155EEF]/50 hover:shadow-md transition-all"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="p-2.5 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE]">
                          {statIcons[idx % statIcons.length]}
                        </span>
                        <span className="text-xs font-mono font-semibold text-[#98A2B3]">0{idx + 1}</span>
                      </div>
                      <h4 className="text-lg font-bold text-[#101828] mb-1">{stat.label}</h4>
                      <p className="text-xs text-[#667085] font-normal leading-relaxed">{stat.detail}</p>
                    </div>
                  ))
                ) : null}
              </div>
            </div>

            {/* Quick Link */}
            <div className="pt-2">
              <a
                href="#services"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#155EEF] hover:text-[#1E40AF] transition-colors group"
              >
                <span>Discover our services & capabilities</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}

