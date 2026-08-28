'use client';

import React from 'react';
import { SITE_DATA } from '@/data/content';
import { useSiteConfig } from '@/lib/useSiteConfig';
import { BrandLogo } from '@/components/BrandLogo';
import { ArrowUp, Mail, MessageSquare, Linkedin } from 'lucide-react';

interface FooterProps {
  onOpenInbox?: () => void;
}

export function Footer({ onOpenInbox: _onOpenInbox }: FooterProps) {
  const config = useSiteConfig();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollTo = (href: string) => {
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer id="main-footer" className="bg-white text-[#101828] border-t border-[#E4E7EC] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#E4E7EC]">
          
          {/* Company Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <BrandLogo size="lg" variant="full" />
            
            <p className="text-[#475467] text-sm max-w-sm leading-relaxed">
              {config.company.subSlogan || 'Building modern digital experiences that move businesses forward. Custom websites, AI automation, and UI/UX design.'}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs font-semibold text-[#667085]">
                Founder-Led Architecture:
              </span>
              <span className="text-xs font-bold text-[#155EEF] bg-[#EFF6FF] border border-[#DBEAFE] px-3.5 py-1 rounded-full shadow-sm">
                {config.founder.name}
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#101828] font-bold">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SITE_DATA.navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-[#475467] hover:text-[#155EEF] font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Channels / Connect */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[#101828] font-bold">
              Connect Directly
            </h4>
            <ul className="space-y-2.5 text-sm text-[#475467]">
              <li>
                <a
                  href={`mailto:${config.contact.email}`}
                  className="flex items-center gap-2 hover:text-[#155EEF] font-medium transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#155EEF]" />
                  <span className="truncate max-w-[200px]">{config.contact.displayEmail || config.contact.email}</span>
                </a>
              </li>
              {config.contact.whatsapp && (
                <li>
                  <a
                    href={config.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#155EEF] font-medium transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#155EEF]" />
                    <span>WhatsApp Chat</span>
                  </a>
                </li>
              )}
              {config.contact.linkedin && (
                <li>
                  <a
                    href={config.contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-[#155EEF] font-medium transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#155EEF]" />
                    <span>LinkedIn Profile</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#667085]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {SITE_DATA.company.copyrightYear} {config.company.name}. All rights reserved.</span>
            <span className="hidden sm:inline text-[#D0D5DD]">•</span>
            <span className="text-[#344054] font-medium">Founded by {config.founder.name}</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-[#475467] hover:text-[#101828] transition-colors p-2.5 px-3.5 rounded-full bg-[#F5F8FC] border border-[#E4E7EC] hover:border-[#CBD5E1] cursor-pointer font-medium shadow-sm"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#155EEF]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
