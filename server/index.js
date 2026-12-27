import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '127.0.0.1';
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || '';
const MAX_BODY_BYTES = 1_000_000; // 1 MB

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(payload, null, 2));
}

function sendText(res, statusCode, text) {
  res.writeHead(statusCode, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(text);
}

function isLocalAddress(addr = '') {
  return addr === '127.0.0.1' || addr === '::1' || addr === '::ffff:127.0.0.1';
}

function isAdminAuthorized(req) {
  if (ADMIN_TOKEN) {
    const auth = req.headers.authorization || '';
    const xToken = req.headers['x-admin-token'] || '';
    return auth === `Bearer ${ADMIN_TOKEN}` || xToken === ADMIN_TOKEN;
  }
  return isLocalAddress(req.socket?.remoteAddress);
}

async function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        req.destroy();
        reject(new Error('PAYLOAD_TOO_LARGE'));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });
    req.on('error', reject);
  });
}

async function ensureDataFiles() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(MESSAGES_FILE);
  } catch {
    await fs.writeFile(MESSAGES_FILE, '[]\n', 'utf8');
  }
}

async function readJsonFile(filePath, fallback) {
  try {
    const content = await fs.readFile(filePath, 'utf8');
    return JSON.parse(content);
  } catch {
    return fallback;
  }
}

async function writeJsonFile(filePath, data) {
  const tmpPath = `${filePath}.tmp`;
  await fs.writeFile(tmpPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  await fs.rename(tmpPath, filePath);
}

function validateContactPayload(body) {
  const name = String(body?.name ?? '').trim();
  const email = String(body?.email ?? '').trim();
  const message = String(body?.message ?? '').trim();
  if (name.length < 1 || name.length > 120) {
    return { error: 'Please enter your name (max 120 characters).' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    return { error: 'Please enter a valid email address.' };
  }
  if (message.length < 5 || message.length > 4000) {
    return { error: 'Please enter a message (between 5 and 4000 characters).' };
  }
  return { name, email, message };
}

function validatePortfolioPayload(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Portfolio payload must be a JSON object.' };
  }
  if (!body.profile || typeof body.profile !== 'object' || !body.profile.name) {
    return { error: 'Missing required profile.name field.' };
  }
  if (!Array.isArray(body.projects)) {
    return { error: 'projects must be an array.' };
  }
  return { data: body };
}

async function handleApi(req, res, pathname) {
  // Health check
  if (req.method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, { ok: true, timestamp: new Date().toISOString() });
    return;
  }

  // Public portfolio data
  if (req.method === 'GET' && pathname === '/api/portfolio') {
    const data = await readJsonFile(PORTFOLIO_FILE, null);
    if (!data) {
      sendJson(res, 404, { error: 'portfolio.json not found' });
      return;
    }
    sendJson(res, 200, data);
    return;
  }

  // Update portfolio data (localhost only, or ADMIN_TOKEN when set)
  if (req.method === 'POST' && pathname === '/api/portfolio') {
    if (!isAdminAuthorized(req)) {
      sendJson(res, 403, { error: 'Admin access denied. Set ADMIN_TOKEN or edit from localhost.' });
      return;
    }
    try {
      const body = await readJsonBody(req);
      const checked = validatePortfolioPayload(body);
      if (checked.error) {
        sendJson(res, 400, { error: checked.error });
        return;
      }
      await writeJsonFile(PORTFOLIO_FILE, checked.data);
      sendJson(res, 200, { ok: true, message: 'Portfolio saved successfully.' });
    } catch (err) {
      if (err.message === 'PAYLOAD_TOO_LARGE') {
        sendJson(res, 413, { error: 'Request body too large.' });
      } else if (err.message === 'INVALID_JSON') {
        sendJson(res, 400, { error: 'Invalid JSON body.' });
      } else {
        sendJson(res, 500, { error: 'Failed to save portfolio data.' });
      }
    }
    return;
  }

  // Submit contact inquiry
  if (req.method === 'POST' && pathname === '/api/contact') {
    try {
      const body = await readJsonBody(req);
      const checked = validateContactPayload(body);
      if (checked.error) {
        sendJson(res, 400, { error: checked.error });
        return;
      }
      const messages = await readJsonFile(MESSAGES_FILE, []);
      const entry = {
        id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
        name: checked.name,
        email: checked.email,
        message: checked.message
      };
      messages.unshift(entry);
      await writeJsonFile(MESSAGES_FILE, messages);
      sendJson(res, 201, { ok: true, id: entry.id, message: 'Thanks! Your message was saved.' });
    } catch (err) {
      if (err.message === 'PAYLOAD_TOO_LARGE') {
        sendJson(res, 413, { error: 'Request body too large.' });
      } else if (err.message === 'INVALID_JSON') {
        sendJson(res, 400, { error: 'Invalid JSON body.' });
      } else {
        sendJson(res, 500, { error: 'Failed to save message.' });
      }
    }
    return;
  }

  // Read saved messages (localhost only, or ADMIN_TOKEN when set)
  if (req.method === 'GET' && pathname === '/api/messages') {
    if (!isAdminAuthorized(req)) {
      sendJson(res, 403, { error: 'Admin access denied.' });
      return;
    }
    const messages = await readJsonFile(MESSAGES_FILE, []);
    sendJson(res, 200, { messages });
    return;
  }

  sendJson(res, 404, { error: `API endpoint not found: ${req.method} ${pathname}` });
}

async function serveStatic(res, pathname) {
  let reqPath = decodeURIComponent(pathname);
  if (reqPath === '/') reqPath = '/index.html';
  if (reqPath === '/admin') reqPath = '/admin.html';

  const resolvedPath = path.resolve(PUBLIC_DIR, `.${reqPath}`);
  if (!resolvedPath.startsWith(PUBLIC_DIR + path.sep) && resolvedPath !== PUBLIC_DIR) {
    sendText(res, 403, 'Forbidden');
    return;
  }

  try {
    const stat = await fs.stat(resolvedPath);
    const filePath = stat.isDirectory() ? path.join(resolvedPath, 'index.html') : resolvedPath;
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const data = await fs.readFile(filePath);
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(data);
  } catch {
    sendText(res, 404, 'Not found');
  }
}

await ensureDataFiles();

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || '/', `http://${req.headers.host || `${HOST}:${PORT}`}`);
    const pathname = url.pathname;
    if (pathname.startsWith('/api/')) {
      await handleApi(req, res, pathname);
      return;
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendText(res, 405, 'Method Not Allowed');
      return;
    }
    await serveStatic(res, pathname);
  } catch (err) {
    console.error('Server error:', err);
    sendText(res, 500, 'Internal Server Error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Portfolio server running at http://${HOST}:${PORT}`);
  console.log(`Admin editor available at http://${HOST}:${PORT}/admin`);
  console.log(`Portfolio data file: ${PORTFOLIO_FILE}`);
});
