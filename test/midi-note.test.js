import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/midi-note.js';

test('midi-note', () => {
  assert.equal(run(['60']), 'C4');
  assert.equal(run(['69']), 'A4');
});

test('midi-note rejects bad input', () => {
  assert.throws(() => run(['128']));
});
