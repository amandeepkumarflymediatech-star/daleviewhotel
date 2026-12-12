import mysql, { type Pool, type PoolOptions } from 'mysql2/promise';

export class DbConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DbConfigError';
  }
}

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS enquiries (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    source VARCHAR(120) NOT NULL DEFAULT 'Website Enquiry Form',
    enquiry_type VARCHAR(120) NOT NULL DEFAULT 'Booking / Contact Enquiry',
    name VARCHAR(150) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    email VARCHAR(180) NULL,
    checkin_date DATE NULL,
    checkout_date DATE NULL,
    room_type VARCHAR(150) NULL,
    guests VARCHAR(120) NULL,
    meal_plan VARCHAR(150) NULL,
    message TEXT NULL,
    extra_fields JSON NULL,
    email_sent TINYINT(1) NOT NULL DEFAULT 0,
    email_message_id VARCHAR(255) NULL,
    email_error TEXT NULL,
    status ENUM('new', 'contacted', 'confirmed', 'cancelled') NOT NULL DEFAULT 'new',
    ip_address VARCHAR(64) NULL,
    user_agent VARCHAR(255) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_enquiries_created_at (created_at),
    INDEX idx_enquiries_status (status),
    INDEX idx_enquiries_phone (phone)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS blogs (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL,
    excerpt TEXT NULL,
    content LONGTEXT NOT NULL,
    cover_image VARCHAR(500) NULL,
    author VARCHAR(120) NOT NULL DEFAULT 'Hotel Dale View Desk',
    category VARCHAR(100) NOT NULL DEFAULT 'Manali Travel Guide',
    tags VARCHAR(255) NULL,
    status ENUM('draft', 'published') NOT NULL DEFAULT 'draft',
    published_at DATETIME NULL,
    seo_title VARCHAR(255) NULL,
    seo_description TEXT NULL,
    seo_keywords VARCHAR(500) NULL,
    og_title VARCHAR(255) NULL,
    og_description TEXT NULL,
    og_image VARCHAR(500) NULL,
    canonical_url VARCHAR(500) NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uniq_blogs_slug (slug),
    INDEX idx_blogs_status_published (status, published_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS page_seo (
    route_key VARCHAR(190) NOT NULL,
    title VARCHAR(255) NULL,
    description TEXT NULL,
    keywords VARCHAR(500) NULL,
    canonical_url VARCHAR(500) NULL,
    robots VARCHAR(100) NULL,
    og_title VARCHAR(255) NULL,
    og_description TEXT NULL,
    og_image VARCHAR(500) NULL,
    twitter_title VARCHAR(255) NULL,
    twitter_description TEXT NULL,
    twitter_image VARCHAR(500) NULL,
    json_ld LONGTEXT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (route_key)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS custom_pages (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(190) NOT NULL,
    subtitle TEXT NULL,
    hero_badge VARCHAR(150) NULL,
    hero_image VARCHAR(500) NULL,
    content LONGTEXT NOT NULL,
    status ENUM('draft', 'published') NOT NULL DEFAULT 'draft',
    show_in_nav TINYINT(1) NOT NULL DEFAULT 0,
    nav_label VARCHAR(80) NULL,
    seo_title VARCHAR(255) NULL,
    seo_description TEXT NULL,
    seo_keywords VARCHAR(500) NULL,
    og_image VARCHAR(500) NULL,
    canonical_url VARCHAR(500) NULL,
    json_ld LONGTEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uniq_custom_pages_slug (slug),
    INDEX idx_custom_pages_status (status)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS page_content (
    route_key VARCHAR(190) NOT NULL,
    announcement_text VARCHAR(500) NULL,
    custom_section_title VARCHAR(255) NULL,
    custom_section_html LONGTEXT NULL,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (route_key)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS site_settings (
    setting_key VARCHAR(100) NOT NULL,
    setting_value LONGTEXT NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (setting_key)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS faqs (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    page_key VARCHAR(120) NOT NULL DEFAULT '/',
    question VARCHAR(500) NOT NULL,
    answer TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    INDEX idx_faqs_page_active_sort (page_key, is_active, sort_order, id)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
];

interface DbConfig {
  uri?: string;
  host: string;
  port: number;
  user: string;
  password: string;
  database: string;
  ssl: boolean;
}

const globalForDb = globalThis as unknown as {
  __mysqlPool?: Pool;
  __mysqlInitPromise?: Promise<void>;
};

export function isDatabaseConfigured(): boolean {
  return Boolean(
    process.env.DATABASE_URL?.trim() ||
      (process.env.MYSQL_USER?.trim() && process.env.MYSQL_DATABASE?.trim())
  );
}

function getDbConfig(): DbConfig {
  const uri = process.env.DATABASE_URL?.trim();
  if (uri) {
    const parsed = new URL(uri);
    const database = parsed.pathname.replace(/^\/+/, '');
    if (!database) {
      throw new DbConfigError('DATABASE_URL must include a database name.');
    }
    return {
      uri,
      host: parsed.hostname || '127.0.0.1',
      port: Number(parsed.port || '3306'),
      user: decodeURIComponent(parsed.username || ''),
      password: decodeURIComponent(parsed.password || ''),
      database,
      ssl: process.env.MYSQL_SSL === 'true',
    };
  }

  const user = process.env.MYSQL_USER?.trim();
  const database = process.env.MYSQL_DATABASE?.trim();
  if (!user || !database) {
    throw new DbConfigError(
      'MySQL is not configured. Set DATABASE_URL or MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, and MYSQL_DATABASE in .env.local.'
    );
  }

  return {
    host: process.env.MYSQL_HOST?.trim() || '127.0.0.1',
    port: Number(process.env.MYSQL_PORT || '3306'),
    user,
    password: process.env.MYSQL_PASSWORD ?? '',
    database,
    ssl: process.env.MYSQL_SSL === 'true',
  };
}

function buildPoolOptions(cfg: DbConfig, includeDatabase = true): PoolOptions {
  return {
    host: cfg.host,
    port: cfg.port,
    user: cfg.user,
    password: cfg.password,
    ...(includeDatabase ? { database: cfg.database } : {}),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    timezone: 'Z',
    ...(cfg.ssl ? { ssl: { rejectUnauthorized: process.env.MYSQL_SSL_REJECT_UNAUTHORIZED !== 'false' } } : {}),
  };
}

export function getPool(): Pool {
  if (!globalForDb.__mysqlPool) {
    const cfg = getDbConfig();
    globalForDb.__mysqlPool = mysql.createPool(buildPoolOptions(cfg, true));
  }
  return globalForDb.__mysqlPool;
}

async function runSchemaInit(pool: Pool) {
  for (const stmt of SCHEMA_STATEMENTS) {
    await pool.query(stmt);
  }
}

export async function ensureDatabaseReady(): Promise<Pool> {
  const cfg = getDbConfig();
  const pool = getPool();

  if (!globalForDb.__mysqlInitPromise) {
    globalForDb.__mysqlInitPromise = (async () => {
      try {
        await runSchemaInit(pool);
      } catch (err) {
        const code = (err as { code?: string }).code;
        if (code === 'ER_BAD_DB_ERROR') {
          if (!/^[a-zA-Z0-9_]+$/.test(cfg.database)) {
            throw new DbConfigError(`Invalid MYSQL_DATABASE name: ${cfg.database}`);
          }
          const adminConn = await mysql.createConnection(buildPoolOptions(cfg, false));
          try {
            await adminConn.query(
              `CREATE DATABASE IF NOT EXISTS \`${cfg.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
            );
          } finally {
            await adminConn.end();
          }
          await runSchemaInit(pool);
        } else {
          throw err;
        }
      }
    })().catch((err) => {
      globalForDb.__mysqlInitPromise = undefined;
      throw err;
    });
  }

  await globalForDb.__mysqlInitPromise;
  return pool;
}
