import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/rps.js';

test('rps', () => {
  assert.equal(run(['rock', 'paper']), 'paper wins');
  assert.equal(run(['rock', 'rock']), 'draw');
});

test('rps rejects bad input', () => {
  assert.throws(() => run(['rock', 'lizard']));
});
