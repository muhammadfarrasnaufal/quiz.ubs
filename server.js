const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const HOST = '0.0.0.0';
const BASE_DIR = __dirname.endsWith(path.sep + 'api') ? path.join(__dirname, '..') : __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function serveStaticFile(req, res) {
  let safePath = path.normalize(decodeURI((req.url || '/').split('?')[0])).replace(/^(\.\.[\/\\])+/, '');
  if (safePath === '/' || safePath === '\\') {
    safePath = '/index.html';
  }

  const filePath = path.join(BASE_DIR, safePath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
        res.end('404 Not Found');
        return;
      }

      res.writeHead(500, { 'Content-Type': 'text/plain; charset=UTF-8' });
      res.end(`Server Error: ${err.code}`);
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Access-Control-Allow-Origin': '*'
    });
    res.end(content);
  });
}

function startLocalServer() {
  const server = http.createServer(serveStaticFile);

  server.listen(PORT, HOST, () => {
    console.log(`=================================================`);
    console.log(`🚀 UBS Quiz Server berjalan dengan sukses!`);
    console.log(`👉 Akses Local:   http://localhost:${PORT}`);
    console.log(`👉 Akses IP:      http://127.0.0.1:${PORT}`);
    console.log(`=================================================`);
  });

  server.on('error', (e) => {
    if (e.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} sedang digunakan. Mencoba port ${Number(PORT) + 1}...`);
      server.listen(Number(PORT) + 1, HOST, () => {
        console.log(`🚀 Server berjalan di http://localhost:${Number(PORT) + 1}`);
      });
    } else {
      console.error('Server error:', e);
    }
  });
}

module.exports = serveStaticFile;

if (require.main === module) {
  startLocalServer();
}
