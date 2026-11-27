import http from 'node:http';
const page = (body) => `<!doctype html><html><body>${body}</body></html>`;
http.createServer((req, res) => {
  res.setHeader('content-type', 'text/html');
  if (req.url.startsWith('/flaky')) {
    // "Saved" appears after a random delay of 0 to 1600 ms
    return res.end(page(`<script>setTimeout(() => { document.body.insertAdjacentHTML('beforeend', '<p id="status">Saved</p>'); }, Math.random() * 1600);</script>`));
  }
  // every other page renders "Ready" after a fixed 800 ms
  res.end(page(`<script>setTimeout(() => { document.body.insertAdjacentHTML('beforeend', '<p id="status">Ready</p>'); }, 800);</script>`));
}).listen(4173);
