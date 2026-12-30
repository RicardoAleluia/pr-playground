import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/freq-note.js';

test('freq-note', () => {
  assert.equal(run(['440']), 'A4 +0 cents');
  assert.equal(run(['262']), 'C4 +2 cents');
});

test('freq-note rejects bad input', () => {
  assert.throws(() => run(['5']));
});
