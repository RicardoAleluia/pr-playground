import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/elo.js';

test('elo', () => {
  assert.equal(run(['1500', '1500', 'win']), '1516 1484');
  assert.equal(run(['1600', '1600', 'draw']), '1600 1600');
});

test('elo rejects bad input', () => {
  assert.throws(() => run(['1500', '1500']));
});
