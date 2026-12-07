import type { RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseReady, isDatabaseConfigured } from './db';

export interface GlobalScriptsSettings {
  headerScripts: string;
  footerScripts: string;
  updatedAt: string | null;
}

interface SettingRow extends RowDataPacket {
  setting_key: string;
  setting_value: string;
  updated_at: Date | string | null;
}

const KEY_HEADER = 'global_header_scripts';
const KEY_FOOTER = 'global_footer_scripts';

export async function getGlobalScripts(): Promise<GlobalScriptsSettings> {
  if (!isDatabaseConfigured()) {
    return { headerScripts: '', footerScripts: '', updatedAt: null };
  }
  try {
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.query<SettingRow[]>(
      `SELECT setting_key, setting_value, updated_at
       FROM site_settings
       WHERE setting_key IN (?, ?)`,
      [KEY_HEADER, KEY_FOOTER]
    );

    let headerScripts = '';
    let footerScripts = '';
    let latestUpdate: string | null = null;

    for (const row of rows) {
      if (row.setting_key === KEY_HEADER) headerScripts = row.setting_value || '';
      if (row.setting_key === KEY_FOOTER) footerScripts = row.setting_value || '';
      if (row.updated_at) {
        const iso =
          row.updated_at instanceof Date
            ? row.updated_at.toISOString()
            : String(row.updated_at);
        if (!latestUpdate || iso > latestUpdate) latestUpdate = iso;
      }
    }

    return { headerScripts, footerScripts, updatedAt: latestUpdate };
  } catch {
    return { headerScripts: '', footerScripts: '', updatedAt: null };
  }
}

export async function saveGlobalScripts(input: {
  headerScripts: string;
  footerScripts: string;
}): Promise<GlobalScriptsSettings> {
  const pool = await ensureDatabaseReady();

  const pairs: Array<[string, string]> = [
    [KEY_HEADER, input.headerScripts ?? ''],
    [KEY_FOOTER, input.footerScripts ?? ''],
  ];

  for (const [k, v] of pairs) {
    await pool.execute(
      `INSERT INTO site_settings (setting_key, setting_value)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
      [k, v]
    );
  }

  return getGlobalScripts();
}
