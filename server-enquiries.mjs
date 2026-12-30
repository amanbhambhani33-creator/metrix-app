import fs from 'fs';
import path from 'path';

const MAX_ENQUIRIES = 500;
export const ENQUIRY_STATUSES = new Set(['new', 'contacted', 'qualified', 'archived']);

function getStoreFile(rootDir) {
  const storeDir = path.resolve(rootDir, 'seo-ops');
  const storeFile = path.resolve(storeDir, 'enquiries-store.json');
  if (!storeFile.startsWith(storeDir + path.sep)) {
    throw new Error('Invalid enquiries store path.');
  }
  return storeFile;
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
  const dir = path.dirname(storeFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  const tmpFile = `${storeFile}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpFile, storeFile);
}

function sanitizeText(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

/**
 * Persists a validated enquiry from POST /api/contact into seo-ops/enquiries-store.json
 * (outside public/ and dist/ so PII is never statically served).
 */
export function recordEnquiry(rootDir, entry) {
  const storeFile = getStoreFile(rootDir);
  const store = loadStore(storeFile);

  const record = {
    id: sanitizeText(entry.id, 48),
    receivedAt: sanitizeText(entry.receivedAt, 40) || new Date().toISOString(),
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
    status: 'new',
    note: '',
    updatedAt: new Date().toISOString(),
  };

  store.items = [record, ...store.items].slice(0, MAX_ENQUIRIES);
  saveStore(storeFile, store);
  return record;
}

/**
 * Mounts authenticated admin-only enquiry management endpoints on /api/seo-admin/enquiries.
 */
export function attachEnquiriesAdminApi(app, { rootDir, requireAdminAuth, setPrivateNoStoreHeaders }) {
  const storeFile = getStoreFile(rootDir);

  app.get('/api/seo-admin/enquiries', requireAdminAuth, (req, res) => {
    setPrivateNoStoreHeaders(res);
    const store = loadStore(storeFile);
    const rawStatus = typeof req.query.status === 'string' ? req.query.status.trim().toLowerCase() : '';
    const statusFilter = rawStatus && rawStatus !== 'all' && ENQUIRY_STATUSES.has(rawStatus) ? rawStatus : '';

    const counts = { all: store.items.length, new: 0, contacted: 0, qualified: 0, archived: 0 };
    for (const item of store.items) {
      if (counts[item.status] !== undefined) counts[item.status] += 1;
    }

    const items = statusFilter ? store.items.filter((it) => it.status === statusFilter) : store.items;
    res.json({
      ok: true,
      counts,
      items,
    });
  });

  app.patch('/api/seo-admin/enquiries/:id', requireAdminAuth, (req, res) => {
    setPrivateNoStoreHeaders(res);
    const id = sanitizeText(req.params.id, 48);
    const body = req.body && typeof req.body === 'object' ? req.body : null;
    if (!id || !body) {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    const store = loadStore(storeFile);
    const idx = store.items.findIndex((it) => it.id === id);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Enquiry not found.' });
      return;
    }

    const next = { ...store.items[idx] };
    if (typeof body.status === 'string') {
      const normalized = body.status.trim().toLowerCase();
      if (!ENQUIRY_STATUSES.has(normalized)) {
        res.status(400).json({ ok: false, error: 'Invalid enquiry status.' });
        return;
      }
      next.status = normalized;
    }
    if (typeof body.note === 'string') {
      next.note = sanitizeText(body.note, 600);
    }
    next.updatedAt = new Date().toISOString();

    store.items[idx] = next;
    saveStore(storeFile, store);
    res.json({ ok: true, item: next });
  });

  app.delete('/api/seo-admin/enquiries/:id', requireAdminAuth, (req, res) => {
    setPrivateNoStoreHeaders(res);
    const id = sanitizeText(req.params.id, 48);
    if (!id) {
      res.status(400).json({ ok: false, error: 'Invalid enquiry id.' });
      return;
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
