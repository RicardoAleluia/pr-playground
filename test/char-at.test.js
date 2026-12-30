import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/char-at.js';

test('char-at', () => {
  assert.equal(run(['1', 'hello']), 'e');
  assert.equal(run(['-1', 'hello']), 'o');
});

test('char-at rejects bad input', () => {
  assert.throws(() => run(['9', 'hello']));
});
