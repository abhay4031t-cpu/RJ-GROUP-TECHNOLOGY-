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
      className="py-28 md:py-36 bg-black text-white border-t border-b border-neutral-800 relative overflow-hidden"
    >
      {/* Subtle Background Radial Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Subtle Quote Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex p-3 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 mb-8"
        >
          <Quote className="w-6 h-6 rotate-180 text-white" />
        </motion.div>

        {/* Oversized Quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.2] max-w-4xl mx-auto"
        >
          &ldquo;{config.founder.statement}&rdquo;
        </motion.blockquote>

        {/* Attribution Details */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 sm:mt-12 space-y-1"
        >
          <div className="text-lg sm:text-xl font-bold text-white tracking-wide">
            — {config.founder.name}
          </div>
          <div className="text-xs sm:text-sm font-mono tracking-widest text-neutral-400 uppercase">
            {config.founder.title}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
