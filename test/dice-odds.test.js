import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/dice-odds.js';

test('dice-odds', () => {
  assert.equal(run(['2d6', '7']), '58.33%');
  assert.equal(run(['1d6', '6']), '16.67%');
});

test('dice-odds rejects bad input', () => {
  assert.throws(() => run(['2d6']));
});
