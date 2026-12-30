import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/shares.js';

test('shares', () => {
  assert.equal(run(['1', '3', '4']), '12.5% 37.5% 50%');
});

test('shares rejects bad input', () => {
  assert.throws(() => run(['0']));
});
