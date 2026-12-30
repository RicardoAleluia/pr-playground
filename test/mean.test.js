import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/mean.js';

test('mean', () => {
  assert.equal(run(['1', '2', '6']), '3');
});

test('mean rejects bad input', () => {
  assert.throws(() => run([]));
});
