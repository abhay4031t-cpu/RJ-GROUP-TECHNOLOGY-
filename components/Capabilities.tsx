'use client';

import React from 'react';
import { motion } from 'motion/react';
import { SITE_DATA } from '@/data/content';
import { Layers, CheckCircle } from 'lucide-react';

export function Capabilities() {
  return (
    <section
      id="capabilities"
      className="py-20 md:py-28 bg-white text-[#101828] border-b border-[#E4E7EC] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-mono font-bold tracking-[0.2em] text-[#155EEF] uppercase mb-4 shadow-sm">
            CORE COMPETENCIES
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#101828]">
            Built With Modern Technology.
          </h2>
          <p className="mt-3 text-[#475467] text-sm sm:text-base">
            Disciplined execution using industry-standard engineering practices and reliable digital foundations.
          </p>
        </div>

        {/* Capability Tags */}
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
              className="px-5 py-3 rounded-full bg-[#F5F8FC] border border-[#E4E7EC] hover:border-[#155EEF] hover:bg-[#EFF6FF] transition-all duration-200 flex items-center gap-2.5 shadow-sm group cursor-default"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#155EEF] group-hover:scale-125 transition-transform" />
              <span className="text-xs sm:text-sm font-semibold text-[#344054] group-hover:text-[#155EEF] transition-colors">
                {cap.name}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Trust Indicator */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#667085] uppercase tracking-widest bg-[#F5F8FC] px-4 py-2 rounded-full border border-[#E4E7EC]">
            <CheckCircle className="w-4 h-4 text-[#155EEF]" />
            <span>High Performance • Zero Bloat • Security Hardened</span>
          </div>
        </div>

      </div>
    </section>
  );
}
