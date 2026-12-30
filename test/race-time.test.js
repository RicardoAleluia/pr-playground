import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/race-time.js';

test('race-time', () => {
  assert.equal(run(['10', '50', '10']), '00:50:00');
  assert.equal(run(['5', '20', '10']), '00:41:42');
});

test('race-time rejects bad input', () => {
  assert.throws(() => run(['10', '50']));
});
