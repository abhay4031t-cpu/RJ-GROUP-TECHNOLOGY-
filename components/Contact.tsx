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
      className="py-24 md:py-32 bg-[#F5F8FC] text-[#101828] border-b border-[#E4E7EC] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-mono font-bold tracking-[0.2em] text-[#155EEF] uppercase mb-4 shadow-sm">
            START A CONVERSATION
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#101828] leading-tight">
            {contactHeading}
          </h2>
          <p className="mt-4 text-[#475467] text-base sm:text-lg leading-relaxed">
            {contactSubheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Direct Contact & Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <h3 className="text-xl font-bold text-[#101828] mb-2">Direct Contact Channels</h3>
              <p className="text-sm text-[#475467] leading-relaxed">
                Reach out directly via email, message, or professional network for your website, AI agent, or digital project.
              </p>
            </div>

            {/* Contact Channels Cards */}
            <div className="space-y-4">
              {/* Email Card */}
              <div className="p-5 rounded-2xl bg-white border border-[#E4E7EC] hover:border-[#155EEF] shadow-sm transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#155EEF]">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-[#667085] block font-semibold">
                        Official Email
                      </span>
                      <span className="text-sm font-bold text-[#101828]">
                        {displayEmail}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(contactEmail, 'email')}
                    title="Copy Email Address"
                    className="p-2 rounded-xl bg-[#F5F8FC] border border-[#E4E7EC] text-[#475467] hover:text-[#101828] hover:border-[#CBD5E1] transition-colors cursor-pointer"
                  >
                    {copiedKey === 'email' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#155EEF]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <div className="text-xs text-[#667085] flex items-center justify-between pt-3 border-t border-[#F2F4F7]">
                  <span>Direct founder inbox</span>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-[#155EEF] hover:text-[#1E40AF] flex items-center gap-1 font-semibold"
                  >
                    <span>Send Email</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* WhatsApp Card */}
              {whatsappUrl && (
                <div className="p-5 rounded-2xl bg-white border border-[#E4E7EC] hover:border-[#155EEF] shadow-sm transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#155EEF]">
                        <MessageSquare className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-[#667085] block font-semibold">
                          WhatsApp Chat
                        </span>
                        <span className="text-sm font-bold text-[#101828]">
                           +91 9839225582
                        </span>
                      </div>
                    </div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-[#F5F8FC] border border-[#E4E7EC] text-[#475467] hover:text-[#101828] hover:border-[#CBD5E1] transition-colors"
                      title="Open WhatsApp"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                  <div className="text-xs text-[#667085] flex items-center justify-between pt-3 border-t border-[#F2F4F7]">
                    <span>Quick project consultation</span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#155EEF] hover:text-[#1E40AF] flex items-center gap-1 font-semibold"
                    >
                      <span>Chat on WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* LinkedIn Card */}
              {linkedinUrl && (
                <div className="p-5 rounded-2xl bg-white border border-[#E4E7EC] hover:border-[#155EEF] shadow-sm transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#155EEF]">
                        <Linkedin className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono uppercase tracking-wider text-[#667085] block font-semibold">
                          LinkedIn Profile
                        </span>
                        <span className="text-sm font-bold text-[#101828]">
                          {config.founder.name}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleCopy(linkedinUrl, 'linkedin')}
                        title="Copy LinkedIn URL"
                        className="p-2 rounded-xl bg-[#F5F8FC] border border-[#E4E7EC] text-[#475467] hover:text-[#101828] transition-colors cursor-pointer"
                      >
                        {copiedKey === 'linkedin' ? (
                          <CheckCircle2 className="w-4 h-4 text-[#155EEF]" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                      <a
                        href={linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-xl bg-[#F5F8FC] border border-[#E4E7EC] text-[#475467] hover:text-[#101828] transition-colors"
                        title="Open LinkedIn in new tab"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                  <div className="text-xs text-[#667085] flex items-center justify-between pt-3 border-t border-[#F2F4F7]">
                    <span className="truncate max-w-[200px]">{linkedinUrl.replace('https://', '')}</span>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#155EEF] hover:text-[#1E40AF] flex items-center gap-1 font-semibold shrink-0"
                    >
                      <span>View Profile</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Commitment Box */}
            <div className="p-5 rounded-2xl bg-white border border-[#E4E7EC] text-xs space-y-1.5 shadow-sm">
              <div className="flex items-center gap-2 text-[#101828] font-bold">
                <Clock className="w-4 h-4 text-[#155EEF]" />
                <span>{config.contact.responseCommitment || 'Guaranteed response within 24 hours'}</span>
              </div>
              <p className="text-[#475467] text-xs leading-relaxed">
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
            <div className="rounded-3xl bg-white border border-[#E4E7EC] p-8 sm:p-10 shadow-[0_12px_36px_rgba(21,94,239,0.06)] relative">
              
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="border-b border-[#F2F4F7] pb-4 mb-2">
                    <h3 className="text-2xl font-bold text-[#101828] tracking-tight">
                      Project Inquiry Form
                    </h3>
                    <p className="text-sm text-[#475467] mt-1">
                      Fill out your details below and I will get back to you promptly.
                    </p>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-name"
                        className="text-xs font-mono uppercase tracking-wider text-[#344054] block font-bold"
                      >
                        Your Name <span className="text-[#155EEF]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="Abhay / Business Lead"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-[#101828] placeholder-[#98A2B3] text-sm focus:outline-none focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-email"
                        className="text-xs font-mono uppercase tracking-wider text-[#344054] block font-bold"
                      >
                        Email Address <span className="text-[#155EEF]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-[#101828] placeholder-[#98A2B3] text-sm focus:outline-none focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Business / Company & Service Needed */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="contact-company"
                        className="text-xs font-mono uppercase tracking-wider text-[#344054] block font-bold"
                      >
                        Business / Company Name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        placeholder="Your Company / Brand"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-[#101828] placeholder-[#98A2B3] text-sm focus:outline-none focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-service"
                        className="text-xs font-mono uppercase tracking-wider text-[#344054] block font-bold"
                      >
                        Service Needed <span className="text-[#155EEF]">*</span>
                      </label>
                      <select
                        id="contact-service"
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className="w-full px-4 py-3 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-[#101828] text-sm focus:outline-none focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20 transition-colors"
                      >
                        {config.services.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Complete Digital Transformation">
                          Complete Digital Transformation
                        </option>
                        <option value="Other Advisory">
                          Other / Consultation
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-mono uppercase tracking-wider text-[#344054] block font-bold"
                    >
                      Project Goals & Message <span className="text-[#155EEF]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Tell me about your business, what you're looking to build, and any specific goals or timelines..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-[#101828] placeholder-[#98A2B3] text-sm focus:outline-none focus:border-[#155EEF] focus:ring-2 focus:ring-[#155EEF]/20 transition-colors resize-y"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-contact-form-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-[#155EEF] hover:bg-[#2563EB] text-white font-bold text-base rounded-xl shadow-[0_1px_2px_rgba(16,24,40,0.05),0_4px_12px_rgba(21,94,239,0.25)] hover:shadow-[0_6px_18px_rgba(21,94,239,0.35)] transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#155EEF] cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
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
                  <div className="w-16 h-16 rounded-2xl bg-[#EFF6FF] text-[#155EEF] border border-[#DBEAFE] mx-auto flex items-center justify-center shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#101828] tracking-tight">
                    Inquiry Received & Saved
                  </h3>
                  <p className="text-[#475467] text-sm max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out, <strong className="text-[#101828]">{formState.name}</strong>. Your project details have been recorded in the system and routed directly to the founder.
                  </p>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${contactEmail}?subject=Project%20Inquiry%20from%20${encodeURIComponent(formState.name)}%20(${encodeURIComponent(formState.company || 'Direct')})&body=Name:%20${encodeURIComponent(formState.name)}%0AEmail:%20${encodeURIComponent(formState.email)}%0ACompany:%20${encodeURIComponent(formState.company || 'N/A')}%0AService:%20${encodeURIComponent(formState.service)}%0A%0AMessage:%0A${encodeURIComponent(formState.message)}`}
                      className="px-5 py-2.5 rounded-xl bg-[#155EEF] hover:bg-[#2563EB] text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 shadow-sm"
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
                      className="text-xs text-[#667085] hover:text-[#101828] underline underline-offset-4 transition-colors cursor-pointer"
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
