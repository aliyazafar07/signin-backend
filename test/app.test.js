const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

test('GET /api/health should return backend running message', async () => {
  const server = app.listen(0);

  try {
    const port = server.address().port;

    const response = await fetch(`http://localhost:${port}/api/health`);
    const data = await response.json();

    assert.strictEqual(response.status, 200);
    assert.strictEqual(data.success, true);
    assert.strictEqual(data.message, 'Backend is running');
  } finally {
    server.close();
  }
});
