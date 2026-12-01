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
});
