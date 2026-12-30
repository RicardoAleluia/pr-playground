import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/split.js';

test('split', () => {
  assert.equal(run([',', 'a,b,c']), 'a\nb\nc');
});

test('split rejects bad input', () => {
  assert.throws(() => run([]));
});
