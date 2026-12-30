import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dice.js';

test('dice', () => {
  assert.equal(run(['2d6+3']), 'min: 5\naverage: 10\nmax: 15');
});

test('dice rejects bad input', () => {
  assert.throws(() => run(['2x6']));
});
