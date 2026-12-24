import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceKonamiBuffer, KONAMI_SEQUENCE, unlockAchievementId } from './achievements';

test('advanceKonamiBuffer detects complete classic sequence case-insensitively', () => {
  let buf: string[] = [];
  let matched = false;
  for (const k of KONAMI_SEQUENCE) {
    const res = advanceKonamiBuffer(buf, k === 'b' ? 'B' : k);
    buf = res.nextBuffer;
    matched = res.matched;
  }
  assert.equal(matched, true);
  assert.deepEqual(buf, []);
});

test('unlockAchievementId stays idempotent on duplicate unlocks', () => {
  const first = unlockAchievementId([], 'terminal');
  assert.equal(first.newlyUnlocked, true);
  assert.deepEqual(first.next, ['terminal']);

  const second = unlockAchievementId(first.next, 'terminal');
  assert.equal(second.newlyUnlocked, false);
  assert.deepEqual(second.next, ['terminal']);
});
