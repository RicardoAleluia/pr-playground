import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/stop-distance.js';

test('stop-distance', () => {
  assert.equal(run(['90']), 'reaction: 25.0\nbraking: 45.5');
});

test('stop-distance rejects bad input', () => {
  assert.throws(() => run(['0']));
});
