import test from 'node:test';
import assert from 'node:assert/strict';
import { run } from '../commands/exchange.js';

test('exchange', () => {
  assert.equal(run(['100', '1.1']), '110.00');
  assert.equal(run(['100', '1.1', '2']), '107.80');
});

test('exchange rejects bad input', () => {
  assert.throws(() => run(['100']));
});
