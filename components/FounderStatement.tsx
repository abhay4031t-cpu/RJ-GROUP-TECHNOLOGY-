'use client';

import React from 'react';
import { motion } from 'motion/react';
import { useSiteConfig } from '@/lib/useSiteConfig';
import { Quote } from 'lucide-react';

export function FounderStatement() {
  const config = useSiteConfig();

  return (
    <section
      id="founder-statement"
      className="py-24 md:py-32 bg-gradient-to-b from-[#F5F8FC] via-[#EFF6FF]/60 to-[#F5F8FC] text-[#101828] border-b border-[#E4E7EC] relative overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Subtle Quote Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex p-3.5 rounded-2xl bg-white border border-[#DBEAFE] text-[#155EEF] shadow-sm mb-8"
        >
          <Quote className="w-6 h-6 rotate-180 text-[#155EEF]" />
        </motion.div>

        {/* Oversized Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#101828] leading-[1.25] max-w-4xl mx-auto"
        >
          &ldquo;{config.founder.statement}&rdquo;
        </motion.blockquote>

        {/* Attribution Details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 sm:mt-10 space-y-1.5"
        >
          <div className="text-lg sm:text-xl font-bold text-[#101828] tracking-wide">
            — {config.founder.name}
          </div>
          <div className="text-xs sm:text-sm font-mono font-semibold tracking-widest text-[#155EEF] uppercase">
            {config.founder.title}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
