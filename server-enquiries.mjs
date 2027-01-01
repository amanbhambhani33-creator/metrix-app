import fs from 'fs';
import { resolveDataFile, writeJsonAtomic } from './server-data-dir.mjs';
import { getMysqlPool, isMysqlReady } from './server-db.mjs';

const MAX_ENQUIRIES = 5000;
export const ENQUIRY_STATUSES = new Set(['new', 'contacted', 'qualified', 'archived']);

function getStoreFile(rootDir) {
  return resolveDataFile(rootDir, 'enquiries-store.json');
}

function loadStore(storeFile) {
  try {
    if (fs.existsSync(storeFile)) {
      const parsed = JSON.parse(fs.readFileSync(storeFile, 'utf8'));
      if (parsed && Array.isArray(parsed.items)) {
        return { version: 1, items: parsed.items };
      }
    }
  } catch {
    // Fallback to clean empty list
  }
  return { version: 1, items: [] };
}

function saveStore(storeFile, store) {
  writeJsonAtomic(storeFile, store, { mode: 0o600 });
}

function sanitizeText(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function buildRecord(entry) {
  const nowIso = new Date().toISOString();
  const receivedAt = sanitizeText(entry.receivedAt, 40) || nowIso;
  const createdMs = Date.parse(receivedAt) || Date.now();
  return {
    id: sanitizeText(entry.id, 48),
    receivedAt,
    name: sanitizeText(entry.name, 100),
    phone: sanitizeText(entry.phone, 24),
    businessName: sanitizeText(entry.businessName, 140),
    city: sanitizeText(entry.city, 80),
    service: sanitizeText(entry.service, 80),
    monthlyBudget: sanitizeText(entry.monthlyBudget, 60),
    message: sanitizeText(entry.message, 1200),
    sourcePagePath: sanitizeText(entry.sourcePagePath, 200),
    landingPagePath: sanitizeText(entry.landingPagePath, 200),
    utmSource: sanitizeText(entry.utmSource, 100),
    eventId: sanitizeText(entry.eventId, 80),
    status: ENQUIRY_STATUSES.has(entry.status) ? entry.status : 'new',
    note: sanitizeText(entry.note, 600),
    updatedAt: sanitizeText(entry.updatedAt, 40) || nowIso,
    createdMs,
  };
}

function mapRowToRecord(row) {
  return {
    id: row.id,
    receivedAt: row.received_at,
    name: row.name,
    phone: row.phone,
    businessName: row.business_name,
    city: row.city,
    service: row.service,
    monthlyBudget: row.monthly_budget || '',
    message: row.message || '',
    sourcePagePath: row.source_page_path || '',
    landingPagePath: row.landing_page_path || '',
    utmSource: row.utm_source || '',
    eventId: row.event_id || '',
    status: ENQUIRY_STATUSES.has(row.status) ? row.status : 'new',
    note: row.note || '',
    updatedAt: row.updated_at,
  };
}

async function insertEnquiryIntoMysql(pool, record, { ignoreDuplicate = false } = {}) {
  const verb = ignoreDuplicate ? 'INSERT IGNORE INTO' : 'INSERT INTO';
  await pool.execute(
    `${verb} enquiries (
      id, received_at, name, phone, business_name, city, service,
      monthly_budget, message, source_page_path, landing_page_path,
      utm_source, event_id, status, note, updated_at, created_ms
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      record.id,
      record.receivedAt,
      record.name,
      record.phone,
      record.businessName,
      record.city,
      record.service,
      record.monthlyBudget,
      record.message,
      record.sourcePagePath,
      record.landingPagePath,
      record.utmSource,
      record.eventId,
      record.status,
      record.note,
      record.updatedAt,
      record.createdMs,
    ]
  );
}

/**
 * Copies any previously saved local JSON enquiries into MySQL once connected (idempotent).
 */
export async function migrateLocalEnquiriesToMysql(rootDir) {
  const pool = getMysqlPool();
  if (!pool) return 0;
  const storeFile = getStoreFile(rootDir);
  const store = loadStore(storeFile);
  if (store.items.length === 0) return 0;

  let migrated = 0;
  for (const raw of store.items) {
    if (!raw || typeof raw.id !== 'string' || !raw.id.trim()) continue;
    try {
      await insertEnquiryIntoMysql(pool, buildRecord(raw), { ignoreDuplicate: true });
      migrated += 1;
    } catch (err) {
      console.warn('[mysql] Skipping enquiry migration item:', err?.code || err?.message || 'error');
    }
  }
  return migrated;
}

/**
 * Persists a validated enquiry from POST /api/contact into Hostinger MySQL when
 * connected, falling back safely to local server storage if MySQL is unavailable.
 */
export async function recordEnquiry(rootDir, entry) {
  const record = buildRecord(entry);
  const pool = getMysqlPool();

  if (pool) {
    try {
      await insertEnquiryIntoMysql(pool, record);
      return record;
    } catch (err) {
      console.error('[mysql] Failed inserting enquiry, saving to local backup:', err?.code || err?.message || err);
    }
  }

  const storeFile = getStoreFile(rootDir);
  const store = loadStore(storeFile);
  const { createdMs: _ignored, ...fileRecord } = record;
  store.items = [fileRecord, ...store.items].slice(0, MAX_ENQUIRIES);
  saveStore(storeFile, store);
  return fileRecord;
}

async function fetchMysqlEnquiries(pool, statusFilter) {
  const [countRows] = await pool.query(
    'SELECT status, COUNT(*) AS cnt FROM enquiries GROUP BY status'
  );
  const counts = { all: 0, new: 0, contacted: 0, qualified: 0, archived: 0 };
  if (Array.isArray(countRows)) {
    for (const r of countRows) {
      const n = Number(r.cnt) || 0;
      counts.all += n;
      if (counts[r.status] !== undefined) counts[r.status] = n;
    }
  }

  const [rows] = statusFilter
    ? await pool.execute(
        'SELECT * FROM enquiries WHERE status = ? ORDER BY created_ms DESC LIMIT ?',
        [statusFilter, MAX_ENQUIRIES]
      )
    : await pool.execute(
        'SELECT * FROM enquiries ORDER BY created_ms DESC LIMIT ?',
        [MAX_ENQUIRIES]
      );

  const items = Array.isArray(rows) ? rows.map(mapRowToRecord) : [];
  return { counts, items };
}

/**
 * Mounts authenticated admin-only enquiry management endpoints on /api/seo-admin/enquiries.
 */
export function attachEnquiriesAdminApi(app, { rootDir, requireAdminAuth, setPrivateNoStoreHeaders }) {
  const storeFile = getStoreFile(rootDir);

  app.get('/api/seo-admin/enquiries', requireAdminAuth, async (req, res) => {
    setPrivateNoStoreHeaders(res);
    const rawStatus = typeof req.query.status === 'string' ? req.query.status.trim().toLowerCase() : '';
    const statusFilter = rawStatus && rawStatus !== 'all' && ENQUIRY_STATUSES.has(rawStatus) ? rawStatus : '';

    const pool = getMysqlPool();
    if (pool) {
      try {
        const { counts, items } = await fetchMysqlEnquiries(pool, statusFilter);
        res.json({ ok: true, storage: 'mysql', counts, items });
        return;
      } catch (err) {
        console.error('[mysql] Failed reading enquiries:', err?.code || err?.message || err);
        res.status(500).json({ ok: false, error: 'Could not read enquiries from database.' });
        return;
      }
    }

    const store = loadStore(storeFile);
    const counts = { all: store.items.length, new: 0, contacted: 0, qualified: 0, archived: 0 };
    for (const item of store.items) {
      if (counts[item.status] !== undefined) counts[item.status] += 1;
    }
    const items = statusFilter ? store.items.filter((it) => it.status === statusFilter) : store.items;
    res.json({ ok: true, storage: isMysqlReady() ? 'mysql' : 'file', counts, items });
  });

  app.patch('/api/seo-admin/enquiries/:id', requireAdminAuth, async (req, res) => {
    setPrivateNoStoreHeaders(res);
    const id = sanitizeText(req.params.id, 48);
    const body = req.body && typeof req.body === 'object' ? req.body : null;
    if (!id || !body) {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    let nextStatus = null;
    if (typeof body.status === 'string') {
      const normalized = body.status.trim().toLowerCase();
      if (!ENQUIRY_STATUSES.has(normalized)) {
        res.status(400).json({ ok: false, error: 'Invalid enquiry status.' });
        return;
      }
      nextStatus = normalized;
    }
    const nextNote = typeof body.note === 'string' ? sanitizeText(body.note, 600) : null;
    const updatedAt = new Date().toISOString();

    const pool = getMysqlPool();
    if (pool) {
      try {
        const sets = ['updated_at = ?'];
        const params = [updatedAt];
        if (nextStatus !== null) {
          sets.push('status = ?');
          params.push(nextStatus);
        }
        if (nextNote !== null) {
          sets.push('note = ?');
          params.push(nextNote);
        }
        params.push(id);
        const [result] = await pool.execute(
          `UPDATE enquiries SET ${sets.join(', ')} WHERE id = ?`,
          params
        );
        if (!result || result.affectedRows === 0) {
          res.status(404).json({ ok: false, error: 'Enquiry not found.' });
          return;
        }
        const [rows] = await pool.execute('SELECT * FROM enquiries WHERE id = ? LIMIT 1', [id]);
        const item = Array.isArray(rows) && rows.length > 0 ? mapRowToRecord(rows[0]) : { id };
        res.json({ ok: true, item });
        return;
      } catch (err) {
        console.error('[mysql] Failed updating enquiry:', err?.code || err?.message || err);
        res.status(500).json({ ok: false, error: 'Could not update enquiry in database.' });
        return;
      }
    }

    const store = loadStore(storeFile);
    const idx = store.items.findIndex((it) => it.id === id);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Enquiry not found.' });
      return;
    }

    const next = { ...store.items[idx] };
    if (nextStatus !== null) next.status = nextStatus;
    if (nextNote !== null) next.note = nextNote;
    next.updatedAt = updatedAt;

    store.items[idx] = next;
    saveStore(storeFile, store);
    res.json({ ok: true, item: next });
  });

  app.delete('/api/seo-admin/enquiries/:id', requireAdminAuth, async (req, res) => {
    setPrivateNoStoreHeaders(res);
    const id = sanitizeText(req.params.id, 48);
    if (!id) {
      res.status(400).json({ ok: false, error: 'Invalid enquiry id.' });
      return;
    }

    const pool = getMysqlPool();
    if (pool) {
      try {
        const [result] = await pool.execute('DELETE FROM enquiries WHERE id = ?', [id]);
        if (!result || result.affectedRows === 0) {
          res.status(404).json({ ok: false, error: 'Enquiry not found.' });
          return;
        }
        res.json({ ok: true, id });
        return;
      } catch (err) {
        console.error('[mysql] Failed deleting enquiry:', err?.code || err?.message || err);
        res.status(500).json({ ok: false, error: 'Could not delete enquiry from database.' });
        return;
      }
    }

    const store = loadStore(storeFile);
    const before = store.items.length;
    store.items = store.items.filter((it) => it.id !== id);
    if (store.items.length === before) {
      res.status(404).json({ ok: false, error: 'Enquiry not found.' });
      return;
    }
    saveStore(storeFile, store);
    res.json({ ok: true, id });
  });
}
