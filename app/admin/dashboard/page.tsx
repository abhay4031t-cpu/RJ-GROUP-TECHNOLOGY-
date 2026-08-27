'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { BrandLogo } from '@/components/BrandLogo';
import { isAdminAuthenticated, getAdminSession, logoutAdmin, AdminSession } from '@/lib/adminAuth';
import {
  InquiryLead,
  getStoredInquiries,
  updateInquiryStatus,
  deleteInquiry,
  clearAllInquiries,
  saveInquiry,
} from '@/lib/inquiries';
import {
  getSiteConfig,
  saveSiteConfig,
  resetSiteConfig,
  SiteConfig,
} from '@/lib/siteConfig';
import {
  Lock,
  Mail,
  LogOut,
  Inbox,
  Search,
  Download,
  Trash2,
  CheckCircle2,
  Copy,
  ExternalLink,
  Plus,
  ArrowLeft,
  Building2,
  Clock,
  Briefcase,
  Sliders,
  Sparkles,
  RefreshCw,
  Save,
  User,
  Phone,
  Globe,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<AdminSession | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Active Dashboard Tab: 'leads' | 'content'
  const [activeTab, setActiveTab] = useState<'leads' | 'content'>('leads');

  // Inquiries state
  const [inquiries, setInquiries] = useState<InquiryLead[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'new' | 'contacted' | 'completed'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Content Configuration state
  const [siteConfig, setConfigState] = useState<SiteConfig>(getSiteConfig);
  const [configSaveSuccess, setConfigSaveSuccess] = useState(false);

  // Authentication check and session loading
  useEffect(() => {
    if (!isAdminAuthenticated()) {
      router.replace('/admin');
      return;
    }
    const timer = setTimeout(() => {
      const currentSession = getAdminSession();
      setSession(currentSession);
      setIsCheckingAuth(false);
      setInquiries(getStoredInquiries());
    }, 0);
    return () => clearTimeout(timer);
  }, [router]);

  // Real-time inquiries synchronization
  useEffect(() => {
    const handleUpdate = () => {
      setInquiries(getStoredInquiries());
    };
    window.addEventListener('inquiries-updated', handleUpdate);
    return () => window.removeEventListener('inquiries-updated', handleUpdate);
  }, []);

  const handleLogout = () => {
    logoutAdmin();
    router.replace('/admin');
  };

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

  const handleAddSampleLead = () => {
    saveInquiry({
      name: 'Sarah Jenkins',
      email: 'sarah@vertexbrands.com',
      company: 'Vertex Brand Media',
      service: 'Website Design & Development',
      message: 'Looking for a clean, modern digital presence redesign with custom responsive interactions and AI customer inquiry routing.',
    });
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    saveSiteConfig(siteConfig);
    setConfigSaveSuccess(true);
    setTimeout(() => setConfigSaveSuccess(false), 3000);
  };

  const handleResetConfig = () => {
    if (confirm('Reset all customized site settings back to default brand presets?')) {
      const def = resetSiteConfig();
      setConfigState(def);
      setConfigSaveSuccess(true);
      setTimeout(() => setConfigSaveSuccess(false), 3000);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (JPG, PNG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setConfigState((prev) => ({
        ...prev,
        founder: {
          ...prev.founder,
          imagePath: base64,
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono text-neutral-400">Loading Dashboard...</span>
        </div>
      </main>
    );
  }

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

  return (
    <main
      id="admin-dashboard-page"
      className="min-h-screen bg-black text-white selection:bg-white selection:text-black pb-16"
    >
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand & Identity */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors text-xs mr-1 group"
              title="Return to Public Website"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              <span className="hidden sm:inline">Public Site</span>
            </Link>
            <div className="h-4 w-[1px] bg-neutral-800 hidden sm:block" />
            <BrandLogo size="sm" variant="emblem" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-white">RJ GROUP Admin</span>
                <span className="px-2 py-0.2 rounded-full bg-neutral-900 border border-neutral-700 text-[10px] font-mono text-neutral-400">
                  Secure Session
                </span>
              </div>
              {session && (
                <span className="text-[11px] text-neutral-500 block font-mono">
                  {session.email}
                </span>
              )}
            </div>
          </div>

          {/* Action Navigation */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900 text-xs font-medium text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Live Website</span>
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900 text-xs font-medium text-neutral-300 hover:text-red-400 hover:border-red-900 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* Navigation Tabs */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('leads')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'leads'
                  ? 'bg-white text-black shadow-md'
                  : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              <Inbox className="w-4 h-4" />
              <span>Inquiries & Leads</span>
              {inquiries.length > 0 && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    activeTab === 'leads' ? 'bg-black text-white' : 'bg-neutral-800 text-neutral-300'
                  }`}
                >
                  {inquiries.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('content')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'content'
                  ? 'bg-white text-black shadow-md'
                  : 'bg-neutral-950 text-neutral-400 hover:text-white border border-neutral-800'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Site & Founder Settings</span>
            </button>
          </div>

          {activeTab === 'leads' && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleExportCSV}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900 text-xs font-medium text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          )}
        </div>

        {/* TAB 1: INQUIRIES & LEADS MANAGEMENT */}
        {activeTab === 'leads' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* KPI Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500">Total Submissions</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">{inquiries.length}</div>
                <span className="text-[11px] text-neutral-400">All recorded client leads</span>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-400">New Inquiries</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">{newCount}</div>
                <span className="text-[11px] text-neutral-400">Awaiting initial reply</span>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-blue-400">In Contact</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">
                  {inquiries.filter((i) => i.status === 'contacted').length}
                </div>
                <span className="text-[11px] text-neutral-400">Active discussions</span>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">Closed / Converted</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">
                  {inquiries.filter((i) => i.status === 'completed').length}
                </div>
                <span className="text-[11px] text-neutral-400">Completed projects</span>
              </div>
            </div>

            {/* Inquiries List Card */}
            <div className="rounded-2xl bg-neutral-950 border border-neutral-800 overflow-hidden shadow-xl">
              
              {/* Toolbar & Filters */}
              <div className="p-4 sm:p-5 border-b border-neutral-800 bg-neutral-900/40 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    Client Inquiries & Project Leads
                  </h2>
                  <p className="text-xs text-neutral-400">
                    Direct submissions recorded from the public contact and project intake form.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleAddSampleLead}
                    className="px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900 text-xs text-neutral-300 hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Test Lead</span>
                  </button>

                  {inquiries.length > 0 && (
                    <button
                      onClick={() => {
                        if (confirm('Clear all stored inquiries from this browser database?')) {
                          clearAllInquiries();
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg border border-neutral-800 bg-neutral-900 text-xs text-rose-400 hover:text-rose-300 transition-colors cursor-pointer"
                    >
                      Clear All
                    </button>
                  )}
                </div>
              </div>

              {/* Search and Status Filters */}
              <div className="p-4 border-b border-neutral-800 bg-neutral-950 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search by name, email, company, service, or message..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-white"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  {(['all', 'new', 'contacted', 'completed'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-colors cursor-pointer ${
                        statusFilter === st
                          ? 'bg-white text-black'
                          : 'bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800'
                      }`}
                    >
                      {st} {st === 'all' ? `(${inquiries.length})` : `(${inquiries.filter((i) => i.status === st).length})`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inquiry Items List */}
              <div className="p-4 sm:p-6 space-y-4">
                {filteredInquiries.length === 0 ? (
                  <div className="py-20 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-500 mx-auto flex items-center justify-center">
                      <Inbox className="w-6 h-6" />
                    </div>
                    <h3 className="text-sm font-semibold text-white">No inquiries found</h3>
                    <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                      {searchQuery
                        ? 'No submissions match your active search or filter criteria.'
                        : 'Prospective clients who submit the contact form will automatically appear here in real time.'}
                    </p>
                  </div>
                ) : (
                  filteredInquiries.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-5 rounded-2xl bg-neutral-900/70 border border-neutral-800 hover:border-neutral-700 transition-all space-y-4"
                    >
                      {/* Top metadata & status */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-white text-base sm:text-lg">{lead.name}</span>
                            {lead.status === 'new' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold uppercase tracking-wider">
                                New Lead
                              </span>
                            )}
                            {lead.status === 'contacted' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-[10px] font-bold uppercase tracking-wider">
                                Contacted
                              </span>
                            )}
                            {lead.status === 'completed' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-neutral-800 text-neutral-400 border border-neutral-700 text-[10px] font-bold uppercase tracking-wider">
                                Closed
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-neutral-400">
                            <a
                              href={`mailto:${lead.email}?subject=Regarding%20Your%20Inquiry%20with%20RJ%20GROUP%20Technology&body=Hi%20${encodeURIComponent(lead.name)}%2C%0A%0AThank%20you%20for%20reaching%20out%20to%20RJ%20GROUP%20Technology%20regarding%20${encodeURIComponent(lead.service)}.%0A%0A`}
                              className="flex items-center gap-1.5 text-neutral-300 hover:text-white underline decoration-neutral-700"
                            >
                              <Mail className="w-3.5 h-3.5 text-neutral-500" />
                              <span>{lead.email}</span>
                            </a>

                            {lead.company && (
                              <div className="flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-neutral-500" />
                                <span>{lead.company}</span>
                              </div>
                            )}

                            <div className="flex items-center gap-1.5 text-neutral-500">
                              <Clock className="w-3.5 h-3.5" />
                              <span>
                                {new Date(lead.timestamp).toLocaleDateString()} at{' '}
                                {new Date(lead.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Status Select & Action Buttons */}
                        <div className="flex items-center gap-2">
                          <select
                            value={lead.status}
                            onChange={(e) => updateInquiryStatus(lead.id, e.target.value as InquiryLead['status'])}
                            className="px-3 py-1.5 rounded-lg bg-black border border-neutral-800 text-xs text-neutral-300 focus:outline-none focus:border-white cursor-pointer"
                          >
                            <option value="new">Status: New</option>
                            <option value="contacted">Status: Contacted</option>
                            <option value="completed">Status: Closed</option>
                          </select>

                          <button
                            onClick={() => handleCopySummary(lead)}
                            title="Copy full lead summary"
                            className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                          >
                            {copiedId === lead.id ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            onClick={() => deleteInquiry(lead.id)}
                            title="Delete inquiry"
                            className="p-2 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-500 hover:text-rose-400 hover:border-rose-900 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Service Request Tag */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black border border-neutral-800 text-xs font-mono text-neutral-300">
                        <Briefcase className="w-3 h-3 text-white" />
                        <span>Requested Service: {lead.service}</span>
                      </div>

                      {/* Message Detail Box */}
                      <div className="p-4 rounded-xl bg-black/80 border border-neutral-900 text-xs sm:text-sm text-neutral-300 leading-relaxed whitespace-pre-wrap font-sans">
                        {lead.message}
                      </div>

                      {/* Bottom Action Footer */}
                      <div className="flex items-center justify-between pt-1 text-xs">
                        <span className="text-[11px] font-mono text-neutral-600">ID: {lead.id}</span>
                        <a
                          href={`mailto:${lead.email}?subject=Regarding%20Your%20Inquiry%20with%20RJ%20GROUP%20Technology&body=Hi%20${encodeURIComponent(lead.name)}%2C%0A%0AThank%20you%20for%20reaching%20out%20to%20RJ%20GROUP%20Technology%20regarding%20${encodeURIComponent(lead.service)}.%0A%0A`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-black font-semibold hover:bg-neutral-200 transition-colors text-xs shadow-sm"
                        >
                          <span>Direct Reply via Email</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SITE & FOUNDER CONTENT SETTINGS */}
        {activeTab === 'content' && (
          <form onSubmit={handleSaveConfig} className="space-y-6 animate-in fade-in duration-200">
            
            {/* Top Action Bar for Settings */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-neutral-950 border border-neutral-800">
              <div>
                <h2 className="text-base font-bold text-white">Live Website Customization</h2>
                <p className="text-xs text-neutral-400">
                  Update founder profile, copy, announcements, and direct contact details.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetConfig}
                  className="px-3 py-2 rounded-xl border border-neutral-800 bg-neutral-900 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 inline mr-1" />
                  Reset Defaults
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-white text-black font-bold text-xs hover:bg-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save All Changes</span>
                </button>
              </div>
            </div>

            {configSaveSuccess && (
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in duration-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Site configurations successfully updated and synced across all pages!</span>
              </div>
            )}

            {/* Founder Profile Settings */}
            <div className="rounded-2xl bg-neutral-950 border border-neutral-800 p-6 space-y-6">
              <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-900">
                <User className="w-5 h-5 text-white" />
                <h3 className="text-base font-bold text-white">Founder Profile & Photo</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Photo Preview & Upload */}
                <div className="space-y-3">
                  <label className="text-xs font-mono uppercase text-neutral-400 block">
                    Founder Portrait Photo
                  </label>
                  <div className="relative w-full aspect-square max-w-[200px] mx-auto md:mx-0 rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800">
                    <img
                      src={siteConfig.founder.imagePath || '/abhay-maurya.jpg'}
                      alt={siteConfig.founder.name}
                      className={`w-full h-full object-cover ${siteConfig.founder.monochromeEffect ? 'grayscale contrast-125' : ''}`}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] text-neutral-400 block">Upload New Photo File:</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="block w-full text-xs text-neutral-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-neutral-900 file:text-white hover:file:bg-neutral-800 cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="monochrome-check"
                      checked={siteConfig.founder.monochromeEffect}
                      onChange={(e) =>
                        setConfigState((prev) => ({
                          ...prev,
                          founder: { ...prev.founder, monochromeEffect: e.target.checked },
                        }))
                      }
                      className="rounded border-neutral-800 bg-black text-white focus:ring-0 cursor-pointer"
                    />
                    <label htmlFor="monochrome-check" className="text-xs text-neutral-300 cursor-pointer">
                      Apply Editorial Monochrome B&W Filter
                    </label>
                  </div>
                </div>

                {/* Profile Fields */}
                <div className="md:col-span-2 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-neutral-400 block">Founder Name</label>
                      <input
                        type="text"
                        value={siteConfig.founder.name}
                        onChange={(e) =>
                          setConfigState((prev) => ({
                            ...prev,
                            founder: { ...prev.founder, name: e.target.value },
                          }))
                        }
                        className="w-full px-3.5 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-neutral-400 block">Founder Title</label>
                      <input
                        type="text"
                        value={siteConfig.founder.title}
                        onChange={(e) =>
                          setConfigState((prev) => ({
                            ...prev,
                            founder: { ...prev.founder, title: e.target.value },
                          }))
                        }
                        className="w-full px-3.5 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-neutral-400 block">Availability Status</label>
                    <input
                      type="text"
                      value={siteConfig.founder.status}
                      onChange={(e) =>
                        setConfigState((prev) => ({
                          ...prev,
                          founder: { ...prev.founder, status: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-neutral-400 block">Bio Introduction</label>
                    <textarea
                      rows={2}
                      value={siteConfig.founder.bioIntro}
                      onChange={(e) =>
                        setConfigState((prev) => ({
                          ...prev,
                          founder: { ...prev.founder, bioIntro: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-neutral-400 block">Founder Statement Quote</label>
                    <textarea
                      rows={2}
                      value={siteConfig.founder.statement}
                      onChange={(e) =>
                        setConfigState((prev) => ({
                          ...prev,
                          founder: { ...prev.founder, statement: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Announcement Banner & Company Information */}
            <div className="rounded-2xl bg-neutral-950 border border-neutral-800 p-6 space-y-5">
              <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-900">
                <Sparkles className="w-5 h-5 text-white" />
                <h3 className="text-base font-bold text-white">Announcement Banner & Company Slogan</h3>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="announcement-enabled"
                  checked={siteConfig.company.announcement?.enabled}
                  onChange={(e) =>
                    setConfigState((prev) => ({
                      ...prev,
                      company: {
                        ...prev.company,
                        announcement: {
                          ...prev.company.announcement,
                          enabled: e.target.checked,
                        },
                      },
                    }))
                  }
                  className="rounded border-neutral-800 bg-black text-white focus:ring-0 cursor-pointer"
                />
                <label htmlFor="announcement-enabled" className="text-xs font-semibold text-white cursor-pointer">
                  Display Top Announcement Banner on Website
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-mono uppercase text-neutral-400 block">Banner Text</label>
                  <input
                    type="text"
                    value={siteConfig.company.announcement?.text || ''}
                    onChange={(e) =>
                      setConfigState((prev) => ({
                        ...prev,
                        company: {
                          ...prev.company,
                          announcement: {
                            ...prev.company.announcement,
                            text: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-neutral-400 block">Banner Button Label</label>
                  <input
                    type="text"
                    value={siteConfig.company.announcement?.linkText || ''}
                    onChange={(e) =>
                      setConfigState((prev) => ({
                        ...prev,
                        company: {
                          ...prev.company,
                          announcement: {
                            ...prev.company.announcement,
                            linkText: e.target.value,
                          },
                        },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>
              </div>
            </div>

            {/* Direct Contact Channels */}
            <div className="rounded-2xl bg-neutral-950 border border-neutral-800 p-6 space-y-4">
              <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-900">
                <Phone className="w-5 h-5 text-white" />
                <h3 className="text-base font-bold text-white">Public Contact Details</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-neutral-400 block">Official Contact Email</label>
                  <input
                    type="email"
                    value={siteConfig.contact.email}
                    onChange={(e) =>
                      setConfigState((prev) => ({
                        ...prev,
                        contact: {
                          ...prev.contact,
                          email: e.target.value,
                          displayEmail: e.target.value,
                        },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-neutral-400 block">WhatsApp Direct Link</label>
                  <input
                    type="text"
                    value={siteConfig.contact.whatsapp}
                    onChange={(e) =>
                      setConfigState((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, whatsapp: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-neutral-400 block">LinkedIn Profile URL</label>
                  <input
                    type="text"
                    value={siteConfig.contact.linkedin}
                    onChange={(e) =>
                      setConfigState((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, linkedin: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-black border border-neutral-800 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:border-white"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Save Action */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-white text-black font-bold text-sm hover:bg-neutral-200 transition-colors flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Save className="w-4 h-4" />
                <span>Save All Site Configurations</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </main>
  );
}
