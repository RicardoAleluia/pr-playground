import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/grep.js';

test('grep', () => {
  assert.equal(run(['an', 'banana', 'cherry', 'mango']), 'banana\nmango');
  assert.equal(run(['x', 'a', 'b']), 'none');
});

test('grep rejects bad input', () => {
  assert.throws(() => run([]));
});
