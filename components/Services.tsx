'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceItem } from '@/data/content';
import { useSiteConfig } from '@/lib/useSiteConfig';
import {
  Globe,
  Bot,
  Layout,
  Palette,
  Server,
  Cpu,
  ArrowUpRight,
  CheckCircle,
  X,
  Sparkles,
} from 'lucide-react';

export function Services() {
  const config = useSiteConfig();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className="w-6 h-6" />;
      case 'Bot':
        return <Bot className="w-6 h-6" />;
      case 'Layout':
        return <Layout className="w-6 h-6" />;
      case 'Palette':
        return <Palette className="w-6 h-6" />;
      case 'Server':
        return <Server className="w-6 h-6" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6" />;
      default:
        return <Globe className="w-6 h-6" />;
    }
  };

  const servicesList = config.services || [];

  return (
    <section
      id="services"
      className="py-24 md:py-32 bg-black text-white border-t border-neutral-900 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono tracking-[0.2em] text-neutral-400 uppercase mb-4">
              WHAT I DO
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Digital Solutions For Modern Businesses.
            </h2>
          </div>
          <p className="text-neutral-400 text-sm sm:text-base max-w-md">
            Purpose-driven digital engineering designed to elevate credibility, automate workflows, and drive commercial outcomes.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesList.map((service, index) => (
            <motion.div
              key={service.id || `service-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="group relative rounded-2xl bg-neutral-950 border border-neutral-800/80 p-8 flex flex-col justify-between transition-all duration-300 hover:border-neutral-500 hover:bg-neutral-900/60 hover:shadow-[0_8px_30px_rgba(0,0,0,0.8)] cursor-pointer"
              onClick={() => setSelectedService(service)}
            >
              {/* Top Row: Number & Icon */}
              <div>
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xs font-mono tracking-[0.2em] text-neutral-500 font-bold group-hover:text-white transition-colors">
                    {service.number || `SERVICE 0${index + 1}`}
                  </span>
                  <div className="p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 group-hover:text-white group-hover:bg-neutral-800 group-hover:border-neutral-600 transition-all duration-300">
                    {getIcon(service.iconName)}
                  </div>
                </div>

                {/* Service Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-3 group-hover:translate-x-0.5 transition-transform duration-200">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-neutral-400 text-sm leading-relaxed mb-6 font-normal">
                  {service.shortDesc}
                </p>
              </div>

              {/* Bottom Action / Learn More */}
              <div className="pt-6 border-t border-neutral-900 flex items-center justify-between text-xs font-semibold text-neutral-400 group-hover:text-white transition-colors">
                <span>View Details & Deliverables</span>
                <div className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Accent Corner Line */}
              <div className="absolute top-0 right-0 w-8 h-[1px] bg-neutral-800 group-hover:bg-white transition-colors" />
            </motion.div>
          ))}
        </div>

        {/* Interactive Service Detail Modal */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25 }}
                className="relative w-full max-w-2xl bg-neutral-950 border border-neutral-700 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-5 right-5 p-2 rounded-full bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Service Badge & Title */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono tracking-widest text-neutral-400 font-semibold uppercase">
                    {selectedService.number}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white">
                    {getIcon(selectedService.iconName)}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {selectedService.title}
                  </h3>
                </div>

                {/* Full Description */}
                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed mb-6">
                  {selectedService.fullDesc || selectedService.shortDesc}
                </p>

                {/* Deliverables List */}
                {selectedService.deliverables && selectedService.deliverables.length > 0 && (
                  <div className="bg-black border border-neutral-800 rounded-xl p-5 mb-6">
                    <div className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Included Scope & Deliverables</span>
                    </div>
                    <ul className="space-y-2.5">
                      {selectedService.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300">
                          <CheckCircle className="w-4 h-4 text-white shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Modal Footer / Action */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-neutral-900">
                  <span className="text-xs text-neutral-500">
                    Founder-led architecture & implementation
                  </span>
                  <a
                    href="#contact"
                    onClick={() => {
                      setSelectedService(null);
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 bg-white text-black font-semibold text-sm rounded-full hover:bg-neutral-200 transition-colors text-center"
                  >
                    Inquire About This Service
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
