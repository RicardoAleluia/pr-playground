import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/chess-color.js';

test('chess-color', () => {
  assert.equal(run(['a1']), 'dark');
  assert.equal(run(['e4']), 'light');
});

test('chess-color rejects bad input', () => {
  assert.throws(() => run(['z9']));
});
