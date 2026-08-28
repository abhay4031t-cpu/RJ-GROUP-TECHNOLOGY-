import { useSyncExternalStore } from 'react';

export interface InquiryLead {
  id: string;
  name: string;
  email: string;
  company?: string;
  service: string;
  message: string;
  timestamp: string;
  status: 'new' | 'contacted' | 'completed';
}

const STORAGE_KEY = 'rj_group_inquiries_v1';

export const INITIAL_DEMO_INQUIRIES: InquiryLead[] = [
  {
    id: 'lead-101',
    name: 'Sarah Jenkins',
    email: 'sarah@vertexbrands.com',
    company: 'Vertex Brands',
    service: 'Website Design & Development',
    message: 'Looking to redesign our luxury brand website with high-performance animations and custom CMS.',
    timestamp: '2026-08-27T12:00:00.000Z',
    status: 'new',
  },
  {
    id: 'lead-102',
    name: 'Vikram Malhotra',
    email: 'vikram@growthaccelerate.io',
    company: 'Growth Accelerate',
    service: 'AI Agents & Automation',
    message: 'We need custom AI customer support agents integrated into our web portal to handle inquiries 24/7.',
    timestamp: '2026-08-26T18:30:00.000Z',
    status: 'contacted',
  },
];

const EMPTY_INQUIRIES: InquiryLead[] = [];
let cachedInquiriesRaw: string | null = null;
let cachedInquiries: InquiryLead[] = INITIAL_DEMO_INQUIRIES;

export function getStoredInquiries(): InquiryLead[] {
  if (typeof window === 'undefined') return EMPTY_INQUIRIES;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed with initial demo inquiries if empty
      const serialized = JSON.stringify(INITIAL_DEMO_INQUIRIES);
      localStorage.setItem(STORAGE_KEY, serialized);
      cachedInquiriesRaw = serialized;
      cachedInquiries = INITIAL_DEMO_INQUIRIES;
      return INITIAL_DEMO_INQUIRIES;
    }
    if (raw === cachedInquiriesRaw) {
      return cachedInquiries;
    }
    cachedInquiriesRaw = raw;
    cachedInquiries = JSON.parse(raw) as InquiryLead[];
    return cachedInquiries;
  } catch (err) {
    console.error('Failed to parse inquiries from localStorage:', err);
    return EMPTY_INQUIRIES;
  }
}

function subscribeInquiries(callback: () => void) {
  window.addEventListener('inquiries-updated', callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener('inquiries-updated', callback);
    window.removeEventListener('storage', callback);
  };
}

export function useInquiries(): InquiryLead[] {
  return useSyncExternalStore(
    subscribeInquiries,
    getStoredInquiries,
    () => EMPTY_INQUIRIES
  );
}

export function saveInquiry(lead: Omit<InquiryLead, 'id' | 'timestamp' | 'status'>): InquiryLead {
  const existing = getStoredInquiries();
  const newLead: InquiryLead = {
    ...lead,
    id: `lead-${Date.now()}`,
    timestamp: new Date().toISOString(),
    status: 'new',
  };

  const updated = [newLead, ...existing];
  if (typeof window !== 'undefined') {
    const serialized = JSON.stringify(updated);
    cachedInquiriesRaw = serialized;
    cachedInquiries = updated;
    localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event('inquiries-updated'));
  }
  return newLead;
}

export function updateInquiryStatus(id: string, status: InquiryLead['status']): void {
  const existing = getStoredInquiries();
  const updated = existing.map((item) => (item.id === id ? { ...item, status } : item));
  if (typeof window !== 'undefined') {
    const serialized = JSON.stringify(updated);
    cachedInquiriesRaw = serialized;
    cachedInquiries = updated;
    localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event('inquiries-updated'));
  }
}

export function deleteInquiry(id: string): void {
  const existing = getStoredInquiries();
  const updated = existing.filter((item) => item.id !== id);
  if (typeof window !== 'undefined') {
    const serialized = JSON.stringify(updated);
    cachedInquiriesRaw = serialized;
    cachedInquiries = updated;
    localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event('inquiries-updated'));
  }
}

export function clearAllInquiries(): void {
  if (typeof window !== 'undefined') {
    cachedInquiriesRaw = null;
    cachedInquiries = EMPTY_INQUIRIES;
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event('inquiries-updated'));
  }
}
