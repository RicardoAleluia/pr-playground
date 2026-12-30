import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/window.js';

test('window', () => {
  assert.equal(run(['2', 'a', 'b', 'c']), 'a b\nb c');
});

test('window rejects bad input', () => {
  assert.throws(() => run(['4', 'a', 'b', 'c']));
});
