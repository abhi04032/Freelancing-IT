import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/app.js';

describe('GET /api/health', () => {
  it('returns 200 OK with service status', async () => {
    const server = await new Promise((resolve) => {
      const s = app.listen(0, () => resolve(s));
    });

    try {
      const { port } = server.address();
      const response = await fetch(`http://127.0.0.1:${port}/api/health`);
      const body = await response.json();

      assert.equal(response.status, 200);
      assert.equal(body.success, true);
      assert.equal(body.status, 'ok');
      assert.equal(body.service, 'independent-it-career-support-api');
      assert.ok(body.timestamp);
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('binds on 0.0.0.0 and returns 503 degraded in production when DB is disconnected', async () => {
    const prevNodeEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';

    const server = await new Promise((resolve) => {
      const s = app.listen(0, '0.0.0.0', () => resolve(s));
    });

    try {
      const { port, address } = server.address();
      assert.equal(address, '0.0.0.0');

      const response = await fetch(`http://127.0.0.1:${port}/api/health`);
      const body = await response.json();

      assert.equal(response.status, 503);
      assert.equal(body.success, false);
      assert.equal(body.status, 'degraded');
      assert.equal(body.database, 'disconnected');
    } finally {
      process.env.NODE_ENV = prevNodeEnv;
      await new Promise((resolve) => server.close(resolve));
    }
  });
});
