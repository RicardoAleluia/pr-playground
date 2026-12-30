import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/reject.js';

test('reject', () => {
  assert.equal(run(['an', 'banana', 'cherry', 'mango']), 'cherry');
  assert.equal(run(['a', 'a']), 'none');
});

test('reject rejects bad input', () => {
  assert.throws(() => run([]));
});
