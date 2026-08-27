'use client';

import React from 'react';
import { motion } from 'motion/react';
import { SITE_DATA } from '@/data/content';
import { CheckCircle2 } from 'lucide-react';

export function Process() {
  return (
    <section
      id="process"
      className="py-24 md:py-32 bg-black text-white border-t border-neutral-900 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono tracking-[0.2em] text-neutral-400 uppercase mb-4">
            HOW I WORK
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            A Transparent, Step-by-Step Delivery Process.
          </h2>
          <p className="mt-4 text-neutral-400 text-base sm:text-lg leading-relaxed">
            From initial concept to deployment and beyond, every phase is structured for predictable timelines, complete clarity, and high-standard craftsmanship.
          </p>
        </div>

        {/* Process Steps Timeline */}
        <div className="relative">
          {/* Vertical/Horizontal Connecting Line for Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px] bg-neutral-800 -translate-y-12 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
            {SITE_DATA.process.map((step, index) => (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col h-full rounded-2xl bg-neutral-950/90 border border-neutral-800/90 p-6 sm:p-7 hover:border-neutral-600 transition-all duration-300 group"
              >
                {/* Step Circle & Indicator */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-full bg-neutral-900 border-2 border-neutral-700 flex items-center justify-center font-mono font-bold text-white text-sm group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-300 shadow-md">
                    0{index + 1}
                  </div>
                  <span className="text-[11px] font-mono tracking-widest text-neutral-500 uppercase">
                    {step.stepNumber}
                  </span>
                </div>

                {/* Title & Tagline */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-neutral-200 transition-colors">
                    {step.title}
                  </h3>
                  <span className="text-xs font-mono text-neutral-400 block mt-0.5">
                    {step.tagline}
                  </span>
                </div>

                {/* Description */}
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed mb-6 flex-grow">
                  {step.description}
                </p>

                {/* Key Activities */}
                <div className="pt-4 border-t border-neutral-900 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-1">
                    Key Milestones
                  </span>
                  {step.activities.map((act) => (
                    <div key={act} className="flex items-start gap-1.5 text-xs text-neutral-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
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
