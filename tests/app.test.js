const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../src/app');

describe('Express CI/CD Demo API', () => {
  let server;
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    await new Promise((resolve, reject) => {
      server.close((err) => (err ? reject(err) : resolve()));
    });
  });

  it('GET / returns welcome JSON', async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(typeof body.message, 'string');
    assert.ok(body.message.length > 0);
    assert.equal(body.status, 'ok');
  });

  it('GET /health returns healthy status', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'healthy');
    assert.equal(typeof body.uptime, 'number');
    assert.ok(body.timestamp);
  });

  it('GET /api/greet uses default name when omitted', async () => {
    const res = await fetch(`${baseUrl}/api/greet`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.greeting, 'Hello, World!');
  });

  it('GET /api/greet greets the provided name', async () => {
    const res = await fetch(`${baseUrl}/api/greet?name=Render`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.greeting, 'Hello, Render!');
  });
});
