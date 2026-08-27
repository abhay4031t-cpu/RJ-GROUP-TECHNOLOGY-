'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useSiteConfig } from '@/lib/useSiteConfig';
import { saveInquiry } from '@/lib/inquiries';
import {
  Mail,
  MessageSquare,
  Linkedin,
  Send,
  CheckCircle2,
  Copy,
  ExternalLink,
  ArrowRight,
  Clock,
} from 'lucide-react';

interface ContactProps {
  onOpenInbox?: () => void;
}

export function Contact({ onOpenInbox: _onOpenInbox }: ContactProps) {
  const config = useSiteConfig();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Website Design & Development',
    message: '',
    budget: '$1,000 - $3,000',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Save lead to local database
    saveInquiry({
      name: formState.name,
      email: formState.email,
      company: formState.company || undefined,
      service: formState.service,
      message: formState.message,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2500);
  };

  const contactHeading = config.contact.heading || "Let's Build Something Exceptional.";
  const contactSubheading = config.contact.subheading || "Have a website to create, an AI agent to build, or a digital workflow to automate? Let's discuss your vision directly.";
  const contactEmail = config.contact.email || 'rjabhaymaurya@gmail.com';
  const displayEmail = config.contact.displayEmail || contactEmail;
  const whatsappUrl = config.contact.whatsapp || 'https://wa.me/918000000000';
  const linkedinUrl = config.contact.linkedin || 'https://www.linkedin.com/in/rj-abhay-3092a2289';

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-black text-white border-t border-neutral-900 relative"
    >
      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono tracking-[0.2em] text-neutral-400 uppercase mb-4">
            START A CONVERSATION
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {contactHeading}
          </h2>
          <p className="mt-4 text-neutral-400 text-base sm:text-lg leading-relaxed">
            {contactSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct Contact & Placeholders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Direct Contact Channels</h3>
              <p className="text-xs sm:text-sm text-neutral-400">
                Reach out directly via email, message, or professional network for your website, AI agent, or digital project.
              </p>
            </div>

            {/* Contact Channels Cards */}
            <div className="space-y-4">
              {/* Email Card */}
              <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-neutral-700 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-neutral-500 block">
                        Official Email
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {displayEmail}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(contactEmail, 'email')}
                    title="Copy Email Address"
                    className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedKey === 'email' ? (
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <div className="text-[11px] text-neutral-500 flex items-center justify-between pt-2 border-t border-neutral-900">
                  <span>Direct founder inbox</span>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-neutral-300 hover:text-white flex items-center gap-1 font-medium"
                  >
                    <span>Send Email</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* WhatsApp Card */}
              {whatsappUrl && (
                <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-neutral-700 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-neutral-500 block">
                          WhatsApp Chat
                        </span>
                        <span className="text-sm font-semibold text-white">
                          Instant Message
                        </span>
                      </div>
                    </div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
                      title="Open WhatsApp"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="text-[11px] text-neutral-500 flex items-center justify-between pt-2 border-t border-neutral-900">
                    <span>Quick project consultation</span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-white flex items-center gap-1 font-medium"
                    >
                      <span>Chat on WhatsApp</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}

              {/* LinkedIn Card */}
              {linkedinUrl && (
                <div className="p-5 rounded-2xl bg-neutral-950 border border-neutral-800 hover:border-neutral-700 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-white">
                        <Linkedin className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-neutral-500 block">
                          LinkedIn Profile
                        </span>
                        <span className="text-sm font-semibold text-white">
                          {config.founder.name}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleCopy(linkedinUrl, 'linkedin')}
                        title="Copy LinkedIn URL"
                        className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                      >
                        {copiedKey === 'linkedin' ? (
                          <CheckCircle2 className="w-4 h-4 text-white" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                      <a
                        href={linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white transition-colors"
                        title="Open LinkedIn in new tab"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  <div className="text-[11px] text-neutral-500 flex items-center justify-between pt-2 border-t border-neutral-900">
                    <span className="truncate max-w-[200px]">{linkedinUrl.replace('https://', '')}</span>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-white flex items-center gap-1 font-medium shrink-0"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Commitment Box */}
            <div className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 text-xs space-y-2">
              <div className="flex items-center gap-2 text-white font-medium">
                <Clock className="w-4 h-4 text-neutral-400" />
                <span>{config.contact.responseCommitment || 'Guaranteed response within 24 hours'}</span>
              </div>
              <p className="text-neutral-400 text-[11px] leading-relaxed">
                Direct founder response. No junior account managers or sales runarounds.
              </p>
            </div>
          </motion.div>

          {/* Right Column: Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-neutral-950 border border-neutral-800 p-8 sm:p-10 shadow-2xl relative">
              
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-neutral-900 pb-4 mb-2">
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      Project Inquiry Form
                    </h3>
                    <p className="text-xs text-neutral-400 mt-1">
                      Fill out your details below and I will get back to you promptly.
                    </p>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-mono uppercase tracking-wider text-neutral-400 block"
                      >
                        Your Name <span className="text-white">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Abhay / Business Lead"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-xl text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-mono uppercase tracking-wider text-neutral-400 block"
                      >
                        Email Address <span className="text-white">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-xl text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Business / Company & Service Needed */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-company"
                        className="text-xs font-mono uppercase tracking-wider text-neutral-400 block"
                      >
                        Business / Company Name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        placeholder="Your Company / Brand"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-xl text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-service"
                        className="text-xs font-mono uppercase tracking-wider text-neutral-400 block"
                      >
                        Service Needed <span className="text-white">*</span>
                      </label>
                      <select
                        id="contact-service"
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-xl text-white text-sm focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors"
                      >
                        {config.services.map((s) => (
                          <option key={s.id} value={s.title} className="bg-neutral-900 text-white">
                            {s.title}
                          </option>
                        ))}
                        <option value="Complete Digital Transformation" className="bg-neutral-900 text-white">
                          Complete Digital Transformation
                        </option>
                        <option value="Other Advisory" className="bg-neutral-900 text-white">
                          Other / Consultation
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-mono uppercase tracking-wider text-neutral-400 block"
                    >
                      Project Goals & Message <span className="text-white">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell me about your business, what you're looking to build, and any specific goals or timelines..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3 bg-black border border-neutral-800 rounded-xl text-white placeholder-neutral-600 text-sm focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors resize-y"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-contact-form-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-white text-black font-bold text-base rounded-xl hover:bg-neutral-200 transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-white cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Sending Inquiry...</span>
                      </span>
                    ) : (
                      <>
                        <span>Send Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Success State */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-5"
                >
                  <div className="w-16 h-16 rounded-full bg-white text-black mx-auto flex items-center justify-center shadow-lg">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    Inquiry Received & Saved
                  </h3>
                  <p className="text-neutral-400 text-sm max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out, <strong className="text-white">{formState.name}</strong>. Your project details have been recorded in the system and routed directly to the founder.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${contactEmail}?subject=Project%20Inquiry%20from%20${encodeURIComponent(formState.name)}%20(${encodeURIComponent(formState.company || 'Direct')})&body=Name:%20${encodeURIComponent(formState.name)}%0AEmail:%20${encodeURIComponent(formState.email)}%0ACompany:%20${encodeURIComponent(formState.company || 'N/A')}%0AService:%20${encodeURIComponent(formState.service)}%0A%0AMessage:%0A${encodeURIComponent(formState.message)}`}
                      className="px-5 py-2.5 rounded-xl bg-white text-black text-xs font-bold hover:bg-neutral-200 transition-colors inline-flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send Direct Email Copy</span>
                    </a>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          name: '',
                          email: '',
                          company: '',
                          service: 'Website Design & Development',
                          message: '',
                          budget: '$1,000 - $3,000',
                        });
                      }}
                      className="text-xs text-neutral-400 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </motion.div>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
