import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/min.js';

test('min', () => {
  assert.equal(run(['3', '-1', '2']), '-1');
});

test('min rejects bad input', () => {
  assert.throws(() => run([]));
});
