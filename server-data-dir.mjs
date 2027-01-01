import fs from 'fs';
import path from 'path';

const SAFE_FILENAME_RE = /^[a-z0-9][a-z0-9._-]{0,80}$/i;

/**
 * Resolves the single persistent data directory for Hostinger/production hosting.
 * Set DATA_DIR (or HOSTINGER_DATA_DIR) in Hostinger Environment Variables to a
 * folder outside the deployed app directory (e.g. /home/u123456789/suprememetrix-data)
 * so Git redeploys never overwrite saved enquiries or dashboard data.
 */
export function getDataDir(rootDir) {
  const configured = (process.env.DATA_DIR || process.env.HOSTINGER_DATA_DIR || '').trim();
  if (configured) {
    return path.resolve(configured);
  }
  return path.resolve(rootDir, 'seo-ops');
}

/**
 * Resolves a validated file path inside the persistent data directory.
 */
export function resolveDataFile(rootDir, filename) {
  if (!SAFE_FILENAME_RE.test(filename) || filename.includes('..')) {
    throw new Error(`Invalid data filename: ${filename}`);
  }
  const dir = getDataDir(rootDir);
  const fullPath = path.resolve(dir, filename);
  if (!fullPath.startsWith(dir + path.sep)) {
    throw new Error('Blocked data path traversal attempt.');
  }
  return fullPath;
}

/**
 * Atomically writes JSON to disk so a sudden restart never corrupts saved data.
 */
export function writeJsonAtomic(filePath, data, { mode = 0o600 } = {}) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  }
  const tmpFile = `${filePath}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), { encoding: 'utf8', mode });
  fs.renameSync(tmpFile, filePath);
}
