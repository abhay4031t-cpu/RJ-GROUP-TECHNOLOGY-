'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  InquiryLead,
  getStoredInquiries,
  updateInquiryStatus,
  deleteInquiry,
  clearAllInquiries,
  saveInquiry,
} from '@/lib/inquiries';
import {
  Inbox,
  X,
  Search,
  Mail,
  Building2,
  Briefcase,
  Clock,
  CheckCircle2,
  Trash2,
  Download,
  Copy,
  Plus,
  ExternalLink,
  Filter,
  Sparkles,
} from 'lucide-react';

interface InquiriesInboxModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InquiriesInboxModal({ isOpen, onClose }: InquiriesInboxModalProps) {
  const [inquiries, setInquiries] = useState<InquiryLead[]>(() => getStoredInquiries());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'contacted' | 'completed'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const handleUpdate = () => {
      setInquiries(getStoredInquiries());
    };
    window.addEventListener('inquiries-updated', handleUpdate);
    return () => window.removeEventListener('inquiries-updated', handleUpdate);
  }, []);

  if (!isOpen) return null;

  const filteredInquiries = inquiries.filter((lead) => {
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      lead.name.toLowerCase().includes(q) ||
      lead.email.toLowerCase().includes(q) ||
      (lead.company && lead.company.toLowerCase().includes(q)) ||
      lead.service.toLowerCase().includes(q) ||
      lead.message.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const newCount = inquiries.filter((i) => i.status === 'new').length;

  const handleCopySummary = (lead: InquiryLead) => {
    const summary = `Lead: ${lead.name}\nEmail: ${lead.email}\nCompany: ${lead.company || 'N/A'}\nService: ${lead.service}\nDate: ${new Date(lead.timestamp).toLocaleString()}\n\nMessage:\n${lead.message}`;
    navigator.clipboard.writeText(summary);
    setCopiedId(lead.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleExportCSV = () => {
    if (inquiries.length === 0) return;
    const headers = ['ID', 'Name', 'Email', 'Company', 'Service', 'Message', 'Date', 'Status'];
    const rows = inquiries.map((i) => [
      i.id,
      `"${i.name.replace(/"/g, '""')}"`,
      `"${i.email.replace(/"/g, '""')}"`,
      `"${(i.company || '').replace(/"/g, '""')}"`,
      `"${i.service.replace(/"/g, '""')}"`,
      `"${i.message.replace(/"/g, '""')}"`,
      `"${new Date(i.timestamp).toLocaleString()}"`,
      i.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `rj_group_inquiries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddSample = () => {
    saveInquiry({
      name: 'Michael Chang',
      email: 'michael@nexustech.co',
      company: 'Nexus Tech Innovations',
      service: 'Custom Web & Mobile Architecture',
      message: 'We are seeking an executive-grade website redesign with custom portal interactions for our enterprise launch.',
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/40 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="w-full max-w-4xl max-h-[90vh] bg-white border border-[#E4E7EC] rounded-3xl shadow-2xl flex flex-col overflow-hidden text-[#101828]"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-[#E4E7EC] flex items-center justify-between bg-[#F8FAFC]">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-[#EFF6FF] text-[#155EEF] border border-[#DBEAFE]">
                <Inbox className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg sm:text-xl font-bold text-[#101828] tracking-tight">
                    Project Inquiries & Leads
                  </h2>
                  {newCount > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] text-xs font-bold">
                      {newCount} New
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#667085]">
                  Submissions captured from the website contact & inquiry form.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleExportCSV}
                title="Export Leads as CSV"
                className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4E7EC] bg-white text-xs font-bold text-[#344054] hover:text-[#101828] hover:border-[#CBD5E1] shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white hover:bg-[#F2F4F7] text-[#667085] hover:text-[#101828] border border-[#E4E7EC] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Controls Bar: Search & Status Filters */}
          <div className="p-4 border-b border-[#E4E7EC] bg-white flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            {/* Search Box */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#98A2B3] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search leads by name, email, company, service..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs text-[#101828] placeholder-[#98A2B3] focus:outline-none focus:border-[#155EEF] focus:ring-1 focus:ring-[#155EEF]"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {(['all', 'new', 'contacted', 'completed'] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize whitespace-nowrap transition-colors cursor-pointer ${
                    statusFilter === st
                      ? 'bg-[#155EEF] text-white shadow-sm'
                      : 'bg-[#F5F8FC] text-[#667085] hover:text-[#101828] border border-[#E4E7EC]'
                  }`}
                >
                  {st} {st === 'all' ? `(${inquiries.length})` : `(${inquiries.filter((i) => i.status === st).length})`}
                </button>
              ))}
            </div>
          </div>

          {/* Leads List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-[#F8FAFC]">
            {filteredInquiries.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#E4E7EC] text-[#98A2B3] mx-auto flex items-center justify-center shadow-sm">
                  <Inbox className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-[#101828]">No inquiries found</h3>
                <p className="text-xs text-[#667085] max-w-sm mx-auto">
                  {searchQuery
                    ? 'No submissions match your search query.'
                    : 'When visitors submit the Project Inquiry Form, their details will automatically be saved and displayed here.'}
                </p>
                <div className="pt-2 flex justify-center gap-2">
                  <button
                    onClick={handleAddSample}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#E4E7EC] text-xs font-bold text-[#344054] hover:text-[#155EEF] shadow-sm cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Test Inquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              filteredInquiries.map((lead) => (
                <div
                  key={lead.id}
                  className="p-5 rounded-2xl bg-white border border-[#E4E7EC] hover:border-[#CBD5E1] shadow-sm transition-all space-y-3"
                >
                  {/* Lead Header */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[#101828] text-base">{lead.name}</span>
                        {lead.status === 'new' && (
                          <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] text-[10px] font-bold uppercase tracking-wider">
                            New Lead
                          </span>
                        )}
                        {lead.status === 'contacted' && (
                          <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] text-[#155EEF] border border-[#DBEAFE] text-[10px] font-bold uppercase tracking-wider">
                            Contacted
                          </span>
                        )}
                        {lead.status === 'completed' && (
                          <span className="px-2 py-0.5 rounded-full bg-[#F2F4F7] text-[#667085] border border-[#E4E7EC] text-[10px] font-bold uppercase tracking-wider">
                            Closed
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-[#667085]">
                        <a
                          href={`mailto:${lead.email}?subject=Regarding%20Your%20Inquiry%20with%20RJ%20GROUP%20Technology&body=Hi%20${encodeURIComponent(lead.name)}%2C%0A%0AThank%20you%20for%20reaching%20out%20to%20RJ%20GROUP%20Technology%20regarding%20${encodeURIComponent(lead.service)}.%0A%0A`}
                          className="flex items-center gap-1 text-[#155EEF] hover:text-[#1E40AF] transition-colors font-medium underline decoration-[#DBEAFE]"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#155EEF]" />
                          <span>{lead.email}</span>
                        </a>

                        {lead.company && (
                          <div className="flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-[#98A2B3]" />
                            <span>{lead.company}</span>
                          </div>
                        )}

                        <div className="flex items-center gap-1 text-[#98A2B3]">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{new Date(lead.timestamp).toLocaleDateString()} {new Date(lead.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>
                    </div>

                    {/* Status Toggle & Quick Actions */}
                    <div className="flex items-center gap-2">
                      <select
                        value={lead.status}
                        onChange={(e) => updateInquiryStatus(lead.id, e.target.value as InquiryLead['status'])}
                        className="px-2.5 py-1.5 rounded-lg bg-[#F5F8FC] border border-[#E4E7EC] text-[11px] font-medium text-[#344054] focus:outline-none focus:border-[#155EEF]"
                      >
                        <option value="new">Mark: New</option>
                        <option value="contacted">Mark: Contacted</option>
                        <option value="completed">Mark: Closed</option>
                      </select>

                      <button
                        onClick={() => handleCopySummary(lead)}
                        title="Copy lead details"
                        className="p-1.5 rounded-lg bg-[#F5F8FC] border border-[#E4E7EC] text-[#667085] hover:text-[#101828] transition-colors cursor-pointer"
                      >
                        {copiedId === lead.id ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <button
                        onClick={() => deleteInquiry(lead.id)}
                        title="Delete inquiry"
                        className="p-1.5 rounded-lg bg-[#F5F8FC] border border-[#E4E7EC] text-[#98A2B3] hover:text-rose-600 hover:border-rose-200 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Service Badge */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[11px] font-semibold text-[#155EEF]">
                    <Briefcase className="w-3 h-3 text-[#155EEF]" />
                    <span>Requested: {lead.service}</span>
                  </div>

                  {/* Message Content */}
                  <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E4E7EC] text-xs text-[#344054] leading-relaxed whitespace-pre-wrap">
                    {lead.message}
                  </div>

                  {/* Quick Action bar */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[10px] font-mono text-[#98A2B3]">ID: {lead.id}</span>
                    <a
                      href={`mailto:${lead.email}?subject=Regarding%20Your%20Inquiry%20with%20RJ%20GROUP%20Technology&body=Hi%20${encodeURIComponent(lead.name)}%2C%0A%0AThank%20you%20for%20reaching%20out%20to%20RJ%20GROUP%20Technology%20regarding%20${encodeURIComponent(lead.service)}.%0A%0A`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#155EEF] hover:text-[#1E40AF] transition-colors"
                    >
                      <span>Reply to {lead.name}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Info */}
          <div className="p-4 border-t border-[#E4E7EC] bg-white flex flex-wrap items-center justify-between gap-3 text-xs text-[#667085]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#155EEF] animate-pulse" />
              <span>Inquiries stored securely in browser database.</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleAddSample}
                className="text-xs text-[#667085] hover:text-[#155EEF] font-medium transition-colors cursor-pointer"
              >
                + Add Test Lead
              </button>
              {inquiries.length > 0 && (
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to clear all inquiries?')) {
                      clearAllInquiries();
                    }
                  }}
                  className="text-xs text-rose-600 hover:text-rose-700 font-medium transition-colors cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
