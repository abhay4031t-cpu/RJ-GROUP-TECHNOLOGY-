'use client';

import React, { useState, useEffect } from 'react';
import { SITE_DATA } from '@/data/content';
import { useSiteConfig } from '@/lib/useSiteConfig';
import { BrandLogo } from '@/components/BrandLogo';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  onOpenInbox?: () => void;
}

export function Navbar({ onOpenInbox: _onOpenInbox }: NavbarProps) {
  const config = useSiteConfig();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const announcement = config.company.announcement;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Active section detection
      const sections = ['hero', 'about', 'services', 'why-us', 'process', 'portfolio', 'partner-network', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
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
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E4E7EC] shadow-[0_4px_20px_-4px_rgba(16,24,40,0.06)]'
            : 'bg-white/90 backdrop-blur-sm border-b border-[#E4E7EC]/80'
        }`}
      >
        {/* Top Announcement Bar if Enabled */}
        {announcement?.enabled && announcement.text && (
          <div className="bg-[#EFF6FF] border-b border-[#DBEAFE] py-2 px-4 text-center text-xs text-[#1E40AF]">
            <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
              <span className="flex items-center gap-1.5 font-medium text-[#1E3A8A]">
                <Sparkles className="w-3.5 h-3.5 text-[#155EEF]" />
                <span>{announcement.text}</span>
              </span>
              {announcement.linkUrl && (
                <a
                  href={announcement.linkUrl}
                  onClick={(e) => {
                    if (announcement.linkUrl.startsWith('#')) {
                      e.preventDefault();
                      scrollTo(announcement.linkUrl);
                    }
                  }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#155EEF] hover:text-[#1E40AF] underline underline-offset-2 ml-1"
                >
                  <span>{announcement.linkText || 'Learn more'}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <a
              id="brand-logo-link"
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#hero');
              }}
              className="group flex items-center focus:outline-none"
            >
              <BrandLogo size="md" variant="full" theme="light" />
            </a>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav-menu" className="hidden lg:flex items-center gap-1 xl:gap-2">
              {SITE_DATA.navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.label}
                    id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className={`relative px-3 py-1.5 text-sm font-medium transition-colors duration-200 rounded-lg ${
                      isActive
                        ? 'text-[#155EEF] font-semibold bg-[#EFF6FF]'
                        : 'text-[#475467] hover:text-[#101828] hover:bg-[#F5F8FC]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#155EEF] rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTA & Action */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                id="navbar-partner-button"
                href="#partner-network"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#partner-network');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-[#155EEF] bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#DBEAFE] rounded-full transition-all duration-200"
              >
                <span>Partner Network</span>
              </a>

              <a
                id="navbar-cta-button"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                className="group inline-flex items-center gap-2 px-5 py-2 bg-[#155EEF] hover:bg-[#2563EB] text-white font-semibold text-sm rounded-full shadow-[0_1px_2px_rgba(16,24,40,0.05),0_0_0_1px_rgba(21,94,239,0.1)] hover:shadow-[0_4px_12px_rgba(21,94,239,0.25)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#155EEF]/40"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <a
                id="mobile-quick-cta"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                className="px-3.5 py-1.5 bg-[#155EEF] text-white text-xs font-semibold rounded-full shadow-sm"
              >
                Start Project
              </a>
              <button
                id="mobile-menu-toggle-button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Navigation Menu"
                className="p-2 rounded-xl text-[#344054] hover:text-[#101828] hover:bg-[#F2F4F7] border border-[#E4E7EC] focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-[#344054]" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Navigation Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu-drawer"
            className="lg:hidden bg-white border-b border-[#E4E7EC] px-6 py-6 transition-all duration-300 shadow-xl"
          >
            <div className="flex flex-col space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#667085] pb-2 border-b border-[#E4E7EC]">
                Navigation Menu
              </div>
              {SITE_DATA.navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className={`flex items-center justify-between text-base font-medium py-2 px-3 rounded-lg transition-colors ${
                      isActive ? 'text-[#155EEF] font-bold bg-[#EFF6FF]' : 'text-[#344054] hover:text-[#101828] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#98A2B3]" />
                  </a>
                );
              })}

              <div className="pt-4 border-t border-[#E4E7EC] flex flex-col gap-2.5">
                <a
                  href="#partner-network"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#partner-network');
                  }}
                  className="w-full text-center py-2.5 bg-[#EFF6FF] text-[#155EEF] font-semibold text-sm rounded-xl border border-[#DBEAFE]"
                >
                  Join Partner Network
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                  className="w-full text-center py-3 bg-[#155EEF] hover:bg-[#2563EB] text-white font-semibold text-sm rounded-xl shadow-sm transition-colors"
                >
                  Start a Project
                </a>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
