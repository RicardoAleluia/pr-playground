import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/payoff-months.js';

test('payoff-months', () => {
  assert.equal(run(['1000', '0', '100']), '10');
  assert.equal(run(['1000', '12', '100']), '11');
});

test('payoff-months rejects bad input', () => {
  assert.throws(() => run(['1000', '12', '10']));
});
