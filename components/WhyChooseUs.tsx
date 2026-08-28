'use client';

import React from 'react';
import { motion } from 'motion/react';
import { SITE_DATA } from '@/data/content';
import { ShieldCheck, Smartphone, Sparkles, Target, ArrowRight } from 'lucide-react';

export function WhyChooseUs() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#155EEF]" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-[#155EEF]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#155EEF]" />;
      case 'Target':
        return <Target className="w-5 h-5 text-[#155EEF]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#155EEF]" />;
    }
  };

  return (
    <section
      id="why-us"
      className="py-24 md:py-32 bg-[#F5F8FC] text-[#101828] border-b border-[#E4E7EC] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-mono font-bold tracking-[0.2em] text-[#155EEF] uppercase mb-4 shadow-sm">
            WHY RJ GROUP
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101828] leading-tight">
            Technology Should Solve Problems, Not Create Them.
          </h2>
          <p className="mt-4 text-[#475467] text-base sm:text-lg leading-relaxed">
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
              className="p-8 sm:p-10 rounded-2xl sm:rounded-3xl bg-white border border-[#E4E7EC] hover:border-[#155EEF]/60 hover:shadow-[0_12px_32px_rgba(21,94,239,0.06)] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3.5 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] group-hover:bg-[#155EEF] group-hover:text-white transition-colors">
                    {getIcon(pillar.iconName)}
                  </div>
                  <span className="text-xs font-mono font-bold tracking-widest text-[#98A2B3] uppercase">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#101828] tracking-tight mb-3 group-hover:text-[#155EEF] transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-[#475467] text-sm sm:text-base leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#F2F4F7] flex items-center justify-between text-xs text-[#667085] font-mono">
                <span>PILLAR / {pillar.metric.toUpperCase()}</span>
                <span className="text-[#155EEF] font-semibold">RJ GROUP STANDARD</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Supporting Banner */}
        <div className="mt-12 p-8 sm:p-10 rounded-2xl sm:rounded-3xl bg-white border border-[#E4E7EC] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h4 className="text-xl font-bold text-[#101828]">Ready to elevate your digital presence?</h4>
            <p className="text-sm text-[#475467]">
              Direct founder collaboration from initial discovery through deployment and beyond.
            </p>
          </div>
          <a
            href="#contact"
            className="px-7 py-3.5 bg-[#155EEF] hover:bg-[#2563EB] text-white font-semibold text-sm rounded-full shadow-[0_1px_2px_rgba(16,24,40,0.05),0_4px_12px_rgba(21,94,239,0.25)] hover:shadow-[0_6px_16px_rgba(21,94,239,0.35)] transition-all inline-flex items-center gap-2 shrink-0"
          >
            <span>Let&apos;s Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
}
