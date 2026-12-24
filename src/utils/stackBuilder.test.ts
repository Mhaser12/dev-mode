import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveStackBlueprint } from './stackBuilder';

test('resolveStackBlueprint detects real-time platform synergy', () => {
  const bp = resolveStackBlueprint({
    frontend: 'react',
    backend: 'socket-node',
    database: 'mysql',
  });
  assert.equal(bp.architectureName, 'REAL-TIME INTERACTIVE PLATFORM');
  assert.equal(bp.frontend.label, 'React.js');
  assert.equal(bp.backend.label, 'Node + Socket.IO');
  assert.equal(bp.database.label, 'MySQL');
  assert.doesNotThrow(() => JSON.parse(bp.jsonPayload));
});

test('resolveStackBlueprint falls back safely for unknown ids', () => {
  const bp = resolveStackBlueprint({
    frontend: 'missing',
    backend: 'missing',
    database: 'missing',
  });
  assert.ok(bp.frontend.label.length > 0);
  assert.ok(bp.backend.label.length > 0);
  assert.ok(bp.database.label.length > 0);
});
