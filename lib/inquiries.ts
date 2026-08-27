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
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    status: 'new',
  },
  {
    id: 'lead-102',
    name: 'Vikram Malhotra',
    email: 'vikram@growthaccelerate.io',
    company: 'Growth Accelerate',
    service: 'AI Agents & Automation',
    message: 'We need custom AI customer support agents integrated into our web portal to handle inquiries 24/7.',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    status: 'contacted',
  },
];

export function getStoredInquiries(): InquiryLead[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed with initial demo inquiries if empty
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DEMO_INQUIRIES));
      return INITIAL_DEMO_INQUIRIES;
    }
    return JSON.parse(raw) as InquiryLead[];
  } catch (err) {
    console.error('Failed to parse inquiries from localStorage:', err);
    return [];
  }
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
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('inquiries-updated'));
  }
  return newLead;
}

export function updateInquiryStatus(id: string, status: InquiryLead['status']): void {
  const existing = getStoredInquiries();
  const updated = existing.map((item) => (item.id === id ? { ...item, status } : item));
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('inquiries-updated'));
  }
}

export function deleteInquiry(id: string): void {
  const existing = getStoredInquiries();
  const updated = existing.filter((item) => item.id !== id);
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('inquiries-updated'));
  }
}

export function clearAllInquiries(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event('inquiries-updated'));
  }
}
