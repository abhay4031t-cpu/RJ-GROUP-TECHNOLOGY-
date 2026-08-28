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
        return <Globe className="w-5 h-5" />;
      case 'Bot':
        return <Bot className="w-5 h-5" />;
      case 'Layout':
        return <Layout className="w-5 h-5" />;
      case 'Palette':
        return <Palette className="w-5 h-5" />;
      case 'Server':
        return <Server className="w-5 h-5" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5" />;
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  const servicesList = config.services || [];

  return (
    <section
      id="services"
      className="py-24 md:py-32 bg-white text-[#101828] border-b border-[#E4E7EC] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-mono font-bold tracking-[0.2em] text-[#155EEF] uppercase mb-4 shadow-sm">
              SERVICES & CAPABILITIES
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101828] leading-tight">
              Digital Solutions For Modern Businesses.
            </h2>
          </div>
          <p className="text-[#475467] text-base max-w-md leading-relaxed">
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
              className="group relative rounded-2xl bg-white border border-[#E4E7EC] p-8 flex flex-col justify-between transition-all duration-300 hover:border-[#155EEF]/80 hover:shadow-[0_12px_32px_rgba(21,94,239,0.08)] cursor-pointer"
              onClick={() => setSelectedService(service)}
            >
              {/* Top Row: Number & Icon */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-mono tracking-[0.2em] text-[#667085] font-bold group-hover:text-[#155EEF] transition-colors">
                    {service.number || `SERVICE 0${index + 1}`}
                  </span>
                  <div className="p-3 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#155EEF] group-hover:bg-[#155EEF] group-hover:text-white group-hover:border-[#155EEF] transition-all duration-300 shadow-sm">
                    {getIcon(service.iconName)}
                  </div>
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-bold text-[#101828] tracking-tight mb-3 group-hover:text-[#155EEF] transition-colors">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-[#475467] text-sm leading-relaxed mb-6 font-normal">
                  {service.shortDesc}
                </p>
              </div>

              {/* Bottom Action / Learn More */}
              <div className="pt-5 border-t border-[#F2F4F7] flex items-center justify-between text-xs font-semibold text-[#475467] group-hover:text-[#155EEF] transition-colors">
                <span>View Details & Scope</span>
                <div className="w-8 h-8 rounded-full bg-[#F5F8FC] border border-[#E4E7EC] flex items-center justify-center group-hover:bg-[#155EEF] group-hover:text-white group-hover:border-[#155EEF] transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Top Accent Indicator */}
              <div className="absolute top-0 left-8 right-8 h-[2px] bg-transparent group-hover:bg-[#155EEF] transition-colors rounded-t-full" />
            </motion.div>
          ))}
        </div>

        {/* Interactive Service Detail Modal */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.25 }}
                className="relative w-full max-w-2xl bg-white border border-[#E4E7EC] rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden text-[#101828]"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-5 right-5 p-2 rounded-full bg-[#F5F8FC] text-[#475467] hover:text-[#101828] hover:bg-[#E4E7EC] transition-colors cursor-pointer border border-[#E4E7EC]"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Service Badge & Title */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-mono tracking-widest text-[#155EEF] font-bold uppercase bg-[#EFF6FF] px-2.5 py-1 rounded-md border border-[#DBEAFE]">
                    {selectedService.number}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-4 mt-3">
                  <div className="p-3.5 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#155EEF]">
                    {getIcon(selectedService.iconName)}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#101828] tracking-tight">
                    {selectedService.title}
                  </h3>
                </div>

                {/* Full Description */}
                <p className="text-[#475467] text-sm sm:text-base leading-relaxed mb-6">
                  {selectedService.fullDesc || selectedService.shortDesc}
                </p>

                {/* Deliverables List */}
                {selectedService.deliverables && selectedService.deliverables.length > 0 && (
                  <div className="bg-[#F8FAFC] border border-[#E4E7EC] rounded-2xl p-5 mb-6">
                    <div className="text-xs font-mono uppercase tracking-widest text-[#155EEF] font-bold mb-3 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Included Scope & Deliverables</span>
                    </div>
                    <ul className="space-y-2.5">
                      {selectedService.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#344054]">
                          <CheckCircle className="w-4 h-4 text-[#155EEF] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Modal Footer / Action */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-[#E4E7EC]">
                  <span className="text-xs text-[#667085]">
                    Founder-led architecture & implementation
                  </span>
                  <a
                    href="#contact"
                    onClick={() => {
                      setSelectedService(null);
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 bg-[#155EEF] hover:bg-[#2563EB] text-white font-semibold text-sm rounded-full shadow-sm transition-colors text-center"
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
