'use client';

import React from 'react';
import { motion } from 'motion/react';
import { SITE_DATA } from '@/data/content';
import { CheckCircle2 } from 'lucide-react';

export function Process() {
  return (
    <section
      id="process"
      className="py-24 md:py-32 bg-[#F5F8FC] text-[#101828] border-b border-[#E4E7EC] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-mono font-bold tracking-[0.2em] text-[#155EEF] uppercase mb-4 shadow-sm">
            WORKFLOW & METHODOLOGY
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101828] leading-tight">
            A Transparent, Step-by-Step Delivery Process.
          </h2>
          <p className="mt-4 text-[#475467] text-base sm:text-lg leading-relaxed">
            From initial concept to deployment and beyond, every phase is structured for predictable timelines, complete clarity, and high-standard craftsmanship.
          </p>
        </div>

        {/* Process Steps Timeline */}
        <div className="relative">
          {/* Connecting Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px] bg-[#E4E7EC] -translate-y-12 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-6 relative z-10">
            {SITE_DATA.process.map((step, index) => (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col h-full rounded-2xl sm:rounded-3xl bg-white border border-[#E4E7EC] p-6 sm:p-7 hover:border-[#155EEF]/70 hover:shadow-[0_8px_24px_rgba(21,94,239,0.08)] transition-all duration-300 group"
              >
                {/* Step Circle & Indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] flex items-center justify-center font-mono font-bold text-[#155EEF] text-sm group-hover:bg-[#155EEF] group-hover:text-white transition-all duration-300 shadow-sm">
                    0{index + 1}
                  </div>
                  <span className="text-[11px] font-mono tracking-widest text-[#98A2B3] uppercase font-semibold">
                    {step.stepNumber}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div className="mb-3">
                  <h3 className="text-xl font-bold text-[#101828] tracking-tight group-hover:text-[#155EEF] transition-colors">
                    {step.title}
                  </h3>
                  <span className="text-xs font-mono font-semibold text-[#155EEF] block mt-0.5">
                    {step.tagline}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[#475467] text-xs sm:text-sm leading-relaxed mb-6 flex-grow">
                  {step.description}
                </p>

                {/* Key Activities */}
                <div className="pt-4 border-t border-[#F2F4F7] space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#667085] block mb-1 font-bold">
                    Key Milestones
                  </span>
                  {step.activities.map((act) => (
                    <div key={act} className="flex items-start gap-1.5 text-xs text-[#344054]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#155EEF] shrink-0 mt-0.5" />
                      <span className="text-[11px] leading-snug">{act}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
