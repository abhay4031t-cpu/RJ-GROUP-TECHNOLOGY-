'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { useSiteConfig } from '@/lib/useSiteConfig';
import { ArrowRight, ArrowDown, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  customPhotoUrl?: string | null;
}

export function Hero({ customPhotoUrl }: HeroProps) {
  const config = useSiteConfig();
  const [failedPhotoSrc, setFailedPhotoSrc] = useState<string | null>(null);
  const photoSrc = customPhotoUrl || config.founder.imagePath || '/abhay-maurya.jpg';
  const hasImageError = failedPhotoSrc === photoSrc;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] lg:min-h-[94vh] flex items-center justify-center pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#FFFFFF] text-[#101828]"
    >
      {/* Subtle Background Architectural Mesh and Soft Blue Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#E2E8F0_1px,transparent_1px)] [background-size:28px_28px] opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#EFF6FF]/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-10 right-10 w-[350px] h-[350px] bg-blue-50/50 rounded-full blur-2xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <motion.div
            id="hero-copy-column"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 md:space-y-8"
          >
            {/* Small Brand & Status Badge */}
            <div className="inline-flex items-center gap-2 self-start flex-wrap">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-bold uppercase tracking-[0.18em] text-[#155EEF] shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#155EEF] animate-pulse" />
                {config.company.name}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E4E7EC] text-xs font-medium text-[#475467] shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#155EEF]" />
                <span>{config.founder.status}</span>
              </span>
            </div>

            {/* Large Bold Headline */}
            <h1
              id="hero-main-headline"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#101828] leading-[1.08]"
            >
              BUILDING TRUST.<br />
              <span className="text-[#155EEF]">CREATING VALUE.</span>
            </h1>

            {/* Supporting Text */}
            <p
              id="hero-supporting-text"
              className="text-lg sm:text-xl text-[#475467] font-normal leading-relaxed max-w-2xl"
            >
              {config.company.subSlogan || 'RJ GROUP delivers modern digital solutions that help businesses build a stronger online presence, automate operations, and grow digitally.'}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-btn-explore-services"
                onClick={() => scrollTo('services')}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#155EEF] hover:bg-[#2563EB] text-white font-bold text-base rounded-full transition-all duration-200 shadow-[0_1px_2px_rgba(16,24,40,0.05),0_4px_16px_rgba(21,94,239,0.3)] hover:shadow-[0_6px_20px_rgba(21,94,239,0.4)] focus:outline-none focus:ring-2 focus:ring-[#155EEF]/50 cursor-pointer"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                id="hero-btn-partner-network"
                onClick={() => scrollTo('partner-network')}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white hover:bg-[#F8FAFC] text-[#101828] font-semibold text-base rounded-full border border-[#E4E7EC] hover:border-[#CBD5E1] transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#155EEF]/20 cursor-pointer"
              >
                <span>Become a Partner</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 text-[#155EEF]" />
              </button>
            </div>

            {/* Value Trust Points */}
            <div className="pt-5 border-t border-[#E4E7EC] grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-medium text-[#475467]">
              <div className="flex items-center gap-2">
                <div className="p-1 rounded-md bg-[#EFF6FF] text-[#155EEF]">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                </div>
                <span>Founder-Led Execution</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="p-1 rounded-md bg-[#EFF6FF] text-[#155EEF]">
                  <Sparkles className="w-4 h-4 shrink-0" />
                </div>
                <span>AI Automation Workflows</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <div className="p-1 rounded-md bg-[#EFF6FF] text-[#155EEF]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                </div>
                <span>Modern Web Standards</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Founder Portrait Card */}
          <motion.div
            id="hero-portrait-column"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="w-full max-w-md">
              {/* Portrait Container */}
              <div
                id="founder-portrait-card"
                className="group relative rounded-2xl sm:rounded-3xl p-3 sm:p-4 bg-white border border-[#E4E7EC] shadow-[0_12px_36px_-6px_rgba(16,24,40,0.08),0_4px_16px_rgba(16,24,40,0.04)] overflow-hidden transition-all duration-300 hover:border-[#CBD5E1]"
              >
                {/* Header Tag / Role */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-[#F2F4F7] mb-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#155EEF]" />
                    <span className="font-mono tracking-[0.2em] text-[11px] font-bold text-[#155EEF] uppercase">
                      {config.founder.roleLabel || 'FOUNDER'}
                    </span>
                  </div>
                  <span className="text-[10px] tracking-wider text-[#C9973E] font-bold font-mono uppercase bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-full">
                    RJ GROUP TECH
                  </span>
                </div>

                {/* Portrait Image Frame */}
                <div className="relative aspect-[4/5] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#F8FAFC] border border-[#E4E7EC] shadow-inner group">
                  {!hasImageError ? (
                    <Image
                      key={photoSrc}
                      src={photoSrc}
                      alt={config.founder.imageAlt}
                      fill
                      priority
                      unoptimized
                      className={`object-cover object-center transition-all duration-500 group-hover:scale-[1.02] ${
                        config.founder.monochromeEffect ? 'grayscale contrast-125' : ''
                      }`}
                      onError={() => setFailedPhotoSrc(photoSrc)}
                    />
                  ) : (
                    /* Fallback Minimalist Founder Plate if file is being swapped */
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#F8FAFC] text-[#475467]">
                      <div className="w-20 h-20 rounded-full border-2 border-[#DBEAFE] bg-[#EFF6FF] flex items-center justify-center mb-4">
                        <span className="font-extrabold text-2xl text-[#155EEF]">AM</span>
                      </div>
                      <p className="text-xs uppercase font-mono tracking-widest text-[#667085] mb-1">
                        Founder Portrait
                      </p>
                      <h4 className="text-lg font-bold text-[#101828] mb-2">{config.founder.name}</h4>
                    </div>
                  )}

                  {/* Subtle Light Soft Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                  {/* Overlay Name Tag */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/90 backdrop-blur-md border border-white/80 shadow-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-[#101828]">{config.founder.name}</h4>
                        <p className="text-[11px] text-[#475467] font-medium">{config.founder.title}</p>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-emerald-500" title="Active" />
                    </div>
                  </div>
                </div>

                {/* Below Photo Information Box */}
                <div className="pt-3 px-2 pb-1 text-center">
                  <p className="text-xs text-[#667085] italic">
                    &ldquo;{config.founder.statement}&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-[#98A2B3] hover:text-[#155EEF] transition-colors cursor-pointer"
        onClick={() => scrollTo('about')}
      >
        <span className="text-[10px] uppercase font-mono tracking-widest">Scroll</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce text-[#155EEF]" />
      </div>
    </section>
  );
}

