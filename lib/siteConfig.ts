import { SITE_DATA, ServiceItem, PortfolioItem } from '@/data/content';
import { getAdminSession } from '@/lib/adminAuth';

export interface SiteConfig {
  founder: {
    name: string;
    title: string;
    roleLabel: string;
    imagePath: string;
    imageAlt: string;
    status: string;
    bioIntro: string;
    bioPhilosophy: string;
    statement: string;
    monochromeEffect: boolean;
    stats?: Array<{ label: string; detail: string }>;
  };
  company: {
    name: string;
    shortName: string;
    tagline: string;
    slogan: string;
    subSlogan: string;
    announcement: {
      enabled: boolean;
      text: string;
      linkText: string;
      linkUrl: string;
    };
  };
  contact: {
    heading: string;
    subheading: string;
    email: string;
    displayEmail: string;
    whatsapp: string;
    whatsappLabel: string;
    linkedin: string;
    linkedinLabel: string;
    location: string;
    responseCommitment: string;
  };
  services: ServiceItem[];
  portfolio: PortfolioItem[];
}

const CONFIG_STORAGE_KEY = 'rj_group_custom_config_v3';
let broadcastChannel: BroadcastChannel | null = null;

if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
  try {
    broadcastChannel = new BroadcastChannel('rj_group_sync_channel');
    broadcastChannel.onmessage = (event) => {
      if (event.data?.type === 'CONFIG_UPDATED') {
        window.dispatchEvent(new Event('site-config-updated'));
      }
    };
  } catch (e) {
    console.warn('BroadcastChannel not supported or failed to initialize:', e);
  }
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  founder: {
    name: SITE_DATA.founder.name,
    title: SITE_DATA.founder.title,
    roleLabel: SITE_DATA.founder.roleLabel,
    imagePath: SITE_DATA.founder.imagePath,
    imageAlt: SITE_DATA.founder.imageAlt,
    status: SITE_DATA.founder.status,
    bioIntro: SITE_DATA.founder.bioIntro,
    bioPhilosophy: SITE_DATA.founder.bioPhilosophy,
    statement: SITE_DATA.founder.statement,
    monochromeEffect: false,
    stats: [...SITE_DATA.founder.stats],
  },
  company: {
    name: SITE_DATA.company.name,
    shortName: SITE_DATA.company.shortName,
    tagline: SITE_DATA.company.tagline,
    slogan: SITE_DATA.company.slogan,
    subSlogan: SITE_DATA.company.subSlogan,
    announcement: {
      enabled: true,
      text: 'Now accepting select website design & custom AI automation projects.',
      linkText: 'Schedule Consultation',
      linkUrl: '#contact',
    },
  },
  contact: {
    ...SITE_DATA.contact,
  },
  services: [...SITE_DATA.services],
  portfolio: [...SITE_DATA.portfolio],
};

function normalizeConfig(parsed: any): SiteConfig {
  return {
    ...DEFAULT_SITE_CONFIG,
    ...parsed,
    founder: {
      ...DEFAULT_SITE_CONFIG.founder,
      ...(parsed.founder || {}),
      // Ensure imagePath is never empty string
      imagePath: parsed.founder?.imagePath || DEFAULT_SITE_CONFIG.founder.imagePath,
      stats: parsed.founder?.stats || DEFAULT_SITE_CONFIG.founder.stats,
    },
    company: {
      ...DEFAULT_SITE_CONFIG.company,
      ...(parsed.company || {}),
      announcement: {
        ...DEFAULT_SITE_CONFIG.company.announcement,
        ...(parsed.company?.announcement || {}),
      },
    },
    contact: {
      ...DEFAULT_SITE_CONFIG.contact,
      ...(parsed.contact || {}),
    },
    services: parsed.services || DEFAULT_SITE_CONFIG.services,
    portfolio: parsed.portfolio || DEFAULT_SITE_CONFIG.portfolio,
  };
}

let cachedRaw: string | null = null;
let cachedConfig: SiteConfig = DEFAULT_SITE_CONFIG;

export function getSiteConfig(): SiteConfig {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONFIG;
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedConfig = DEFAULT_SITE_CONFIG;
      return DEFAULT_SITE_CONFIG;
    }
    if (raw === cachedRaw) {
      return cachedConfig;
    }
    cachedRaw = raw;
    const parsed = JSON.parse(raw);
    cachedConfig = normalizeConfig(parsed);
    return cachedConfig;
  } catch (err) {
    console.error('Error loading local site config:', err);
    return DEFAULT_SITE_CONFIG;
  }
}

export function saveSiteConfigLocally(newConfig: SiteConfig): void {
  if (typeof window === 'undefined') return;
  try {
    const serialized = JSON.stringify(newConfig);
    cachedRaw = serialized;
    cachedConfig = newConfig;
    localStorage.setItem(CONFIG_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event('site-config-updated'));
    broadcastChannel?.postMessage({ type: 'CONFIG_UPDATED' });
  } catch (err) {
    console.error('Error saving local site config:', err);
  }
}

export async function saveSiteConfig(newConfig: SiteConfig): Promise<SiteConfig> {
  saveSiteConfigLocally(newConfig);

  // Sync persistently to backend server
  try {
    const res = await fetch('/api/site-config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newConfig),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.config) {
        saveSiteConfigLocally(data.config);
        return data.config;
      }
    }
  } catch (err) {
    console.error('Error syncing site config to server:', err);
  }
  return newConfig;
}

export async function fetchRemoteSiteConfig(): Promise<SiteConfig> {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONFIG;
  try {
    const res = await fetch('/api/site-config', { cache: 'no-store' });
    if (res.ok) {
      const remoteConfig = await res.json();
      const normalized = normalizeConfig(remoteConfig);
      saveSiteConfigLocally(normalized);
      return normalized;
    }
  } catch (err) {
    console.error('Error fetching remote site config:', err);
  }
  return getSiteConfig();
}

export async function uploadFounderPhoto(file: File): Promise<{ success: boolean; imagePath?: string; error?: string }> {
  try {
    const session = getAdminSession();
    const current = getSiteConfig();
    const formData = new FormData();
    formData.append('file', file);
    if (current.founder?.imagePath) {
      formData.append('previousPhotoUrl', current.founder.imagePath);
    }

    const headers: Record<string, string> = {};
    if (session?.token) {
      headers['Authorization'] = `Bearer ${session.token}`;
      headers['x-admin-email'] = session.email || '';
    }

    const res = await fetch('/api/upload-founder-photo', {
      method: 'POST',
      headers,
      body: formData,
    });

    const data = await res.json();
    if (!res.ok || !data.success) {
      return { success: false, error: data.error || 'Failed to upload photo' };
    }

    // Update config with the new imagePath
    const updated: SiteConfig = {
      ...current,
      founder: {
        ...current.founder,
        imagePath: data.imagePath || data.url,
      },
    };

    saveSiteConfigLocally(updated);
    return { success: true, imagePath: data.imagePath || data.url };
  } catch (err: any) {
    console.error('Error in uploadFounderPhoto:', err);
    return { success: false, error: err?.message || 'Network error during upload' };
  }
}

export function updateSiteConfig(partial: Partial<SiteConfig>): SiteConfig {
  const current = getSiteConfig();
  const updated: SiteConfig = {
    ...current,
    ...partial,
    founder: { ...current.founder, ...(partial.founder || {}) },
    company: { ...current.company, ...(partial.company || {}) },
    contact: { ...current.contact, ...(partial.contact || {}) },
  };
  saveSiteConfig(updated);
  return updated;
}

export function resetSiteConfig(): SiteConfig {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(CONFIG_STORAGE_KEY);
    window.dispatchEvent(new Event('site-config-updated'));
    broadcastChannel?.postMessage({ type: 'CONFIG_UPDATED' });
  }
  // Also reset on server
  saveSiteConfig(DEFAULT_SITE_CONFIG);
  return DEFAULT_SITE_CONFIG;
}
