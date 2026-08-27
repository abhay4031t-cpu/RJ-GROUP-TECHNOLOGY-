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
  const [imageError, setImageError] = useState(false);
  const photoSrc = customPhotoUrl || config.founder.imagePath;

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
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center pt-28 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-black text-white"
    >
      {/* Subtle Background Architectural Grid and Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:32px_32px] opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <motion.div
            id="hero-copy-column"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 md:space-y-8"
          >
            {/* Small Label / Badge */}
            <div className="inline-flex items-center gap-2 self-start flex-wrap">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-300 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                {config.company.name.toUpperCase()}
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-950 border border-neutral-800/80 text-[11px] text-neutral-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-neutral-300" />
                {config.founder.status}
              </span>
            </div>

            {/* Large Headline */}
            <h1
              id="hero-main-headline"
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
            >
              {config.company.slogan}
            </h1>

            {/* Supporting Text */}
            <p
              id="hero-supporting-text"
              className="text-lg sm:text-xl md:text-xl text-neutral-400 font-normal leading-relaxed max-w-2xl"
            >
              {config.company.subSlogan}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                id="hero-btn-explore-services"
                onClick={() => scrollTo('services')}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-bold text-base rounded-full hover:bg-neutral-200 transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.15)] focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                id="hero-btn-lets-work-together"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-neutral-950 text-white font-semibold text-base rounded-full border border-neutral-800 hover:border-neutral-600 hover:bg-neutral-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-neutral-700 cursor-pointer"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5 text-neutral-400 group-hover:text-white" />
              </button>
            </div>

            {/* Value Trust Points */}
            <div className="pt-4 border-t border-neutral-900 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-neutral-300 shrink-0" />
                <span>Founder-Led Execution</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-neutral-300 shrink-0" />
                <span>AI-Powered Automation</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <span className="w-2 h-2 rounded-full bg-neutral-400 shrink-0" />
                <span>Modern Web Architecture</span>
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
                className="group relative rounded-2xl p-3 bg-gradient-to-b from-neutral-800/80 via-neutral-900 to-black border border-neutral-800 shadow-2xl overflow-hidden transition-all duration-500 hover:border-neutral-700"
              >
                {/* Header Tag / Role */}
                <div className="flex items-center justify-between px-3 py-2 border-b border-neutral-800/80 mb-3 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                    <span className="font-mono tracking-[0.25em] text-[11px] font-bold text-neutral-300 uppercase">
                      {config.founder.roleLabel}
                    </span>
                  </div>
                  <span className="text-[10px] tracking-wider text-neutral-500 font-mono">
                    RJ GROUP TECH
                  </span>
                </div>

                {/* Portrait Image Frame */}
                <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800/90 shadow-inner group">
                  {!imageError ? (
                    <Image
                      src={photoSrc}
                      alt={config.founder.imageAlt}
                      fill
                      priority
                      className={`object-cover object-top transition-all duration-700 group-hover:scale-[1.02] ${
                        config.founder.monochromeEffect ? 'grayscale contrast-105 group-hover:contrast-110' : ''
                      }`}
                      onError={() => setImageError(true)}
                    />
                  ) : (
                    /* Fallback Minimalist Founder Plate if file is being swapped */
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-neutral-950 text-neutral-400">
                      <div className="w-20 h-20 rounded-full border-2 border-neutral-700 bg-neutral-900 flex items-center justify-center mb-4">
                        <span className="font-extrabold text-2xl text-white">AM</span>
                      </div>
                      <p className="text-xs uppercase font-mono tracking-widest text-neutral-400 mb-1">
                        Founder Portrait
                      </p>
                      <h4 className="text-lg font-bold text-white mb-2">{config.founder.name}</h4>
                    </div>
                  )}

                  {/* Subtle Monochrome Vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

                  {/* Corner Visual Accents */}
                  <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-white/40 pointer-events-none" />
                  <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-white/40 pointer-events-none" />
                  <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-white/40 pointer-events-none" />
                  <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-white/40 pointer-events-none" />
                </div>

                {/* Below Photo Information Box */}
                <div className="pt-4 px-2 pb-1 text-center">
                  <h2
                    id="founder-name-display"
                    className="text-2xl font-bold text-white tracking-tight leading-tight"
                  >
                    {config.founder.name}
                  </h2>
                  <p
                    id="founder-title-display"
                    className="text-sm font-medium text-neutral-400 mt-1 tracking-wide"
                  >
                    {config.founder.title}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 text-neutral-600 hover:text-neutral-400 transition-colors cursor-pointer"
        onClick={() => scrollTo('about')}
      >
        <span className="text-[10px] uppercase font-mono tracking-widest">Scroll</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </div>
    </section>
  );
}

