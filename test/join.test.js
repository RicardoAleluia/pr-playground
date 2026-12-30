import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/join.js';

test('join', () => {
  assert.equal(run([',', 'a', 'b', 'c']), 'a,b,c');
});

test('join rejects bad input', () => {
  assert.throws(() => run([]));
});
