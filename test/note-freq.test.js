import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/note-freq.js';

test('note-freq', () => {
  assert.equal(run(['A4']), '440');
  assert.equal(run(['C4']), '261.63');
});

test('note-freq rejects bad input', () => {
  assert.throws(() => run(['H4']));
});
