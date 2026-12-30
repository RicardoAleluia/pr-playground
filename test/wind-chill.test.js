import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/wind-chill.js';

test('wind-chill', () => {
  assert.equal(run(['-10', '30']), '-19.5');
});

test('wind-chill rejects bad input', () => {
  assert.throws(() => run(['20', '30']));
});
