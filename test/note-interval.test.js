import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/note-interval.js';

test('note-interval', () => {
  assert.equal(run(['C', 'G']), 'perfect fifth');
  assert.equal(run(['A', 'C']), 'minor third');
});

test('note-interval rejects bad input', () => {
  assert.throws(() => run(['C', 'H']));
});
