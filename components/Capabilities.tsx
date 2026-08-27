'use client';

import React from 'react';
import { motion } from 'motion/react';
import { SITE_DATA } from '@/data/content';
import { Layers, CheckCircle } from 'lucide-react';

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="py-20 md:py-28 bg-neutral-950 text-white border-t border-neutral-900 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono tracking-[0.2em] text-neutral-400 uppercase mb-4">
            CORE COMPETENCIES
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Built With Modern Technology.
          </h2>
          <p className="mt-3 text-neutral-400 text-xs sm:text-sm">
            Disciplined execution using industry-standard engineering practices and reliable digital foundations.
          </p>
        </div>

        {/* Minimal Capability Tags */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto"
        >
          {SITE_DATA.capabilities.map((cap) => (
            <div
              key={cap.name}
              className="px-5 py-3 rounded-full bg-black border border-neutral-800 hover:border-neutral-600 transition-all duration-200 flex items-center gap-2.5 shadow-sm group"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-neutral-500 group-hover:bg-white transition-colors" />
              <span className="text-xs sm:text-sm font-medium text-neutral-300 group-hover:text-white transition-colors">
                {cap.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Minimal Trust Indicator */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-neutral-500 uppercase tracking-widest">
            <CheckCircle className="w-3.5 h-3.5 text-neutral-400" />
            <span>High Performance • Zero Bloat • Security Hardened</span>
          </div>
        </div>

      </div>
    </section>
  );
}
