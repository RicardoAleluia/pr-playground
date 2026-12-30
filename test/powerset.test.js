import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/powerset.js';

test('powerset', () => {
  assert.equal(run(['a', 'b']), '{}\n{a}\n{b}\n{a, b}');
});

test('powerset rejects bad input', () => {
  assert.throws(() => run([]));
});
