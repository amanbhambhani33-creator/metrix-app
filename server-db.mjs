import mysql from 'mysql2/promise';

let pool = null;
let ready = false;
let initPromise = null;

function getMysqlConfig() {
  const url = (process.env.DATABASE_URL || '').trim();
  if (url && /^mysql2?:\/\//i.test(url)) {
    return {
      uri: url,
      waitForConnections: true,
      connectionLimit: 8,
      queueLimit: 0,
      connectTimeout: 8000,
      charset: 'utf8mb4',
    };
  }

  const host = (process.env.DB_HOST || '').trim();
  const user = (process.env.DB_USER || '').trim();
  const database = (process.env.DB_NAME || '').trim();
  const password = process.env.DB_PASSWORD ?? '';
  const port = Number(process.env.DB_PORT) || 3306;

  if (host && user && database) {
    return {
      host,
      port,
      user,
      password,
      database,
      waitForConnections: true,
      connectionLimit: 8,
      queueLimit: 0,
      connectTimeout: 8000,
      charset: 'utf8mb4',
    };
  }

  return null;
}

/**
 * Initializes the Hostinger MySQL pool from environment variables (DATABASE_URL or DB_*).
 * Creates required tables automatically on first connection.
 * Returns true if MySQL is connected and ready, false when running in file-fallback mode.
 */
export async function initMysqlDb() {
  if (ready && pool) return true;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    const config = getMysqlConfig();
    if (!config) {
      return false;
    }

    try {
      const nextPool = config.uri
        ? mysql.createPool({
            uri: config.uri,
            waitForConnections: true,
            connectionLimit: 8,
            queueLimit: 0,
            connectTimeout: 8000,
            charset: 'utf8mb4',
          })
        : mysql.createPool(config);

      // Verify live connection
      await nextPool.query('SELECT 1');

      // Create enquiries table (all website + popup submissions)
      await nextPool.query(`
        CREATE TABLE IF NOT EXISTS enquiries (
          id VARCHAR(48) NOT NULL PRIMARY KEY,
          received_at VARCHAR(40) NOT NULL,
          name VARCHAR(120) NOT NULL,
          phone VARCHAR(32) NOT NULL,
          business_name VARCHAR(160) NOT NULL,
          city VARCHAR(100) NOT NULL,
          service VARCHAR(100) NOT NULL,
          monthly_budget VARCHAR(80) NOT NULL DEFAULT '',
          message TEXT NOT NULL,
          source_page_path VARCHAR(255) NOT NULL DEFAULT '',
          landing_page_path VARCHAR(255) NOT NULL DEFAULT '',
          utm_source VARCHAR(120) NOT NULL DEFAULT '',
          event_id VARCHAR(100) NOT NULL DEFAULT '',
          status VARCHAR(24) NOT NULL DEFAULT 'new',
          note VARCHAR(650) NOT NULL DEFAULT '',
          updated_at VARCHAR(40) NOT NULL,
          created_ms BIGINT NOT NULL DEFAULT 0,
          INDEX idx_enquiries_status (status),
          INDEX idx_enquiries_created_ms (created_ms)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      // Generic JSON key-value store for admin auth hash & auto-synced feed caches
      await nextPool.query(`
        CREATE TABLE IF NOT EXISTS app_kv (
          store_key VARCHAR(80) NOT NULL PRIMARY KEY,
          json_value LONGTEXT NOT NULL,
          updated_at VARCHAR(40) NOT NULL
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      pool = nextPool;
      ready = true;
      console.log('[mysql] Connected to Hostinger MySQL and verified tables.');
      return true;
    } catch (err) {
      ready = false;
      console.warn(
        '[mysql] Could not connect to MySQL; falling back to local server storage:',
        err?.code || err?.message || 'connection_error'
      );
      return false;
    } finally {
      initPromise = null;
    }
  })();

  return initPromise;
}

export function isMysqlReady() {
  return Boolean(ready && pool);
}

export function getMysqlPool() {
  return ready && pool ? pool : null;
}

export async function dbGetKv(key) {
  const p = getMysqlPool();
  if (!p) return null;
  try {
    const [rows] = await p.execute('SELECT json_value FROM app_kv WHERE store_key = ? LIMIT 1', [key]);
    if (Array.isArray(rows) && rows.length > 0 && typeof rows[0]?.json_value === 'string') {
      return JSON.parse(rows[0].json_value);
    }
  } catch (err) {
    console.warn(`[mysql] Failed reading app_kv(${key}):`, err?.code || err?.message || 'error');
  }
  return null;
}

export async function dbSetKv(key, value) {
  const p = getMysqlPool();
  if (!p) return false;
  try {
    const payload = JSON.stringify(value);
    const updatedAt = new Date().toISOString();
    await p.execute(
      `INSERT INTO app_kv (store_key, json_value, updated_at)
       VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE json_value = VALUES(json_value), updated_at = VALUES(updated_at)`,
      [key, payload, updatedAt]
    );
    return true;
  } catch (err) {
    console.warn(`[mysql] Failed writing app_kv(${key}):`, err?.code || err?.message || 'error');
    return false;
  }
}
