import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/positions.js';

test('positions', () => {
  assert.equal(run(['an', 'banana']), '1 3');
  assert.equal(run(['x', 'banana']), 'none');
});

test('positions rejects bad input', () => {
  assert.throws(() => run([]));
});
