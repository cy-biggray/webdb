const http = require('http');
const fs = require('fs');
const path = require('path');

const root = process.cwd();
const reportRoot = path.join(root, 'temp', 'browser-reports');
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.d.ts': 'text/plain; charset=utf-8'
};

function writeReport(fileName, payload, res) {
  fs.mkdir(reportRoot, { recursive: true }, mkdirError => {
    if (mkdirError) {
      res.statusCode = 500;
      res.end(String(mkdirError));
      return;
    }
    fs.writeFile(
      path.join(reportRoot, fileName),
      payload,
      'utf8',
      writeError => {
        if (writeError) {
          res.statusCode = 500;
          res.end(String(writeError));
          return;
        }
        res.statusCode = 204;
        res.end();
      }
    );
  });
}

const server = http.createServer((req, res) => {
  const requestUrl = new URL(req.url || '/', 'http://127.0.0.1');
  if (req.method === 'POST' && requestUrl.pathname === '/__report__') {
    const chunks = [];
    req.on('data', chunk => {
      chunks.push(chunk);
    });
    req.on('end', () => {
      const reportName = requestUrl.searchParams.get('case') || 'all';
      const payload = Buffer.concat(chunks).toString('utf8');
      writeReport(`${reportName}.json`, payload, res);
    });
    req.on('error', error => {
      res.statusCode = 500;
      res.end(String(error));
    });
    return;
  }
  const raw = (req.url || '/').split('?')[0];
  const pathname = decodeURIComponent(
    raw === '/' ? '/test/browser-smoke.html' : raw
  );
  const filePath = path.join(root, pathname.replace(/^\//, ''));

  fs.readFile(filePath, (error, data) => {
    if (error) {
      res.statusCode = 404;
      res.end(`Not Found: ${filePath}`);
      return;
    }

    res.setHeader(
      'Content-Type',
      mime[path.extname(filePath)] || 'application/octet-stream'
    );
    res.end(data);
  });
});

const port = Number(process.env.PORT || 8123);
server.listen(port, '127.0.0.1', () => {
  console.log(`server:http://127.0.0.1:${port}/test/browser-smoke.html`);
});
