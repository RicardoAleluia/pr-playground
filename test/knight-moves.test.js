import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/knight-moves.js';

test('knight-moves', () => {
  assert.equal(run(['g1']), 'e2 f3 h3');
});

test('knight-moves rejects bad input', () => {
  assert.throws(() => run(['z9']));
});
