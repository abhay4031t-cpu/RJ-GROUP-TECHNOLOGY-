'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Process } from '@/components/Process';
import { Portfolio } from '@/components/Portfolio';
import { FounderStatement } from '@/components/FounderStatement';
import { Capabilities } from '@/components/Capabilities';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  return (
    <main id="main-content" className="min-h-screen bg-white text-neutral-900 selection:bg-blue-600 selection:text-white">
      {/* Sticky Navigation Bar */}
      <Navbar />

      {/* Dramatic Full-screen Hero Section */}
      <Hero />

      {/* About The Founder Section */}
      <About />

      {/* Services Showcase Section */}
      <Services />

      {/* Why RJ GROUP Technology Section */}
      <WhyChooseUs />

      {/* How I Work / Process Timeline */}
      <Process />

      {/* Selected Work / Portfolio Section */}
      <Portfolio />

      {/* Visually Powerful Founder Statement */}
      <FounderStatement />

      {/* Core Technology & Capabilities Section */}
      <Capabilities />

      {/* Contact & Inquiry Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
