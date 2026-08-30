'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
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
  DEFAULT_SITE_CONFIG,
  getSiteConfig,
  saveSiteConfig,
  resetSiteConfig,
  uploadFounderPhoto,
  fetchRemoteSiteConfig,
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
  const [siteConfig, setConfigState] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [configSaveSuccess, setConfigSaveSuccess] = useState(false);
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [localPhotoPreview, setLocalPhotoPreview] = useState<string | null>(null);
  const [photoUploadError, setPhotoUploadError] = useState<string | null>(null);
  const [photoUploadSuccess, setPhotoUploadSuccess] = useState<string | null>(null);

  // Authentication check and session loading + remote config fetch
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
      setConfigState(getSiteConfig());

      // Fetch persistent config from server
      fetchRemoteSiteConfig().then((cfg) => {
        if (cfg) setConfigState(cfg);
      });
    }, 0);
    return () => clearTimeout(timer);
  }, [router]);

  // Real-time site config and inquiries synchronization
  useEffect(() => {
    const handleInquiriesUpdate = () => {
      setInquiries(getStoredInquiries());
    };
    const handleConfigUpdate = () => {
      setConfigState(getSiteConfig());
    };
    window.addEventListener('inquiries-updated', handleInquiriesUpdate);
    window.addEventListener('site-config-updated', handleConfigUpdate);
    return () => {
      window.removeEventListener('inquiries-updated', handleInquiriesUpdate);
      window.removeEventListener('site-config-updated', handleConfigUpdate);
    };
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

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingConfig(true);
    try {
      const saved = await saveSiteConfig(siteConfig);
      setConfigState(saved);
      setConfigSaveSuccess(true);
      setTimeout(() => setConfigSaveSuccess(false), 3500);
    } catch (err) {
      console.error('Error saving config:', err);
    } finally {
      setIsSavingConfig(false);
    }
  };

  const handleResetConfig = async () => {
    if (confirm('Reset all customized site settings back to default brand presets?')) {
      const def = resetSiteConfig();
      setConfigState(def);
      setConfigSaveSuccess(true);
      setTimeout(() => setConfigSaveSuccess(false), 3000);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setPhotoUploadError('Please select a valid image file (JPG, JPEG, PNG, WebP).');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setPhotoUploadError(`Image file exceeds 10MB limit (${(file.size / (1024 * 1024)).toFixed(1)}MB). Please choose a smaller image.`);
      return;
    }

    // Immediately show the exact selected image in the admin preview without modifying it
    const instantLocalUrl = URL.createObjectURL(file);
    setLocalPhotoPreview(instantLocalUrl);

    setPhotoUploadError(null);
    setPhotoUploadSuccess(null);
    setIsUploadingPhoto(true);

    try {
      const res = await uploadFounderPhoto(file);
      if (res.success && res.imagePath) {
        const newImagePath = res.imagePath;
        setConfigState((prev) => {
          const updated = {
            ...prev,
            founder: {
              ...prev.founder,
              imagePath: newImagePath,
            },
          };
          saveSiteConfig(updated);
          return updated;
        });
        setPhotoUploadSuccess('Exact founder photograph uploaded and permanently saved to Supabase Storage!');
        setTimeout(() => setPhotoUploadSuccess(null), 5000);
      } else {
        setPhotoUploadError(res.error || 'Failed to upload image to Supabase Storage.');
      }
    } catch (err: any) {
      setPhotoUploadError(err?.message || 'Error occurred during image upload.');
    } finally {
      setIsUploadingPhoto(false);
      // Reset input value so re-selecting same file triggers onChange
      e.target.value = '';
    }
  };

  if (isCheckingAuth) {
    return (
      <main className="min-h-screen bg-[#F5F8FC] text-[#101828] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-6 h-6 border-2 border-[#155EEF] border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono text-[#667085]">Loading Dashboard...</span>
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
      className="min-h-screen bg-[#F5F8FC] text-[#101828] selection:bg-[#155EEF] selection:text-white pb-16"
    >
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E4E7EC] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand & Identity */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-[#475467] hover:text-[#155EEF] transition-colors text-xs mr-1 font-bold group"
              title="Return to Public Website"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
              <span className="hidden sm:inline">Public Site</span>
            </Link>
            <div className="h-4 w-[1px] bg-[#E4E7EC] hidden sm:block" />
            <BrandLogo size="sm" variant="emblem" />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-[#101828]">RJ GROUP Admin</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[10px] font-mono text-[#155EEF] font-bold">
                  Secure Session
                </span>
              </div>
              {session && (
                <span className="text-[11px] text-[#667085] block font-mono">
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
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4E7EC] bg-white text-xs font-bold text-[#344054] hover:text-[#155EEF] shadow-sm transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#155EEF]" />
              <span>Live Website</span>
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4E7EC] bg-white text-xs font-bold text-[#667085] hover:text-red-600 hover:border-red-200 shadow-sm transition-colors cursor-pointer"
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
        <div className="flex items-center justify-between border-b border-[#E4E7EC] pb-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('leads')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'leads'
                  ? 'bg-[#155EEF] text-white shadow-[0_4px_12px_rgba(21,94,239,0.25)]'
                  : 'bg-white text-[#667085] hover:text-[#101828] border border-[#E4E7EC] shadow-sm'
              }`}
            >
              <Inbox className="w-4 h-4" />
              <span>Inquiries & Leads</span>
              {inquiries.length > 0 && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    activeTab === 'leads' ? 'bg-white text-[#155EEF]' : 'bg-[#EFF6FF] text-[#155EEF]'
                  }`}
                >
                  {inquiries.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('content')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'content'
                  ? 'bg-[#155EEF] text-white shadow-[0_4px_12px_rgba(21,94,239,0.25)]'
                  : 'bg-white text-[#667085] hover:text-[#101828] border border-[#E4E7EC] shadow-sm'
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
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#E4E7EC] bg-white text-xs font-bold text-[#344054] hover:text-[#101828] hover:border-[#CBD5E1] shadow-sm transition-colors cursor-pointer"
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
              <div className="p-5 rounded-2xl bg-white border border-[#E4E7EC] space-y-1 shadow-sm">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#667085] font-semibold">Total Submissions</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#101828]">{inquiries.length}</div>
                <span className="text-[11px] text-[#667085]">All recorded client leads</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#E4E7EC] space-y-1 shadow-sm">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#059669] font-semibold">New Inquiries</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#059669]">{newCount}</div>
                <span className="text-[11px] text-[#667085]">Awaiting initial reply</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#E4E7EC] space-y-1 shadow-sm">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#155EEF] font-semibold">In Contact</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#155EEF]">
                  {inquiries.filter((i) => i.status === 'contacted').length}
                </div>
                <span className="text-[11px] text-[#667085]">Active discussions</span>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-[#E4E7EC] space-y-1 shadow-sm">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#667085] font-semibold">Closed / Converted</span>
                <div className="text-2xl sm:text-3xl font-extrabold text-[#101828]">
                  {inquiries.filter((i) => i.status === 'completed').length}
                </div>
                <span className="text-[11px] text-[#667085]">Completed projects</span>
              </div>
            </div>

            {/* Inquiries List Card */}
            <div className="rounded-3xl bg-white border border-[#E4E7EC] overflow-hidden shadow-sm">
              
              {/* Toolbar & Filters */}
              <div className="p-4 sm:p-6 border-b border-[#E4E7EC] bg-[#F8FAFC] flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[#101828]">
                    Client Inquiries & Project Leads
                  </h2>
                  <p className="text-xs text-[#667085]">
                    Direct submissions recorded from the public contact and project intake form.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={handleAddSampleLead}
                    className="px-3.5 py-2 rounded-xl border border-[#E4E7EC] bg-white text-xs font-bold text-[#344054] hover:text-[#155EEF] transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-sm"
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
                      className="px-3.5 py-2 rounded-xl border border-rose-200 bg-rose-50 text-xs font-bold text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer"
                    >
                      Clear All
                    </button>
                  )}
                </div>
              </div>

              {/* Search and Status Filters */}
              <div className="p-4 border-b border-[#E4E7EC] bg-white flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-[#98A2B3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search by name, email, company, service, or message..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] placeholder-[#98A2B3] focus:outline-none focus:border-[#155EEF]"
                  />
                </div>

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

              {/* Inquiry Items List */}
              <div className="p-4 sm:p-6 space-y-4 bg-[#F8FAFC]">
                {filteredInquiries.length === 0 ? (
                  <div className="py-20 text-center space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-[#E4E7EC] text-[#98A2B3] mx-auto flex items-center justify-center shadow-sm">
                      <Inbox className="w-6 h-6" />
                    </div>
                    <h3 className="text-sm font-bold text-[#101828]">No inquiries found</h3>
                    <p className="text-xs text-[#667085] max-w-sm mx-auto">
                      {searchQuery
                        ? 'No submissions match your active search or filter criteria.'
                        : 'Prospective clients who submit the contact form will automatically appear here in real time.'}
                    </p>
                  </div>
                ) : (
                  filteredInquiries.map((lead) => (
                    <div
                      key={lead.id}
                      className="p-5 rounded-2xl bg-white border border-[#E4E7EC] hover:border-[#CBD5E1] shadow-sm transition-all space-y-4"
                    >
                      {/* Top metadata & status */}
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-bold text-[#101828] text-base sm:text-lg">{lead.name}</span>
                            {lead.status === 'new' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] text-[10px] font-bold uppercase tracking-wider">
                                New Lead
                              </span>
                            )}
                            {lead.status === 'contacted' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#155EEF] border border-[#DBEAFE] text-[10px] font-bold uppercase tracking-wider">
                                Contacted
                              </span>
                            )}
                            {lead.status === 'completed' && (
                              <span className="px-2.5 py-0.5 rounded-full bg-[#F2F4F7] text-[#667085] border border-[#E4E7EC] text-[10px] font-bold uppercase tracking-wider">
                                Closed
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-[#667085]">
                            <a
                              href={`mailto:${lead.email}?subject=Regarding%20Your%20Inquiry%20with%20RJ%20GROUP%20Technology&body=Hi%20${encodeURIComponent(lead.name)}%2C%0A%0AThank%20you%20for%20reaching%20out%20to%20RJ%20GROUP%20Technology%20regarding%20${encodeURIComponent(lead.service)}.%0A%0A`}
                              className="flex items-center gap-1.5 text-[#155EEF] hover:text-[#1E40AF] font-medium underline decoration-[#DBEAFE]"
                            >
                              <Mail className="w-3.5 h-3.5 text-[#155EEF]" />
                              <span>{lead.email}</span>
                            </a>

                            {lead.company && (
                              <div className="flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-[#98A2B3]" />
                                <span>{lead.company}</span>
                              </div>
                            )}

                            <div className="flex items-center gap-1.5 text-[#98A2B3]">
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
                            className="px-3 py-1.5 rounded-lg bg-[#F5F8FC] border border-[#E4E7EC] text-xs font-medium text-[#344054] focus:outline-none focus:border-[#155EEF] cursor-pointer"
                          >
                            <option value="new">Status: New</option>
                            <option value="contacted">Status: Contacted</option>
                            <option value="completed">Status: Closed</option>
                          </select>

                          <button
                            onClick={() => handleCopySummary(lead)}
                            title="Copy full lead summary"
                            className="p-2 rounded-lg bg-[#F5F8FC] border border-[#E4E7EC] text-[#667085] hover:text-[#101828] transition-colors cursor-pointer"
                          >
                            {copiedId === lead.id ? (
                              <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            onClick={() => deleteInquiry(lead.id)}
                            title="Delete inquiry"
                            className="p-2 rounded-lg bg-[#F5F8FC] border border-[#E4E7EC] text-[#98A2B3] hover:text-rose-600 hover:border-rose-200 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Service Request Tag */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-xs font-mono font-semibold text-[#155EEF]">
                        <Briefcase className="w-3 h-3 text-[#155EEF]" />
                        <span>Requested Service: {lead.service}</span>
                      </div>

                      {/* Message Detail Box */}
                      <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E4E7EC] text-xs sm:text-sm text-[#344054] leading-relaxed whitespace-pre-wrap font-sans">
                        {lead.message}
                      </div>

                      {/* Bottom Action Footer */}
                      <div className="flex items-center justify-between pt-1 text-xs">
                        <span className="text-[11px] font-mono text-[#98A2B3]">ID: {lead.id}</span>
                        <a
                          href={`mailto:${lead.email}?subject=Regarding%20Your%20Inquiry%20with%20RJ%20GROUP%20Technology&body=Hi%20${encodeURIComponent(lead.name)}%2C%0A%0AThank%20you%20for%20reaching%20out%20to%20RJ%20GROUP%20Technology%20regarding%20${encodeURIComponent(lead.service)}.%0A%0A`}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#155EEF] text-white font-bold hover:bg-[#2563EB] transition-colors text-xs shadow-sm"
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-3xl bg-white border border-[#E4E7EC] shadow-sm">
              <div>
                <h2 className="text-base font-bold text-[#101828]">Live Website Customization</h2>
                <p className="text-xs text-[#667085]">
                  Update founder profile, copy, announcements, and direct contact details.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetConfig}
                  className="px-4 py-2.5 rounded-xl border border-[#E4E7EC] bg-[#F5F8FC] text-xs font-bold text-[#667085] hover:text-[#101828] transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 inline mr-1 text-[#155EEF]" />
                  Reset Defaults
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#155EEF] hover:bg-[#2563EB] text-white font-bold text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-[0_4px_12px_rgba(21,94,239,0.25)]"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save All Changes</span>
                </button>
              </div>
            </div>

            {configSaveSuccess && (
              <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs font-medium flex items-center gap-2 animate-in fade-in duration-200">
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                <span>Site configurations successfully updated and synced across all pages!</span>
              </div>
            )}

            {/* Founder Profile Settings */}
            <div className="rounded-3xl bg-white border border-[#E4E7EC] p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-[#F2F4F7] flex-wrap gap-2">
                <div className="flex items-center gap-2.5">
                  <User className="w-5 h-5 text-[#155EEF]" />
                  <h3 className="text-base font-bold text-[#101828]">Founder Profile & Persistent Portrait</h3>
                </div>
                <span className="text-[11px] font-mono text-[#065F46] bg-[#ECFDF5] border border-[#A7F3D0] px-3 py-1 rounded-full font-bold flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
                  Live Cloud & Server Persistence
                </span>
              </div>

              {photoUploadSuccess && (
                <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] text-xs font-medium flex items-center gap-2.5 animate-in fade-in duration-200">
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                  <span>{photoUploadSuccess}</span>
                </div>
              )}

              {photoUploadError && (
                <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-mono whitespace-pre-line leading-relaxed flex items-start gap-2.5 animate-in fade-in duration-200">
                  <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-1.5" />
                  <div className="flex-1 overflow-x-auto">{photoUploadError}</div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Photo Preview & Upload */}
                <div className="space-y-3">
                  <label className="text-xs font-mono uppercase text-[#344054] block font-bold">
                    Founder Portrait Photo
                  </label>
                  <div className="relative w-full aspect-[4/5] max-w-[220px] mx-auto md:mx-0 rounded-2xl overflow-hidden bg-[#F5F8FC] border border-[#E4E7EC] shadow-sm group">
                    <Image
                      key={localPhotoPreview || siteConfig.founder.imagePath}
                      src={localPhotoPreview || siteConfig.founder.imagePath || '/abhay-maurya.jpg'}
                      alt={siteConfig.founder.name}
                      fill
                      unoptimized
                      referrerPolicy="no-referrer"
                      className={`object-cover object-center ${
                        siteConfig.founder.monochromeEffect ? 'grayscale contrast-125' : ''
                      }`}
                    />
                    {isUploadingPhoto && (
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center">
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mb-2" />
                        <span className="text-xs font-mono text-white font-medium">Uploading to Supabase...</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[11px] text-[#475467] block font-bold">
                      Upload New Portrait Image:
                    </label>
                    <input
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      disabled={isUploadingPhoto}
                      onChange={handlePhotoUpload}
                      className="block w-full text-xs text-[#667085] file:mr-3 file:py-2 file:px-3.5 file:rounded-xl file:border file:border-[#E4E7EC] file:text-xs file:font-bold file:bg-[#EFF6FF] file:text-[#155EEF] hover:file:bg-[#DBEAFE] disabled:opacity-50 cursor-pointer transition-colors"
                    />
                    <p className="text-[10px] text-[#98A2B3] font-mono">
                      JPG, PNG, WebP up to 10MB. Uploads exact file directly to Supabase Storage (founder-portraits).
                    </p>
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
                      className="rounded border-[#CBD5E1] text-[#155EEF] focus:ring-0 cursor-pointer"
                    />
                    <label htmlFor="monochrome-check" className="text-xs text-[#344054] font-medium cursor-pointer">
                      Apply Editorial Monochrome B&W Filter
                    </label>
                  </div>
                </div>

                {/* Profile Fields */}
                <div className="md:col-span-2 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-[#344054] block font-bold">Founder Name</label>
                      <input
                        type="text"
                        value={siteConfig.founder.name}
                        onChange={(e) =>
                          setConfigState((prev) => ({
                            ...prev,
                            founder: { ...prev.founder, name: e.target.value },
                          }))
                        }
                        className="w-full px-3.5 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] focus:outline-none focus:border-[#155EEF]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-mono uppercase text-[#344054] block font-bold">Founder Title</label>
                      <input
                        type="text"
                        value={siteConfig.founder.title}
                        onChange={(e) =>
                          setConfigState((prev) => ({
                            ...prev,
                            founder: { ...prev.founder, title: e.target.value },
                          }))
                        }
                        className="w-full px-3.5 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] focus:outline-none focus:border-[#155EEF]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-[#344054] block font-bold">Availability Status</label>
                    <input
                      type="text"
                      value={siteConfig.founder.status}
                      onChange={(e) =>
                        setConfigState((prev) => ({
                          ...prev,
                          founder: { ...prev.founder, status: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] focus:outline-none focus:border-[#155EEF]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-[#344054] block font-bold">Bio Introduction</label>
                    <textarea
                      rows={2}
                      value={siteConfig.founder.bioIntro}
                      onChange={(e) =>
                        setConfigState((prev) => ({
                          ...prev,
                          founder: { ...prev.founder, bioIntro: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] focus:outline-none focus:border-[#155EEF]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono uppercase text-[#344054] block font-bold">Founder Statement Quote</label>
                    <textarea
                      rows={2}
                      value={siteConfig.founder.statement}
                      onChange={(e) =>
                        setConfigState((prev) => ({
                          ...prev,
                          founder: { ...prev.founder, statement: e.target.value },
                        }))
                      }
                      className="w-full px-3.5 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] focus:outline-none focus:border-[#155EEF]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Announcement Banner & Company Information */}
            <div className="rounded-3xl bg-white border border-[#E4E7EC] p-6 sm:p-8 space-y-5 shadow-sm">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#F2F4F7]">
                <Sparkles className="w-5 h-5 text-[#155EEF]" />
                <h3 className="text-base font-bold text-[#101828]">Announcement Banner & Company Slogan</h3>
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
                  className="rounded border-[#CBD5E1] text-[#155EEF] focus:ring-0 cursor-pointer"
                />
                <label htmlFor="announcement-enabled" className="text-xs font-bold text-[#101828] cursor-pointer">
                  Display Top Announcement Banner on Website
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-xs font-mono uppercase text-[#344054] block font-bold">Banner Text</label>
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
                    className="w-full px-3.5 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] focus:outline-none focus:border-[#155EEF]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-[#344054] block font-bold">Banner Button Label</label>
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
                    className="w-full px-3.5 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] focus:outline-none focus:border-[#155EEF]"
                  />
                </div>
              </div>
            </div>

            {/* Direct Contact Channels */}
            <div className="rounded-3xl bg-white border border-[#E4E7EC] p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex items-center gap-2.5 pb-4 border-b border-[#F2F4F7]">
                <Phone className="w-5 h-5 text-[#155EEF]" />
                <h3 className="text-base font-bold text-[#101828]">Public Contact Details</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-[#344054] block font-bold">Official Contact Email</label>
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
                    className="w-full px-3.5 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] focus:outline-none focus:border-[#155EEF]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-[#344054] block font-bold">WhatsApp Direct Link</label>
                  <input
                    type="text"
                    value={siteConfig.contact.whatsapp}
                    onChange={(e) =>
                      setConfigState((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, whatsapp: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] focus:outline-none focus:border-[#155EEF]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono uppercase text-[#344054] block font-bold">LinkedIn Profile URL</label>
                  <input
                    type="text"
                    value={siteConfig.contact.linkedin}
                    onChange={(e) =>
                      setConfigState((prev) => ({
                        ...prev,
                        contact: { ...prev.contact, linkedin: e.target.value },
                      }))
                    }
                    className="w-full px-3.5 py-2.5 bg-[#F5F8FC] border border-[#E4E7EC] rounded-xl text-xs sm:text-sm text-[#101828] focus:outline-none focus:border-[#155EEF]"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Save Action */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#155EEF] hover:bg-[#2563EB] text-white font-bold text-sm transition-colors flex items-center gap-2 cursor-pointer shadow-[0_4px_14px_rgba(21,94,239,0.25)]"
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
