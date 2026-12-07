import type { RowDataPacket } from 'mysql2/promise';
import {
  DEFAULT_SITE_BRANDING,
  type SiteBrandingConfig,
} from '@/data/branding';
import { ensureDatabaseReady, isDatabaseConfigured } from './db';

export { DEFAULT_SITE_BRANDING, type SiteBrandingConfig };

const KEY_BRANDING = 'site_branding';

interface SettingRow extends RowDataPacket {
  setting_value: string;
}

export async function getSiteBranding(): Promise<SiteBrandingConfig> {
  if (!isDatabaseConfigured()) return DEFAULT_SITE_BRANDING;
  try {
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.query<SettingRow[]>(
      `SELECT setting_value FROM site_settings WHERE setting_key = ? LIMIT 1`,
      [KEY_BRANDING]
    );
    if (!rows[0]?.setting_value) return DEFAULT_SITE_BRANDING;
    const parsed = JSON.parse(rows[0].setting_value) as Partial<SiteBrandingConfig>;
    return { ...DEFAULT_SITE_BRANDING, ...parsed };
  } catch {
    return DEFAULT_SITE_BRANDING;
  }
}

export async function saveSiteBranding(
  input: Partial<SiteBrandingConfig>
): Promise<SiteBrandingConfig> {
  const pool = await ensureDatabaseReady();
  const current = await getSiteBranding();
  const merged: SiteBrandingConfig = {
    ...current,
    ...Object.fromEntries(
      Object.entries(input).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v])
    ),
  };

  await pool.execute(
    `INSERT INTO site_settings (setting_key, setting_value)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
    [KEY_BRANDING, JSON.stringify(merged)]
  );

  return merged;
}
