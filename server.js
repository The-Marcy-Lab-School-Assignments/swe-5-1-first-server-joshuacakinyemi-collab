const http = require('node:http');

const server = http.createServer((req, res) => {
  const { pathname, searchParams } = new URL(req.url, 'http://localhost:8080');
  const quantity = parseInt(searchParams.get('quantity'));
  const { method, url } = req;
  const rolls = [];

  console.log(`${req.method} ${req.url} ${new Date().toISOString()}`);
  console.log(req.url);


  if (method === 'GET' && pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome To My Assignment');
    return;
  }

  if (method === 'GET' && pathname === '/api/joke') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ "setup": "My EX-Wife Misses Me.", "punchline": "But My Aim Is Getting Better." }));
    return;
  }

  if (method === 'GET' && pathname === '/api/rollDie') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    if (Number.isInteger(quantity) && quantity > 0) {
      for (let i = 0; i < quantity; i++) {
        rolls.push(Math.floor(Math.random() * 6) + 1);
      }
    } else {
      rolls.push(Math.floor(Math.random() * 6) + 1);
    }
    res.end(JSON.stringify({ "rolls": rolls }));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(8080, () => console.log('Listening on http://localhost:8080'));