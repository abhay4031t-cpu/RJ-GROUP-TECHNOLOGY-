'use client';

import { useSyncExternalStore, useEffect } from 'react';
import {
  SiteConfig,
  DEFAULT_SITE_CONFIG,
  getSiteConfig,
  fetchRemoteSiteConfig,
} from '@/lib/siteConfig';

function subscribe(callback: () => void) {
  window.addEventListener('site-config-updated', callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener('site-config-updated', callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot(): SiteConfig {
  return getSiteConfig();
}

function getServerSnapshot(): SiteConfig {
  return DEFAULT_SITE_CONFIG;
}

export function useSiteConfig(): SiteConfig {
  const config = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    // Fetch persistent remote config in background
    fetchRemoteSiteConfig().catch((err) => {
      console.warn('Could not fetch remote site config:', err);
    });
  }, []);

  return config;
}
