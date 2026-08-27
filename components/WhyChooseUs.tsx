'use client';

import React from 'react';
import { motion } from 'motion/react';
import { SITE_DATA } from '@/data/content';
import { ShieldCheck, Smartphone, Sparkles, Target, ArrowRight } from 'lucide-react';

export function WhyChooseUs() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-white" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-white" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-white" />;
      case 'Target':
        return <Target className="w-6 h-6 text-white" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-white" />;
    }
  };

  return (
    <section
      id="why-us"
      className="py-24 md:py-32 bg-neutral-950 text-white border-t border-neutral-900 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono tracking-[0.2em] text-neutral-400 uppercase mb-4">
            WHY RJ GROUP TECHNOLOGY?
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Technology Should Solve Problems, Not Create Them.
          </h2>
          <p className="mt-4 text-neutral-400 text-base sm:text-lg leading-relaxed">
            We avoid bloat, fragile frameworks, and complicated jargon. Every system we deliver is engineered for clarity, speed, and real business results.
          </p>
        </div>

        {/* 4 Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SITE_DATA.whyUs.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-8 sm:p-10 rounded-2xl bg-black border border-neutral-800/90 hover:border-neutral-600 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 group-hover:bg-neutral-800 group-hover:border-neutral-700 transition-colors">
                    {getIcon(pillar.iconName)}
                  </div>
                  <span className="text-xs font-mono tracking-widest text-neutral-500 uppercase">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white tracking-tight mb-3">
                  {pillar.title}
                </h3>

                <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-neutral-900 flex items-center justify-between text-xs text-neutral-500 font-mono">
                <span>PILLAR / {pillar.metric.toUpperCase()}</span>
                <span className="text-neutral-300">RJ GROUP STANDARD</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Supporting Banner */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-neutral-900 via-neutral-900/60 to-black border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-bold text-white">Ready to elevate your digital presence?</h4>
            <p className="text-xs sm:text-sm text-neutral-400">
              Direct founder collaboration from initial discovery through deployment and beyond.
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 bg-white text-black font-semibold text-sm rounded-full hover:bg-neutral-200 transition-colors inline-flex items-center gap-2 shrink-0"
          >
            <span>Let&apos;s Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
