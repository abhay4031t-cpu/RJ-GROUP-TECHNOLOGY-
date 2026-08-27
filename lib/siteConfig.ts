import { SITE_DATA, ServiceItem, PortfolioItem } from '@/data/content';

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

const CONFIG_STORAGE_KEY = 'rj_group_custom_config_v2';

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
    monochromeEffect: true,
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

export function getSiteConfig(): SiteConfig {
  if (typeof window === 'undefined') return DEFAULT_SITE_CONFIG;
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_CONFIG;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_SITE_CONFIG,
      ...parsed,
      founder: {
        ...DEFAULT_SITE_CONFIG.founder,
        ...(parsed.founder || {}),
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
  } catch (err) {
    console.error('Error loading site config:', err);
    return DEFAULT_SITE_CONFIG;
  }
}

export function saveSiteConfig(newConfig: SiteConfig): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(newConfig));
    window.dispatchEvent(new Event('site-config-updated'));
  } catch (err) {
    console.error('Error saving site config:', err);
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
  }
  return DEFAULT_SITE_CONFIG;
}
