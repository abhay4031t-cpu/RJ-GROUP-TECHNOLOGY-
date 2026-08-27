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
    <footer id="main-footer" className="bg-black text-white border-t border-neutral-900 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-neutral-900">
          
          {/* Company Brand Column */}
          <div className="md:col-span-6 space-y-4">
            <BrandLogo size="lg" variant="full" />
            
            <p className="text-neutral-400 text-sm max-w-sm leading-relaxed">
              {config.company.subSlogan || 'Building modern digital experiences that move businesses forward. Custom websites, AI automation, and UI/UX design.'}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <span className="text-xs font-medium text-neutral-400">
                Founder-Led Architecture:
              </span>
              <span className="text-xs font-bold text-white bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full">
                {config.founder.name}
              </span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {SITE_DATA.navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Channels / Connect */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 font-semibold">
              Connect Directly
            </h4>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li>
                <a
                  href={`mailto:${config.contact.email}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-neutral-500" />
                  <span className="truncate max-w-[200px]">{config.contact.displayEmail || config.contact.email}</span>
                </a>
              </li>
              {config.contact.whatsapp && (
                <li>
                  <a
                    href={config.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-neutral-500" />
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
                    className="flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-neutral-500" />
                    <span>LinkedIn Profile</span>
                  </a>
                </li>
              )}
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {SITE_DATA.company.copyrightYear} {config.company.name}. All rights reserved.</span>
            <span className="hidden sm:inline text-neutral-700">•</span>
            <span className="text-neutral-400 font-medium">Founded by {config.founder.name}</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors p-2 rounded-lg bg-neutral-950 border border-neutral-900 hover:border-neutral-800 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
