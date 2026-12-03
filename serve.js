// Local preview: run `node serve.js`, then open http://localhost:8000
// Rebuilds projects.json every time you reload the page, so new project folders show up right away.
// Stop it with Ctrl+C.
const http = require('http'), fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
const ROOT = __dirname, PORT = 8000;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4', '.webm': 'video/webm', '.pdf': 'application/pdf',
};

http.createServer((req, res) => {
  let file = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (file.endsWith('/')) file += 'index.html';
  if (file === '/index.html') {
    try { execFileSync(process.execPath, ['build.js'], { cwd: ROOT, stdio: 'inherit' }); }
    catch { console.error('build.js failed (see the error above), showing the last projects.json'); }
  }
  const full = path.join(ROOT, file);
  if (!full.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end(); }   // stay inside the project
  fs.readFile(full, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    const type = TYPES[path.extname(full).toLowerCase()] || 'application/octet-stream';
    // videos need "range" requests to loop and resume properly
    const range = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
    if (range) {
      const start = +range[1] || 0, end = range[2] ? Math.min(+range[2], data.length - 1) : data.length - 1;
      res.writeHead(206, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1,
        'Content-Range': `bytes ${start}-${end}/${data.length}` });
      return res.end(data.subarray(start, end + 1));
    }
    res.writeHead(200, { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': data.length });
    res.end(data);
  });
}).listen(PORT, '127.0.0.1', () => console.log(`Portfolio running: open http://localhost:${PORT}  (Ctrl+C to stop)`));
