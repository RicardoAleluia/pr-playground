import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/join-lines.js';

test('join-lines', () => {
  assert.equal(run([', ', 'a\nb\nc']), 'a, b, c');
});

test('join-lines rejects bad input', () => {
  assert.throws(() => run([',']));
});
