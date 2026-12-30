import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/undms.js';

test('undms', () => {
  assert.equal(run(['38', '30', '36']), '38.51');
  assert.equal(run(['-9', '30']), '-9.5');
});

test('undms rejects bad input', () => {
  assert.throws(() => run(['1', '75']));
});
