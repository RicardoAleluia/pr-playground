import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/zeckendorf.js';

test('zeckendorf', () => {
  assert.equal(run(['100']), '89 + 8 + 3');
});

test('zeckendorf rejects bad input', () => {
  assert.throws(() => run(['0']));
});
