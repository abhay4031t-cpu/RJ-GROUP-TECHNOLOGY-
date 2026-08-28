import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { SITE_DATA } from '@/data/content';
import { DEFAULT_SITE_CONFIG, SiteConfig } from '@/lib/siteConfig';

const CONFIG_FILE_PATH = path.join(process.cwd(), 'data', 'site-config.json');

// Helper to ensure config file exists and read it
async function readPersistentConfig(): Promise<SiteConfig> {
  try {
    const fileExists = await fs.stat(CONFIG_FILE_PATH).catch(() => null);
    if (!fileExists) {
      // Ensure data directory exists
      await fs.mkdir(path.dirname(CONFIG_FILE_PATH), { recursive: true });
      await fs.writeFile(CONFIG_FILE_PATH, JSON.stringify(DEFAULT_SITE_CONFIG, null, 2), 'utf-8');
      return DEFAULT_SITE_CONFIG;
    }
    const raw = await fs.readFile(CONFIG_FILE_PATH, 'utf-8');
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
      },
      contact: {
        ...DEFAULT_SITE_CONFIG.contact,
        ...(parsed.contact || {}),
      },
    };
  } catch (error) {
    console.error('Failed to read persistent site-config.json:', error);
    return DEFAULT_SITE_CONFIG;
  }
}

export async function GET() {
  const config = await readPersistentConfig();
  return NextResponse.json(config, {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const current = await readPersistentConfig();

    const updatedConfig: SiteConfig = {
      ...current,
      ...body,
      founder: {
        ...current.founder,
        ...(body.founder || {}),
      },
      company: {
        ...current.company,
        ...(body.company || {}),
      },
      contact: {
        ...current.contact,
        ...(body.contact || {}),
      },
      services: body.services || current.services,
      portfolio: body.portfolio || current.portfolio,
    };

    await fs.mkdir(path.dirname(CONFIG_FILE_PATH), { recursive: true });
    await fs.writeFile(CONFIG_FILE_PATH, JSON.stringify(updatedConfig, null, 2), 'utf-8');

    return NextResponse.json({
      success: true,
      message: 'Site configuration saved persistently',
      config: updatedConfig,
    });
  } catch (error: any) {
    console.error('Failed to write persistent site-config.json:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Failed to save configuration' },
      { status: 500 }
    );
  }
}
