import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/slice.js';

test('slice', () => {
  assert.equal(run(['1', '4', 'abcdef']), 'bcd');
  assert.equal(run(['-3', '-1', 'abcdef']), 'de');
});

test('slice rejects bad input', () => {
  assert.throws(() => run(['a', 'b', 'text']));
});
