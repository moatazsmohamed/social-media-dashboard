const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { createServer } = require('node:net');
const { once } = require('node:events');

async function reservePort() {
  const server = createServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return server;
}

test('public pages, protected routes and credential shape checks do not require a database', async (t) => {
  // Keep an isolated TCP listener on a random loopback port that is not a
  // MongoDB server. No real database or configured credentials are used.
  const fakeDb = await reservePort();
  fakeDb.on('connection', (socket) => socket.destroy());
  const dbPort = fakeDb.address().port;
  const reservation = await reservePort();
  const port = reservation.address().port;
  await new Promise((resolve) => reservation.close(resolve));

  const child = spawn(process.execPath, ['app.js'], {
    env: {
      PATH: process.env.PATH,
      NODE_ENV: 'test',
      PORT: String(port),
      MONGO_URI: `mongodb://127.0.0.1:${dbPort}`,
      SECRET_KEY: 'non-production-local-test-secret',
    },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  child.stdout.resume();
  child.stderr.resume();
  t.after(async () => {
    if (child.exitCode === null && child.signalCode === null) {
      const exited = once(child, 'exit');
      child.kill();
      await exited;
    }
    await new Promise((resolve) => fakeDb.close(resolve));
  });

  async function request(method, route, data) {
    return fetch(`http://127.0.0.1:${port}${route}`, {
      method,
      redirect: 'manual',
      headers: data ? { 'Content-Type': 'application/json' } : undefined,
      body: data ? JSON.stringify(data) : undefined,
      signal: AbortSignal.timeout(2000),
    });
  }

  let ready = false;
  for (let attempt = 0; attempt < 40; attempt++) {
    try {
      const response = await request('GET', '/');
      await response.arrayBuffer();
      if (response.status === 200) { ready = true; break; }
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  assert.equal(ready, true, 'HTTP server started');

  async function expect(method, route, status, data, location) {
    const response = await request(method, route, data);
    await response.arrayBuffer();
    assert.equal(response.status, status, `${method} ${route}`);
    if (location) assert.equal(response.headers.get('location'), location);
  }
  for (const page of ['/', '/register', '/login']) await expect('GET', page, 200);
  for (const page of ['/post', '/index']) await expect('GET', page, 302, undefined, '/login');
  await expect('GET', '/posts', 401);
  await expect('POST', '/post', 401, { text: 'local fixture' });
  await expect('PUT', '/posts/sample', 401, { text: 'local fixture' });
  await expect('DELETE', '/posts/sample', 401);

  // Rejected before querying MongoDB: authenticated CRUD needs a separate
  // disposable real MongoDB instance, and is intentionally out of this test.
  await expect('POST', '/login', 400, { username: { unexpected: 'object' }, password: 'fixture' });
  await expect('POST', '/login', 400, { username: 'fixture', password: [] });
  await expect('POST', '/login', 400, { username: ' ', password: 'fixture' });
  await expect('POST', '/register', 400, { username: 'fixture', email: 12, password: 'fixture' });
  await expect('POST', '/register', 400, { username: 'fixture', email: 'test@example.invalid' });
});
