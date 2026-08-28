'use client';

import { useState, useEffect } from 'react';
import { SiteConfig, getSiteConfig, fetchRemoteSiteConfig } from '@/lib/siteConfig';

export function useSiteConfig(): SiteConfig {
  const [config, setConfig] = useState<SiteConfig>(() => getSiteConfig());

  useEffect(() => {
    let isMounted = true;

    // Immediately fetch the persistent server configuration
    fetchRemoteSiteConfig().then((remoteConfig) => {
      if (isMounted && remoteConfig) {
        setConfig(remoteConfig);
      }
    });

    const handleUpdate = () => {
      setConfig(getSiteConfig());
    };

    window.addEventListener('site-config-updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      isMounted = false;
      window.removeEventListener('site-config-updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return config;
}
