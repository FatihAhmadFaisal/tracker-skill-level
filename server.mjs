import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4173;
const HOST = process.env.HOST || '127.0.0.1';
const OPEN = process.argv.includes('--open');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8'
};

function sendFile(filePath, request, response, status = 200) {
  fs.stat(filePath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('404 — File not found');
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    response.writeHead(status, {
      'Content-Type': MIME_TYPES[extension] || 'application/octet-stream',
      'Content-Length': stats.size,
      'Cache-Control': 'no-store, max-age=0',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    });

    if (request.method === 'HEAD') {
      response.end();
      return;
    }

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => response.destroy());
    stream.pipe(response);
  });
}

const server = http.createServer((request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' });
    response.end('405 — Method not allowed');
    return;
  }

  let pathname;

  try {
    pathname = decodeURIComponent(new URL(request.url, `http://${request.headers.host || 'localhost'}`).pathname);
  } catch {
    response.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('400 — Bad request');
    return;
  }

  if (pathname === '/') pathname = '/index.html';

  const requested = path.resolve(ROOT, `.${pathname}`);

  if (requested !== ROOT && !requested.startsWith(`${ROOT}${path.sep}`)) {
    response.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('403 — Forbidden');
    return;
  }

  const extension = path.extname(requested);

  if (!fs.existsSync(requested)) {
    if (extension) {
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('404 — File not found');
      return;
    }
    sendFile(path.join(ROOT, 'index.html'), request, response);
    return;
  }

  const stats = fs.statSync(requested);
  if (stats.isDirectory()) {
    sendFile(path.join(requested, 'index.html'), request, response);
    return;
  }

  sendFile(requested, request, response);
});

function launchBrowser(url) {
  const command = process.platform === 'win32'
    ? ['cmd', ['/c', 'start', '', url]]
    : process.platform === 'darwin'
      ? ['open', [url]]
      : ['xdg-open', [url]];

  try {
    const child = spawn(command[0], command[1], { detached: true, stdio: 'ignore' });
    child.unref();
  } catch {
    // A browser can be opened manually.
  }
}

server.listen(PORT, HOST, () => {
  const url = `http://${HOST}:${PORT}`;
  console.log('');
  console.log('  LEVELUP // LOCAL SERVER');
  console.log('  -----------------------');
  console.log(`  Aplikasi : ${url}`);
  console.log('  Storage  : localStorage aktif via http://');
  console.log('  Berhenti : Ctrl + C');
  console.log('');

  if (OPEN) launchBrowser(url);
});

server.on('error', (error) => {
  console.error(`\n  Server gagal berjalan: ${error.message}`);
  if (error.code === 'EADDRINUSE') {
    console.error(`  Port ${PORT} sedang dipakai. Coba: set PORT=8080 && npm start\n`);
  }
  process.exitCode = 1;
});

process.on('SIGINT', () => {
  console.log('\n  Server dihentikan. Progres tersimpan di browser.\n');
  server.close(() => process.exit(0));
});
