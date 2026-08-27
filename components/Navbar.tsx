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

      // Simple active section detection
      const sections = ['hero', 'about', 'services', 'why-us', 'process', 'portfolio', 'contact'];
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
            ? 'bg-black/85 backdrop-blur-md border-b border-neutral-800/80 shadow-2xl'
            : 'bg-transparent border-b border-white/5'
        }`}
      >
        {/* Top Announcement Bar if Enabled */}
        {announcement?.enabled && announcement.text && (
          <div className="bg-neutral-900/95 border-b border-neutral-800 py-1.5 px-4 text-center text-xs text-neutral-300">
            <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 flex-wrap">
              <span className="flex items-center gap-1.5 text-white font-medium">
                <Sparkles className="w-3 h-3 text-neutral-300" />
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
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-white underline underline-offset-2 hover:text-neutral-300 ml-1"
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
              <BrandLogo size="md" variant="full" />
            </a>

            {/* Desktop Navigation Links */}
            <nav id="desktop-nav-menu" className="hidden md:flex items-center gap-1 lg:gap-2">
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
                    className={`relative px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 rounded-md ${
                      isActive
                        ? 'text-white font-semibold'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-900/50'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-white rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTA & Action */}
            <div className="hidden md:flex items-center gap-2.5">
              <a
                id="navbar-cta-button"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black font-semibold text-sm rounded-full overflow-hidden transition-all duration-300 hover:bg-neutral-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] focus:outline-none focus:ring-2 focus:ring-white/40"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <div className="flex items-center gap-2 md:hidden">
              <a
                id="mobile-quick-cta"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('#contact');
                }}
                className="px-3 py-1.5 bg-white text-black text-xs font-semibold rounded-full"
              >
                Start a Project
              </a>
              <button
                id="mobile-menu-toggle-button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle Navigation Menu"
                className="p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-neutral-900 border border-neutral-800 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-down Navigation Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu-drawer"
            className="md:hidden bg-black/95 backdrop-blur-xl border-b border-neutral-800 px-6 py-6 transition-all duration-300 animate-in fade-in slide-in-from-top-4"
          >
            <div className="flex flex-col space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 pb-1 border-b border-neutral-900">
                Menu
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
                    className={`flex items-center justify-between text-base font-medium py-1.5 transition-colors ${
                      isActive ? 'text-white font-bold pl-2 border-l-2 border-white' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-600" />
                  </a>
                );
              })}

              <div className="pt-4 border-t border-neutral-900 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                  className="w-full text-center py-3 bg-white text-black font-semibold text-sm rounded-lg hover:bg-neutral-200 transition-colors"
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
