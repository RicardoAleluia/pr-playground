import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/count.js';

test('count', () => {
  assert.equal(run(['an', 'banana']), '2');
  assert.equal(run(['x', 'banana']), '0');
});

test('count rejects bad input', () => {
  assert.throws(() => run([]));
});
