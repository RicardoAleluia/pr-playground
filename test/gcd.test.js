import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/gcd.js';

test('gcd', () => {
  assert.equal(run(['12', '18', '30']), '6');
});

test('gcd rejects bad input', () => {
  assert.throws(() => run([]));
});
